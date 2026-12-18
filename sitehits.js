/* © 2026 Remoon Esam. All rights reserved. */
/* Small "visits to this site" line for any site that loads it.
   Reads the site's own count from the shared counter and stays hidden if the
   counter does not answer — it never prints a made-up number. */
(function () {
  var HOST = (location.hostname || '').toLowerCase();
  if (!HOST) return;
  var API = 'https://remoon-hits-api.khedma-app.workers.dev/stats?s=' + encodeURIComponent(HOST);

  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  function box() {
    var el = document.getElementById('sitehits');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'sitehits';
    el.setAttribute('dir', 'rtl');
    el.style.cssText = 'display:none;margin:22px auto 96px;max-width:640px;padding:0 16px;text-align:center;' +
      'font:12.5px/1.9 system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;opacity:.62;letter-spacing:.01em';
    var f = document.querySelector('footer');
    if (f && f.parentNode) f.parentNode.insertBefore(el, f);
    else (document.body || document.documentElement).appendChild(el);
    return el;
  }

  function show(n) {
    var el = box();
    el.textContent = 'زيارات الموقع: ' + fmt(n);
    el.style.display = 'block';
  }

  function run() {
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
