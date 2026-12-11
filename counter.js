/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* Remoon Esam - visitor counter loader.
   The counter itself lives on our own server: https://remoon-counter.pages.dev/counter.js
   Nothing personal is collected: no cookies, no IP, no user agent. Page path + site name only.
   One count per browser session (30 minute grace) so reading more pages never asks again. */
(function () {
  try {
    if (window.__rcLoaded) return;
    var KEY = 'rch', GRACE = 30 * 60 * 1000, now = Date.now(), last = 0;
    try { last = +(sessionStorage.getItem(KEY) || 0); } catch (e) {}
    if (last && now - last < GRACE) return;
    try { sessionStorage.setItem(KEY, String(now)); } catch (e) {}
    window.__rcLoaded = 1;
    var s = document.createElement('script');
    var cur = document.currentScript;
    var site = cur && cur.dataset ? (cur.dataset.site || '') : '';
    s.src = 'https://remoon-counter.pages.dev/counter.js';
    if (site) s.setAttribute('data-site', site);
    s.defer = true;
    (document.head || document.documentElement).appendChild(s);
  } catch (e) {}
})();
