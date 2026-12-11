/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* Remoon Esam - visitor counter loader.
   The counter itself lives on our own server: https://remoon-counter.pages.dev/counter.js
   Nothing personal is collected: no cookies, no IP, no user agent. Page path + site name only. */
(function () {
  try {
    if (window.__rcLoaded) return;
    window.__rcLoaded = 1;
    var s = document.createElement('script');
    s.src = 'https://remoon-counter.pages.dev/counter.js';
    s.defer = true;
    (document.head || document.documentElement).appendChild(s);
  } catch (e) {}
})();
