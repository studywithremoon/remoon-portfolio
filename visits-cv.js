/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* CV numbers: the three Wishing Tree figures only (views, trees, gifts), each read live
   from the tree's own counter, so every number on the CV names where it came from.
   No site-wide figure lives here: the CV reports the tree, not the domain counter.
   The last good answer is reused for a minute, so a reload costs the counter nothing. */
(function () {
  'use strict';
  var URL = 'https://giftree.pages.dev/api/stats';
  var KEY = 'cvtree:v1';
  var TTL = 60000;
  var AR = /^ar/i.test(document.documentElement.lang || 'ar');
  var M_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var M_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function fmt(n) {
    try { return Number(n).toLocaleString('en-US'); } catch (e) { return String(n); }
  }
  function set(id, n) {
    var el = document.getElementById(id);
    if (!el) return false;
    if (typeof n !== 'number' || !(n >= 0)) return false;
    el.textContent = fmt(n);
    return true;
  }
  function stamp(ts) {
    var el = document.getElementById('cvwhen');
    if (!el) return;
    var d = new Date(ts);
    if (isNaN(d.getTime())) return;
    el.textContent = d.getDate() + ' ' + (AR ? M_AR : M_EN)[d.getMonth()] + ' ' + d.getFullYear();
  }
  function apply(j, ts) {
    if (!j) return false;
    var ok = set('cv-tree-views', j.views);
    ok = set('cv-tree-trees', j.trees) || ok;
    ok = set('cv-tree-gifts', j.gifts) || ok;
    if (ok) stamp(ts || Date.now());
    return ok;
  }

  var cached = null;
  try { cached = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
  if (cached && cached.ts) apply(cached, cached.ts);
  if (cached && cached.ts && (Date.now() - cached.ts) < TTL) return;
  if (typeof fetch !== 'function') return;

  var ctl = window.AbortController ? new AbortController() : null;
  var timer = setTimeout(function () { if (ctl) { try { ctl.abort(); } catch (e) {} } }, 7000);
  var opts = { cache: 'no-store', credentials: 'omit' };
  if (ctl) opts.signal = ctl.signal;
  fetch(URL, opts).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
    clearTimeout(timer);
    if (!j || typeof j.views !== 'number') return;
    apply(j, Date.now());
    try {
      localStorage.setItem(KEY, JSON.stringify({ views: j.views, trees: j.trees, gifts: j.gifts, ts: Date.now() }));
    } catch (e) {}
  }).catch(function () { clearTimeout(timer); });
})();
