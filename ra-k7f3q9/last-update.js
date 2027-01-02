/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* "Last update" strip. Add one entry at the top of UPDATES with each daily change:
   the page reads the newest date and shows it, so nothing has to be edited by hand. */
(function () {
  var UPDATES = [
    { d: '2027-01-02', ar: 'صفحة قبل ما توقّع: إزاي تقرا عقد في ١٠ دقايق', en: 'A contract-check page: reading a contract in ten minutes', u: '/ra-k7f3q9/contract-check/' },
    { d: '2027-01-01', ar: 'صفحة خطة السنة: هدف واحد وأربع مراجعات', en: 'A year plan page: one goal and four reviews', u: '/ra-k7f3q9/year-plan/' },
    { d: '2026-12-31', ar: 'صفحة أول أسبوع في شغل جديد: خطة خمس أيام', en: 'A first-week-in-a-new-job page: a five-day plan', u: '/ra-k7f3q9/first-week-at-work/' },
    { d: '2026-12-30', ar: 'صفحة شغل أونلاين: إزاي تفرّق بين الفرصة الحقيقية والنصب', en: 'An online-jobs page: telling a real opening from a scam', u: '/ra-k7f3q9/job-scam-check/' },
    { d: '2026-12-29', ar: 'صفحة إزاي تذاكر: ٥ طرق بتخلّي اللي بتقراه يفضل', en: 'A how-to-study page: five methods that keep what you read', u: '/ra-k7f3q9/how-to-study/' },
    { d: '2026-12-28', ar: 'صفحة التفاوض على الراتب: إزاي تسأل وتاخد رد محترم', en: 'A salary negotiation page: how to ask and get a straight answer', u: '/ra-k7f3q9/salary-negotiation/' },
    { d: '2026-12-27', ar: 'صفحة خطة تعلم مهارة في ٣٠ يوم', en: 'A 30-day plan for learning one skill', u: '/ra-k7f3q9/learn-30-days/' },
    { d: '2026-12-26', ar: 'صفحة إيميل الشغل: إزاي تكتب إيميل بيردّوا عليه', en: 'A work email page: how to write one that gets a reply', u: '/ra-k7f3q9/work-email/' },
    { d: '2026-12-25', ar: 'صفحة أول راتب: إزاي تقسّمه صح', en: 'A first-salary page: how to split it', u: '/ra-k7f3q9/first-salary/' },
    { d: '2026-12-24', ar: 'صفحة أسئلة المقابلة: ١٥ سؤال وإزاي تجاوبهم', en: 'An interview questions page: 15 questions and how to answer them', u: '/ra-k7f3q9/interview-questions/' },
    { d: '2026-12-23', ar: 'صفحة الفاتورة والتحصيل: إزاي تاخد فلوسك في ميعادها', en: 'A page on invoices and getting paid on time', u: '/ra-k7f3q9/freelance-invoice/' },
    { d: '2026-12-22', ar: 'خطة إعداد الأمان في قعدة واحدة: تشيك ليست و٥ تمارين', en: 'A one-sitting online safety setup plan: checklist and 5 exercises', u: '/ra-k7f3q9/safety-setup/' },
    { d: '2026-12-21', ar: 'القسم ٩ في كورس SQL المتقدم: حدود التواريخ اللي بتغيّر أرقامك', en: 'Section 9 in the advanced SQL course: date boundaries that change your numbers', u: '/ra-k7f3q9/en/sqlpro/' },
    { d: '2026-12-20', ar: 'الدرس ٩ في كورس العمل الحر: إزاي تاخد فلوسك في ميعادها', en: 'Lesson 9 in the freelancing course: getting paid on time', u: '/ra-k7f3q9/en/freelance/' },
    { d: '2026-12-19', ar: 'الدرس ٩ في كورس الأمان: إعداد حسابك كله مرة واحدة', en: 'Lesson 9 in the online safety course: set it all up in one sitting', u: '/ra-k7f3q9/en/safety/' },
    { d: '2026-12-18', ar: 'بنك تمارين الوظائف: ١٠ تمارين CV ومقابلة بإجاباتهم', en: 'A job-search practice set: 10 CV and interview exercises with answers', u: '/ra-k7f3q9/jobs-practice/' },
    { d: '2026-12-17', ar: 'كورس وظائف بالعربي: من الـCV للمقابلة', en: 'A new Arabic job-search course: CV to interview', u: '/ra-k7f3q9/#/course/jobs' },
    { d: '2026-12-16', ar: 'بنك تمارين Excel: ١٠ تمارين بإجاباتهم', en: 'An Excel practice set: 10 exercises with answers', u: '/ra-k7f3q9/excel-practice/' },
    { d: '2026-12-14', ar: 'مراجعة متباعدة للفلاش كاردز', en: 'Spaced review for the flashcards', u: '/ra-k7f3q9/#/review' },
    { d: '2026-12-13', ar: 'نقل تقدمك لجهاز تاني برابط واحد', en: 'Move your progress to another device with one link', u: '/ra-k7f3q9/#/progress' },
    { d: '2026-12-12', ar: 'بنك تمارين SQL: ١٢ سؤال بإجاباتهم', en: 'An SQL practice set: 12 exercises with answers', u: '/ra-k7f3q9/sql-practice/' },
    { d: '2026-12-11', ar: 'قاموس مصطلحات لأكتر من ٧٠ مصطلح في كل الكورسات', en: 'A glossary of 70+ terms across every course', u: '/ra-k7f3q9/glossary/' },
    { d: '2026-12-10', ar: 'كورس SQL متقدم للتحليل، ٨ دروس إنجليزي', en: 'Advanced SQL for Analysis, a new 8-lesson English course', u: '/ra-k7f3q9/en/sqlpro/' },
    { d: '2026-12-10', ar: 'أداة فحص التباين للألوان', en: 'Contrast Checker tool', u: '/ra-k7f3q9/en/contrast/' },
    { d: '2026-12-09', ar: 'مسار التصميم الجرافيكي كامل', en: 'Full graphic design track', u: '/ra-k7f3q9/en/design/' }
  ];
  var AR_M = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var EN_M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function arNum(s) {
    return String(s).replace(/[0-9]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'[+c]; });
  }
  function fmt(d, lang) {
    var p = String(d).split('-'), y = +p[0], m = +p[1], day = +p[2];
    if (lang === 'ar') return arNum(day + ' ' + AR_M[m - 1] + ' ' + y);
    return day + ' ' + EN_M[m - 1] + ' ' + y;
  }
  var lang = (document.documentElement.lang || 'ar').toLowerCase().slice(0, 2);
  if (lang !== 'ar') lang = 'en';
  var latest = null;
  for (var i = 0; i < UPDATES.length; i++) {
    if (!latest || UPDATES[i].d > latest.d) latest = UPDATES[i];
  }
  if (!latest) return;
  var nodes = document.querySelectorAll('[data-last-update]');
  for (var j = 0; j < nodes.length; j++) {
    var a = document.createElement('a');
    a.href = latest.u;
    a.textContent = (lang === 'ar' ? 'آخر تحديث: ' + fmt(latest.d, 'ar') + ' — ' + latest.ar
                                   : 'Last update: ' + fmt(latest.d, 'en') + ' — ' + latest.en);
    nodes[j].appendChild(a);
  }
})();
