/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* Country-based language on the home pair. Free, no dependencies.
   Rules: a country of EG gets Arabic; anywhere else gets English.
   A choice the visitor makes himself wins for the whole session. */
(function () {
  var d = document, h = d.documentElement;
  var S = null;
  try { S = window.sessionStorage; } catch (e) {}
  var KEY = 'glang', UKEY = 'glang_user';
  var lang = (h.getAttribute('lang') || 'en').toLowerCase().slice(0, 2);
  var twin = h.getAttribute('data-twin');
  if (!twin || (lang !== 'ar' && lang !== 'en')) return;
  var other = lang === 'ar' ? 'en' : 'ar';
  /* never bounce a crawler: it must see the page it asked for */
  if (/bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly/i.test(navigator.userAgent)) return;

  function get(k) { try { return S && S.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { S && S.setItem(k, v); } catch (e) {} }

  function go(target) {
    var q = location.search.replace(/([?&])gl=[^&]*&?/, '$1').replace(/[?&]$/, '');
    location.replace(twin + q + location.hash);
  }

  /* remember a deliberate language switch */
  d.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var u;
    try { u = new URL(a.href, location.href); } catch (err) { return; }
    if (u.origin !== location.origin) return;
    var path = u.pathname.replace(/index\.html$/, '');
    var t = path === new URL(twin, location.href).pathname ? other : null;
    if (!t) return;
    set(KEY, t); set(UKEY, t);
  }, true);

  /* an explicit choice, or a decision already made this session */
  var chosen = get(UKEY);
  if (chosen && chosen !== lang) { go(); return; }
  var decided = get(KEY);
  if (decided && decided !== lang) { go(); return; }
  if (decided === lang || chosen === lang) return;

  /* forced value for testing: ?gl=eg / ?gl=other */
  var forced = (location.search.match(/[?&]gl=([a-z]{2,5})/) || [])[1];
  if (forced) { finish(forced === 'eg' ? 'ar' : 'en'); return; }

  /* neutral cover until the country is known */
  var splash = d.createElement('div');
  splash.id = 'gl-splash';
  splash.setAttribute('aria-hidden', 'true');
  splash.style.cssText = 'position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483647;background:#080706;' +
    'display:flex;align-items:center;justify-content:center;color:#c9a961;' +
    "font:600 22px/1 'Cormorant Garamond',Georgia,serif;letter-spacing:.03em";
  splash.textContent = 'Remoon Esam';
  (h.appendChild ? h : d.body || h).appendChild(splash);

  function reveal() { if (splash && splash.parentNode) splash.parentNode.removeChild(splash); }

  var done = false;
  function finish(want) {
    if (done) return; done = true;
    set(KEY, want);
    if (want !== lang) { go(); return; }
    reveal();
  }

  var timer = setTimeout(function () { finish(lang); }, 1500);
  try {
    fetch('https://remoon-geo.pages.dev/', { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        clearTimeout(timer);
        var c = String((j && (j.country || j.country_code)) || '').toUpperCase();
        finish(c === 'EG' ? 'ar' : 'en');
      })
      .catch(function () { clearTimeout(timer); finish(lang); });
  } catch (e) { clearTimeout(timer); finish(lang); }
})();
