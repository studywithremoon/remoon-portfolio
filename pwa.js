/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam. All rights reserved. */
/* Install layer: manifest link, service worker, and an in-page install button.
   The button only ever appears after beforeinstallprompt fires, and disappears when
   the app is installed or the browser cannot install it. Nothing here blocks a page:
   every step is wrapped, and a failure leaves the site exactly as it was. */
(function () {
  'use strict';
  if (window.__rePwa) return;
  window.__rePwa = 1;

  var KEY = 're-install-dismissed';
  /* English pages get an English button, Arabic pages the Arabic one. Read at the moment the
     pill is built, not at parse time: pages that switch language in JS (rafeeq and friends)
     set html[lang] after this file runs, and an eager read left an Arabic pill on an English page. */
  function isEN() { try { var l = (document.documentElement.lang || '').toLowerCase(); return l.indexOf('en') === 0 || (!l && location.pathname.indexOf('/en/') === 0); } catch (e) { return false; } }
  function lbls() { return isEN() ? { install: 'Install app', dismiss: 'Dismiss' } : { install: 'ثبّت التطبيق', dismiss: 'إخفاء' }; }
  var LBL = lbls();
  /* Demo samples and internal tool pages are shown to clients as a preview of their own site;
     an "install this app" pill there is noise, so those paths never get it. */
  var SKIP_PATH = /^\/(burger3d|demo-|d-|c-|term1|ra-k7f3q9|tree|pos-preview|kb0e9da15|x7ba5c0db|own-|pf-|mozakra|elsa7er|k7f3-admin-9q2|offer\/|en\/offer\/)/;
  var btn = null;
  var deferred = null;

  function isStandalone() {
    try {
      return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
             window.navigator.standalone === true;
    } catch (e) { return false; }
  }

  function ensureManifest() {
    try {
      if (SKIP_PATH.test(location.pathname)) return;
      if (document.querySelector('link[rel="manifest"]')) return;
      var l = document.createElement('link');
      l.rel = 'manifest';
      l.href = '/manifest.webmanifest';
      document.head.appendChild(l);
    } catch (e) {}
  }

  function registerSW() {
    try {
      if (!('serviceWorker' in navigator)) return;
      if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(function () {});
      });
    } catch (e) {}
  }

  function dismissed() {
    try { return sessionStorage.getItem(KEY) === '1'; } catch (e) { return false; }
  }

  function hide() {
    if (btn && btn.parentNode) btn.parentNode.removeChild(btn);
    btn = null;
    try { document.documentElement.classList.remove('re-pill'); } catch (e) {}
  }

  function show() {
    if (btn || dismissed() || isStandalone()) return;
    LBL = lbls();
    try { if (SKIP_PATH.test(location.pathname)) return; } catch (e) {}
    try { if (document.querySelector('.dmt, .dmb')) return; } catch (e) {}
    try {
      var css = document.createElement('style');
      css.textContent =
        '.re-install{position:fixed;inset-inline-start:14px;bottom:18px;z-index:9000;display:flex;align-items:center;gap:8px;' +
        'background:#0f0e12;color:#f2ede4;border:1px solid rgba(201,169,97,.55);border-radius:999px;' +
        'padding:9px 14px 9px 12px;font:600 13px/1 system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;' +
        'box-shadow:0 10px 28px rgba(0,0,0,.45);cursor:pointer;direction:inherit}' +
        '.re-install:hover{border-color:#c9a961}' +
        '.re-install:focus-visible{outline:3px solid #c9a961;outline-offset:2px}' +
        '.re-install svg{width:16px;height:16px;flex:0 0 auto;color:#c9a961}' +
        '.re-install .x{position:relative;margin-inline-start:2px;opacity:.55;font-weight:400;font-size:15px;padding:0 2px;' +
        'min-width:26px;min-height:26px;display:inline-flex;align-items:center;justify-content:center}' +
        '.re-install .x::after{content:"";position:absolute;left:50%;top:50%;width:44px;height:44px;transform:translate(-50%,-50%)}' +
        '.re-install .x:hover{opacity:1}' +
        'html.re-pill{padding-bottom:66px}' +
        /* On phones the floating pill lands on top of real text (it covered the contact
           row on /about/). Below 481px it sits in the page flow at the end instead, so it
           can never cover a line; nothing else about it changes. */
        '@media(max-width:480px){.re-install{position:static;inset:auto;margin:18px auto 6px;' +
        'box-shadow:none;width:max-content;max-width:calc(100% - 28px);justify-content:center}' +
        'html.re-pill{padding-bottom:0}}' +
        '@media print{.re-install{display:none!important}}';
      document.head.appendChild(css);

      btn = document.createElement('div');
      btn.className = 're-install';
      btn.setAttribute('role', 'button');
      btn.setAttribute('tabindex', '0');
      btn.setAttribute('aria-label', LBL.install);
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
        'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/>' +
        '<path d="M7 10l5 5 5-5"/><path d="M5 21h14"/></svg><span>' + LBL.install + '</span>' +
        '<span class="x" role="button" tabindex="0" aria-label="' + LBL.dismiss + '">×</span>';

      function install(ev) {
        if (ev && ev.target && ev.target.className === 'x') {
          try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
          hide();
          return;
        }
        if (!deferred) return;
        var p = deferred;
        deferred = null;
        hide();
        try {
          p.prompt();
          p.userChoice.then(function () { try { p = null; } catch (e) {} }).catch(function () {});
        } catch (e) {}
      }
      btn.addEventListener('click', install);
      btn.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); install(e); }
      });
      document.body.appendChild(btn);
      /* if the page switches language while the pill is on screen, follow it */
      try {
        var lblEl = btn.querySelector('span'), xEl = btn.querySelector('.x');
        new MutationObserver(function () {
          if (!btn) return;
          var L = lbls();
          if (lblEl) lblEl.textContent = L.install;
          if (xEl) xEl.setAttribute('aria-label', L.dismiss);
          btn.setAttribute('aria-label', L.install);
        }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-lang'] });
      } catch (e) {}
      /* keep the end of the page clear of the pill */
      try { document.documentElement.classList.add('re-pill'); } catch (e) {}
      /* the pill is fixed, so it sits on top of whatever scrolls under it. The footer is
         the one block that always ends up there, so hide the pill while a footer is on
         screen instead of covering the last line of the page. */
      try {
        var foot = document.querySelector('footer, .ft, .footer, #foot');
        /* Phones put the pill in the flow (see the 481px media query above): it can never sit
           on top of anything there, so it must not be hidden near the footer either. */
        var floating = !window.matchMedia || window.matchMedia('(min-width:481px)').matches;
        if (foot && floating && 'IntersectionObserver' in window) {
          var fio = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
              if (!btn) return;
              btn.style.visibility = en.isIntersecting ? 'hidden' : 'visible';
              btn.style.pointerEvents = en.isIntersecting ? 'none' : '';
            });
          }, { threshold: 0 });
          fio.observe(foot);
        }
      } catch (e) {}
    } catch (e) { btn = null; }
  }

  try {
    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferred = e;
      show();
    });
    window.addEventListener('appinstalled', function () { deferred = null; hide(); });
    if (isStandalone()) { /* already installed: never show */ }
  } catch (e) {}

  ensureManifest();
  registerSW();
})();
