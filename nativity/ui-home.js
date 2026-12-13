/* كلمة — home + star */
(function () {
'use strict';
var App = window.App, $ = App.$, esc = App.esc;

/* ---------- star ---------- */
function polar(r, deg) {
  var a = (deg - 90) * Math.PI / 180;
  return [200 + r * Math.cos(a), 200 + r * Math.sin(a)];
}
App.starSVG = function (opt) {
  var total = opt.total || 43, sched = opt.sched || [], read = opt.read || {};
  var todayKey = App.todayKey(), pop = opt.pop;
  var rays = '', lit = 0, todayIdx = -1;
  for (var i = 0; i < total; i++) {
    var ang = i * 360 / total;
    var L = 122 + 42 * Math.abs(Math.sin(i * 2.399 + 0.7));
    var w = (360 / total) * 0.42;
    var p0 = polar(34, ang - w), p1 = polar(34, ang + w), tip = polar(L, ang);
    var day = sched[i];
    var on = false, isToday = false;
    if (day) {
      on = day.chapters.length > 0 && day.chapters.every(function (k) { return read[k]; });
      isToday = day.date === todayKey;
      if (isToday) todayIdx = i;
    }
    if (on) lit++;
    var cls = 'ray ' + (on ? 'on' : 'off') + (isToday && !on ? ' today' : '') + (pop === i ? ' pop' : '');
    var br = (0.9 + ((i * 37) % 19) / 100).toFixed(2);
    rays += '<g class="' + cls + '" style="transform-origin:200px 200px;--b:' + br + '"><path d="M' +
      p0[0].toFixed(1) + ' ' + p0[1].toFixed(1) + ' L' + tip[0].toFixed(1) + ' ' + tip[1].toFixed(1) + ' L' +
      p1[0].toFixed(1) + ' ' + p1[1].toFixed(1) + 'Z"/></g>';
  }
  var pct = total ? lit / total : 0;
  var coreR = 26 + 6 * pct;
  var corePts = [];
  for (var k = 0; k < 16; k++) {
    var r = (k % 2 === 0) ? coreR : coreR * 0.42;
    var pt = polar(r, k * 22.5);
    corePts.push(pt[0].toFixed(1) + ' ' + pt[1].toFixed(1));
  }
  return '<div class="star-wrap">' +
    '<div class="star-halo" style="opacity:' + (0.25 + pct * 0.75) + ';transform:scale(' + (0.85 + pct * 0.3) + ')"></div>' +
    '<svg class="star-svg" viewBox="0 0 400 400" role="img" aria-label="نجمة التقدم: ' + lit + ' من ' + total + ' يوم">' +
    '<defs>' +
    '<radialGradient id="rayGrad" cx="50%" cy="50%" r="62%"><stop offset="0%" stop-color="#fff4d8"/><stop offset="45%" stop-color="#f2cf8f"/><stop offset="100%" stop-color="#c89542"/></radialGradient>' +
    '<radialGradient id="coreGrad" cx="50%" cy="42%" r="60%"><stop offset="0%" stop-color="#fff7e2"/><stop offset="60%" stop-color="#f0c884"/><stop offset="100%" stop-color="#b8832f"/></radialGradient>' +
    '<filter id="rayGlow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
    '<filter id="coreGlow" x="-70%" y="-70%" width="240%" height="240%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
    '</defs>' +
    '<g class="star-rotor">' + rays + '</g>' +
    '<circle class="star-core-ring" cx="200" cy="200" r="' + (coreR + 14) + '"/>' +
    '<polygon class="star-core" points="' + corePts.join(' ') + '"/>' +
    '</svg>' +
    '<div class="star-burst' + (opt.burst ? ' go' : '') + '">' +
      '<div class="ring r1"></div><div class="ring r2"></div><div class="ring r3"></div>' +
      (function () {
        var s = '';
        for (var j = 0; j < 18; j++) {
          var a2 = j * 20 * Math.PI / 180, d = 90 + (j % 3) * 40;
          s += '<i class="spark" style="--dx:' + (Math.cos(a2) * d).toFixed(0) + 'px;--dy:' + (Math.sin(a2) * d).toFixed(0) + 'px;animation-delay:' + (j * 0.03).toFixed(2) + 's"></i>';
        }
        return s;
      })() +
    '</div>' +
  '</div>';
};

/* ---------- verse of the day ---------- */
var DAY_VERSES = [
  ['ISA',9,2],
  ['ISA',40,3],
  ['PSA',27,1],
  ['JHN',1,5],
  ['ISA',60,1],
  ['PSA',130,5],
  ['LAM',3,25],
  ['ISA',26,3],
  ['PSA',62,1],
  ['MIC',7,7],
  ['ISA',30,15],
  ['PSA',33,20],
  ['ISA',25,9],
  ['HAB',2,3],
  ['PSA',40,1],
  ['ISA',55,6],
  ['JOL',2,12],
  ['PSA',51,10],
  ['ISA',1,18],
  ['EZK',36,26],
  ['PSA',34,18],
  ['ISA',61,1],
  ['PSA',147,3],
  ['MAT',5,4],
  ['ISA',35,5],
  ['PSA',119,105],
  ['JHN',8,12],
  ['ISA',42,16],
  ['PSA',43,3],
  ['ISA',49,6],
  ['MIC',5,2],
  ['ISA',7,14],
  ['ISA',11,1],
  ['JER',23,5],
  ['ISA',9,6],
  ['LUK',1,37],
  ['LUK',1,78],
  ['MAT',1,21],
  ['LUK',2,10],
  ['LUK',2,11],
  ['LUK',2,12],
  ['LUK',2,14],
  ['JHN',1,14]
];
App.DAY_VERSES = DAY_VERSES;
App.verseOfDay = function () {
  var idx = App.dayIndex(App.todayKey());
  var dayNo = idx >= 0 ? idx : null;
  var pick = dayNo !== null ? DAY_VERSES[dayNo] : DAY_VERSES[(new Date().getDate() + new Date().getMonth() * 31) % DAY_VERSES.length];
  if (!pick) pick = DAY_VERSES[0];
  var verses = App.chapterText(pick[0], pick[1]) || [];
  var text = verses[pick[2] - 1] || (window.DAY_VERSE_TEXT || {})[pick[0] + ':' + pick[1] + ':' + pick[2]] || '';
  var dayLabel = dayNo !== null ? ('يوم ' + (dayNo + 1) + ' من الصوم') : '';
  return {
    b: pick[0], c: pick[1], v: pick[2], text: text, dayNo: dayNo, dayLabel: dayLabel,
    ref: (App.book(pick[0]) || { short: pick[0] }).short + ' ' + pick[1] + ':' + pick[2]
  };
};

/* ---------- share image ---------- */
App.makeShareCanvas = function (opt) {
  var W = 1080, H = 1350;
  var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  var x = cv.getContext('2d');
  var dark = opt.dark !== false;
  var g = x.createLinearGradient(0, 0, W, H);
  if (dark) { g.addColorStop(0, '#0a1020'); g.addColorStop(.55, '#101a30'); g.addColorStop(1, '#0a0f1c'); }
  else { g.addColorStop(0, '#faf6ec'); g.addColorStop(1, '#f0e7d4'); }
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  var halo = x.createRadialGradient(W / 2, H * 0.28, 20, W / 2, H * 0.28, W * 0.85);
  halo.addColorStop(0, dark ? 'rgba(232,189,122,.22)' : 'rgba(190,145,70,.18)');
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = halo; x.fillRect(0, 0, W, H);
  var gold = dark ? '#e8bd7a' : '#8f6120';
  var ink = dark ? '#f5f0e4' : '#1b2130';
  var muted = dark ? 'rgba(245,240,228,.62)' : 'rgba(27,33,48,.6)';

  function wrap(text, maxW, font, lineH, maxLines) {
    x.font = font;
    var words = text.split(' '), lines = [], cur = '';
    for (var i = 0; i < words.length; i++) {
      var t = cur ? cur + ' ' + words[i] : words[i];
      if (x.measureText(t).width > maxW && cur) { lines.push(cur); cur = words[i]; }
      else cur = t;
    }
    if (cur) lines.push(cur);
    if (maxLines && lines.length > maxLines) { lines = lines.slice(0, maxLines); lines[maxLines - 1] += ' …'; }
    return lines;
  }
  function star(cx, cy, R, rays, lit, total) {
    for (var i = 0; i < total; i++) {
      var a = i * 2 * Math.PI / total - Math.PI / 2;
      var L = R * (0.66 + 0.34 * Math.abs(Math.sin(i * 2.399 + 0.7)));
      var w = (2 * Math.PI / total) * 0.62;
      x.beginPath();
      x.moveTo(cx + Math.cos(a - w) * R * 0.2, cy + Math.sin(a - w) * R * 0.2);
      x.lineTo(cx + Math.cos(a) * L, cy + Math.sin(a) * L);
      x.lineTo(cx + Math.cos(a + w) * R * 0.2, cy + Math.sin(a + w) * R * 0.2);
      x.closePath();
      x.fillStyle = i < lit ? gold : (dark ? 'rgba(232,189,122,.10)' : 'rgba(143,97,32,.10)');
      x.fill();
    }
    /* soft glow behind the core so the wedges blend */
    var gg = x.createRadialGradient(cx, cy, R * 0.02, cx, cy, R * 0.34);
    gg.addColorStop(0, dark ? 'rgba(250,225,180,.55)' : 'rgba(200,150,70,.45)');
    gg.addColorStop(1, 'rgba(232,189,122,0)');
    x.fillStyle = gg;
    x.beginPath(); x.arc(cx, cy, R * 0.34, 0, Math.PI * 2); x.fill();
    /* core: 8-point star, same as the app */
    x.beginPath();
    for (var k = 0; k < 16; k++) {
      var rr = (k % 2 === 0) ? R * 0.23 : R * 0.095;
      var ang = k * Math.PI / 8 - Math.PI / 2;
      var px = cx + Math.cos(ang) * rr, py = cy + Math.sin(ang) * rr;
      if (k === 0) x.moveTo(px, py); else x.lineTo(px, py);
    }
    x.closePath();
    var cg = x.createRadialGradient(cx, cy - R * 0.04, 2, cx, cy, R * 0.24);
    cg.addColorStop(0, '#fff7e2'); cg.addColorStop(.6, '#f0c884'); cg.addColorStop(1, '#b8832f');
    x.fillStyle = cg; x.fill();
  }
  if (opt.kind === 'star') {
    star(W / 2, H * 0.4, 330, 43, opt.lit || 0, opt.total || 43);
    x.textAlign = 'center';
    x.fillStyle = ink; x.font = '700 92px Amiri, serif';
    x.fillText('خلصت العهد الجديد', W / 2, H * 0.76);
    x.fillStyle = gold; x.font = '600 46px Plex, sans-serif';
    x.fillText(opt.sub || '', W / 2, H * 0.83);
    x.fillStyle = muted; x.font = '400 34px Plex, sans-serif';
    x.fillText('خطة صوم الميلاد · ' + (opt.days || 43) + ' يوم', W / 2, H * 0.88);
  } else if (opt.kind === 'progress') {
    x.textAlign = 'center';
    x.fillStyle = gold; x.font = '700 120px Amiri, serif';
    x.fillText(String(opt.pct || 0) + '٪', W / 2, H * 0.24);
    star(W / 2, H * 0.52, 260, 43, opt.lit || 0, 43);
    x.fillStyle = ink; x.font = '700 66px Amiri, serif';
    x.fillText(opt.title || 'خطتي', W / 2, H * 0.78);
    x.fillStyle = muted; x.font = '400 36px Plex, sans-serif';
    x.fillText(opt.sub || '', W / 2, H * 0.84);
  } else {
    var lines = wrap(opt.text || '', W - 220, '400 62px Amiri, serif', 96, 9);
    x.textAlign = 'center';
    var startY = H * 0.5 - (lines.length * 96) / 2;
    x.fillStyle = ink; x.font = '400 62px Amiri, serif';
    lines.forEach(function (ln, i) { x.fillText(ln, W / 2, startY + i * 96); });
    x.fillStyle = gold; x.font = '600 40px Plex, sans-serif';
    x.fillText(opt.ref || '', W / 2, startY + lines.length * 96 + 46);
  }
  x.textAlign = 'center';
  x.fillStyle = gold; x.font = '700 40px Amiri, serif';
  x.fillText('نجمة الميلاد', W / 2, H - 96);
  x.fillStyle = muted; x.font = '400 26px Plex, sans-serif';
  x.fillText('الكتاب المقدس · ترجمة فان دايك', W / 2, H - 56);
  return cv;
};

/* ---------- home view ---------- */
App.route('home', function () {
  var s = App.state, sched = s.plan.sched || [];
  var todayKey = App.todayKey();
  var idx = App.dayIndex(todayKey);
  var portion = App.todayPortion();
  var left = App.todayPortionLeft();
  var pp = App.planProgress();
  var delta = App.planDelta();
  var doneDays = sched.filter(function (d) { return d.chapters.length && d.chapters.every(function (k) { return s.read[k]; }); }).length;
  var total = sched.length || 43;
  var allDone = pp.total > 0 && pp.done >= pp.total;
  var finished = idx < 0 && todayKey > (sched[sched.length - 1] ? sched[sched.length - 1].date : '');
  var pop = App.justDoneDay;
  App.justDoneDay = null;
  var vod = App.verseOfDay();
  var st = App.streak();

  var started = pp.done > 0;
  var lastDate = sched[sched.length - 1] ? sched[sched.length - 1].date : todayKey;
  var dayLabel = allDone ? 'خلصت الخطة كاملة'
    : idx >= 0 ? ('اليوم <em>' + (idx + 1) + '</em> من ' + total)
    : (todayKey > lastDate ? 'الخطة خلصت' : 'لسه ما بدأتش');
  var leftInPlan = Math.max(0, pp.total - pp.done);
  var daysLeftPlan = Math.max(0, App.diffDays(new Date(), App.parseKey(lastDate)) + 1);
  var statusChip = delta > 0
    ? '<span class="chip ok">متقدم ' + App.arNum(delta) + ' إصحاح</span>'
    : delta === 0
      ? '<span class="chip gold">إنت في الخطة</span>'
      : '<button class="chip gold" data-act="catchup">معاك ' + App.arNum(Math.abs(delta)) + ' من اللي فاتوا · وزّعهم</button>';
  var streakNow = App.streak();
  var starMeta = 'خلصت <b>' + App.arNum(doneDays) + '</b> يوم · فاضل <b>' + App.arNum(leftInPlan) + '</b> إصحاح' +
    (daysLeftPlan > 0 && !allDone ? ' · ' + App.arNum(daysLeftPlan) + ' يوم للصوم' : '') +
    (streakNow > 1 ? ' · <b class="streak-inline">سلسلة ' + streakNow + ' يوم</b>' : '');

  var top = '<div class="brand">' +
    '<span class="brand-mark">' + App.iconFill('star') + '</span>' +
    '<div><div class="brand-word">نجمة الميلاد</div><div class="brand-sub">الكتاب المقدس</div></div>' +
    '<div class="grow"></div>' +
    '<button class="icon-btn" data-act="go" data-href="/settings" aria-label="الإعدادات">' + App.icon('gear') + '</button>' +
    '</div>';

  var html = '<div class="hero">' +
    App.starSVG({ total: total, sched: sched, read: s.read, burst: allDone && !s.settings.burstSeen, pop: pop }) +
    '<div class="star-caption">' +
      '<div class="star-day">' + dayLabel + '</div>' +
      '<div class="star-meta">' + starMeta + '</div>' +
      '<div class="chip-row" style="justify-content:center;margin-top:8px">' + statusChip + '</div>' +
    '</div>' +
    '</div>';

  /* today's portion */
  if (portion.length) {
    var chips = portion.map(function (k) {
      var p = App.parseCh(k), r = !!s.read[k];
      return '<button class="chap-chip' + (r ? ' done' : '') + '" data-act="open" data-b="' + p.b + '" data-c="' + p.c + '">' +
        (App.book(p.b) || { short: p.b }).short + ' ' + p.c + (r ? ' ✓' : '') + '</button>';
    }).join('');
    var firstUnread = portion.filter(function (k) { return !s.read[k]; })[0] || portion[0];
    var fp = App.parseCh(firstUnread);
    html += '<div class="card glow portion">' +
      '<div class="portion-head"><span class="portion-title">قراية النهاردة</span>' +
        (left ? '<span class="chip gold">فاضلك ' + App.arNum(left) + '</span>' : '<span class="chip ok">خلصتها ✓</span>') + '</div>' +
      '<div class="portion-range">' + esc(App.rangeLabel(portion)) + '</div>' +
      '<div class="chap-chips">' + chips + '</div>' +
      (left
        ? '<div class="portion-actions"><button class="btn btn-primary" data-act="open" data-b="' + fp.b + '" data-c="' + fp.c + '">' +
            App.icon('book') + ' اقرأ دلوقتي</button>' +
            '<button class="btn btn-ghost" data-act="markToday">' + App.icon('check') + ' خلصت قراية اليوم</button></div>' +
          '<button class="btn btn-ghost btn-sm btn-block" style="margin-top:10px" data-act="summary">' + App.icon('note') + ' ملخص القراءة</button>'
        : '<div class="portion-actions" style="flex-direction:column;gap:8px">' +
            '<div class="done-today">' + App.icon('check') + ' خلصت قراية النهاردة</div>' +

          '</div>') +
    '</div>';
  } else if (finished) {
    html += '<div class="card glow portion" style="text-align:center">' +
      '<div class="portion-title">خطة صوم الميلاد</div>' +
      '<div class="portion-range" style="margin-bottom:6px">خلصت الـ' + total + ' يوم</div>' +
      '<p class="hint">' + (allDone ? 'قرأت العهد الجديد كله. نجمة الصوم كاملة.' : 'الخطة خلصت — ' + pp.done + ' من ' + pp.total + ' إصحاح. تقدر تبدأ خطة جديدة من صفحة الخطة.') + '</p>' +
      '<div class="portion-actions" style="margin-top:14px">' +

        '<button class="btn btn-ghost" data-act="go" data-href="/plan">الخطة</button></div>' +
    '</div>';
  }

  /* install */
  if (!s.settings.installDismissed && !App.standalone()) {
    html += '<div class="card install-card" style="margin-top:14px">' +
      '<div class="install-icon">' + App.icon('install') + '</div>' +
      '<div class="grow"><h3>ثبّت التطبيق</h3><p>يشتغل من غير إنترنت ويبعتلك تنبيه القراية.</p></div>' +
      '<button class="btn btn-primary btn-sm" data-act="install">تثبيت</button>' +
      '</div>';
  }

  /* push prompt: only after he has marked something */
  if (App.pushSupported && App.pushSupported() && !App.pushOn() && !s.settings.pushPromptDone && App.readCount() > 0) {
    html += '<div class="card install-card" style="margin-top:14px">' +
      '<div class="install-icon">' + App.icon('bell') + '</div>' +
      '<div class="grow"><h3>خلّينا نفكّرك</h3><p>شعار اليوم وتنبيه القراية في الوقت اللي تختاره — بيوصلوك حتى والتطبيق مقفول.</p></div>' +
      '<button class="btn btn-primary btn-sm" data-act="togglePush">فعّل</button>' +
      '<button class="btn btn-ghost btn-sm" data-act="pushLater" aria-label="مش دلوقتي">بعدين</button>' +
      '</div>';
  }

  /* verse of the day */
  if (!vod.text) {
    html += '<div class="card verse-card"><div class="portion-head"><span class="portion-title">شعار اليوم</span></div>' +
      '<div class="verse-text" style="opacity:.35">…</div><div class="hint">بنجهّز النص</div></div>';
  } else {
  html += '<div class="card verse-card">' +
    '<div class="portion-head"><span class="portion-title">شعار اليوم</span><span class="verse-ref">' + esc(vod.ref) + (vod.dayLabel ? ' · ' + vod.dayLabel : '') + '</span></div>' +
    '<div class="verse-text">' + esc(vod.text) + '</div>' +
    '<div class="verse-actions">' +
      '<button class="btn btn-primary" data-act="open" data-b="' + vod.b + '" data-c="' + vod.c + '" data-v="' + vod.v + '">' + App.icon('book') + ' اقرأ</button>' +
      '<button class="btn btn-ghost" data-act="shareVerse" data-b="' + vod.b + '" data-c="' + vod.c + '" data-v="' + vod.v + '">' + App.icon('share') + ' شارك</button>' +

    '</div></div>';
  }

  /* stats */
  html += '<div class="stat-grid" style="margin-top:14px">' +
    '<div class="stat"><b>' + st + '</b><span>يوم متواصل</span></div>' +
    '<div class="stat"><b>' + (App.bestStreak ? App.bestStreak() : st) + '</b><span>أطول سلسلة</span></div>' +
    '<div class="stat"><b>' + App.readCount() + '</b><span>إصحاح مقروء</span></div>' +
    '<div class="stat"><b>' + App.booksDone() + '</b><span>سفر كامل</span></div>' +
    '</div>';


  /* reminder */
  var rem = s.settings;
  html += '<div class="card" style="margin-top:14px">' +
    '<div class="row" style="background:none;border:0;padding:0">' +
      '<div class="install-icon">' + App.icon('bell') + '</div>' +
      '<div class="grow"><div class="t">تنبيه القراية</div><div class="s">' +
        (rem.reminderOn ? 'كل يوم ' + App.fmtTime(rem.reminderAt) + ' · ' + (left ? 'فاضلك ' + App.arNum(left) + ' إصحاح' : 'هيفكرك لو لسه ما قرأتش') : 'شغّله عشان ما تنساش') +
      '</div></div>' +
      '<button class="switch' + (rem.reminderOn ? ' on' : '') + '" data-act="toggleReminder" aria-label="تشغيل التنبيه" role="switch" aria-checked="' + (!!rem.reminderOn) + '"></button>' +
    '</div>' +
    (rem.reminderOn ? '<div class="hint" style="margin-top:10px">ميعاد التنبيه: <b style="color:var(--ink-2)">' + App.fmtTime(rem.reminderAt) + '</b> · <button data-act="go" data-href="/settings" style="color:var(--gold)">غيّره</button></div>' : '') +
    '</div>';

  html += '<div class="credits">الكتاب المقدس — ترجمة فان دايك (ملك عام) · نسخة ' + App.VERSION + '<br>' +
    'إعداد Remoon Esam<br><span style="opacity:.7">© 2026 Remoon Esam. All rights reserved.</span>' + '<p class="visits" hidden style="margin-top:10px;font-size:12.5px;opacity:.72">زوار الموقع: <b id="pvnum"></b></p>' + '</div>';

  return {
    html: html, top: top, tab: 'home',
    after: function () {
      if (allDone && !s.settings.burstSeen) {
        s.settings.burstSeen = true;
        setTimeout(function () { App.save(); }, 3200);
      }
    }
  };
});

App.actions.open = function (el) {
  var b = el.getAttribute('data-b'), c = el.getAttribute('data-c'), v = el.getAttribute('data-v');
  App.go('/read/' + b + '/' + c + (v ? '?v=' + v : ''));
};
App.actions.markToday = function () {
  var portion = App.todayPortion();
  var n = App.markRead(portion);
  App.justDoneDay = App.dayIndex(App.todayKey());
  App.toast(n ? 'تمام! اتسجل ' + n + ' إصحاح النهاردة' : 'كله متسجل خلاص');
  App.render();
  setTimeout(function () {
    var wrap = $('.star-burst');
    if (wrap) { wrap.classList.add('go'); }
  }, 60);
};
App.actions.toggleReminder = function (el) {
  var s = App.state.settings;
  s.reminderOn = !s.reminderOn;
  App.save();
  if (s.reminderOn) App.askNotify().then(function (ok) { if (!ok) App.toast('الإشعارات مقفولة من إعدادات المتصفح'); });
  App.render();
};
App.SUMMARY_URL = 'https://kalima-summary.khedma-app.workers.dev/summary';
App.dayText = function (chapters) {
  var out = [];
  chapters.forEach(function (k) {
    var p = App.parseCh(k), verses = App.chapterText(p.b, p.c) || [];
    if (verses.length) out.push((App.book(p.b) || { short: p.b }).short + ' ' + p.c + '\n' + verses.join(' '));
  });
  return out.join('\n\n');
};
App.actions.summary = function (el) {
  var dateKey = (el && el.getAttribute('data-d')) || App.todayKey();
  var day = null, sched = App.state.plan.sched || [];
  for (var i = 0; i < sched.length; i++) if (sched[i].date === dateKey) day = sched[i];
  var chapters = day ? day.chapters : App.todayPortion();
  if (!chapters.length) { App.toast('مفيش قراية لهذا اليوم'); return; }
  var ref = App.rangeLabel(chapters);
  var cached = App.state.summaries[dateKey];
  function show(text, isCached, err) {
    App.sheet('<h3>ملخص القراءة</h3><p class="hint">' + esc(ref) + '</p>' +
      (text ? '<div class="about-text" style="font-size:14.5px;line-height:1.95">' + esc(text) + '</div>'
            : '<div class="hint">' + (err === 'offline' ? 'محتاج نت عشان نعمل الملخص — القراية نفسها شغالة بدون نت.' : 'مش قادر أعمل الملخص دلوقتي. جرّب تاني بعد شوية.') + '</div>') +
      '<p class="hint" style="margin-top:14px;opacity:.8">ملخص آلي للنص، مش تفسير ولا تعليم — للنص الكامل افتح القراية.</p>' +
      '<div class="sheet-actions" style="margin-top:12px">' +
        (text ? '<button class="row" data-act="shareSummary" data-t="' + esc(text) + '" data-r="' + esc(ref) + '"><div class="num">' + App.icon('share') + '</div><div class="grow"><div class="t">شارك الملخص</div></div></button>' : '') +
        (!text ? '<button class="row" data-act="summary" data-d="' + dateKey + '"><div class="num">' + App.icon('refresh') + '</div><div class="grow"><div class="t">جرّب تاني</div></div></button>' : '') +
        '<button class="row" data-act="go" data-href="/read/' + App.parseCh(chapters[0]).b + '/' + App.parseCh(chapters[0]).c + '"><div class="num">' + App.icon('book') + '</div><div class="grow"><div class="t">افتح القراية</div></div></button>' +
      '</div>');
  }
  if (cached && cached.text) { show(cached.text, true); return; }
  show(null);
  if (!navigator.onLine) { show(null, false, 'offline'); return; }
  var body = { key: dateKey, ref: ref, text: App.dayText(chapters) };
  fetch(App.SUMMARY_URL, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
    .then(function (r) { return r.json(); })
    .then(function (d) {
      if (d && d.ok && d.summary) {
        App.state.summaries[dateKey] = { text: d.summary, ref: ref, ts: new Date().toISOString() };
        App.save();
        show(d.summary, false);
      } else { show(null, false, d && d.error); }
    })
    .catch(function () { show(null, false, 'offline'); });
};
App.actions.shareSummary = function (el) {
  var t = el.getAttribute('data-t'), r = el.getAttribute('data-r');
  var cv = App.makeShareCanvas({ kind: 'verse', text: t, ref: r, dark: App.state.settings.theme !== 'light' });
  App.shareCanvas(cv, 'najmet-el-milad-summary.png', r);
};
App.actions.shareStar = function () {
  App.state.stats.shares++;
  var cv = App.makeShareCanvas({ kind: 'star', lit: App.state.plan.sched.length, total: App.state.plan.sched.length, days: App.state.plan.sched.length, sub: App.readCount() + ' إصحاح · ' + App.daysRead() + ' يوم', dark: App.state.settings.theme !== 'light' });
  App.shareCanvas(cv, 'kalima-star.png', 'خلصت خطة صوم الميلاد على «نجمة الميلاد»').then(function () { App.toast('جاهزة للمشاركة'); });
};
App.actions.shareProgress = function () {
  var pp = App.planProgress();
  var cv = App.makeShareCanvas({ kind: 'progress', lit: App.state.plan.sched.filter(function (d) { return d.chapters.every(function (k) { return App.state.read[k]; }); }).length, pct: Math.round(pp.pct * 100), title: 'خطتي في صوم الميلاد', sub: pp.done + ' من ' + pp.total + ' إصحاح · ' + App.streak() + ' يوم متواصل', dark: App.state.settings.theme !== 'light' });
  App.shareCanvas(cv, 'kalima-progress.png', 'تقدمي في خطة صوم الميلاد').then(function () { App.toast('جاهزة للمشاركة'); });
};
App.actions.shareVerse = function (el) {
  var b = el.getAttribute('data-b'), c = el.getAttribute('data-c'), v = el.getAttribute('data-v');
  var arr = App.chapterText(b, c) || [];
  var text = arr[v - 1] || '';
  var ref = (App.book(b) || { short: b }).short + ' ' + c + ':' + v;
  var cv = App.makeShareCanvas({ kind: 'verse', text: text, ref: ref, dark: App.state.settings.theme !== 'light' });
  App.shareCanvas(cv, 'kalima-verse.png', ref).then(function () { App.state.stats.shares++; App.save(); });
};
})();
