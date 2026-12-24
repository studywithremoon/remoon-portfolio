/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* Build guard for the /tree/ mirror: if giftree ships a new build while a tab is open,
   reload once so nobody keeps running a stale bundle. It lives in its own file because
   an inline copy changes text with every build, which changes its CSP hash and breaks
   the page until the policy is regenerated. */
(function () {
  'use strict';
  function base() {
    try {
      var s = document.currentScript || document.querySelector('script[src*="vercheck.js"]');
      var src = s ? (s.getAttribute('src') || '') : '';
      return src.replace(/[^/]*$/, '') || '/tree/';
    } catch (e) { return '/tree/'; }
  }
  function check() {
    try {
      if (sessionStorage.getItem('xt_bg') === '1') return;
      if (document.visibilityState !== 'visible') return;
      var a = document.activeElement;
      if (a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA' || a.isContentEditable)) return;
      var g = document.getElementById('gMsg');
      if (g && g.value && g.value.length) return;
      try { var q = JSON.parse(localStorage.getItem('xt_q') || '[]'); if (q && q.length) return; } catch (e) {}
      if (!window.__XT_BUILD) return;
      fetch(base() + 'ver.txt?g=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.text(); })
        .then(function (t) {
          t = (t || '').trim();
          if (!t || t === window.__XT_BUILD) return;
          sessionStorage.setItem('xt_bg', '1');
          location.reload();
        })
        .catch(function () {});
    } catch (e) {}
  }
  if (document.readyState === 'complete') setTimeout(check, 1500);
  else window.addEventListener('load', function () { setTimeout(check, 1500); });
})();
