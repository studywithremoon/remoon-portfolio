/* © 2026 Remoon Esam. All rights reserved. */
/* One number for total visits across every site plus the wishing tree.
   Both figures come live from their own counter; nothing is typed into a page.
   Fills every element carrying data-total-visits with the sum and its label, so
   /cv/, /en/cv/, /portfolio/, /en/portfolio/ and /remoon-esam/ can never disagree. */
(function () {
  var els = document.querySelectorAll('[data-total-visits]');
  if (!els.length) return;
  var SITES = 'https://remoon-hits-api.khedma-app.workers.dev/stats?s=remoon.is-a.dev';
  var TREE = 'https://giftree.pages.dev/api/stats';
  var lang = (document.documentElement.lang || 'ar').toLowerCase().slice(0, 2);
  if (lang !== 'ar') lang = 'en';
  function fmt(n) { try { return Number(n).toLocaleString('en-US'); } catch (e) { return String(n); } }
  function paint(total) {
    if (!(total >= 1000)) return;
    var txt = lang === 'ar'
      ? 'إجمالي الزيارات (المواقع + الشجرة): ' + fmt(total)
      : 'Total visits (sites + tree): ' + fmt(total);
    for (var i = 0; i < els.length; i++) {
      els[i].textContent = txt;
      els[i].removeAttribute('hidden');
    }
    try { localStorage.setItem('totalvisits', String(total)); } catch (e) {}
  }
  var last = 0;
  try { last = +(localStorage.getItem('totalvisits') || 0); } catch (e) {}
  if (last >= 1000) paint(last);
  function num(u) {
    return fetch(u, { credentials: 'omit' })
      .then(function (r) { return r.json(); })
      .then(function (o) {
        if (!o) return 0;
        if (typeof o.total === 'number') return o.total;
        if (typeof o.views === 'number') return o.views;
        return 0;
      })
      .catch(function () { return 0; });
  }
  Promise.all([num(SITES), num(TREE)]).then(function (v) {
    var t = v[0] + v[1];
    if (t >= 1000) paint(t);
  });
})();
