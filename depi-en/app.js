/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
(function () {
  'use strict';
  var D = window.DEPI_EXAM;
  var Q = D.questions;
  var TOTAL = Q.length;
  var KEY = 'depi_try_1';
  var L = 'ar';

  /* ---------------- i18n ---------------- */
  var T = {
    ar: {
      brandSub: 'امتحان تجريبي', questionsBtn: 'الأسئلة',
      h1: 'امتحان تجريبي بنفس شكل <em>امتحان DEPI</em>',
      lede: '٦٠ سؤال في ٤٥ دقيقة على نفس تقسيم اختبار القبول: إنجليزي، تفكير منطقي، وأساسيات تقنية وبيانات. في الآخر درجة لكل قسم وتقييم يقولك إنت فين وإيه اللي تذاكره.',
      f1: 'سؤال', f2: 'دقيقة', f3: 'أقسام', f4: 'بدون تسجيل',
      resumeText: 'عندك محاولة لسه ما خلصتش، وفاضل منها وقت.',
      resumeGo: 'كمّل', resumeDrop: 'ابدأ من جديد',
      noteTitle: 'قبل ما تبدأ:',
      noteBody: 'الأسئلة اللي هنا مكتوبة للتدريب، ومش منقولة من امتحان DEPI. مفيش نماذج رسمية للامتحان منشورة من الوزارة، واللي متداول كلام متقدمين عن شكله. الشكل والتوقيت هنا مبنيين على الكلام ده، والأسئلة بتدربك على نفس المهارات.',
      noteBody2: 'التصحيح فوري على جهازك، ومفيش أي بيانات بتتبعت لأي مكان.',
      start: 'ابدأ الامتحان', startSub: 'الوقت بيبدأ أول ما تدوس، ومش بيتوقف.',
      realTitle: 'اللي معروف عن الامتحان الحقيقي',
      real1: '• اختبار الإنجليزي إلزامي للجميع، والحد الأدنى للقبول في الدورات السابقة كان مستوى A2.3 (المستوى الرابع في سلّم الاختبار).',
      real2: '• في الدورة الخامسة كان جزء الإنجليزي ٢٦ سؤال في ٣٠ دقيقة، وبعده اختبار تقني حسب المسار اللي اخترته.',
      real3: '• المدة الكلية حوالي ٤٥ دقيقة، الامتحان مراقب بكاميرا ومتصفح آمن، ومفيش فرصة تانية في نفس الدورة.',
      real4: '• أسئلة المنطق وIQ بتظهر في كلام المتقدمين عن الامتحان، مش في إعلان رسمي.',
      sourcesLabel: 'المصادر:',
      prev: 'السابق', next: 'التالي', flag: 'علّم للمراجعة', flagOn: 'متعلّم للمراجعة',
      finish: 'خلاص، صحّح الامتحان', finishArm: 'في {n} سؤال من غير إجابة. اضغط تاني عشان تصحّح.',
      finishArm0: 'متأكد؟ اضغط تاني عشان تصحّح.',
      dotsTitle: 'روح لأي سؤال',
      adviceTitle: 'إيه اللي تذاكره الأيام الجاية',
      reviewTitle: 'راجع إجاباتك', retry: 'أعد المحاولة', home: 'رجوع للموقع', home2: 'الرئيسية',
      countOf: 'سؤال {i} من {n}',
      ready: 'جاهز', mid: 'محتاج تحضير', weak: 'ضعيف',
      hintReady: 'مستواك هنا كويس، كمّل تدريب خفيف ومتقلقش.',
      hintMid: 'أساسك موجود، وناقص تدريب على الحاجات اللي غلطت فيها.',
      hintWeak: 'القسم ده محتاج مراجعة من الأول قبل الامتحان.',
      ovReady: 'جاهز تمتحن', ovReadyTxt: 'التلات أقسام في مستوى القبول. حافظ على المستوى ده بمراجعة سريعة قبل الامتحان.',
      ovMid: 'محتاج تحضير', ovMidTxt: 'الأساس موجود، بس فيه أقسام ناقصة تدريب. الأسبوع اللي فاتح كفاية تظبطها لو ركزت على اللي تحت.',
      ovWeak: 'محتاج شغل قبل الامتحان', ovWeakTxt: 'النتيجة دي معناها إنك محتاج مراجعة جدية للأساسيات. ابدأ بالقسم الأضعف ومتوزّعش مجهودك.',
      timeUp: 'خلص الوقت، واتصحّح الامتحان تلقائيًا.',
      yourAnswer: 'إجابتك:', correctAnswer: 'الصح:', why: 'ليه:',
      unanswered: 'سيبته فاضي', allRight: 'مفيش ولا غلطة. تمام.', shape: 'الشكل',
      secScore: '{c} من {n}',
      clickToSee: 'اضغط تشوف التصحيح',
      toastSaved: 'محاولتك محفوظة على جهازك'
    },
    en: {
      brandSub: 'Practice exam', questionsBtn: 'Questions',
      h1: 'A practice exam in the <em>DEPI</em> format',
      lede: '60 questions in 45 minutes, split the way the admission test is: English, logical reasoning, and tech and data basics. At the end you get a score per section and a clear verdict on what to study.',
      f1: 'questions', f2: 'minutes', f3: 'sections', f4: 'no sign-up',
      resumeText: 'You have an attempt in progress with time left.',
      resumeGo: 'Resume', resumeDrop: 'Start over',
      noteTitle: 'Before you start:',
      noteBody: 'These questions were written for practice. They are not taken from the DEPI exam. No official sample papers are published by the ministry; what circulates is candidates describing the format. The shape and timing here follow that, and the questions train the same skills.',
      noteBody2: 'Everything is scored on your device. Nothing is sent anywhere.',
      start: 'Start the exam', startSub: 'The clock starts when you tap and does not pause.',
      realTitle: 'What is known about the real exam',
      real1: '• The English test is required for everyone; the passing level in earlier rounds was A2.3 (level 4 on their scale).',
      real2: '• In round 5 the English part was 26 questions in 30 minutes, followed by a technical test for your track.',
      real3: '• The whole exam is about 45 minutes, proctored with a camera and a secure browser, with one attempt per round.',
      real4: '• Logic and IQ questions appear in candidates accounts, not in an official announcement.',
      sourcesLabel: 'Sources:',
      prev: 'Back', next: 'Next', flag: 'Flag for review', flagOn: 'Flagged',
      finish: 'Finish and score', finishArm: '{n} questions are still unanswered. Tap again to score.',
      finishArm0: 'Sure? Tap again to score.',
      dotsTitle: 'Jump to a question',
      adviceTitle: 'What to study next',
      reviewTitle: 'Review your answers', retry: 'Try again', home: 'Back to the site', home2: 'Home',
      countOf: 'Question {i} of {n}',
      ready: 'Ready', mid: 'Needs work', weak: 'Weak',
      hintReady: 'This is at the level the exam expects. Keep it warm with light practice.',
      hintMid: 'The base is there; you need reps on the things you missed.',
      hintWeak: 'This section needs a rebuild before the exam.',
      ovReady: 'Ready to sit the exam', ovReadyTxt: 'All three sections are at the admission level. Keep them warm with a short review before the real thing.',
      ovMid: 'Needs preparation', ovMidTxt: 'The base is there, but some sections need reps. A focused week on the items below is enough.',
      ovWeak: 'Not ready yet', ovWeakTxt: 'This score means the basics need real work. Start with the weakest section instead of spreading yourself thin.',
      timeUp: 'Time is up. The exam was scored automatically.',
      yourAnswer: 'Your answer:', correctAnswer: 'Correct:', why: 'Why:',
      unanswered: 'left blank', allRight: 'No mistakes at all. Clean.', shape: 'Shape',
      secScore: '{c} of {n}',
      clickToSee: 'Open the explanation',
      toastSaved: 'Your attempt is saved on this device'
    }
  };
  function t(k, vars) {
    var s = (T[L] && T[L][k]) || T.ar[k] || k;
    if (vars) { Object.keys(vars).forEach(function (v) { s = s.replace('{' + v + '}', vars[v]); }); }
    return s;
  }
  function pick(o, base) { return o[base + '_' + L] || o[base + '_ar'] || o[base]; }

  /* ---------------- data helpers ---------------- */
  var SEC = {};
  D.sections.forEach(function (s) { SEC[s.id] = s; });
  function optsOf(q) {
    if (L === 'en') return q.opts_en || q.opts || q.opts_ar;
    return q.opts_ar || q.opts || q.opts_en;
  }
  function secName(id) { var s = SEC[id]; return L === 'en' ? s.name_en : s.name_ar; }
  function verdictOf(secId, correct) {
    var s = SEC[secId];
    if (correct >= s.ready) return 'ready';
    if (correct >= s.mid) return 'mid';
    return 'weak';
  }
  function verdictLabel(v) { return t(v); }

  /* ---------------- svg shapes ---------------- */
  var P5 = '30.0,7.0 51.9,22.9 43.5,48.6 16.5,48.6 8.1,22.9';
  var P6 = '30.0,7.0 49.9,18.5 49.9,41.5 30.0,53.0 10.1,41.5 10.1,18.5';
  var P7 = '30.0,7.0 48.0,15.7 52.4,35.1 40.0,50.7 20.0,50.7 7.6,35.1 12.0,15.7';
  function svg(inner) { return '<svg viewBox="0 0 60 60" aria-hidden="true">' + inner + '</svg>'; }
  function poly(pts) { return svg('<polygon points="' + pts + '" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>'); }
  var SHAPES = {
    iq17: [poly(P6), poly(P5), poly(P7), svg('<rect x="13" y="13" width="34" height="34" rx="2" fill="none" stroke="currentColor" stroke-width="2.6"/>')],
    iq18: [
      svg('<path d="M50 30H14M24 20 14 30l10 10" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>'),
      svg('<path d="M30 50V14M20 24 30 14l10 10" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>'),
      svg('<path d="M10 30h36M36 20l10 10-10 10" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>'),
      svg('<path d="M30 10v36M20 36l10 10 10-10" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>')
    ],
    iq19: [
      svg('<rect x="13" y="13" width="34" height="34" rx="2" fill="none" stroke="currentColor" stroke-width="2.6"/>'),
      svg('<rect x="8" y="19" width="44" height="22" rx="2" fill="none" stroke="currentColor" stroke-width="2.6"/>'),
      poly('12,46 48,46 52,16 8,16'),
      svg('<circle cx="30" cy="30" r="19" fill="none" stroke="currentColor" stroke-width="2.6"/>')
    ],
    iq20: [
      svg('<circle cx="30" cy="30" r="19" fill="currentColor"/>'),
      svg('<circle cx="30" cy="30" r="19" fill="none" stroke="currentColor" stroke-width="2.6"/>'),
      svg('<circle cx="20" cy="30" r="11" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="41" cy="30" r="11" fill="none" stroke="currentColor" stroke-width="2.4"/>'),
      svg('<circle cx="20" cy="30" r="11" fill="currentColor"/><circle cx="41" cy="30" r="11" fill="currentColor"/>')
    ]
  };

  /* ---------------- state ---------------- */
  var S = { idx: 0, answers: {}, flags: {}, endsAt: 0, started: false, done: false };
  var timerId = null, finishArmed = false;

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify({
        answers: S.answers, flags: S.flags, endsAt: S.endsAt, idx: S.idx, started: S.started
      }));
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
  var toastTimer = null;
  function toast(msg) {
    var n = $('toast');
    n.textContent = msg;
    n.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { n.classList.remove('on'); }, 3200);
  }

  /* ---------------- start screen ---------------- */
  function renderStart() {
    var cards = $('secCards');
    cards.innerHTML = '';
    D.sections.forEach(function (s) {
      var c = el('div', 'card');
      c.appendChild(el('div', 'num', String(s.n)));
      var mid = el('div', 'body');
      mid.appendChild(el('h3', null, L === 'en' ? s.name_en : s.name_ar));
      mid.appendChild(el('p', null, L === 'en' ? s.sub_en : s.sub_ar));
      c.appendChild(mid);
      cards.appendChild(c);
    });

    var how = $('howList');
    how.innerHTML = '';
    var items = L === 'en' ? [
      '<b>60 questions, one clock.</b> All three sections sit inside the same 45 minutes, so you choose how long to spend on each.',
      '<b>Move freely.</b> Go back and forth, and flag anything you want to revisit.',
      '<b>It scores itself.</b> When the time runs out the exam is submitted automatically.',
      '<b>Then you get a plan.</b> A score per section, a verdict, and the exact topics to study.'
    ] : [
      '<b>٦٠ سؤال على ساعة واحدة.</b> التلات أقسام جوه نفس الـ٤٥ دقيقة، وإنت اللي تقرر تاخد وقت قد إيه في كل قسم.',
      '<b>تتنقل براحتك.</b> ارجع لأي سؤال، وعلّم اللي عايز تراجعه.',
      '<b>بيتصحح لوحده.</b> أول ما الوقت يخلص، الامتحان بيتسلّم ويتصحح تلقائيًا.',
      '<b>وبعدها خطة.</b> درجة لكل قسم، تقييم، والأجزاء اللي محتاجة مذاكرة بالاسم.'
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
    var rb = $('resume');
    if (saved && saved.endsAt > Date.now()) rb.hidden = false;
    else { rb.hidden = true; if (saved) clearSaved(); }
  }

  /* ---------------- exam ---------------- */
  function renderExam() {
    var q = Q[S.idx];
    $('secChip').textContent = secName(q.sec);
    $('qTag').textContent = pick(q, 'tag');
    $('qCount').textContent = t('countOf', { i: S.idx + 1, n: TOTAL });

    var pass = $('passage');
    if (q.passage_en) {
      pass.hidden = false;
      pass.textContent = q.passage_en;
      pass.setAttribute('dir', 'ltr');
    } else { pass.hidden = true; pass.textContent = ''; }

    var qt = $('qText');
    qt.textContent = pick(q, 'q');
    var isLtr = q.sec === 'en';
    qt.className = 'qtext' + (isLtr ? ' ltr' : '');

    var box = $('opts');
    box.innerHTML = '';
    var opts = optsOf(q);
    var shapes = SHAPES[q.id];
    opts.forEach(function (o, i) {
      var b = el('button', 'opt' + (isLtr ? ' ltr' : '') + (shapes ? ' shapes' : ''));
      b.type = 'button';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', S.answers[q.id] === i ? 'true' : 'false');
      b.appendChild(el('span', 'k', 'ABCD'[i]));
      var tt = el('span', 't');
      if (shapes) tt.innerHTML = shapes[i]; else tt.textContent = o;
      b.appendChild(tt);
      if (S.answers[q.id] === i) b.classList.add('sel');
      b.addEventListener('click', function () { choose(i); });
      box.appendChild(b);
    });

    $('prevBtn').disabled = S.idx === 0;
    $('nextBtn').disabled = S.idx === TOTAL - 1;
    var fb = $('flagBtn');
    fb.classList.toggle('on', !!S.flags[q.id]);
    fb.textContent = S.flags[q.id] ? t('flagOn') : t('flag');
    finishArmed = false;
    $('finishBtn').textContent = t('finish');

    var answered = Object.keys(S.answers).length;
    $('progBar').style.width = (answered / TOTAL * 100) + '%';
    renderDots();
  }

  function renderDots() {
    var g = $('dotgrid');
    g.innerHTML = '';
    D.sections.forEach(function (sec) {
      var box = el('div', 'dotsec');
      box.appendChild(el('h5', null, L === 'en' ? sec.name_en : sec.name_ar));
      var grid = el('div', 'dotgrid');
      Q.forEach(function (q, i) {
        if (q.sec !== sec.id) return;
        var b = el('button', null, String(i + 1));
        b.type = 'button';
        if (S.answers[q.id] != null) b.classList.add('done');
        if (S.flags[q.id]) b.classList.add('flag');
        if (i === S.idx) b.classList.add('now');
        b.setAttribute('aria-label', (L === 'en' ? 'Question ' : 'سؤال ') + (i + 1));
        b.addEventListener('click', function () { S.idx = i; save(); renderExam(); scrollTop(); });
        grid.appendChild(b);
      });
      box.appendChild(grid);
      g.appendChild(box);
    });
  }

  function choose(i) { S.answers[Q[S.idx].id] = i; save(); renderExam(); }
  function scrollTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

  function tick() {
    var left = Math.max(0, S.endsAt - Date.now());
    var s = Math.ceil(left / 1000);
    var m = Math.floor(s / 60);
    var ss = s % 60;
    $('timerText').textContent = m + ':' + (ss < 10 ? '0' : '') + ss;
    var tm = $('timer');
    tm.classList.toggle('warn', left <= 10 * 60 * 1000 && left > 2 * 60 * 1000);
    tm.classList.toggle('crit', left <= 2 * 60 * 1000);
    if (left <= 0) { clearInterval(timerId); timerId = null; submit(true); }
  }

  /* ---------------- scoring ---------------- */
  function score() {
    var per = {};
    D.sections.forEach(function (s) { per[s.id] = 0; });
    var wrong = [];
    Q.forEach(function (q) {
      if (S.answers[q.id] === q.a) per[q.sec]++; else wrong.push(q);
    });
    return { per: per, wrong: wrong, total: Object.keys(per).reduce(function (a, k) { return a + per[k]; }, 0) };
  }

  var CATS = [
    { id: 'tense', tags: ['Present simple', 'Present continuous', 'Past simple', 'Future forms', 'Verb tenses', 'First conditional'],
      ar: 'أزمنة الفعل في الإنجليزي', en: 'English verb tenses',
      body_ar: 'راجع المضارع البسيط والمستمر، الماضي البسيط، والمضارع التام، وامتى بنستخدم كل واحد. بعدها حل ٢٠ سؤال قواعد ورا بعض.',
      body_en: 'Go over the present simple and continuous, the past simple and the present perfect, and when each is used. Then do 20 grammar questions in a row.' },
    { id: 'grammar', tags: ['Prepositions of time', 'Quantifiers', 'Comparatives', 'Gerund after prepositions', 'Passive voice', 'Reported questions', 'Modal verbs', 'Question forms', 'Prepositions', 'Collocations'],
      ar: 'قواعد وتراكيب إنجليزي', en: 'English grammar and structures',
      body_ar: 'حروف الجر، الأفعال الناقصة، المبني للمجهول، والشرط الأول هي اللي بتتكرر. خد قاعدة واحدة كل مرة، واكتب مثالين عليها.',
      body_en: 'Prepositions, modal verbs, the passive and the first conditional repeat most. Take one rule at a time and write two examples for it.' },
    { id: 'vocab', tags: ['Vocabulary'],
      ar: 'مفردات إنجليزي', en: 'English vocabulary',
      body_ar: 'احفظ ١٠ كلمات جديدة كل يوم من كلام الشغل (meeting, deadline, report, decision) واستخدم كل واحدة في جملة.',
      body_en: 'Learn 10 new work words a day (meeting, deadline, report, decision) and use each in a sentence.' },
    { id: 'reading', tags: ['Reading'],
      ar: 'القراءة بالإنجليزي', en: 'English reading',
      body_ar: 'اقرا نص إنجليزي قصير كل يوم، وطلّع منه الفكرة الرئيسية في سطر، وأهم تفصيلة في سطر تاني.',
      body_en: 'Read one short English text a day; write its main idea in one line and its key detail in another.' },
    { id: 'seq', tags: ['Number sequences', 'Letter sequences'],
      ar: 'المتتاليات', en: 'Sequences',
      body_ar: 'اكتب الفرق بين كل حدين قبل ما تحل. غالبًا الفرق ثابت، أو بيكبر، أو النمط ضعف أو مربع.',
      body_en: 'Write the gap between each pair before solving. It is usually constant, growing, or a doubling/square pattern.' },
    { id: 'shapes', tags: ['Shapes'],
      ar: 'الأشكال والأنماط', en: 'Shapes and patterns',
      body_ar: 'اتمرن على الدوران ٩٠ درجة، والانعكاس، وعدد الأضلاع. ارسم الشكل اللي بعده على ورقة قبل ما تختار.',
      body_en: 'Practise 90-degree rotation, reflection and side counts. Sketch the next shape on paper before choosing.' },
    { id: 'logic', tags: ['Deduction', 'Odd one out', 'Analogies'],
      ar: 'الاستنتاج والتناظر', en: 'Deduction and analogies',
      body_ar: 'فرّق بين "كل" و"بعض" في الاستنتاجات، وفي التناظر اسأل: العلاقة بين الاتنين الأول إيه بالظبط.',
      body_en: 'Separate "all" from "some" in deductions, and in analogies ask what exactly the relation in the first pair is.' },
    { id: 'math', tags: ['Mental math'],
      ar: 'الحساب الذهني', en: 'Mental math',
      body_ar: '١٠ دقايق كل يوم: نسب، سعر الوحدة، ومجموع الأعمار. اكتب المعادلة قبل ما تحسب.',
      body_en: 'Ten minutes a day: ratios, unit price, sums of ages. Write the equation before computing.' },
    { id: 'excel', tags: ['Excel'], link: '/ra-k7f3q9/#/course/excel', linkText_ar: 'كورس Excel من الصفر', linkText_en: 'the Excel course',
      ar: 'Excel', en: 'Excel',
      body_ar: 'راجع دوال الجمع والعدّ والشرط، وتثبيت الخلية بـ$، والـPivot Table. الكورس فيه ١٧ درس وتمارين.',
      body_en: 'Revise SUM/COUNT/IF, locking cells with $, and Pivot Tables. The course has 17 lessons with exercises.' },
    { id: 'sql', tags: ['SQL'], link: '/ra-k7f3q9/sql-practice/', linkText_ar: 'بنك تمارين SQL', linkText_en: 'the SQL practice bank',
      ar: 'SQL', en: 'SQL',
      body_ar: 'SELECT وWHERE وGROUP BY وJOIN، والفرق بين COUNT وCOUNTA. ابدأ بالتمارين السهلة واكتب كل استعلام بنفسك.',
      body_en: 'SELECT, WHERE, GROUP BY, JOIN, and COUNT versus COUNTA. Start with the easy exercises and write each query yourself.' },
    { id: 'data', tags: ['Data concepts'], link: '/ra-k7f3q9/#/course/data', linkText_ar: 'كورس تحليل البيانات', linkText_en: 'the data analysis course',
      ar: 'مفاهيم البيانات', en: 'Data concepts',
      body_ar: 'الصف والعمود، المفتاح الأساسي، الوسيط مقابل المتوسط، وتنضيف التكرار. دي أسئلة بتتكرر في أي اختبار تقني.',
      body_en: 'Rows and columns, primary keys, median versus mean, and cleaning duplicates. These come up in any technical test.' }
  ];
  function catOf(tagEn) {
    for (var i = 0; i < CATS.length; i++) if (CATS[i].tags.indexOf(tagEn) >= 0) return CATS[i];
    return null;
  }

  /* ---------------- result ---------------- */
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
    if (auto) toast(t('timeUp'));
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

  function renderResult(r) {
    var pct = Math.round(r.total / TOTAL * 100);
    $('scoreVal').textContent = String(r.total);
    $('scoreOf').textContent = '/ ' + TOTAL;
    var circ = 2 * Math.PI * 56;
    $('ringFill').setAttribute('stroke-dasharray', String(circ));
    $('ringFill').setAttribute('stroke-dashoffset', String(circ));
    setTimeout(function () { $('ringFill').setAttribute('stroke-dashoffset', String(circ * (1 - r.total / TOTAL))); }, 60);

    var anyWeak = D.sections.some(function (s) { return verdictOf(s.id, r.per[s.id]) === 'weak'; });
    var v = (r.total >= 45 && !anyWeak) ? 'ready' : (r.total >= 31 ? 'mid' : 'weak');
    var tag = $('overallTag');
    tag.className = 'vtag ' + v;
    tag.textContent = pct + '%';
    var cap = v.charAt(0).toUpperCase() + v.slice(1);
    $('overallTitle').textContent = t('ov' + cap);
    $('overallText').textContent = t('ov' + cap + 'Txt') + ' ' + t('secScore', { c: r.total, n: TOTAL });

    var secs = $('secResults');
    secs.innerHTML = '';
    D.sections.forEach(function (s) {
      var c = r.per[s.id];
      var vv = verdictOf(s.id, c);
      var box = el('div', 'sec');
      var row = el('div', 'row');
      row.appendChild(el('h3', null, L === 'en' ? s.name_en : s.name_ar));
      var chip = el('span', 'vtag ' + vv, verdictLabel(vv));
      chip.style.marginInlineStart = '8px';
      row.appendChild(chip);
      row.appendChild(el('div', 'score', t('secScore', { c: c, n: s.n })));
      box.appendChild(row);
      var bar = el('div', 'pbar');
      var fill = el('i', vv);
      fill.style.width = (c / s.n * 100) + '%';
      bar.appendChild(fill);
      box.appendChild(bar);
      box.appendChild(el('p', 'hint', t('hint' + vv.charAt(0).toUpperCase() + vv.slice(1))));
      secs.appendChild(box);
    });

    var counts = {};
    r.wrong.forEach(function (q) {
      var c = catOf(q.tag_en);
      if (!c) return;
      if (!counts[c.id]) counts[c.id] = { cat: c, n: 0 };
      counts[c.id].n++;
    });
    var list = Object.keys(counts).map(function (k) { return counts[k]; })
      .sort(function (a, b) { return b.n - a.n; }).slice(0, 5);

    var adv = $('adviceList');
    adv.innerHTML = '';
    if (!list.length) {
      adv.appendChild(el('li', null, L === 'en'
        ? 'Nothing to fix from this run. Do it again in a few days to keep the edge.'
        : 'مفيش حاجة تتظبط من المحاولة دي. أعيده تاني بعد كام يوم عشان تفضل جاهز.'));
    } else {
      list.forEach(function (item) {
        var c = item.cat;
        var li = el('li');
        li.appendChild(el('b', null, L === 'en' ? c.en : c.ar));
        li.appendChild(document.createTextNode(' — ' + (L === 'en' ? item.n + ' wrong. ' : item.n + ' غلط. ')));
        li.appendChild(document.createTextNode(L === 'en' ? c.body_en : c.body_ar));
        if (c.link) {
          li.appendChild(document.createTextNode(' '));
          var a = el('a', null, L === 'en' ? c.linkText_en : c.linkText_ar);
          a.href = c.link;
          li.appendChild(a);
        }
        adv.appendChild(li);
      });
    }

    var rv = $('reviewList');
    rv.innerHTML = '';
    var wrong = r.wrong;
    var right = TOTAL - wrong.length;
    if (!wrong.length) {
      rv.appendChild(el('p', null, t('allRight')));
    } else {
      var head = el('p', null, (L === 'en'
        ? wrong.length + ' wrong, ' + right + ' right. ' + t('clickToSee')
        : wrong.length + ' غلط و' + right + ' صح. ' + t('clickToSee')));
      head.style.color = 'var(--mut)';
      head.style.fontSize = '14px';
      head.style.margin = '0 0 4px';
      rv.appendChild(head);
      wrong.forEach(function (q) {
        var d = el('details');
        var sm = el('summary');
        sm.appendChild(el('span', 'x', '×'));
        var tt = el('span', null, pick(q, 'q'));
        if (q.sec === 'en') tt.setAttribute('dir', 'ltr');
        sm.appendChild(tt);
        d.appendChild(sm);
        var body = el('div', 'body');
        var o = optsOf(q);
        var mine = S.answers[q.id];
        var p1 = el('p');
        p1.innerHTML = '<b>' + esc(t('yourAnswer')) + '</b> <span class="mine">' +
          (mine == null ? esc(t('unanswered')) : (SHAPES[q.id] ? esc(t('shape') + ' ' + 'ABCD'[mine]) : esc(o[mine]))) + '</span>';
        var p2 = el('p');
        p2.innerHTML = '<b>' + esc(t('correctAnswer')) + '</b> <span class="good">' +
          (SHAPES[q.id] ? esc(t('shape') + ' ' + 'ABCD'[q.a]) : esc(o[q.a])) + '</span>';
        var p3 = el('p', 'why', t('why') + ' ' + pick(q, 'exp'));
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
      S = { idx: 0, answers: {}, flags: {}, endsAt: Date.now() + D.minutes * 60000, started: true, done: false };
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

  function applyLang() {
    document.documentElement.lang = L;
    document.documentElement.dir = L === 'ar' ? 'rtl' : 'ltr';
    $('langBtn').textContent = L === 'ar' ? 'EN' : 'ع';
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (n) {
      var s = t(n.getAttribute('data-i18n'));
      if (/<em>|<b>/.test(s)) n.innerHTML = s; else n.textContent = s;
    });
  }

  function init() {
    try { var ls = localStorage.getItem('depi_lang'); if (ls === 'en' || ls === 'ar') L = ls; } catch (e) {}
    applyLang();
    renderStart();

    $('langBtn').addEventListener('click', function () {
      L = L === 'ar' ? 'en' : 'ar';
      try { localStorage.setItem('depi_lang', L); } catch (e) {}
      applyLang();
      if (!$('screen-exam').hidden) renderExam();
      else if (!$('screen-result').hidden) renderResult(score());
      else renderStart();
    });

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
        $('finishBtn').textContent = left ? t('finishArm', { n: left }) : t('finishArm0');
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
      if (e.key === 'ArrowRight') {
        if (L === 'ar') { if (S.idx > 0) { S.idx--; save(); renderExam(); scrollTop(); } }
        else if (S.idx < TOTAL - 1) { S.idx++; save(); renderExam(); scrollTop(); }
        e.preventDefault(); return;
      }
      if (e.key === 'ArrowLeft') {
        if (L === 'ar') { if (S.idx < TOTAL - 1) { S.idx++; save(); renderExam(); scrollTop(); } }
        else if (S.idx > 0) { S.idx--; save(); renderExam(); scrollTop(); }
        e.preventDefault(); return;
      }
      if (k === 'f') { $('flagBtn').click(); e.preventDefault(); }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
