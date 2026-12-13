/* كلمة — stats, settings, about, notes, notifications */
(function () {
'use strict';
var App = window.App, esc = App.esc, $ = App.$, $$ = App.$$;

App.VERSION = '1.6.2';
App.standalone = function () {
  return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
};
App.fmtTime = function (t) {
  if (!t) return '';
  var p = String(t).split(':'), h = +p[0], m = +p[1];
  var ap = h < 12 ? 'ص' : 'م';
  var hh = h % 12; if (hh === 0) hh = 12;
  return hh + ':' + (m < 10 ? '0' + m : m) + ' ' + ap;
};

/* ---------- notifications ---------- */
App.askNotify = function () {
  if (!('Notification' in window)) return Promise.resolve(false);
  if (Notification.permission === 'granted') return Promise.resolve(true);
  if (Notification.permission === 'denied') return Promise.resolve(false);
  return Notification.requestPermission().then(function (p) { return p === 'granted'; }).catch(function () { return false; });
};
var remTimer = null;
App.scheduleReminder = function () {
  clearTimeout(remTimer);
  var s = App.state.settings;
  if (!s.reminderOn) return;
  var now = new Date();
  var p = (s.reminderAt || '20:00').split(':');
  var t = new Date(now.getFullYear(), now.getMonth(), now.getDate(), +p[0], +p[1], 0, 0);
  if (t <= now) t = new Date(t.getTime() + 86400000);
  var ms = t - now;
  if (ms > 0 && ms < 86400000) {
    remTimer = setTimeout(function () {
      App.fireReminder();
      App.scheduleReminder();
    }, ms);
  }
};
App.reminderText = function () {
  var left = App.todayPortionLeft();
  var st = App.streak();
  if (!left) return { title: 'خلصت قراية النهاردة ✓', body: 'سلسلتك ' + st + ' يوم. برافو عليك.' };
  var portion = App.todayPortion();
  return {
    title: 'فاضلك ' + App.arNum(left) + (left === 1 ? ' إصحاح' : ' إصحاحات') + ' النهاردة',
    body: (portion.length ? App.rangeLabel(portion) + ' · ' : '') + (st ? 'سلسلتك ' + App.arNum(st) + ' يوم — ما تكسرهاش' : 'ابدأ من أول إصحاح')
  };
};
App.fireReminder = function () {
  var s = App.state.settings;
  if (!s.reminderOn) return;
  if (s.lastNotif === App.todayKey()) return;
  s.lastNotif = App.todayKey(); App.save();
  var t = App.reminderText();
  if (App.standalone() && 'Notification' in window && Notification.permission === 'granted') {
    try {
      navigator.serviceWorker.ready.then(function (reg) {
        reg.showNotification(t.title, {
          body: t.body, icon: './icon-192.png', badge: './icon-192.png',
          tag: 'kalima-daily', renotify: true, dir: 'rtl', lang: 'ar',
          data: { url: './#/' }
        });
      });
    } catch (e) {}
  } else if (document.visibilityState === 'visible') {
    App.toast(t.title + ' — ' + t.body);
  }
};

/* ---------- stats ---------- */
App.route('stats', function () {
  var s = App.state;
  var hist = App.history();
  var days = Object.keys(hist).length;
  var total = App.readCount();
  var avg = days ? (total / days).toFixed(1) : '0';
  var best = App.bestStreak();
  var pp = App.planProgress();

  var top = '<div class="brand">' +
    '<span class="brand-mark">' + App.iconFill('stats') + '</span>' +
    '<div><div class="page-title">إحصائياتي</div><div class="page-sub">كل قراية بتتسجل هنا</div></div>' +
    '<div class="grow"></div>' +
    '<button class="icon-btn" data-act="go" data-href="/settings" aria-label="الإعدادات">' + App.icon('gear') + '</button>' +
    '</div>';

  var html = '<div class="big-stats">' +
    '<div class="big-stat"><b>' + total + '</b><span>إصحاح مقروء</span><small>من ١١٨٩ في الكتاب كله</small></div>' +
    '<div class="big-stat"><b>' + App.booksDone() + '</b><span>سفر كامل</span><small>من ٦٦</small></div>' +
    '<div class="big-stat"><b>' + days + '</b><span>يوم فيه قراية</span><small>متوسط ' + avg + ' إصحاح/يوم</small></div>' +
    '<div class="big-stat"><b>' + best + '</b><span>أطول سلسلة</span><small>الحالية: ' + App.streak() + ' يوم</small></div>' +
    '</div>';

  /* heatmap */
  var narrow = window.innerWidth < 480;
  var weeks = narrow ? 26 : 53;
  var start = new Date(); start.setDate(start.getDate() - ((weeks - 1) * 7 + start.getDay()));
  var cells = '';
  var counts = [];
  for (var i = 0; i < weeks * 7; i++) {
    var d = App.addDays(start, i);
    var k = App.dkey(d);
    var n = (hist[k] || []).length;
    counts.push(n);
    var lv = n === 0 ? 0 : n <= 1 ? 1 : n <= 3 ? 2 : n <= 5 ? 3 : 4;
    cells += '<i class="' + (lv ? 'l' + lv : '') + (k === App.todayKey() ? ' today' : '') + '" title="' + App.fmtDate(k, true) + ' — ' + n + ' إصحاح"></i>';
  }
  html += '<div class="section"><div class="section-head"><h2>سنة القراية</h2><span class="hint">آخر ١٢ شهر</span></div>' +
    '<div class="card" style="padding:14px"><div class="heat">' + cells + '</div>' +
    '<div class="heat-legend"><span>أقل</span><i style="background:rgba(255,255,255,.055)"></i><i class="heat-dot l1" style="background:rgba(232,189,122,.28)"></i><i style="background:rgba(232,189,122,.5)"></i><i style="background:rgba(232,189,122,.72)"></i><i style="background:var(--gold)"></i><span>أكتر</span></div>' +
    '</div></div>';

  /* plan card */
  html += '<div class="section"><div class="section-head"><h2>الخطة</h2><a href="#/plan">التفاصيل</a></div>' +
    '<div class="card"><div class="portion-head"><span class="portion-title">' + (s.plan.mode === 'fast' ? 'صوم الميلاد' : 'خطتك') + '</span>' +
    '<span class="chip gold">' + Math.round(pp.pct * 100) + '٪</span></div>' +
    '<div class="hist-bar" style="height:8px"><i style="width:' + Math.max(2, Math.round(pp.pct * 100)) + '%"></i></div>' +
    '<div class="hint" style="margin-top:10px">قرأت ' + pp.done + ' من ' + pp.total + ' إصحاح · فاضل ' + (pp.total - pp.done) + '</div></div></div>';

  /* badges */
  var bs = App.BADGES.map(function (b) {
    var on = !!s.badges[b.id];
    return '<div class="badge' + (on ? ' on' : '') + '"><div class="b-ico">' + App.icon(b.icon) + '</div>' +
      '<b>' + b.name + '</b><span>' + b.sub + '</span></div>';
  }).join('');
  html += '<div class="section"><div class="section-head"><h2>الشارات</h2><span class="hint">' + App.badgeCount() + ' من ' + App.BADGES.length + '</span></div>' +
    '<div class="badges">' + bs + '</div></div>';

  /* history */
  var keys = Object.keys(hist).sort().reverse().slice(0, 14);
  var maxN = 1;
  keys.forEach(function (k) { maxN = Math.max(maxN, hist[k].length); });
  html += '<div class="section"><div class="section-head"><h2>آخر الأيام</h2></div><div class="card">' +
    (keys.length ? keys.map(function (k) {
      var n = hist[k].length;
      return '<div class="hist-row" role="button" data-act="dayDetail" data-d="' + k + '"><span class="hist-date">' + App.fmtDate(k) + '</span>' +
        '<span class="hist-bar"><i style="width:' + Math.round(n / maxN * 100) + '%"></i></span>' +
        '<span class="hist-n">' + n + ' إصحاح</span></div>';
    }).join('') : '<div class="empty" style="border:0">لسه مفيش قراية متسجلة</div>') + '</div></div>';

  html += '<div class="credits">' + App.iconFill('star') + '</div>';
  return { html: html, top: top, tab: 'stats' };
});

App.actions.dayDetail = function (el) {
  var k = el.getAttribute('data-d');
  var hist = App.history()[k] || [];
  App.sheet('<h3>' + App.fmtDate(k, true) + '</h3><p class="hint">' + hist.length + ' إصحاح</p>' +
    '<div class="sheet-actions">' + hist.map(function (c) {
      var p = App.parseCh(c);
      return '<button class="row" data-act="go" data-href="/read/' + p.b + '/' + p.c + '"><div class="grow"><div class="t">' + esc(App.book(p.b).short + ' ' + p.c) + '</div></div>' + App.icon('chevron', 'chev') + '</button>';
    }).join('') + '</div>');
};

/* ---------- settings ---------- */
App.route('settings', function () {
  var s = App.state.settings, p = App.state.plan;
  var top = '<div class="reader-head">' +
    '<button class="icon-btn" data-act="back" aria-label="رجوع">' + App.icon('back') + '</button>' +
    '<div class="reader-title"><b>الإعدادات</b><span>المظهر، التنبيه، النسخة الاحتياطية</span></div></div>';

  var html = '<div class="set-group"><h3>المظهر</h3><div class="seg" role="tablist">' +
    [['dark', 'غامق'], ['light', 'فاتح'], ['auto', 'حسب النظام']].map(function (t) {
      return '<button role="tab" aria-selected="' + (s.theme === t[0]) + '" data-act="theme" data-t="' + t[0] + '">' + t[1] + '</button>';
    }).join('') + '</div></div>';

  html += '<div class="set-group"><h3>القراية</h3>' +
    '<button class="row" data-act="fontSheet"><div class="grow"><div class="t">حجم خط القراية</div><div class="s">' + Math.round(s.fs * 100) + '٪</div></div>' + App.icon('text', 'chev') + '</button>' +
    '</div>';

  html += '<div class="set-group"><h3>الإشعارات</h3>' +
    '<div class="row"><div class="grow"><div class="t">إشعارات على الموبايل</div><div class="s">' + (App.pushOn() ? 'شغالة — بتوصل حتى والتطبيق مقفول' : (App.pushSupported() ? 'مقفولة' : 'المتصفح ده مش بيدعمها')) + '</div></div>' +
    (App.pushSupported() ? '<button class="switch' + (App.pushOn() ? ' on' : '') + '" data-act="togglePush" role="switch" aria-checked="' + App.pushOn() + '"></button>' : '') + '</div>' +
    (App.pushOn() ? '<div class="row"><div class="grow"><div class="t">إشعار شعار اليوم</div><div class="s">آية اليوم في ' + App.fmtTime(s.verseAt || '09:00') + '</div></div>' +
      '<button class="switch' + (s.verseOn !== false ? ' on' : '') + '" data-act="toggleVerseNotif" role="switch" aria-checked="' + (s.verseOn !== false) + '"></button></div>' +
      '<div class="row"><div class="grow"><div class="t">وقت شعار اليوم</div><div class="s">' + App.fmtTime(s.verseAt || '09:00') + '</div></div>' +
      '<input type="time" class="time-input" value="' + (s.verseAt || '09:00') + '" data-act="setVerseTime"></div>' +
      '<button class="btn btn-ghost btn-sm" style="margin-top:10px" data-act="pushTest">' + App.icon('bell') + ' جرّب الإشعار دلوقتي</button>' : '') +
    (!App.pushOn() && App.pushSupported() ? '<button class="btn btn-primary btn-sm" style="margin-top:10px" data-act="pushSetupTest">' + App.icon('bell') + ' شغّل الإشعارات وجرّبها</button>' : '') +
    '<p class="hint" style="margin-top:10px">الإشعارات بتوصل من سيرفر مجاني، مش من التطبيق نفسه — يعني بتوصلك والتطبيق مقفول. لو قفلت الإشعارات من إعدادات المتصفح، ارجع شغّلها من هناك.</p>' +
    '</div>' +
    '<div class="set-group"><h3>تنبيه القراية</h3>' +
    '<div class="row"><div class="grow"><div class="t">تشغيل التنبيه اليومي</div><div class="s">' + (s.reminderOn ? 'شغال' : 'مقفول') + '</div></div>' +
    '<button class="switch' + (s.reminderOn ? ' on' : '') + '" data-act="toggleReminder2" role="switch" aria-checked="' + (!!s.reminderOn) + '"></button></div>' +
    '<div class="row"><div class="grow"><div class="t">ميعاد التنبيه</div><div class="s">' + App.fmtTime(s.reminderAt) + '</div></div>' +
    '<input type="time" class="time-input" value="' + s.reminderAt + '" data-act="setTime"></div>' +
    '<p class="hint" style="margin-top:10px">التنبيه بيقولك فاضلك كام إصحاح بالظبط. على أندرويد (كروم) بيشتغل والتطبيق متثبّت حتى لو مقفول؛ على آيفون لازم تفتح التطبيق عشان يجيلك.</p>' +
    '</div>';

  html += '<div class="card" style="margin-top:16px"><div class="install-card">' +
    '<div class="install-icon">' + App.icon('lock') + '</div>' +
    '<div class="grow"><h3>تقدّمك على الجهاز ده بس</h3><p>مفيش حساب ومفيش سيرفر: قرايتك وملاحظاتك محفوظة في المتصفح على الموبايل ده، ومحدش تاني يقدر يشوفها — ولا إنت من جهاز تاني. لو مسحت بيانات المتصفح هتضيع، فاعمل نسخة احتياطية من تحت.</p></div>' +
    '</div></div>';

  html += '<div class="set-group"><h3>البيانات</h3>' +
    '<button class="row" data-act="export"><div class="num">' + App.icon('download') + '</div><div class="grow"><div class="t">صدّر نسخة احتياطية</div><div class="s">ملف فيه كل تقدمك وملاحظاتك</div></div></button>' +
    '<button class="row" data-act="import"><div class="num">' + App.icon('upload') + '</div><div class="grow"><div class="t">استورد نسخة</div><div class="s">من ملف صدّرته قبل كده</div></div></button>' +
    '<button class="row" data-act="go" data-href="/notes"><div class="num">' + App.icon('note') + '</div><div class="grow"><div class="t">ملاحظاتي والإشارات</div><div class="s">' + App.state.notes.length + ' ملاحظة · ' + App.state.bookmarks.length + ' إشارة</div></div></button>' +
    '</div>';

  html += '<div class="set-group"><h3>عن الموقع</h3>' +
    '<button class="row" data-act="go" data-href="/about"><div class="num">' + App.icon('book') + '</div><div class="grow"><div class="t">النص والترخيص</div><div class="s">ترجمة فان دايك · ملك عام</div></div></button>' +
    '<button class="row" data-act="resetAll"><div class="num">' + App.icon('trash') + '</div><div class="grow"><div class="t">مسح كل البيانات</div><div class="s">مش بيتمسح من السيرفر — كله على جهازك</div></div></button>' +
    '</div>';

  html += '<div class="credits">نجمة الميلاد · نسخة ' + App.VERSION + '<br>البيانات محفوظة على جهازك بس — مفيش حساب ومفيش سيرفر.</div>';
  return { html: html, top: top, tab: '' };
});

App.actions.theme = function (el) {
  var t = el.getAttribute('data-t');
  App.state.settings.theme = t; App.save(); App.applyTheme(); App.render();
};
App.actions.toggleReminder2 = function () {
  var s = App.state.settings;
  s.reminderOn = !s.reminderOn; App.save();
  if (s.reminderOn) {
    App.askNotify().then(function (ok) {
      if (!ok) App.toast('فعّل الإشعارات من إعدادات المتصفح');
      App.scheduleReminder();
      App.render();
    });
  } else { App.render(); }
};
document.addEventListener('change', function (e) {
  var el = e.target;
  if (el && el.getAttribute && el.getAttribute('data-act') === 'setTime') {
    App.state.settings.reminderAt = el.value || '20:00';
    App.state.settings.reminderOn = true;
    App.save(); App.scheduleReminder(); App.render();
    App.askNotify();
  }
});
App.actions.export = function () {
  var data = { app: 'kalima', version: App.VERSION, exported: new Date().toISOString(), state: App.state };
  var blob = new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' });
  App.download('kalima-backup-' + App.todayKey() + '.json', blob);
  App.toast('اتصدّرت النسخة الاحتياطية');
};
App.actions.import = function () {
  var inp = document.createElement('input');
  inp.type = 'file'; inp.accept = 'application/json,.json';
  inp.onchange = function () {
    var f = inp.files && inp.files[0];
    if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var d = JSON.parse(r.result);
        var st = d.state || d;
        if (!st || !st.read) throw new Error('bad');
        App.pendingImport = st;
        App.sheet('<h3>استيراد نسخة</h3><p class="hint">الملف فيه ' + Object.keys(st.read || {}).length + ' إصحاح مقروء و' + ((st.notes || []).length) + ' ملاحظة.</p>' +
          '<div class="sheet-actions">' +
          '<button class="btn btn-primary btn-block" data-act="doImport" data-mode="merge">ادمج مع اللي عندي</button>' +
          '<button class="btn btn-ghost btn-block" data-act="doImport" data-mode="replace">استبدل كل حاجة</button>' +
          '</div>');
      } catch (e) { App.toast('الملف مش سليم'); }
    };
    r.readAsText(f);
  };
  inp.click();
};
App.actions.doImport = function (el) {
  var mode = el.getAttribute('data-mode'), inc = App.pendingImport;
  if (!inc) return;
  if (mode === 'replace') {
    App.state = Object.assign({}, App.state, inc);
  } else {
    var s = App.state;
    Object.keys(inc.read || {}).forEach(function (k) { if (!s.read[k] || inc.read[k] < s.read[k]) s.read[k] = inc.read[k]; });
    (inc.notes || []).forEach(function (n) { if (!s.notes.some(function (x) { return x.id === n.id; })) s.notes.push(n); });
    (inc.bookmarks || []).forEach(function (b) { if (!s.bookmarks.some(function (x) { return x.b === b.b && x.c === b.c; })) s.bookmarks.push(b); });
    s.badges = Object.assign({}, inc.badges || {}, s.badges);
  }
  App.save(); App.checkBadges(); App.closeSheet(); App.toast('تم الاستيراد'); App.render();
};
App.actions.resetAll = function () {
  App.sheet('<h3>مسح كل البيانات؟</h3><p class="hint">هيتشال تقدمك وملاحظاتك من الجهاز. لو عايز تحتفظ بيهم، اعمل تصدير الأول.</p>' +
    '<div class="sheet-actions"><button class="btn btn-ghost btn-block" data-act="doReset">امسح</button>' +
    '<button class="btn btn-primary btn-block" data-act="export">صدّر الأول</button></div>');
};
App.actions.doReset = function () {
  App.resetAll(); App.ensurePlan(); App.closeSheet(); App.toast('اتمسح كله'); App.go('/'); App.render();
};

/* ---------- about ---------- */
App.route('about', function () {
  var m = App.data.meta || {};
  var top = '<div class="reader-head">' +
    '<button class="icon-btn" data-act="back" aria-label="رجوع">' + App.icon('back') + '</button>' +
    '<div class="reader-title"><b>عن النص</b><span>المصدر والترخيص</span></div></div>';
  var html = '<div class="card">' +
    '<h3 style="font-size:15px;margin-bottom:8px">' + esc(m.title || 'الكتاب المقدس — ترجمة فان دايك') + '</h3>' +
    '<p class="about-text">النص: <b>ترجمة فان دايك</b> (Smith &amp; Van Dyck)، ١٨٦٥ — الترجمة العربية البروتستانتية الكلاسيكية المستخدمة في الكنائس والدراسة من أكتر من ١٥٠ سنة.</p>' +
    '<p class="about-text">المصدر الرقمي: <b>eBible.org</b> — <a href="https://ebible.org/find/details.php?id=arb-vd" target="_blank" rel="noopener">arb-vd</a> (نسخة ٢٠٢٠-٠٨-٠٣). الترخيص المعلن على المصدر: <b>Public Domain</b> — ملك عام، الاستخدام مجاني.</p>' +
    '<p class="about-text">اتأكدنا من عدد الأسفار والإصحاحات والآيات قبل النشر: ٦٦ سفر، ١١٨٩ إصحاح، ٣١١٠٢ آية (العهد الجديد: ٢٦٠ إصحاح، ٧٩٥٧ آية). النص ما اتغيّرش ولا اتلخّص — بيتعرض زي ما هو.</p>' +
    '</div>' +
    '<div class="card" style="margin-top:12px">' +
    '<h3 style="font-size:15px;margin-bottom:8px">الخطة</h3>' +
    '<p class="about-text">خطة صوم الميلاد: العهد الجديد كامل، ٢٦٠ إصحاح على ٤٣ يوم — من ٢٥ نوفمبر (أول الصوم) لـ ٦ يناير. التوزيع ٦ إصحاحات في اليوم، والأيام الأخيرة فيها ٧ عشان تتم الـ٢٦٠ بالظبط.</p>' +
    '<p class="about-text">لو فاتك يوم، الخطة بتوزّع الباقي على الأيام الجاية تلقائيًا، أو دوس «لحّقني». تقدر كمان تبدأ من أي تاريخ تختاره.</p>' +
    '</div>' +
    '<div class="card" style="margin-top:12px">' +
    '<h3 style="font-size:15px;margin-bottom:8px">الخصوصية</h3>' +
    '<p class="about-text">مفيش حساب ومفيش سيرفر ومفيش تتبّع. كل حاجة — التقدم، الملاحظات، الإشارات — محفوظة في ذاكرة المتصفح على جهازك، وممكن تصدّرها في ملف في أي وقت.</p>' +
    '</div>' +
    '<div class="credits">نجمة الميلاد · نسخة ' + App.VERSION + '<br>الخطوط: Amiri وIBM Plex Sans Arabic (SIL Open Font License)<br>' +
    '© 2026 ريمون عصام — مصر. جميع الحقوق محفوظة.<br><span style="opacity:.7">© 2026 Remoon Esam — Egypt. All rights reserved.</span></div>';
  return {
    html: html + '<div data-reviews></div>',
    top: top,
    tab: '',
    after: function () {
      var host = document.querySelector('#view [data-reviews]');
      if (!host || host.getAttribute('data-mounted')) return;
      host.setAttribute('data-mounted', '1');
      var sc = document.createElement('script');
      sc.src = 'https://remoon.is-a.dev/reviews.js?v=20261211f';
      sc.setAttribute('data-site', 'remoon.is-a.dev/nativity');
      sc.defer = true;
      document.body.appendChild(sc);
    }
  };
});

/* ---------- notes & bookmarks ---------- */
App.route('notes', function () {
  var s = App.state;
  var top = '<div class="reader-head">' +
    '<button class="icon-btn" data-act="back" aria-label="رجوع">' + App.icon('back') + '</button>' +
    '<div class="reader-title"><b>ملاحظاتي</b><span>' + s.notes.length + ' ملاحظة · ' + s.bookmarks.length + ' إشارة</span></div></div>';
  var html = '';
  if (s.bookmarks.length) {
    html += '<div class="section"><div class="section-head"><h2>إشارات مرجعية</h2></div>' +
      s.bookmarks.map(function (b) {
        return '<button class="row" data-act="go" data-href="/read/' + b.b + '/' + b.c + '"><div class="num">' + App.icon('bookmark') + '</div>' +
          '<div class="grow"><div class="t">' + esc(App.book(b.b).short + ' ' + b.c) + '</div><div class="s">' + App.fmtDate(b.ts.slice(0, 10)) + '</div></div>' + App.icon('chevron', 'chev') + '</button>';
      }).join('') + '</div>';
  }
  if (s.notes.length) {
    html += '<div class="section"><div class="section-head"><h2>الملاحظات</h2></div>' +
      s.notes.map(function (n) {
        return '<button class="row" data-act="go" data-href="/read/' + n.b + '/' + n.c + (n.v ? '?v=' + n.v : '') + '">' +
          '<div class="grow"><div class="t" style="font-weight:400;font-size:14px;line-height:1.75">' + esc(n.text) + '</div>' +
          '<div class="s">' + esc(App.book(n.b).short + ' ' + n.c + (n.v ? ':' + n.v : '')) + ' · ' + App.fmtDate(n.ts.slice(0, 10)) + '</div></div>' +
          '<span class="icon-btn" data-act="delNote" data-id="' + n.id + '" role="button" aria-label="حذف">' + App.icon('trash') + '</span></button>';
      }).join('') + '</div>';
  }
  if (!s.notes.length && !s.bookmarks.length) {
    html = '<div class="empty" style="margin-top:30px">' + App.icon('note') +
      '<div>لسه مفيش ملاحظات ولا إشارات</div><div style="margin-top:6px">وانت بتقرا، اضغط على أي آية وزوّد ملاحظة أو إشارة.</div></div>';
  }
  return { html: html, top: top, tab: '' };
});
})();
