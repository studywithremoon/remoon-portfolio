/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* Site-wide "last update" strip. Add one entry at the top of UPDATES with each change;
   the strip reads the newest date and shows it, so no page has to be edited by hand.
   Styles are injected here so any page can carry the strip without touching its CSS. */
(function () {
  'use strict';
  var UPDATES = [
    { d: '2026-12-23', ar: 'لينكات الشجرة القديمة (/t/…) بقت تفتح على الشجرة على طول، وصفحة الشجرة رجعت تعرض صورتها في معاينة واتساب وفيسبوك', en: 'Old tree links (/t/…) open the tree again, and the tree page shows its preview picture on WhatsApp and Facebook again', u: '/changelog/' },
    { d: '2026-12-21', ar: 'البورتفوليو بقى 13 نموذج تصميم و46 مشروع، والنموذجين الجداد بقى لهم صورة معاينة على واتساب، وأرقام الكورس بقت لاتينية', en: 'The portfolio now counts 13 design demos and 46 projects, the two new demos have a WhatsApp preview image, and the course numbers use Latin digits', u: '/changelog/' },
    { d: '2026-12-19', ar: 'إصلاحات على مستوى الموقع: 28 لينك ميت، خطوط ناقصة في صفحة الشجرة، وخانة الميزانية في نموذج التواصل الإنجليزي', en: 'Site-wide fixes: 28 dead links, missing fonts on the tree page, and the budget field on the English contact form', u: '/changelog/' },
    { d: '2026-12-18', ar: 'حماية الحقوق بقت تمنع النشر لو سطر الحقوق ناقص', en: 'The rights layer now blocks a deploy when the credit line is missing', u: '/changelog/' }
  ];
  var AR_M = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  var EN_M = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  /* Latin digits in both languages; Arabic-Indic digits are not used on this site. */
  function fmt(d, lang) {
    var p = String(d).split('-'), y = +p[0], m = +p[1], day = +p[2];
    if (lang === 'ar') return day + ' ' + AR_M[m - 1] + ' ' + y;
    return day + ' ' + EN_M[m - 1] + ' ' + y;
  }
  var lang = (document.documentElement.lang || 'ar').toLowerCase().slice(0, 2);
  if (lang !== 'ar') lang = 'en';
  var latest = null;
  for (var i = 0; i < UPDATES.length; i++) { if (!latest || UPDATES[i].d > latest.d) latest = UPDATES[i]; }
  if (!latest) return;
  function run() {
    var nodes = document.querySelectorAll('[data-last-update]');
    if (!nodes.length) return;
    try {
      var css = document.createElement('style');
      css.textContent = '.lu{margin:14px auto 0;max-width:860px;padding:0 16px;font:500 13px/1.7 system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;opacity:.72;text-align:center}' +
        '.lu a{color:inherit;text-decoration:underline;text-underline-offset:3px}' +
        '.lu a:hover{opacity:1}';
      document.head.appendChild(css);
    } catch (e) {}
    for (var j = 0; j < nodes.length; j++) {
      if (nodes[j].querySelector('a')) continue;
      var a = document.createElement('a');
      a.href = latest.u;
      a.textContent = lang === 'ar'
        ? 'آخر تحديث: ' + fmt(latest.d, 'ar')
        : 'Last update: ' + fmt(latest.d, 'en') + ' — ' + latest.en;
      nodes[j].appendChild(a);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
