/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
(function () {
  'use strict';
  var B = window.PSYCH_BANK;
  var SUM = window.PSYCH_SUMMARY || {};
  var META = B.meta || {};
  var MINUTES = META.minutes || 45;
  var SECS = B.sections.slice();
  var ORDER = {};
  SECS.forEach(function (s, i) { ORDER[s.id] = i; });
  var Q = B.questions.slice().filter(function (q) { return ORDER[q.sec] != null; })
    .sort(function (a, b) { return ORDER[a.sec] - ORDER[b.sec]; });
  var TOTAL = Q.length;
  var KEY = 'psych_try_2';
  var LKEY = 'psych_last_1';

  function countOf(id) { var n = 0; Q.forEach(function (q) { if (q.sec === id) n++; }); return n; }
  function readyAt(n) { return Math.max(1, Math.ceil(n * 0.75)); }
  function midAt(n) { return Math.max(1, Math.ceil(n * 0.5)); }
  function verdictOf(id, c) {
    var n = countOf(id);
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
  var timerId = null, finishArmed = false, summaryFrom = 'start';

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify({ answers: S.answers, flags: S.flags, endsAt: S.endsAt, idx: S.idx, started: S.started })); } catch (e) {}
  }
  function loadSaved() {
    try {
      var o = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!o || !o.started || !o.endsAt) return null;
      return o;
    } catch (e) { return null; }
  }
  function clearSaved() { try { localStorage.removeItem(KEY); } catch (e) {} }

  function loadLast() {
    try {
      var o = JSON.parse(localStorage.getItem(LKEY) || 'null');
      if (!o || !o.answers || !o.ts) return null;
      return o;
    } catch (e) { return null; }
  }
  function saveLast() {
    try { localStorage.setItem(LKEY, JSON.stringify({ ts: Date.now(), answers: S.answers, flags: S.flags })); } catch (e) {}
  }
  function clearLast() { try { localStorage.removeItem(LKEY); } catch (e) {} }
  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  function fmtDate(ts) {
    var d = new Date(ts);
    return d.getDate() + ' ' + MONTHS[d.getMonth()];
  }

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
    n.textContent = msg; n.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { n.classList.remove('on'); }, 3200);
  }
  function scrollTop(smooth) { window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' }); }

  /* ---------------- start ---------------- */
  function renderStart() {
    $('lede').textContent = META.lede || '';
    $('fCount').textContent = String(TOTAL);
    $('fCountL').textContent = (TOTAL >= 3 && TOTAL <= 10) ? 'أسئلة' : 'سؤال';
    $('fMin').textContent = String(MINUTES);
    $('fSecs').textContent = String(SECS.length);

    var cards = $('secCards');
    cards.innerHTML = '';
    SECS.forEach(function (s) {
      var c = el('div', 'card');
      c.appendChild(el('div', 'num', String(countOf(s.id))));
      var body = el('div', 'body');
      body.appendChild(el('h3', null, s.name));
      body.appendChild(el('p', null, s.desc || ''));
      c.appendChild(body);
      cards.appendChild(c);
    });

    var how = $('howList');
    how.innerHTML = '';
    [
      '<b>' + TOTAL + ' سؤال على مؤقت واحد.</b> الموضوعات كلها جوه ' + MINUTES + ' دقيقة، وإنت اللي تقرر تاخد وقت قد إيه في كل موضوع.',
      '<b>تتنقل براحتك.</b> ارجع لأي سؤال، وعلّم اللي عايز تراجعه، وشوف حالة كل سؤال من الشريط اللي فوق.',
      '<b>بيتصحح لوحده.</b> أول ما الوقت يخلص، الاختبار بيتسلّم ويتصحح تلقائيًا.',
      '<b>وبعدها خطة.</b> درجة لكل موضوع، و«ذاكر إيه بالظبط» لكل موضوع، ومراجعة كل غلطة بالشرح.'
    ].forEach(function (html, i) {
      var li = el('li');
      li.appendChild(el('span', 'dot', String(i + 1)));
      var b = el('span'); b.innerHTML = html; li.appendChild(b);
      how.appendChild(li);
    });

    var saved = loadSaved();
    if (saved && saved.endsAt > Date.now()) $('resume').hidden = false;
    else { $('resume').hidden = true; if (saved) clearSaved(); }

    renderLastCard();
  }

  function renderLastCard() {
    var l = loadLast();
    var box = $('lastCard');
    if (!l) { box.hidden = true; return; }
    var r = scoreOf(l.answers);
    $('lastScore').textContent = r.total + ' من ' + TOTAL + ' · ' + Math.round(r.total / TOTAL * 100) + '%';
    $('lastWhen').textContent = fmtDate(l.ts);
    box.hidden = false;
  }

  /* ---------------- summary ---------------- */
  function renderSummary() {
    var box = $('summaryList');
    box.innerHTML = '';
    SECS.forEach(function (s, i) {
      var d = document.createElement('details');
      d.className = 'sumcard';
      if (i === 0) d.open = true;
      var sm = document.createElement('summary');
      sm.appendChild(el('span', 'sumname', s.name));
      sm.appendChild(el('span', 'sumn', countOf(s.id) + ' سؤال'));
      d.appendChild(sm);

      var data = SUM[s.id];
      var body = el('div', 'sumbody');
      if (data) {
        var key = el('div', 'sumkey');
        key.appendChild(el('span', 'sumkey-l', 'أهم نقطة'));
        key.appendChild(el('p', null, data.key));
        body.appendChild(key);

        body.appendChild(el('h4', 'sumh4', 'أهم 5 حاجات بتتسأل'));
        var ol = document.createElement('ol');
        ol.className = 'sumpoints';
        data.points.forEach(function (p) { ol.appendChild(el('li', null, p)); });
        body.appendChild(ol);

        body.appendChild(el('h4', 'sumh4', 'المصطلحات والأسماء'));
        var tags = el('div', 'sumterms');
        data.terms.forEach(function (t) { tags.appendChild(el('span', 'term', t)); });
        body.appendChild(tags);
      } else {
        body.appendChild(el('p', 'hint', s.desc || ''));
      }
      d.appendChild(body);
      box.appendChild(d);
    });
  }
  function showSummary(from) {
    summaryFrom = from || 'start';
    renderSummary();
    show('screen-summary');
    $('summaryBtn').hidden = true;
    $('timer').hidden = true;
    $('dotsBtn').hidden = true;
    scrollTop(false);
  }
  function leaveSummary() {
    if (summaryFrom === 'result') { show('screen-result'); $('summaryBtn').hidden = false; }
    else { show('screen-start'); $('summaryBtn').hidden = false; renderStart(); }
    scrollTop(false);
  }

  /* ---------------- exam ---------------- */
  function renderExam() {
    var q = Q[S.idx];
    $('secChip').textContent = SECS[ORDER[q.sec]].name;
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

    var answered = Object.keys(S.answers).length;
    $('progBar').style.width = (answered / TOTAL * 100) + '%';
    renderStatus();
    renderDots();
  }

  function renderStatus() {
    var strip = $('strip');
    strip.innerHTML = '';
    var done = 0, flag = 0;
    Q.forEach(function (q, i) {
      var c = el('i', S.answers[q.id] != null ? 'done' : 'blank');
      if (S.flags[q.id]) c.classList.add('flag');
      if (i === S.idx) c.classList.add('now');
      strip.appendChild(c);
      if (S.answers[q.id] != null) done++;
      if (S.flags[q.id]) flag++;
    });
    $('nDone').textContent = done;
    $('nFlag').textContent = flag;
    $('nBlank').textContent = TOTAL - done;
  }

  function renderDots() {
    var g = $('dotgrid');
    g.innerHTML = '';
    SECS.forEach(function (sec) {
      if (!countOf(sec.id)) return;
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
        b.addEventListener('click', function () { S.idx = i; save(); renderExam(); scrollTop(true); });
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
  function scoreOf(answers) {
    var per = {}, wrong = [];
    SECS.forEach(function (s) { per[s.id] = 0; });
    Q.forEach(function (q) {
      if (answers[q.id] === q.a) per[q.sec]++;
      else wrong.push(q);
    });
    var total = 0; Object.keys(per).forEach(function (k) { total += per[k]; });
    return { per: per, wrong: wrong, total: total };
  }
  function score() { return scoreOf(S.answers); }

  function submit(auto) {
    if (S.done) return;
    S.done = true;
    if (timerId) { clearInterval(timerId); timerId = null; }
    var r = score();
    clearSaved();
    saveLast();
    show('screen-result');
    $('timer').hidden = true;
    $('dotsBtn').hidden = true;
    $('dots').hidden = true;
    $('summaryBtn').hidden = false;
    renderResult(r, false);
    scrollTop(false);
    if (auto) toast('خلص الوقت، واتصحح الاختبار تلقائيًا.');
  }

  function renderResult(r, past) {
    $('lastNote').hidden = !past;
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
    var titles = { ready: 'جاهز للاختبار', mid: 'محتاج تحضير', weak: 'محتاج شغل قبل الاختبار' };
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
      var study = el('p', 'study');
      study.innerHTML = '<b>ذاكر إيه بالظبط:</b> ' + esc(s.tip || '');
      box.appendChild(study);
      secs.appendChild(box);
    });

    var adv = $('adviceList');
    adv.innerHTML = '';
    var bad = SECS.filter(function (s) { return countOf(s.id) && r.per[s.id] < countOf(s.id); })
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
      rv.appendChild(el('p', 'revhead', r.wrong.length + ' غلط و' + (TOTAL - r.wrong.length) + ' صح. اضغط على أي سؤال تشوف التصحيح.'));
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
        var p3 = el('p', 'why', q.exp || '');
        body.appendChild(p1); body.appendChild(p2); body.appendChild(p3);
        d.appendChild(body);
        rv.appendChild(d);
      });
    }
  }

  /* ---------------- share / pdf / past result ---------------- */
  var PAGE_URL = 'https://remoon.is-a.dev/depi/';

  function shareParts() {
    var r = score();
    var pct = Math.round(r.total / TOTAL * 100);
    var weak = null;
    SECS.forEach(function (s) {
      var n = countOf(s.id);
      if (!n || r.per[s.id] >= n) return;
      if (!weak || (r.per[s.id] / n) < (r.per[weak.id] / countOf(weak.id))) weak = s;
    });
    var t = 'جبت ' + r.total + ' من ' + TOTAL + ' (' + pct + '%) في اختبار علم النفس.';
    if (weak) t += ' وأضعف محور عندي ' + weak.name + ' (' + r.per[weak.id] + ' من ' + countOf(weak.id) + ').';
    return { text: t, url: PAGE_URL, full: t + '\nجرّبه: ' + PAGE_URL };
  }

  function copyText(parts) {
    var text = parts.full;
    function ok() { toast('اتنسخ النص واللينك — الصقه في أي مكان.'); }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var done = false;
      try { done = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      if (done) ok(); else openShareBox(parts);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(ok, fallback);
    } else fallback();
  }

  function selectShareText() {
    var el = $('shareTa');
    var range = document.createRange();
    range.selectNodeContents(el);
    var sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }
  function openShareBox(parts) {
    var el = $('shareTa');
    el.textContent = '';
    el.appendChild(document.createTextNode(parts.text));
    el.appendChild(document.createElement('br'));
    el.appendChild(document.createTextNode('جرّبه: '));
    var b = document.createElement('bdi');
    b.dir = 'ltr';
    b.textContent = parts.url;
    el.appendChild(b);
    $('shareBox').hidden = false;
    selectShareText();
  }
  function closeShareBox() { $('shareBox').hidden = true; }

  function share() {
    var parts = shareParts();
    if (navigator.share) {
      navigator.share({ title: 'اختبار علم النفس', text: parts.full }).catch(function (err) {
        if (err && err.name === 'AbortError') return;
        copyText(parts);
      });
      return;
    }
    copyText(parts);
  }

  function downloadPDF(btn) {
    if (!window.PSYCH_PDF) { toast('تحميل PDF مش متاح على المتصفح ده.'); return; }
    if (btn) { btn.disabled = true; }
    toast('بيتجهّز ملف الملخص…');
    var counts = {};
    SECS.forEach(function (s) { counts[s.id] = countOf(s.id); });
    window.PSYCH_PDF.build({ meta: META, secs: SECS, counts: counts, summary: SUM }).then(function (blob) {
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'ملخص علم النفس.pdf';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
      toast('الملخص اتحمّل PDF.');
    }).catch(function () {
      toast('حصلت مشكلة في تجهيز الملف. جرّب تاني.');
    }).then(function () { if (btn) btn.disabled = false; });
  }

  function openLast() {
    var l = loadLast();
    if (!l) return;
    S.answers = l.answers || {};
    S.flags = l.flags || {};
    S.started = false; S.done = true; S.idx = 0;
    show('screen-result');
    $('timer').hidden = true;
    $('dotsBtn').hidden = true;
    $('dots').hidden = true;
    $('summaryBtn').hidden = false;
    renderResult(score(), true);
    scrollTop(false);
  }

  /* ---------------- flow ---------------- */
  function show(screen) {
    ['screen-start', 'screen-summary', 'screen-exam', 'screen-result'].forEach(function (id) { $(id).hidden = (id !== screen); });
  }
  function beginExam(resume) {
    if (!resume) {
      S = { idx: 0, answers: {}, flags: {}, endsAt: Date.now() + MINUTES * 60000, started: true, done: false };
      save();
    }
    $('timer').hidden = false;
    $('dotsBtn').hidden = false;
    $('summaryBtn').hidden = true;
    show('screen-exam');
    renderExam();
    if (timerId) clearInterval(timerId);
    tick();
    timerId = setInterval(tick, 500);
    scrollTop(false);
  }

  function init() {
    if (!TOTAL) {
      $('startBtn').disabled = true;
      $('startBtn').textContent = 'مفيش أسئلة في البنك لحد دلوقتي';
      return;
    }
    renderStart();

    $('startBtn').addEventListener('click', function () { beginExam(false); });
    $('startSummaryBtn').addEventListener('click', function () { showSummary('start'); });
    $('summaryBtn').addEventListener('click', function () {
      if (!$('screen-result').hidden) showSummary('result'); else showSummary('start');
    });
    $('summaryBack').addEventListener('click', leaveSummary);
    $('summaryStart').addEventListener('click', function () { beginExam(false); });
    $('resultSummaryBtn').addEventListener('click', function () { showSummary('result'); });
    $('shareBtn').addEventListener('click', share);
    $('shareClose').addEventListener('click', closeShareBox);
    $('shareBox').addEventListener('click', function (e) { if (e.target === $('shareBox')) closeShareBox(); });
    $('shareTry').addEventListener('click', function () {
      selectShareText();
      var done = false;
      try { done = document.execCommand('copy'); } catch (e) {}
      if (done) { closeShareBox(); toast('اتنسخ النص واللينك — الصقه في أي مكان.'); }
      else toast('علّم على النص وانسخه من هنا.');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !$('shareBox').hidden) closeShareBox();
    });
    Array.prototype.forEach.call(document.querySelectorAll('.js-pdf'), function (b) {
      b.addEventListener('click', function () { downloadPDF(b); });
    });
    $('againBtn').addEventListener('click', function () { beginExam(false); });
    $('lastOpen').addEventListener('click', openLast);
    $('lastClear').addEventListener('click', function () {
      clearLast(); $('lastCard').hidden = true; toast('اتمسحت آخر نتيجة من جهازك.');
    });
    $('resultReviewBtn').addEventListener('click', function () {
      var y = $('reviewHead').getBoundingClientRect().top + window.pageYOffset - 70;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
    $('resumeBtn').addEventListener('click', function () {
      var o = loadSaved();
      if (!o || o.endsAt <= Date.now()) { beginExam(false); return; }
      S.answers = o.answers || {}; S.flags = o.flags || {};
      S.endsAt = o.endsAt; S.idx = o.idx || 0; S.started = true; S.done = false;
      beginExam(true);
    });
    $('discardBtn').addEventListener('click', function () { clearSaved(); $('resume').hidden = true; beginExam(false); });
    $('prevBtn').addEventListener('click', function () { if (S.idx > 0) { S.idx--; save(); renderExam(); scrollTop(true); } });
    $('nextBtn').addEventListener('click', function () { if (S.idx < TOTAL - 1) { S.idx++; save(); renderExam(); scrollTop(true); } });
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
      $('summaryBtn').hidden = false;
      show('screen-start'); renderStart(); scrollTop(false);
    });
    document.addEventListener('keydown', function (e) {
      if ($('screen-exam').hidden) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      var k = e.key.toLowerCase();
      if (k >= '1' && k <= '4') { choose(parseInt(k, 10) - 1); e.preventDefault(); return; }
      if (k === 'a' || k === 'b' || k === 'c' || k === 'd') { choose('abcd'.indexOf(k)); e.preventDefault(); return; }
      if (e.key === 'ArrowRight') { if (S.idx > 0) { S.idx--; save(); renderExam(); scrollTop(true); } e.preventDefault(); return; }
      if (e.key === 'ArrowLeft') { if (S.idx < TOTAL - 1) { S.idx++; save(); renderExam(); scrollTop(true); } e.preventDefault(); return; }
      if (k === 'f') { $('flagBtn').click(); e.preventDefault(); }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
