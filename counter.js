/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* Visitor counter — counts at most one visit per visitor every 10 minutes,
   whatever page they open. The number the visitor sees comes from visits.js,
   so nothing here reads the counter database: this only sends one small hit.
   Nothing personal is collected: no cookies, no IP, no user agent. Page path + site name only. */
(function () {
  try {
    if (window.__rcLoaded) return;
    window.__rcLoaded = 1;
    try {
      if (navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl) return;
    } catch (e) {}
    var WIN = 600000; /* 10 دقايق */
    var K = 'rc-hit-at';
    var last = 0;
    try { last = +(localStorage.getItem(K) || 0); } catch (e) {}
    if (!last) { try { last = +(sessionStorage.getItem(K) || 0); } catch (e) {} }
    if (last && (Date.now() - last) < WIN) return;
    var host = (location.hostname || '').toLowerCase();
    if (!host) return;
    var path = location.pathname || '/';
    var url = 'https://remoon-counter.pages.dev/hit?s=' + encodeURIComponent(host) + '&p=' + encodeURIComponent(path);
    function mark() {
      try { localStorage.setItem(K, String(Date.now())); } catch (e) {}
      try { sessionStorage.setItem(K, String(Date.now())); } catch (e) {}
    }
    try {
      var opts = { mode: 'cors', referrerPolicy: 'no-referrer', keepalive: true, credentials: 'omit' };
      var ctrl = null, timer = null;
      try {
        if (typeof AbortController !== 'undefined') {
          ctrl = new AbortController();
          opts.signal = ctrl.signal;
          timer = setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, 4000);
        }
      } catch (e) {}
      function done() { if (timer) { clearTimeout(timer); timer = null; } }
      fetch(url, opts)
        /* أي رد من السيرفر (حتى لو خطأ أو الحد خلص) بيسجّل الوقت، عشان ما نضربش السيرفر مع كل صفحة */
        .then(function (r) { mark(); done(); })
        .catch(function () { done(); });
    } catch (e) {}
  } catch (e) {}
})();
