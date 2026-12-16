/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* CV numbers: read the live figures from the Wishing Tree's own stats endpoint on load,
   so the CV never shows a stale count. The last good answer is kept in localStorage and
   painted immediately, together with the date it came from, so a dead endpoint still shows
   a real number with its date instead of an old number that looks current. */
(function () {
  var v = document.getElementById('cvvisits'),
      t = document.getElementById('cvtrees'),
      g = document.getElementById('cvgifts'),
      when = document.getElementById('cvwhen');
  if (!v || !t || !g) return;
  var URL = 'https://giftree.pages.dev/api/stats';
  var KEY = 'cvstats:v1';
  var AR_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var EN_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function fmt(n) {
    try { return Number(n).toLocaleString('en-US'); } catch (e) { return String(n); }
  }
  /* visits are shown rounded down to the nearest thousand with a plus, so the page
     never claims a figure it cannot back exactly; trees and gifts stay exact. */
  function fmtVisits(n) {
    try { return (Math.floor(Number(n) / 1000) * 1000).toLocaleString('en-US') + '+'; }
    catch (e) { return String(n) + '+'; }
  }
  function isEn() {
    return ((document.documentElement.lang || '').toLowerCase().indexOf('en') === 0);
  }
  function dateIn(ts, en) {
    var d = new Date(ts);
    if (isNaN(d.getTime())) return '';
    return en
      ? d.getDate() + ' ' + EN_MONTHS[d.getMonth()] + ' ' + d.getFullYear()
      : d.getDate() + ' ' + AR_MONTHS[d.getMonth()] + ' ' + d.getFullYear();
  }
  function stamp(ts) {
    if (!when) return;
    // the page shows its own language's date; the other version rides along in the
    // attribute so a later language switch swaps it correctly
    if (isEn()) {
      when.textContent = dateIn(ts, true);
      when.setAttribute('data-ar', dateIn(ts, false));
    } else {
      when.textContent = dateIn(ts, false);
      when.setAttribute('data-en', dateIn(ts, true));
    }
  }
  function apply(j, ts) {
    if (!j) return false;
    if (typeof j.views === 'number' && j.views > 0) v.textContent = fmtVisits(j.views);
    if (typeof j.trees === 'number') t.textContent = fmt(j.trees);
    if (typeof j.gifts === 'number') g.textContent = fmt(j.gifts);
    stamp(ts || Date.now());
    return true;
  }

  var cached = null;
  try { cached = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
  if (cached && cached.ts) apply(cached, cached.ts);
  // a fresh answer from the last half minute is reused, so a reload does not cost another read
  if (cached && cached.ts && (Date.now() - cached.ts) < 30000) return;

  var ctl = window.AbortController ? new AbortController() : null;
  var timer = setTimeout(function () { if (ctl) { try { ctl.abort(); } catch (e) {} } }, 7000);
  var opts = { cache: 'no-store', credentials: 'omit' };
  if (ctl) opts.signal = ctl.signal;
  fetch(URL, opts).then(function (r) { return r.json(); }).then(function (j) {
    clearTimeout(timer);
    if (!j || typeof j.views !== 'number') return;
    apply(j, Date.now());
    try {
      localStorage.setItem(KEY, JSON.stringify({ views: j.views, trees: j.trees, gifts: j.gifts, ts: Date.now() }));
    } catch (e) {}
  }).catch(function () {
    clearTimeout(timer);
    // keep the last known numbers and their date; the static values in the page carry
    // the build date in the same line, so nothing here looks fresher than it is
  });
})();
