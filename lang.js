/* © 2026 Remoon Esam. All rights reserved. */
/* Language router: picks Arabic or English from the visitor's country.
   Server side: Cloudflare header (cf-ipcountry) via https://remoon-geo.pages.dev/geo
   Fallback: browser language. A manual pick is remembered and always wins. */
(function () {
  var d = document, h = d.documentElement;
  var AR = ['SA','AE','EG','MA','DZ','TN','LY','SD','JO','LB','SY','IQ','KW','QA','BH','OM','YE','PS','MR','SO','DJ','KM'];
  function cur() { return ((h.lang || 'en').slice(0, 2) || 'en').toLowerCase(); }
  function other() { return cur() === 'ar' ? 'en' : 'ar'; }
  function twin() {
    var l = d.querySelector('link[rel="alternate"][hreflang="' + other() + '"]');
    return l ? l.getAttribute('href') : null;
  }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function sget(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function sset(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  function go(u) { try { location.replace(u); } catch (e) { location.href = u; } }

  var t = twin();

  // test/preview only: ?geo=XX simulates the visitor's country (never set by normal visits)
  var gq = /[?&]geo=([A-Za-z]{2})(?![a-z])/i.exec(location.search);
  var forced = gq ? gq[1].toUpperCase() : '';

  var q = /[?&]lang=(ar|en)(?![a-z])/i.exec(location.search);
  if (q) {
    var want = q[1].toLowerCase();
    set('remoon_lang', want);
    if (t && want !== cur()) { go(t); return; }
  }

  var pref = get('remoon_lang');
  var jumped = sget('remoon_jumped') === '1';
  var bot = /bot|crawl|spider|slurp|bingpreview|google-inspectiontool|lighthouse|headless/i.test(navigator.userAgent || '');

  function decide(lang) {
    if (!t || lang === cur() || jumped || bot) return;
    sset('remoon_jumped', '1');
    go(t);
  }

  if (pref) {
    decide(pref);
  } else if (t && !jumped && !bot && !/[?&]nolang=1/.test(location.search)) {
    var done = false;
    function finish(lang) { if (done) return; done = true; decide(lang); }
    function fromBrowser() { finish((navigator.language || '').toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en'); }
    if (forced) { finish(AR.indexOf(forced) >= 0 ? 'ar' : 'en'); return; }
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { try { if (ctrl) ctrl.abort(); } catch (e) {} fromBrowser(); }, 800);
    try {
      fetch('https://remoon-geo.pages.dev/geo', { mode: 'cors', credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer', signal: ctrl ? ctrl.signal : undefined })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          clearTimeout(timer);
          var c = ((j && j.country) || '').toUpperCase();
          finish(c && AR.indexOf(c) >= 0 ? 'ar' : (c ? 'en' : (function () { return (navigator.language || '').toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en'; })()));
        })
        .catch(function () { clearTimeout(timer); fromBrowser(); });
    } catch (e) { clearTimeout(timer); fromBrowser(); }
  }

  function pill() {
    if (!t || d.getElementById('lgpill')) return;
    if (d.querySelector('a.lang[href]')) return; // page ships its own switcher
    if (!d.body) { d.addEventListener('DOMContentLoaded', pill); return; }
    var a = d.createElement('a');
    a.id = 'lgpill';
    a.href = t;
    a.textContent = cur() === 'ar' ? 'English' : 'العربية';
    a.setAttribute('hreflang', other());
    a.setAttribute('rel', 'alternate');
    a.setAttribute('aria-label', cur() === 'ar' ? 'Read this page in English' : 'اقرأ هذه الصفحة بالعربية');
    a.className = 'lgpill-inline';
    var INLINE = 'font:600 13px/1 system-ui,Tahoma,sans-serif;padding:8px 13px;border-radius:999px;'
      + 'background:rgba(230,205,134,.10);color:#e6cd86;border:1px solid rgba(230,205,134,.45);'
      + 'text-decoration:none;white-space:nowrap;display:inline-block;vertical-align:middle;margin:0 2px;flex:0 0 auto';
    var FIXED = 'position:fixed;top:10px;inset-inline-end:12px;z-index:2147483000;'
      + 'font:600 12.5px/1 system-ui,Tahoma,sans-serif;padding:9px 13px;border-radius:999px;'
      + 'background:rgba(10,9,12,.9);color:#e6cd86;border:1px solid rgba(241,235,221,.28);'
      + 'backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);text-decoration:none;white-space:nowrap';
    var host = null, sel = ['.top .r', 'header .in nav', 'header nav', '.top', 'header', 'nav'];
    for (var i = 0; i < sel.length && !host; i++) {
      var c = d.querySelector(sel[i]);
      if (c && c.getClientRects().length && getComputedStyle(c).visibility !== 'hidden') host = c;
    }
    a.style.cssText = host ? INLINE : FIXED;
    a.addEventListener('click', function () { set('remoon_lang', other()); });
    if (!host) { d.body.appendChild(a); return; }
    var hd = host.tagName === 'HEADER' && host.children.length > 1
      && (getComputedStyle(host).display || '').indexOf('flex') === 0;
    if (hd) {
      a.style.marginInlineStart = 'auto';
      a.style.marginInlineEnd = '6px';
      host.insertBefore(a, host.children[host.children.length - 1]);
    } else {
      host.appendChild(a);
    }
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
