/* © 2026 Remoon Esam. All rights reserved. */
/* Small "visits to this site" line for any site that loads it.
   Reads the site's own count from the shared counter and stays hidden if the
   counter does not answer — it never prints a made-up number. */
(function () {
  var HOST = (location.hostname || '').toLowerCase();
  if (!HOST) return;
  var EN = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  /* A fixed pill can land on top of a form field on short screens. On pages that
     ask for input, the number is not worth covering the form. */
  function hasForm() {
    try { return !!document.querySelector('form input:not([type=hidden]), form textarea, form select'); }
    catch (e) { return false; }
  }
  var API = 'https://remoon-hits-api.khedma-app.workers.dev/stats?s=' + encodeURIComponent(HOST);

  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  function box() {
    var el = document.getElementById('sitehits');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'sitehits';
    el.setAttribute('dir', EN ? 'ltr' : 'rtl');
    el.style.cssText = 'display:none;position:fixed;inset-inline-start:12px;bottom:84px;z-index:9;' +
      'padding:4px 11px;border-radius:999px;background:rgba(8,12,24,.55);color:rgba(255,255,255,.78);' +
      'font:11.5px/1.7 system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;letter-spacing:.01em;' +
      'pointer-events:none;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)';
    (document.body || document.documentElement).appendChild(el);
    return el;
  }

  function show(n) {
    var el = box();
    el.textContent = (EN ? 'Site visits: ' : 'زيارات الموقع: ') + fmt(n);
    el.style.display = 'block';
  }

  function run() {
    if (hasForm()) return;
    fetch(API, { cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        var n = d && (d.total != null ? d.total : d.count);
        if (typeof n === 'number' && n > 0) show(n);
      })
      .catch(function () {});
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
