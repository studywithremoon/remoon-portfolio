/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* Keeps the visit counter's /stats read to once per session per 60s.
   The number shown stays correct; only repeated reads of the same value
   inside the same minute are served from memory. Visit counting itself
   lives in counter.js and is not touched here. */
(function () {
  var TTL = 60000;
  var KEY = 'rcstats:';
  var of = window.fetch;
  if (!of || !window.sessionStorage) return;
  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    if (url.indexOf('remoon-hits-api.khedma-app.workers.dev/stats') === -1) {
      return of.apply(this, arguments);
    }
    var k = KEY + url;
    try {
      var raw = sessionStorage.getItem(k);
      if (raw) {
        var o = JSON.parse(raw);
        if (o && o.t && (Date.now() - o.t) < TTL) {
          return Promise.resolve(new Response(o.b, {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
          }));
        }
      }
    } catch (e) {}
    return of.apply(this, arguments).then(function (r) {
      try {
        r.clone().text().then(function (t) {
          try { sessionStorage.setItem(k, JSON.stringify({ t: Date.now(), b: t })); } catch (e) {}
        });
      } catch (e) {}
      return r;
    });
  };
})();
