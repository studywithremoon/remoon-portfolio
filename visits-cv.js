/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* CV visit numbers: two separate live counters, never a combined figure.
   Site visits come from our counter for remoon.is-a.dev, tree visits from the counter for the Wishing Tree. */
(function () {
  'use strict';
  var API = 'https://remoon-counter.pages.dev/stats?s=';
  var SITE = 'remoon.is-a.dev';
  var TREE = 'giftree.pages.dev';
  var AR = /^ar/i.test(document.documentElement.lang || 'ar');

  function set(id, n) {
    var el = document.getElementById(id);
    if (!el) return;
    if (!(n > 0)) { el.textContent = AR ? '—' : '—'; return; }
    el.textContent = n.toLocaleString('en-US');
    el.setAttribute('title', AR ? 'رقم حيّ من العدّاد' : 'Live counter figure');
  }

  function load(host, id) {
    var url = API + encodeURIComponent(host);
    if (typeof fetch !== 'function') return;
    fetch(url, { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { if (d && typeof d.total === 'number') set(id, d.total); })
      .catch(function () { set(id, 0); });
  }

  function boot() { load(SITE, 'cv-site-visits'); load(TREE, 'cv-tree-visits'); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
