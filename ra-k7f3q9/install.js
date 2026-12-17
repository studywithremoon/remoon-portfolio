/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam. All rights reserved. */
/* Install pill for Today Skill (/ra-k7f3q9/ only). The main site's pwa.js skips this
   path on purpose, so this page brings its own button and its own manifest.
   The button only ever appears after the browser fires beforeinstallprompt, and it
   disappears once the app is installed or the visitor dismisses it. Every step is
   wrapped: if anything fails, the page stays exactly as it was. */
(function () {
  'use strict';
  if (window.__tsInstall) return;
  window.__tsInstall = 1;

  var KEY = 'ts-install-dismissed';
  var EN = (function () { try { return (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0; } catch (e) { return false; } })();
  var LBL = EN ? { install: 'Install app', dismiss: 'Dismiss' } : { install: 'ثبّت التطبيق', dismiss: 'إخفاء' };
  var btn = null;
  var deferred = null;

  function standalone() {
    try {
      return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
             window.navigator.standalone === true;
    } catch (e) { return false; }
  }

  function dismissed() {
    try { return sessionStorage.getItem(KEY) === '1'; } catch (e) { return false; }
  }

  function hide() {
    if (btn && btn.parentNode) btn.parentNode.removeChild(btn);
    btn = null;
    try { document.documentElement.classList.remove('ts-pill'); } catch (e) {}
  }

  function show() {
    if (btn || dismissed() || standalone() || !deferred) return;
    try {
      var css = document.createElement('style');
      css.textContent =
        '.ts-install{position:fixed;inset-inline-start:14px;bottom:18px;z-index:9000;display:flex;align-items:center;gap:9px;' +
        'background:#0f1216;color:#e9f6f4;border:1px solid rgba(45,212,191,.5);border-radius:999px;' +
        'padding:9px 13px 9px 11px;font:600 13px/1 "Cairo",system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;' +
        'box-shadow:0 10px 28px rgba(0,0,0,.5);cursor:pointer}' +
        '.ts-install:hover{border-color:#2dd4bf}' +
        '.ts-install:focus-visible{outline:3px solid #2dd4bf;outline-offset:3px}' +
        '.ts-install svg{width:16px;height:16px;flex:0 0 auto;color:#2dd4bf}' +
        '.ts-install .x{margin-inline-start:3px;opacity:.5;font-weight:400;font-size:15px;padding:0 2px;line-height:1}' +
        '.ts-install .x:hover{opacity:1}' +
        'html.ts-pill{padding-bottom:66px}' +
        '@media print{.ts-install{display:none!important}}';
      document.head.appendChild(css);

      btn = document.createElement('div');
      btn.className = 'ts-install';
      btn.setAttribute('role', 'button');
      btn.setAttribute('tabindex', '0');
      btn.setAttribute('aria-label', EN ? 'Install the Today Skill app' : 'ثبّت تطبيق Today Skill');
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
        'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/>' +
        '<path d="M7 10l5 5 5-5"/><path d="M5 21h14"/></svg><span>' + LBL.install + '</span>' +
        '<span class="x" role="button" tabindex="0" aria-label="' + LBL.dismiss + '">×</span>';

      btn.addEventListener('click', function (e) {
        try {
          if (e.target && e.target.className === 'x') {
            try { sessionStorage.setItem(KEY, '1'); } catch (err) {}
            hide();
            return;
          }
          if (!deferred) return;
          var p = deferred.prompt();
          deferred = null;
          hide();
          if (p && p.then) p.catch(function () {});
        } catch (err) { hide(); }
      });
      btn.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); btn.click(); }
      });

      document.body.appendChild(btn);
      try { document.documentElement.classList.add('ts-pill'); } catch (e) {}
    } catch (e) { btn = null; }
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    try { e.preventDefault(); } catch (err) {}
    deferred = e;
    show();
  });
  window.addEventListener('appinstalled', function () { deferred = null; hide(); });
  try {
    if (window.matchMedia) {
      var mq = window.matchMedia('(display-mode: standalone)');
      if (mq && mq.addEventListener) mq.addEventListener('change', function () { if (standalone()) hide(); });
    }
  } catch (e) {}
})();
