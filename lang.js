/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* Language router, v5.
   1) Pages that have an English twin (/en/... with hreflang): redirect to the twin, same as before.
   2) Pages with no twin: swap the text in place on the same URL, using data-en attributes.
   Discovery: visitor country from https://giftree.pages.dev/api/country (fallback https://remoon-geo.pages.dev/geo),
   then the browser language. The country is cached for 7 days so a second visit costs nothing.
   A manual pick (the pill, or ?lang=ar|en) always wins and is remembered. Nothing paints before the language is decided. */
(function () {
  var d = document, h = d.documentElement, W = window;
  var AR = ['SA','AE','EG','MA','DZ','TN','LY','SD','JO','LB','SY','IQ','KW','QA','BH','OM','YE','PS','MR','SO','DJ','KM'];
  var CC = 'remoon_cc', PREF = 'remoon_lang', WAIT = 'lg-wait';
  var BOT = /bot|crawl|spider|slurp|bingpreview|google-inspectiontool|lighthouse|headless|facebookexternalhit|whatsapp|telegrambot/i.test(navigator.userAgent || '');

  function cur() { return ((h.lang || 'en').slice(0, 2) || 'en').toLowerCase(); }
  function other() { return cur() === 'ar' ? 'en' : 'ar'; }
  function twin() {
    // an explicit /ar/ URL is an Arabic choice, never redirected
    if (location.pathname.indexOf('/ar/') === 0) return null;
    var l = d.querySelector('link[rel="alternate"][hreflang="' + other() + '"]');
    if (!l) return null;
    var u = l.getAttribute('href') || '';
    // a same-URL language page (?lang=en on the same path) is not a redirect twin
    try { if (new URL(u, location.href).pathname === location.pathname) return null; } catch (e) {}
    return u;
  }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function sget(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function sset(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  function go(u) { try { location.replace(u); } catch (e) { location.href = u; } }
  function browserLang() { return (navigator.language || '').toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en'; }
  // an Arabic browser always gets Arabic, whatever country the IP resolves to
  // (VPN, roaming, travel). The country only decides for non-Arabic browsers.
  function langFor(c) { if (browserLang() === 'ar') return 'ar'; return c ? (AR.indexOf(c) >= 0 ? 'ar' : 'en') : browserLang(); }

  // ---- country cache (7 days) -------------------------------------------------
  function ccGet() {
    try {
      var o = JSON.parse(get(CC) || 'null');
      if (o && o.c && (Date.now() - (o.t || 0)) < 604800000) return o.c;
    } catch (e) {}
    return '';
  }
  function ccSet(c) {
    if (!c) return;
    try { set(CC, JSON.stringify({ c: c, t: Date.now() })); } catch (e) {}
  }
  function fetchCountry() {
    var urls = ['https://remoon-geo.pages.dev/geo', 'https://giftree.pages.dev/api/country'];
    function one(u) {
      var ctrl = W.AbortController ? new W.AbortController() : null;
      var timer = setTimeout(function () { try { if (ctrl) ctrl.abort(); } catch (e) {} }, 600);
      return fetch(u, { mode: 'cors', credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer', signal: ctrl ? ctrl.signal : undefined })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          clearTimeout(timer);
          var c = ((j && (j.country || j.cf && j.cf.country)) || '').toUpperCase();
          if (!/^[A-Z]{2}$/.test(c)) throw 0;
          return c;
        })
        .catch(function () { clearTimeout(timer); throw 0; });
    }
    // both endpoints in parallel, first valid answer wins: a slow or blocked
    // endpoint now costs one 600ms timeout instead of two in a row
    return new Promise(function (resolve, reject) {
      var left = urls.length, done = false;
      urls.forEach(function (u) {
        one(u).then(function (c) {
          if (done) return;
          done = true; ccSet(c); resolve(c);
        }, function () {
          left--;
          if (!left && !done) reject(new Error('geo'));
        });
      });
    });
  }

  // ---- hold the paint until the language is known -----------------------------
  var held = false, holdTimer = null;
  function hold() {
    if (held || !d.head) return;
    held = true;
    var s = d.createElement('style');
    s.id = 'lg-hold';
    s.textContent = 'html.' + WAIT + ' body{visibility:hidden}';
    d.head.appendChild(s);
    h.className += (h.className ? ' ' : '') + WAIT;
    holdTimer = setTimeout(release, 800);
  }
  function release() {
    if (!held) return;
    held = false;
    clearTimeout(holdTimer);
    h.className = h.className.replace(new RegExp('(^|\\s)' + WAIT + '(?=\\s|$)', 'g'), ' ').replace(/\s+/g, ' ').replace(/^ | $/g, '');
    var s = d.getElementById('lg-hold');
    if (s && s.parentNode) s.parentNode.removeChild(s);
  }

  // ---- in-place swap for pages that have no English twin ----------------------
  var swapped = false;
  function head(lang) {
    var en = lang === 'en';
    var t = d.querySelector('title[data-en]');
    if (t) {
      if (!t.hasAttribute('data-ar')) t.setAttribute('data-ar', t.textContent);
      t.textContent = en ? t.getAttribute('data-en') : t.getAttribute('data-ar');
    }
    Array.prototype.forEach.call(d.querySelectorAll('meta[data-en]'), function (m) {
      if (!m.hasAttribute('data-ar')) m.setAttribute('data-ar', m.getAttribute('content') || '');
      m.setAttribute('content', en ? m.getAttribute('data-en') : m.getAttribute('data-ar'));
    });
  }

  function swapTo(lang) {
    var els = d.querySelectorAll('[data-en],[data-en-alt]');
    if (!els.length) return false;
    for (var i = 0; i < els.length; i++) {
      var el = els[i], en = el.getAttribute('data-en');
      if (el.hasAttribute('data-en-alt')) {
        if (!el.hasAttribute('data-ar-alt')) el.setAttribute('data-ar-alt', el.getAttribute('alt') || '');
        el.setAttribute('alt', lang === 'en' ? el.getAttribute('data-en-alt') : el.getAttribute('data-ar-alt'));
      }
      if (en === null) continue;
      var tag = el.tagName;
      if (tag === 'META') {
        if (!el.hasAttribute('data-ar-content')) el.setAttribute('data-ar-content', el.getAttribute('content') || '');
        el.setAttribute('content', lang === 'en' ? en : el.getAttribute('data-ar-content'));
        continue;
      }
      if (tag === 'TITLE') {
        if (!el.hasAttribute('data-ar-text')) el.setAttribute('data-ar-text', el.textContent);
        el.textContent = lang === 'en' ? en : el.getAttribute('data-ar-text');
        continue;
      }
      if (tag === 'INPUT' || tag === 'TEXTAREA') {
        if (!el.hasAttribute('data-ar-ph')) el.setAttribute('data-ar-ph', el.getAttribute('placeholder') || '');
        el.setAttribute('placeholder', lang === 'en' ? en : el.getAttribute('data-ar-ph'));
        continue;
      }
      if (el.hasAttribute('aria-label') || el.getAttribute('data-en-aria') !== null) {
        if (!el.hasAttribute('data-ar-aria')) el.setAttribute('data-ar-aria', el.getAttribute('aria-label') || '');
        el.setAttribute('aria-label', lang === 'en' ? (el.getAttribute('data-en-aria') || en) : el.getAttribute('data-ar-aria'));
      }
      if (el.hasAttribute('data-en-alt')) {
        if (!el.hasAttribute('data-ar-alt')) el.setAttribute('data-ar-alt', el.getAttribute('alt') || '');
        el.setAttribute('alt', lang === 'en' ? el.getAttribute('data-en-alt') : el.getAttribute('data-ar-alt'));
      }
      if (!el.hasAttribute('data-ar')) el.setAttribute('data-ar', el.textContent);
      el.textContent = lang === 'en' ? en : el.getAttribute('data-ar');
      if (el.hasAttribute('data-en-title')) {
        if (!el.hasAttribute('data-ar-title')) el.setAttribute('data-ar-title', el.getAttribute('title') || '');
        el.setAttribute('title', lang === 'en' ? el.getAttribute('data-en-title') : el.getAttribute('data-ar-title'));
      }
    }
    if (lang === 'en') { h.lang = 'en'; h.dir = 'ltr'; }
    swapped = lang === 'en';
    try { head(lang); } catch (e) {}
    try { d.dispatchEvent(new CustomEvent('remoon:lang', { detail: { lang: lang } })); } catch (e) {}
    return true;
  }
  // some blocks are injected after the first pass (share/credit widgets): sweep them again
  function late() {
    try {
      var els = d.querySelectorAll('[data-en]:not([data-ar]),[data-en-alt]:not([data-ar-alt])');
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        if (el.tagName === 'META' || el.tagName === 'TITLE') continue;
        if (!el.hasAttribute('data-ar')) el.setAttribute('data-ar', el.textContent);
        el.textContent = el.getAttribute('data-en');
      }
      if (h.lang === 'en') { h.lang = 'en'; h.dir = 'ltr'; }
    } catch (e) {}
  }

  function watch() {
    if (!window.MutationObserver) return;
    var tmr = null;
    try {
      new MutationObserver(function () {
        if (tmr) return;
        tmr = setTimeout(function () { tmr = null; late(); }, 120);
      }).observe(d.body, { childList: true, subtree: true });
    } catch (e) {}
  }

  function applySwap(lang) {
    if (lang === 'en') {
      if (!swapped) swapTo('en');
      if (window.addEventListener) { window.addEventListener('load', function () { if (swapped) late(); }); setTimeout(function () { if (swapped) late(); }, 700); setTimeout(function () { if (swapped) late(); }, 1600); watch(); }
    } else if (swapped) {
      swapTo('ar');
    }
  }

  // ---- widgets that render their own strings follow the page language ----------
  d.addEventListener('remoon:lang', function (e) {
    var sc = d.querySelector('script[src*="reviews.js"]');
    if (!sc || !sc.parentNode) return;
    var root = d.querySelector('[data-reviews]');
    if (root) root.innerHTML = '';
    var n = sc.cloneNode(false);
    n.setAttribute('data-lang', e.detail && e.detail.lang === 'en' ? 'en' : 'ar');
    sc.parentNode.insertBefore(n, sc.nextSibling);
    sc.parentNode.removeChild(sc);
  });

  // ---- routing ---------------------------------------------------------------
  var t = h.hasAttribute('data-inline-lang') ? null : twin();
  var gq = /[?&]geo=([A-Za-z]{2})(?![a-z])/i.exec(location.search);
  var forced = gq ? gq[1].toUpperCase() : '';
  var q = /[?&]lang=(ar|en)(?![a-z])/i.exec(location.search);
  if (q) {
    var want = q[1].toLowerCase();
    set(PREF, want);
    if (t) { if (want !== cur()) { go(t); return; } }
    else if (want !== cur()) {
      // same-URL page: swap as soon as the DOM is ready
      if (d.readyState === 'loading') { hold(); d.addEventListener('DOMContentLoaded', function () { applySwap(want); release(); pill(); }); }
      else { applySwap(want); pill(); }
      return;
    }
  }

  var pref = get(PREF);
  var jumped = sget('remoon_jumped') === '1';

  function route(lang) {
    // an explicit /en/ URL is an English choice, exactly like /ar/ on the other side
    if (location.pathname.indexOf('/en/') === 0) return;
    if (!t || lang === cur() || jumped || BOT) return;
    sset('remoon_jumped', '1');
    go(t);
  }

  if (t) {
    // ---- twin page: redirect (unchanged behaviour, now flash-free) ----
    if (pref) { route(pref); }
    else if (!jumped && !BOT && !/[?&]nolang=1/.test(location.search)) {
      var c0 = forced || ccGet();
      if (c0) { route(langFor(c0)); }
      else if (browserLang() === 'ar') { route('ar'); }
      else {
        hold();
        fetchCountry().then(function (c) { release(); route(langFor(c)); })
          .catch(function () { release(); route(browserLang()); });
      }
    }
  } else {
    // ---- same-URL page: in-place swap ----
    var hasEN = !!d.querySelector('[data-en]');
    if (hasEN && !BOT) {
      var target = pref || (forced || ccGet() ? langFor(forced || ccGet()) : (browserLang() === 'ar' ? 'ar' : null));
      if (target) {
        if (target === 'en' && cur() !== 'en') {
          if (d.readyState === 'loading') { hold(); d.addEventListener('DOMContentLoaded', function () { applySwap('en'); release(); pill(); }); }
          else { applySwap('en'); }
        }
      } else if (!/[?&]nolang=1/.test(location.search)) {
        hold();
        fetchCountry().then(function (c) { var l = langFor(c); if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', function () { applySwap(l); release(); pill(); }); else { applySwap(l); release(); } })
          .catch(function () { var l = browserLang(); if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', function () { applySwap(l); release(); pill(); }); else { applySwap(l); release(); } });
      }
    }
  }

  // ---- switcher pill ---------------------------------------------------------
  function pill() {
    if (d.getElementById('lgpill')) return;
    if (d.querySelector('a.lang[href]')) return; // page ships its own switcher
    if (!d.body) { d.addEventListener('DOMContentLoaded', pill); return; }
    var sameUrl = !t;
    if (sameUrl && !d.querySelector('[data-en]')) return;
    var a = d.createElement('a');
    a.id = 'lgpill';
    var toEN = cur() === 'ar';
    a.textContent = toEN ? 'English' : 'العربية';
    if (!sameUrl) {
      a.href = t;
      a.setAttribute('hreflang', other());
      a.setAttribute('rel', 'alternate');
    } else {
      a.href = '#';
      a.setAttribute('role', 'button');
    }
    a.setAttribute('aria-label', toEN ? 'Read this page in English' : 'Switch to Arabic');
    a.className = 'lgpill-inline';
    if (!d.getElementById('lg-hit')) {
      var _hs = d.createElement('style');
      _hs.id = 'lg-hit';
      // the pill is 83x29 at most widths: the ::after widens the tap target to ~99x52
      // without moving or resizing the pill itself.
      _hs.textContent = '#lgpill::after{content:"";position:absolute;left:-8px;right:-8px;top:50%;'
        + 'transform:translateY(-50%);height:52px}';
      (d.head || d.documentElement).appendChild(_hs);
    }
    var INLINE = 'position:relative;font:600 13px/1 system-ui,Tahoma,sans-serif;padding:8px 13px;border-radius:999px;'
      + 'background:rgba(230,205,134,.10);color:#e6cd86;border:1px solid rgba(230,205,134,.45);'
      + 'text-decoration:none;white-space:nowrap;display:inline-block;vertical-align:middle;margin:0 2px;flex:0 0 auto';
    var narrow = W.innerWidth < 620;
    if (narrow) INLINE += ';font-size:11.5px;padding:6px 9px';
    var FIXED = 'position:fixed;top:10px;inset-inline-end:12px;z-index:2147483000;'
      + 'font:600 12.5px/1 system-ui,Tahoma,sans-serif;padding:9px 13px;border-radius:999px;'
      + 'background:rgba(10,9,12,.9);color:#e6cd86;border:1px solid rgba(241,235,221,.28);'
      + 'backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);text-decoration:none;white-space:nowrap';
    var host = null, sel = ['.top .r', 'header .in nav', 'header nav', '.top', 'header', 'nav'];
    // only a wide bar pinned near the top counts as a header; anything else falls back to a floating pill
    for (var i = 0; i < sel.length && !host; i++) {
      var c = d.querySelector(sel[i]);
      if (!c || !c.getClientRects().length || getComputedStyle(c).visibility === 'hidden') continue;
      var rc = c.getBoundingClientRect();
      // only a real top-of-page bar qualifies: wide and near the top of the viewport
      if (rc.width < 240 || rc.top > 140) continue;
      host = c;
    }
    a.style.cssText = host ? INLINE : FIXED;
    a.addEventListener('click', function (e) {
      var target = swapped || cur() === 'en' ? 'ar' : 'en';
      set(PREF, target);
      if (sameUrl) {
        e.preventDefault();
        applySwap(target);
        a.textContent = target === 'ar' ? 'English' : 'العربية';
        a.setAttribute('aria-label', target === 'ar' ? 'Read this page in English' : 'Switch to Arabic');
      }
    });
    // phones: a small "English" line right under the header, never a chip floating over the page
    if (narrow) {
      var hdr = d.querySelector('header');
      var bar = d.createElement('div');
      bar.id = 'lgbar';
      var pos = 'position:relative;';
      var fixedHdr = false;
      if (hdr) {
        var hh = Math.round(hdr.getBoundingClientRect().height) || 56;
        if (getComputedStyle(hdr).position === 'fixed') { pos = 'position:fixed;left:0;right:0;z-index:99;'; fixedHdr = true; }
      }
      var bgc = 'rgba(10,9,12,.94)';
      try {
        var hb = hdr ? getComputedStyle(hdr).backgroundColor : '';
        var bb = getComputedStyle(d.body).backgroundColor;
        if (hb && hb !== 'rgba(0, 0, 0, 0)' && hb !== 'transparent') bgc = hb;
        else if (bb && bb !== 'rgba(0, 0, 0, 0)' && bb !== 'transparent') bgc = bb;
      } catch (e) {}
      bar.style.cssText = pos + 'display:flex;align-items:center;justify-content:center;padding:6px 0;pointer-events:none;background:' + bgc + ';-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);';
      a.style.cssText = 'pointer-events:auto;font:700 12.5px/1 system-ui,Tahoma,sans-serif;color:#0A1830;background:rgba(255,255,255,.94);text-decoration:none;padding:8px 16px;border-radius:999px;box-shadow:0 2px 10px rgba(10,24,48,.18);white-space:nowrap';
      bar.appendChild(a);
      if (hdr && hdr.parentNode) hdr.parentNode.insertBefore(bar, hdr.nextSibling);
      else if (d.body) {
        // the skip link must stay the first focusable element: never insert the bar ahead of it
        var sk0 = null, kids = d.body.children;
        for (var k = 0; k < kids.length && k < 3; k++) { if (kids[k].classList && kids[k].classList.contains('skip')) { sk0 = kids[k]; break; } }
        d.body.insertBefore(bar, sk0 ? sk0.nextSibling : d.body.firstChild);
      }
      if (fixedHdr) {
        // a fixed header can sit below a notice strip, so anchor the bar to its real bottom
        var placeBar = function () {
          try { bar.style.top = Math.round(hdr.getBoundingClientRect().bottom) + 'px'; } catch (e) {}
        };
        placeBar();
        var n = 0, iv = setInterval(function () { placeBar(); if (++n > 20) clearInterval(iv); }, 400);
        W.addEventListener('load', placeBar); W.addEventListener('resize', placeBar);
      }
      return;
    }
    if (!host) { d.body.appendChild(a); return; }
    var hBefore = 0;
    try { hBefore = host.getBoundingClientRect().height; } catch (e) {}
    var hd = host.tagName === 'HEADER' && host.children.length > 1
      && (getComputedStyle(host).display || '').indexOf('flex') === 0;
    if (hd) {
      a.style.marginInlineStart = 'auto';
      a.style.marginInlineEnd = '6px';
      host.insertBefore(a, host.children[host.children.length - 1]);
    } else {
      host.appendChild(a);
    }
    // a taller pill must not push the page down: trim its own box back to the old header height
    try {
      var hAfter = host.getBoundingClientRect().height;
      if (hBefore && hAfter > hBefore + 0.5) {
        a.style.marginBlock = '-' + Math.ceil((hAfter - hBefore) / 2) + 'px';
      }
    } catch (e) {}
    // if the header is too tight the pill would be clipped at the edge: float it clear instead
    try {
      var r = a.getBoundingClientRect();
      if (r.left < 4 || r.right > (W.innerWidth - 4) || r.width < 24) {
        if (narrow) { a.style.display = 'none'; } else { a.style.cssText = FIXED.replace('top:10px', 'bottom:14px'); }
      }
    } catch (e) {}
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', pill); else pill();

  // footer Instagram link: one shared file, loaded once per page
  if (!/^\/tree(\/|$)/.test(location.pathname)) {
    var igs = d.createElement('script');
    igs.src = '/ig.js';
    igs.defer = true;
    (d.head || d.documentElement).appendChild(igs);
  }
})();
