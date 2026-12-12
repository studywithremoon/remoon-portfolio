/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* Visitor counter — every real page view is counted once per session, exactly like the
   original counter script, and nothing here reads the counter database.
   It fails quietly: if the counter is slow or down the page is not affected at all.
   Nothing personal is collected: no cookies, no IP, no user agent. Page path + site name only. */
(function () {
  try {
    if (window.__rcLoaded) return;
    window.__rcLoaded = 1;
    try {
      if (navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl) return;
    } catch (e) {}
    var host = (location.hostname || '').toLowerCase();
    if (!host) return;
    var path = location.pathname || '/';
    var k = 'rc:' + path;
    try { if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, '1'); } catch (e) {}
    var url = 'https://remoon-hits-api.khedma-app.workers.dev/hit?s=' + encodeURIComponent(host) + '&p=' + encodeURIComponent(path);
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
      fetch(url, opts).then(done, done);
    } catch (e) {}
  } catch (e) {}
})();
