/* كلمة — plan + bible browse */
(function () {
'use strict';
var App = window.App, esc = App.esc, $ = App.$;

App.route('plan', function () {
  var s = App.state, sched = s.plan.sched || [];
  var todayKey = App.todayKey(), idx = App.dayIndex(todayKey);
  var pp = App.planProgress(), delta = App.planDelta();
  var doneDays = sched.filter(function (d) { return d.chapters.length && d.chapters.every(function (k) { return s.read[k]; }); }).length;
  var left = App.todayPortionLeft();
  var behind = delta < 0;

  var top = '<div class="brand">' +
    '<span class="brand-mark">' + App.iconFill('star') + '</span>' +
    '<div><div class="page-title">الخطة</div><div class="page-sub">' +
      (s.plan.mode === 'fast' ? 'صوم الميلاد · ' + sched.length + ' يوم' : 'خطتك من ' + App.fmtDate(s.plan.start)) + '</div></div>' +
    '<div class="grow"></div>' +
    '<button class="icon-btn" data-act="go" data-href="/stats" aria-label="الإحصائيات">' + App.icon('stats') + '</button>' +
    '</div>';

  var html = '<div class="card glow">' +
    '<div class="portion-head"><span class="portion-title">التقدم في الخطة</span>' +
      '<span class="chip ' + (delta > 0 ? 'ok' : 'gold') + '">' +
      (delta > 0 ? 'متقدم ' + App.arNum(delta) + ' إصحاح' : delta < 0 ? 'معاك ' + App.arNum(Math.abs(delta)) + ' من اللي فاتوا' : 'إنت في الخطة') + '</span></div>' +
    '<div class="portion-range" style="margin-bottom:8px">' + Math.round(pp.pct * 100) + '٪</div>' +
    '<div class="hist-bar" style="height:8px"><i style="width:' + Math.max(2, Math.round(pp.pct * 100)) + '%"></i></div>' +
    '<div class="plan-summary">' +
      '<div class="stat"><b>' + pp.done + '/' + pp.total + '</b><span>إصحاح</span></div>' +
      '<div class="stat"><b>' + doneDays + '/' + sched.length + '</b><span>يوم مكتمل</span></div>' +
    '</div>' +
    '<div class="plan-tools">' +
      '<button class="btn ' + (behind ? 'btn-primary' : 'btn-ghost') + ' btn-sm" data-act="catchup">' + App.icon('refresh') + ' لحّقني</button>' +
      '<button class="btn btn-ghost btn-sm" data-act="customStart">' + App.icon('plan') + ' ابدأ من تاريخ تاني</button>' +
    '</div>' +
    (behind ? '<div class="hint" style="margin-top:10px">فاضل ' + (pp.total - pp.done) + ' إصحاح على ' + App.state.plan.sched.length + ' يوم، منهم ' + Math.abs(delta) + ' من أيام فاتت. دوس «لحّقني» وهيوزّعهم على الأيام الجاية — مش لازم تقرا كل حاجة النهاردة.</div>' : '') +
    '</div>';

  if (s.plan.auto) {
    html += '<div class="row" style="margin-top:10px;background:transparent;border:0;padding:2px 0">' +
      '<div class="grow"><div class="t" style="font-size:13px">توزيع تلقائي</div><div class="s">لو فوّت يوم، الباقي بيتوزّع لوحده</div></div>' +
      '<button class="switch' + (s.plan.auto ? ' on' : '') + '" data-act="toggleAuto" role="switch" aria-checked="true"></button></div>';
  } else {
    html += '<div class="row" style="margin-top:10px;background:transparent;border:0;padding:2px 0">' +
      '<div class="grow"><div class="t" style="font-size:13px">توزيع تلقائي</div><div class="s">مقفول — استخدم «لحّقني» بنفسك</div></div>' +
      '<button class="switch" data-act="toggleAuto" role="switch" aria-checked="false"></button></div>';
  }

  html += '<div class="day-list">' + sched.map(function (d, i) {
    var done = d.chapters.length && d.chapters.every(function (k) { return s.read[k]; });
    var isToday = d.date === todayKey;
    var missed = d.date < todayKey && !done;
    var state = done ? 'خلصت' : isToday ? (d.chapters.length - d.chapters.filter(function (k) { return s.read[k]; }).length) + ' فاضل' : missed ? 'فات' : '';
    var cls = 'day' + (isToday ? ' today' : '') + (done ? ' done' : '') + (missed ? ' missed' : '');
    var first = d.chapters.filter(function (k) { return !s.read[k]; })[0] || d.chapters[0];
    return '<button class="' + cls + '" data-act="openDayRead" data-i="' + i + '">' +
      '<span class="d-num">' + (i + 1) + '<span>يوم</span></span>' +
      '<span class="d-body"><span class="d-range">' + esc(App.rangeLabel(d.chapters)) + '</span>' +
        '<span class="d-date">' + App.fmtDate(d.date, true) + '</span></span>' +
      '<span class="d-state ' + (done ? 'chip ok' : isToday ? 'chip gold' : missed ? 'chip warn' : 'chip') + '">' + state + '</span>' +
      '</button>';
  }).join('') + '</div>';

  html += '<div class="credits">الخطة: العهد الجديد كامل (٢٦٠ إصحاح) على ' + sched.length + ' يوم · تقدر تغيّر البداية في أي وقت</div>';
  return { html: html, top: top, tab: 'plan' };
});


App.actions.openDayRead = function (el) {
  var i = +el.getAttribute('data-i');
  var d = App.state.plan.sched[i];
  if (!d || !d.chapters.length) return;
  var read = App.state.read;
  var first = d.chapters.filter(function (k) { return !read[k]; })[0] || d.chapters[0];
  var p = App.parseCh(first);
  if (p && p.b && p.c) App.go('/read/' + p.b + '/' + p.c);
};

App.actions.openDay = function (el) {
  var i = +el.getAttribute('data-i');
  var d = App.state.plan.sched[i];
  if (!d) return;
  var read = App.state.read;
  var left = d.chapters.filter(function (x) { return !read[x]; });
  var done = left.length === 0;
  var k = left[0] || d.chapters[0];
  if (!k) return;
  var p = App.parseCh(k);
  var isToday = d.date === App.todayKey();
  App.sheet('<h3>اليوم ' + (i + 1) + ' · ' + App.fmtDate(d.date, true) + '</h3>' +
    '<p class="hint">' + esc(App.rangeLabel(d.chapters)) + ' · ' + App.arNum(d.chapters.length) + ' إصحاح' +
      (done ? ' · خلصته ✓' : ' · فاضل ' + left.length) + (isToday ? ' · النهاردة' : '') + '</p>' +
    '<div class="sheet-actions">' +
      '<button class="row" data-act="go" data-href="/read/' + p.b + '/' + p.c + '"><div class="num">' + App.icon('book') + '</div>' +
        '<div class="grow"><div class="t">' + (done ? 'افتح القراية' : 'اقرأ ' + App.chLabel(k)) + '</div><div class="s">' + (done ? 'اليوم ده مكتمل' : 'فاضل ' + App.arNum(left.length) + ' إصحاح') + '</div></div></button>' +
      (done ? '' : '<button class="row" data-act="markDay" data-i="' + i + '"><div class="num">' + App.icon('check') + '</div>' +
        '<div class="grow"><div class="t">علّم اليوم ده كامل</div><div class="s">' + (d.chapters.length - left.length) + ' من ' + d.chapters.length + ' متسجلين</div></div></button>') +
      (done ? '<button class="row" data-act="unmarkDay" data-i="' + i + '"><div class="num">' + App.icon('refresh') + '</div>' +
        '<div class="grow"><div class="t">شيل تسجيل اليوم</div></div></button>' : '') +
    '</div>');
};
App.actions.markDay = function (el) {
  var d = App.state.plan.sched[+el.getAttribute('data-i')];
  if (!d) return;
  var n = App.markRead(d.chapters);
  App.justDoneDay = +el.getAttribute('data-i');
  App.closeSheet();
  App.toast(n ? 'تمام — اليوم ده اتسجل' : 'كله متسجل خلاص');
  App.render();
};
App.actions.unmarkDay = function (el) {
  var d = App.state.plan.sched[+el.getAttribute('data-i')];
  if (!d) return;
  App.markRead(d.chapters, false);
  App.closeSheet();
  App.toast('اتشال تسجيل اليوم');
  App.render();
};
App.actions.catchup = function () {
  App.state.stats.catchups = (App.state.stats.catchups || 0) + 1;
  var changed = App.rebalance(true);
  App.save();
  App.toast(changed ? 'اتظبط: الباقي اتوزّع على الأيام الجاية' : 'إنت ماشي في الخطة — مفيش حاجة تتظبط');
  App.render();
};
App.actions.toggleAuto = function () {
  App.state.plan.auto = !App.state.plan.auto;
  App.save();
  if (App.state.plan.auto) App.rebalance(true);
  App.render();
};
App.actions.customStart = function () {
  App.sheet('<h3>ابدأ الخطة من تاريخ</h3>' +
    '<p class="hint">لو اخترت تاريخ قبل ٧ يناير، الخطة هتتقسم على الأيام اللي فاضلة للصوم. لو اخترت تاريخ بعيد، هتاخد ٤٣ يوم من التاريخ ده.</p>' +
    '<input type="date" id="startDate" class="date-input" value="' + App.todayKey() + '">' +
    '<div class="sheet-actions" style="margin-top:14px">' +
      '<button class="btn btn-primary btn-block" data-act="doCustomStart">ابدأ من التاريخ ده</button>' +
      '<button class="btn btn-ghost btn-block" data-act="resetFast">رجّع خطة صوم الميلاد (٢٥ نوفمبر)</button>' +
    '</div>' +
    '<div class="hint" style="margin-top:12px">التقدّم اللي سجلته مش هيضيع — الخطة بس هي اللي بتتغير.</div>');
};
App.actions.doCustomStart = function () {
  var el = $('#startDate');
  var v = el && el.value;
  if (!v) { App.toast('اختار تاريخ'); return; }
  App.createPlan(v, 'custom');
  App.closeSheet();
  App.toast('الخطة اتبدأت من ' + App.fmtDate(v));
  App.go('/plan');
  App.render();
};
App.actions.resetFast = function () {
  var s = App.fastStart();
  App.createPlan(App.dkey(s), 'fast');
  App.closeSheet();
  App.toast('رجعت لخطة صوم الميلاد');
  App.render();
};

/* ---------- bible browse ---------- */
var bibleTab = 'nt';
App.route('bible', function (args) {
  var bookId = args[0];
  if (bookId) return bookView(bookId);
  var s = App.state;
  var list = bibleTab === 'nt' ? App.ntBooks() : App.otBooks();
  App.booksDone();
  var done = App.doneBooks || [];

  var top = '<div class="brand">' +
    '<span class="brand-mark">' + App.icon('book') + '</span>' +
    '<div><div class="page-title">الكتاب المقدس</div><div class="page-sub">ترجمة فان دايك</div></div>' +
    '<div class="grow"></div>' +
    '<button class="icon-btn" data-act="go" data-href="/search" aria-label="بحث">' + App.icon('search') + '</button>' +
    '</div>';

  var html = '<div class="seg" role="tablist">' +
    '<button role="tab" aria-selected="' + (bibleTab === 'nt') + '" data-act="bibleTab" data-t="nt">العهد الجديد</button>' +
    '<button role="tab" aria-selected="' + (bibleTab === 'ot') + '" data-act="bibleTab" data-t="ot">العهد القديم</button>' +
    '</div>';

  html += '<div class="book-grid">' + list.map(function (b) {
    var isDone = done.indexOf(b.id) >= 0;
    var readInBook = 0;
    for (var i = 1; i <= b.ch; i++) if (s.read[App.chKey(b.id, i)]) readInBook++;
    return '<button class="book-tile' + (isDone ? ' done' : '') + '" data-act="go" data-href="/bible/' + b.id + '">' +
      '<b>' + esc(b.short) + '</b><span>' + App.arNum(b.ch) + ' إصحاح' + (readInBook ? ' · ' + App.arNum(readInBook) + ' مقروء' : '') + '</span></button>';
  }).join('') + '</div>';

  if (bibleTab === 'ot' && !App.data.ot) {
    App.loadOT().then(function (d) { if (d) App.render(); });
  }
  return { html: html, top: top, tab: 'bible' };
});

App.actions.bibleTab = function (el) { bibleTab = el.getAttribute('data-t'); App.render(); };

function bookView(id) {
  var b = App.book(id);
  if (!b) return { html: '<div class="empty">السفر مش موجود</div>', top: '' };
  if (!b.chapters && !App.isNT(id)) {
    App.loadOT().then(function (d) { if (d) App.render(); else App.toast('مش قادر أحمّل النص'); });
  }
  var s = App.state, read = 0, tiles = '';
  for (var i = 1; i <= b.ch; i++) {
    var r = !!s.read[App.chKey(id, i)];
    if (r) read++;
    tiles += '<button class="chap-tile' + (r ? ' read' : '') + '" data-act="go" data-href="/read/' + id + '/' + i + '">' + i + '</button>';
  }
  var top = '<div class="reader-head">' +
    '<button class="icon-btn" data-act="back" aria-label="رجوع">' + App.icon('back') + '</button>' +
    '<div class="reader-title"><b>' + esc(b.short) + '</b><span>' + esc(b.name) + '</span></div>' +
    '<span class="chip ' + (read === b.ch ? 'ok' : 'gold') + '">' + App.arNum(read) + '/' + App.arNum(b.ch) + '</span>' +
    '</div>';
  var html = '<div class="hint">' + App.arNum(b.ch) + ' إصحاح' + (read ? ' · قرأت ' + App.arNum(read) : '') + '</div>' +
    '<div class="chap-grid">' + tiles + '</div>' +
    '<div class="credits">' + esc(b.name) + '</div>';
  return { html: html, top: top, tab: 'bible' };
}
})();
