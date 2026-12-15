/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* Visitor counter — one real visit counts once.
   Rules, in order: privacy signals, automation, prerender, then a short settle delay
   so a language redirect does not count the same visit twice.
   It fails quietly: if the counter is slow or down the page is not affected at all.
   Nothing personal is collected: no cookies, no IP, no user agent. Page path + site name only. */
(function () {
  try {
    if (window.__rcLoaded) return;
    window.__rcLoaded = 1;
    try {
      if (navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl) return;
    } catch (e) {}
    try { if (navigator.webdriver === true) return; } catch (e) {}
    try { if (/headless|phantomjs|electron|puppeteer|playwright/i.test(navigator.userAgent || '')) return; } catch (e) {}
    try { if (document.prerendering === true) return; } catch (e) {}
    var host = (location.hostname || '').toLowerCase();
    if (!host) return;
    var path = location.pathname || '/';
    var k = 'rc:' + path;
    try { if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, '1'); } catch (e) {}
    var url = 'https://remoon-hits-api.khedma-app.workers.dev/hit?s=' + encodeURIComponent(host) + '&p=' + encodeURIComponent(path);
    var fired = false, timer = null;
    function send() {
      if (fired) return;
      fired = true;
      if (timer) { clearTimeout(timer); timer = null; }
      try {
        var opts = { mode: 'cors', referrerPolicy: 'no-referrer', keepalive: true, credentials: 'omit' };
        var ctrl = null, abort = null;
        try {
          if (typeof AbortController !== 'undefined') {
            ctrl = new AbortController();
            opts.signal = ctrl.signal;
            abort = setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, 4000);
          }
        } catch (e) {}
        function done() { if (abort) { clearTimeout(abort); abort = null; } }
        fetch(url, opts).then(done, done);
      } catch (e) {}
    }
    timer = setTimeout(send, 1200);
    window.addEventListener('pagehide', function () {
      if (timer) { clearTimeout(timer); timer = null; }
    });
  } catch (e) {}
})();
