/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
(function () {
  'use strict';
  var B = window.PSYCH_BANK;
  var META = B.meta || {};
  var MINUTES = META.minutes || 45;
  var SECS = B.sections.slice();
  var ORDER = {};
  SECS.forEach(function (s, i) { ORDER[s.id] = i; });
  var Q = B.questions.slice().filter(function (q) { return ORDER[q.sec] != null; })
    .sort(function (a, b) { return ORDER[a.sec] - ORDER[b.sec]; });
  var TOTAL = Q.length;
  var KEY = 'psych_try_1';

  function countOf(secId) { var n = 0; Q.forEach(function (q) { if (q.sec === secId) n++; }); return n; }
  function readyAt(n) { return Math.max(1, Math.ceil(n * 0.75)); }
  function midAt(n) { return Math.max(1, Math.ceil(n * 0.5)); }
  function verdictOf(secId, c) {
    var n = countOf(secId);
    if (!n) return 'mid';
    if (c >= readyAt(n)) return 'ready';
    if (c >= midAt(n)) return 'mid';
    return 'weak';
  }
  var VL = { ready: 'جاهز', mid: 'محتاج تحضير', weak: 'ضعيف' };
  var HINT = {
    ready: 'مستواك هنا كويس، كمّل مراجعة خفيفة ومتقلقش.',
    mid: 'أساسك موجود، وناقص تدريب على الحاجات اللي غلطت فيها.',
    weak: 'الموضوع ده محتاج مراجعة من الأول قبل الاختبار.'
  };

  var S = { idx: 0, answers: {}, flags: {}, endsAt: 0, started: false, done: false };
  var timerId = null, finishArmed = false;

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify({ answers: S.answers, flags: S.flags, endsAt: S.endsAt, idx: S.idx, started: S.started }));
    } catch (e) {}
  }
  function loadSaved() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return null;
      var o = JSON.parse(raw);
      if (!o || !o.started || !o.endsAt) return null;
      return o;
    } catch (e) { return null; }
  }
  function clearSaved() { try { localStorage.removeItem(KEY); } catch (e) {} }

  var $ = function (id) { return document.getElementById(id); };
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  var toastTimer = null;
  function toast(msg) {
    var n = $('toast');
    n.textContent = msg;
    n.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { n.classList.remove('on'); }, 3200);
  }
  function scrollTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }
  function fmtCount(n) { return String(n); }

  /* ---------------- start ---------------- */
  function renderStart() {
    $('lede').textContent = META.lede || '';
    $('fCount').textContent = fmtCount(TOTAL);
    $('fMin').textContent = fmtCount(MINUTES);
    $('fSecs').textContent = fmtCount(SECS.length);
    $('draftNote').hidden = !META.draft;

    var cards = $('secCards');
    cards.innerHTML = '';
    SECS.forEach(function (s) {
      var n = countOf(s.id);
      var c = el('div', 'card');
      c.appendChild(el('div', 'num', String(n)));
      var body = el('div', 'body');
      body.appendChild(el('h3', null, s.name));
      body.appendChild(el('p', null, s.desc || ''));
      c.appendChild(body);
      cards.appendChild(c);
    });

    var how = $('howList');
    how.innerHTML = '';
    var items = [
      '<b>' + TOTAL + ' سؤال على مؤقت واحد.</b> الموضوعات كلها جوه ' + MINUTES + ' دقيقة، وإنت اللي تقرر تاخد وقت قد إيه في كل موضوع.',
      '<b>تتنقل براحتك.</b> ارجع لأي سؤال، وعلّم اللي عايز تراجعه قبل ما تسلّم.',
      '<b>بيتصحح لوحده.</b> أول ما الوقت يخلص، الاختبار بيتسلّم ويتصحح تلقائيًا.',
      '<b>وبعدها خطة.</b> درجة لكل موضوع، تقييم، والموضوعات اللي محتاجة مذاكرة بالاسم.'
    ];
    items.forEach(function (html, i) {
      var li = el('li');
      li.appendChild(el('span', 'dot', String(i + 1)));
      var body = el('span');
      body.innerHTML = html;
      li.appendChild(body);
      how.appendChild(li);
    });

    var saved = loadSaved();
    if (saved && saved.endsAt > Date.now()) $('resume').hidden = false;
    else { $('resume').hidden = true; if (saved) clearSaved(); }
  }

  /* ---------------- exam ---------------- */
  function renderExam() {
    var q = Q[S.idx];
    var sec = SECS[ORDER[q.sec]];
    $('secChip').textContent = sec.name;
    $('qCount').textContent = 'سؤال ' + (S.idx + 1) + ' من ' + TOTAL;
    $('qText').textContent = q.q;

    var box = $('opts');
    box.innerHTML = '';
    q.opts.forEach(function (o, i) {
      var b = el('button', 'opt' + (S.answers[q.id] === i ? ' sel' : ''));
      b.type = 'button';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', S.answers[q.id] === i ? 'true' : 'false');
      b.appendChild(el('span', 'k', 'ABCD'[i]));
      b.appendChild(el('span', 't', o));
      b.addEventListener('click', function () { choose(i); });
      box.appendChild(b);
    });

    $('prevBtn').disabled = S.idx === 0;
    $('nextBtn').disabled = S.idx === TOTAL - 1;
    var fb = $('flagBtn');
    fb.classList.toggle('on', !!S.flags[q.id]);
    fb.textContent = S.flags[q.id] ? 'متعلّم للمراجعة' : 'علّم للمراجعة';
    finishArmed = false;
    $('finishBtn').textContent = 'خلاص، صحّح الاختبار';

    $('progBar').style.width = (Object.keys(S.answers).length / TOTAL * 100) + '%';
    renderDots();
  }

  function renderDots() {
    var g = $('dotgrid');
    g.innerHTML = '';
    SECS.forEach(function (sec) {
      var n = countOf(sec.id);
      if (!n) return;
      var box = el('div', 'dotsec');
      box.appendChild(el('h5', null, sec.name));
      var grid = el('div', 'dotgrid');
      Q.forEach(function (q, i) {
        if (q.sec !== sec.id) return;
        var b = el('button', null, String(i + 1));
        b.type = 'button';
        if (S.answers[q.id] != null) b.classList.add('done');
        if (S.flags[q.id]) b.classList.add('flag');
        if (i === S.idx) b.classList.add('now');
        b.setAttribute('aria-label', 'سؤال ' + (i + 1));
        b.addEventListener('click', function () { S.idx = i; save(); renderExam(); scrollTop(); });
        grid.appendChild(b);
      });
      box.appendChild(grid);
      g.appendChild(box);
    });
  }

  function choose(i) { S.answers[Q[S.idx].id] = i; save(); renderExam(); }

  function tick() {
    var left = Math.max(0, S.endsAt - Date.now());
    var s = Math.ceil(left / 1000);
    var m = Math.floor(s / 60), ss = s % 60;
    $('timerText').textContent = m + ':' + (ss < 10 ? '0' : '') + ss;
    var tm = $('timer');
    tm.classList.toggle('warn', left <= 10 * 60 * 1000 && left > 2 * 60 * 1000);
    tm.classList.toggle('crit', left <= 2 * 60 * 1000);
    if (left <= 0) { clearInterval(timerId); timerId = null; submit(true); }
  }

  /* ---------------- scoring ---------------- */
  function score() {
    var per = {}, wrong = [];
    SECS.forEach(function (s) { per[s.id] = 0; });
    Q.forEach(function (q) {
      if (S.answers[q.id] === q.a) per[q.sec]++; else wrong.push(q);
    });
    var total = 0;
    Object.keys(per).forEach(function (k) { total += per[k]; });
    return { per: per, wrong: wrong, total: total };
  }

  function submit(auto) {
    if (S.done) return;
    S.done = true;
    if (timerId) { clearInterval(timerId); timerId = null; }
    var r = score();
    clearSaved();
    $('screen-exam').hidden = true;
    $('screen-start').hidden = true;
    $('screen-result').hidden = false;
    $('timer').hidden = true;
    $('dotsBtn').hidden = true;
    $('dots').hidden = true;
    renderResult(r);
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (auto) toast('خلص الوقت، واتصحح الاختبار تلقائيًا.');
  }

  function renderResult(r) {
    var pct = TOTAL ? Math.round(r.total / TOTAL * 100) : 0;
    $('scoreVal').textContent = String(r.total);
    $('scoreOf').textContent = '/ ' + TOTAL;
    var circ = 2 * Math.PI * 56;
    $('ringFill').setAttribute('stroke-dasharray', String(circ));
    $('ringFill').setAttribute('stroke-dashoffset', String(circ));
    setTimeout(function () { $('ringFill').setAttribute('stroke-dashoffset', String(circ * (1 - (TOTAL ? r.total / TOTAL : 0)))); }, 60);

    var anyWeak = SECS.some(function (s) { return verdictOf(s.id, r.per[s.id]) === 'weak'; });
    var v = (pct >= 75 && !anyWeak) ? 'ready' : (pct >= 50 ? 'mid' : 'weak');
    var tag = $('overallTag');
    tag.className = 'vtag ' + v;
    tag.textContent = pct + '%';
    var titles = {
      ready: 'جاهز للاختبار',
      mid: 'محتاج تحضير',
      weak: 'محتاج شغل قبل الاختبار'
    };
    var texts = {
      ready: 'الموضوعات كلها في المستوى المطلوب. حافظ عليه بمراجعة سريعة قبل الاختبار.',
      mid: 'الأساس موجود، بس فيه موضوعات ناقصة مراجعة. الأيام اللي فاضلة كفاية لو ركزت على اللي تحت.',
      weak: 'النتيجة دي معناها إنك محتاج مراجعة جدية للأساسيات. ابدأ بالموضوع الأضعف ومتوزّعش مجهودك.'
    };
    $('overallTitle').textContent = titles[v];
    $('overallText').textContent = texts[v] + ' ' + r.total + ' من ' + TOTAL + '.';

    var secs = $('secResults');
    secs.innerHTML = '';
    SECS.forEach(function (s) {
      var n = countOf(s.id);
      if (!n) return;
      var c = r.per[s.id];
      var vv = verdictOf(s.id, c);
      var box = el('div', 'sec');
      var row = el('div', 'row');
      row.appendChild(el('h3', null, s.name));
      var chip = el('span', 'vtag ' + vv, VL[vv]);
      chip.style.marginInlineStart = '8px';
      row.appendChild(chip);
      row.appendChild(el('div', 'score', c + ' من ' + n));
      box.appendChild(row);
      var bar = el('div', 'pbar');
      var fill = el('i', vv);
      fill.style.width = (c / n * 100) + '%';
      bar.appendChild(fill);
      box.appendChild(bar);
      box.appendChild(el('p', 'hint', HINT[vv]));
      secs.appendChild(box);
    });

    var adv = $('adviceList');
    adv.innerHTML = '';
    var bad = SECS.filter(function (s) { return r.per[s.id] < countOf(s.id) && countOf(s.id) > 0; })
      .map(function (s) { return { s: s, wrong: countOf(s.id) - r.per[s.id] }; })
      .sort(function (a, b) { return (b.wrong / countOf(b.s.id)) - (a.wrong / countOf(a.s.id)); });
    if (!bad.length) {
      adv.appendChild(el('li', null, 'مفيش حاجة تتظبط من المحاولة دي. أعيده تاني بعد كام يوم عشان تفضل جاهز.'));
    } else {
      bad.forEach(function (item) {
        var li = el('li');
        li.appendChild(el('b', null, item.s.name));
        li.appendChild(document.createTextNode(' — ' + item.wrong + ' غلط. '));
        li.appendChild(document.createTextNode(item.s.tip || ''));
        adv.appendChild(li);
      });
    }

    var rv = $('reviewList');
    rv.innerHTML = '';
    if (!r.wrong.length) {
      rv.appendChild(el('p', null, 'مفيش ولا غلطة. تمام.'));
    } else {
      var head = el('p', null, r.wrong.length + ' غلط و' + (TOTAL - r.wrong.length) + ' صح. اضغط على أي سؤال تشوف التصحيح.');
      head.style.color = 'var(--mut)';
      head.style.fontSize = '14px';
      head.style.margin = '0 0 4px';
      rv.appendChild(head);
      r.wrong.forEach(function (q) {
        var d = el('details');
        var sm = el('summary');
        sm.appendChild(el('span', 'x', '×'));
        sm.appendChild(el('span', null, q.q));
        d.appendChild(sm);
        var body = el('div', 'body');
        var mine = S.answers[q.id];
        var p1 = el('p');
        p1.innerHTML = '<b>إجابتك:</b> <span class="mine">' + (mine == null ? 'سيبته فاضي' : esc(q.opts[mine])) + '</span>';
        var p2 = el('p');
        p2.innerHTML = '<b>الصح:</b> <span class="good">' + esc(q.opts[q.a]) + '</span>';
        var p3 = el('p', 'why', 'ليه: ' + (q.exp || ''));
        body.appendChild(p1); body.appendChild(p2); body.appendChild(p3);
        d.appendChild(body);
        rv.appendChild(d);
      });
    }
  }

  /* ---------------- flow ---------------- */
  function show(screen) {
    ['screen-start', 'screen-exam', 'screen-result'].forEach(function (id) { $(id).hidden = (id !== screen); });
  }
  function beginExam(resume) {
    if (!resume) {
      S = { idx: 0, answers: {}, flags: {}, endsAt: Date.now() + MINUTES * 60000, started: true, done: false };
      save();
    }
    $('timer').hidden = false;
    $('dotsBtn').hidden = false;
    show('screen-exam');
    renderExam();
    if (timerId) clearInterval(timerId);
    tick();
    timerId = setInterval(tick, 500);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function init() {
    if (!TOTAL) {
      $('startBtn').disabled = true;
      $('startBtn').textContent = 'مفيش أسئلة في البنك لحد دلوقتي';
      return;
    }
    renderStart();
    $('startBtn').addEventListener('click', function () { beginExam(false); });
    $('resumeBtn').addEventListener('click', function () {
      var o = loadSaved();
      if (!o || o.endsAt <= Date.now()) { beginExam(false); return; }
      S.answers = o.answers || {}; S.flags = o.flags || {};
      S.endsAt = o.endsAt; S.idx = o.idx || 0; S.started = true; S.done = false;
      beginExam(true);
    });
    $('discardBtn').addEventListener('click', function () { clearSaved(); $('resume').hidden = true; beginExam(false); });
    $('prevBtn').addEventListener('click', function () { if (S.idx > 0) { S.idx--; save(); renderExam(); scrollTop(); } });
    $('nextBtn').addEventListener('click', function () { if (S.idx < TOTAL - 1) { S.idx++; save(); renderExam(); scrollTop(); } });
    $('flagBtn').addEventListener('click', function () {
      var id = Q[S.idx].id;
      if (S.flags[id]) delete S.flags[id]; else S.flags[id] = 1;
      save(); renderExam();
    });
    $('dotsBtn').addEventListener('click', function () {
      var d = $('dots');
      d.hidden = !d.hidden;
      $('dotsBtn').setAttribute('aria-expanded', d.hidden ? 'false' : 'true');
      if (!d.hidden) renderDots();
    });
    $('finishBtn').addEventListener('click', function () {
      var left = TOTAL - Object.keys(S.answers).length;
      if (!finishArmed) {
        finishArmed = true;
        $('finishBtn').textContent = left ? ('في ' + left + ' سؤال من غير إجابة. اضغط تاني عشان تصحّح.') : 'متأكد؟ اضغط تاني عشان تصحّح.';
        return;
      }
      submit(false);
    });
    $('retryBtn').addEventListener('click', function () {
      S = { idx: 0, answers: {}, flags: {}, endsAt: 0, started: false, done: false };
      clearSaved();
      $('timer').hidden = true; $('dotsBtn').hidden = true; $('dots').hidden = true;
      show('screen-start'); renderStart();
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
    document.addEventListener('keydown', function (e) {
      if ($('screen-exam').hidden) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      var k = e.key.toLowerCase();
      if (k >= '1' && k <= '4') { choose(parseInt(k, 10) - 1); e.preventDefault(); return; }
      if (k === 'a' || k === 'b' || k === 'c' || k === 'd') { choose('abcd'.indexOf(k)); e.preventDefault(); return; }
      if (e.key === 'ArrowRight') { if (S.idx > 0) { S.idx--; save(); renderExam(); scrollTop(); } e.preventDefault(); return; }
      if (e.key === 'ArrowLeft') { if (S.idx < TOTAL - 1) { S.idx++; save(); renderExam(); scrollTop(); } e.preventDefault(); return; }
      if (k === 'f') { $('flagBtn').click(); e.preventDefault(); }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
