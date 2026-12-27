/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam. All rights reserved. · Original work: https://remoon.is-a.dev/ · Unauthorized copying, reuse or redistribution is prohibited. */
/* Content protection: right click, long press, text selection, copy/cut, image drag,
   view-source and save/print shortcuts. Form fields stay fully usable. */
(function () {
  'use strict';
  try {
    var EDITABLE = 'input,textarea,select,option,[contenteditable=""],[contenteditable="true"],.rx-allow-copy';

    function editable(el) {
      try { return !!(el && el.closest && el.closest(EDITABLE)); } catch (e) { return false; }
    }
    function stop(e) {
      try { e.preventDefault(); } catch (x) {}
      try { e.stopPropagation(); } catch (x) {}
      return false;
    }

    /* 0 · frame-busting. A meta CSP ignores frame-ancestors, so this is the only
       clickjacking defence GitHub Pages allows: if the page is framed, break out;
       when the parent is cross-origin and blocks navigation, hide the page. */
    try {
      if (window.top !== window.self) {
        try { window.top.location = window.self.location; }
        catch (e2) { document.documentElement.style.display = 'none'; }
      }
    } catch (e1) {}

    /* 1 · right click and mobile long press */
    document.addEventListener('contextmenu', function (e) {
      if (editable(e.target)) return;
      stop(e);
    }, true);

    /* 2 · copy and cut outside form fields */
    document.addEventListener('copy', function (e) { if (editable(e.target)) return; stop(e); }, true);
    document.addEventListener('cut', function (e) { if (editable(e.target)) return; stop(e); }, true);

    /* 3 · dragging images, videos and links out of the page */
    document.addEventListener('dragstart', function (e) {
      var t = e.target;
      if (t && (t.tagName === 'IMG' || t.tagName === 'VIDEO' || t.tagName === 'A')) return stop(e);
    }, true);

    /* 4 · keyboard shortcuts */
    document.addEventListener('keydown', function (e) {
      var k = (e.key || '').toLowerCase();
      var mod = e.ctrlKey || e.metaKey;
      var inField = editable(e.target);
      if (k === 'f12') return stop(e);
      if (mod && e.altKey && (k === 'i' || k === 'j' || k === 'c' || k === 'u')) return stop(e);
      if (mod && e.shiftKey && (k === 'i' || k === 'j' || k === 'c' || k === 'k')) return stop(e);
      if (mod && !e.shiftKey) {
        if (k === 'u' || k === 'p') return stop(e);
        if (k === 's' && !inField) return stop(e);
        if (k === 'a' && !inField) return stop(e);
        if (k === 'c' && !inField) return stop(e);
      }
    }, true);

    /* 5 · starting a text selection outside form fields */
    document.addEventListener('selectstart', function (e) {
      if (editable(e.target)) return;
      stop(e);
    }, true);

    /* 6 · images: no native drag and no long press menu */
    function harden() {
      var imgs = document.images || [];
      for (var i = 0; i < imgs.length; i++) {
        try {
          imgs[i].setAttribute('draggable', 'false');
          if (!imgs[i].dataset.rxGuard) {
            imgs[i].dataset.rxGuard = '1';
            imgs[i].addEventListener('contextmenu', function (e) { if (!editable(e.target)) stop(e); });
          }
        } catch (e) {}
      }
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', harden);
    } else {
      harden();
    }
    try {
      if (window.MutationObserver) {
        new MutationObserver(harden).observe(document.documentElement, { childList: true, subtree: true });
      }
    } catch (e) {}

    /* 7 · ownership notice in the console */
    try {
      console.log('%c© 2026 Remoon Esam — All rights reserved.', 'font:700 14px/1.7 system-ui,sans-serif;color:#c9a961');
      console.log('%cThis site, its code, design and images belong to Remoon Esam (https://remoon.is-a.dev/). Copying, reusing or redistributing any part of it without written permission is not allowed.', 'font:400 12px/1.7 system-ui,sans-serif;color:#8d8375');
    } catch (e) {}
  } catch (e) {}
})();
/* Install layer (manifest + service worker + install button). Loaded here so every page gets it
   without touching each page. Failures are silent and never affect protection. */
(function(){try{var s=document.createElement('script');s.src='/pwa.js?v=6';s.defer=true;document.head.appendChild(s);}catch(e){}})();
