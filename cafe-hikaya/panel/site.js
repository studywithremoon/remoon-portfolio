/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* ============================================================
   ربط الموقع باللوحة — بيتحط على صفحات الموقع بسطر واحد:
   <script src="/panel/site.js" data-site="cafe" data-url="..." data-key="..." defer></script>
   بيعرض النصوص والصور اللي اتعدلت من اللوحة، وبيسجّل الزيارة.
   ============================================================ */
(function () {
  'use strict';

  var s = document.currentScript;
  if (!s) {
    var all = document.getElementsByTagName('script');
    for (var i = all.length - 1; i >= 0; i--) {
      if ((all[i].src || '').indexOf('site.js') > -1) { s = all[i]; break; }
    }
  }
  if (!s) return;

  var SITE = s.getAttribute('data-site') || '';
  var BASE = (s.getAttribute('data-url') || '').replace(/\/+$/, '');
  var KEY = s.getAttribute('data-key') || '';
  if (!SITE || !BASE || !KEY) return;

  var CACHE = 'cms.c:' + SITE;
  var ADMIN = 'cms-admin.' + SITE;
  var OK_TAGS = { B: 1, STRONG: 1, I: 1, EM: 1, U: 1, BR: 1, SPAN: 1, SMALL: 1 };

  function clean(html) {
    var box = document.createElement('div');
    box.innerHTML = String(html || '');
    (function walk(node) {
      var kids = Array.prototype.slice.call(node.childNodes);
      kids.forEach(function (n) {
        if (n.nodeType === 1) {
          if (!OK_TAGS[n.tagName]) {
            while (n.firstChild) node.insertBefore(n.firstChild, n);
            node.removeChild(n);
            return;
          }
          Array.prototype.slice.call(n.attributes).forEach(function (a) { n.removeAttribute(a.name); });
          walk(n);
        } else if (n.nodeType !== 3) {
          node.removeChild(n);
        }
      });
    })(box);
    return box.innerHTML;
  }

  function apply(rows) {
    if (!rows || !rows.length) return;
    var map = {};
    rows.forEach(function (r) { map[r.key] = r; });

    var nodes = document.querySelectorAll('[data-edit]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var r = map[el.getAttribute('data-edit')];
      if (!r || r.value == null || r.value === '') continue;

      if (r.kind === 'image' || el.tagName === 'IMG') {
        if (el.getAttribute('src') !== r.value) {
          (function (img, url) {
            var orig = img.getAttribute('src');
            var origSet = img.getAttribute('srcset');
            img.onerror = function () {
              img.onerror = null;
              if (orig) img.setAttribute('src', orig);
              if (origSet) img.setAttribute('srcset', origSet); else img.removeAttribute('srcset');
            };
            // the hero photo also exists as a 640px copy next to this page: phones take it, desktop keeps the original.
            // Set the final srcset BEFORE touching src, and never strip a srcset we are about to restore:
            // removing it makes the browser abort and re-request the 640 file that is already in flight.
            if (url && url.indexOf('mxab63r9-gcz36') > -1) {
              var cur = img.currentSrc || img.getAttribute('src') || '';
              if (cur.indexOf('cms-hero-640') > -1 && window.innerWidth <= 700) {
                // phones already show this exact file: changing srcset/sizes here makes the browser
                // drop the request that is in flight and fetch the same 35KB again.
                img.setAttribute('src', url);
              } else {
                img.setAttribute('srcset', '/cafe-hikaya/img/cms-hero-640.webp 640w, ' + url + ' 1065w');
                img.setAttribute('sizes', '(max-width:700px) 62vw, 100vw');
                img.setAttribute('src', url);
              }
            } else {
              img.removeAttribute('srcset');
              img.setAttribute('src', url);
            }
          })(el, r.value);
        }
      } else if (r.kind === 'html') {
        el.innerHTML = clean(r.value);
      } else {
        el.textContent = r.value;
      }
    }

    var page = document.documentElement.getAttribute('data-page');
    if (page) {
      var t = map[page + '.title'];
      if (t && t.value) document.title = t.value;
      var d = map[page + '.description'];
      if (d && d.value) {
        var m = document.querySelector('meta[name="description"]');
        if (m) m.setAttribute('content', d.value);
      }
    }

    var wa = map['site.whatsapp'];
    if (wa && wa.value) {
      var digits = String(wa.value).replace(/\D/g, '');
      var links = document.querySelectorAll('a[href*="wa.me/"], a[href*="api.whatsapp.com"], a[href*="whatsapp://send"]');
      for (var j = 0; j < links.length; j++) {
        var href = links[j].getAttribute('href') || '';
        links[j].setAttribute('href', href
          .replace(/(wa\.me\/)(\d+)/, function (m0, p1) { return p1 + digits; })
          .replace(/([?&]phone=)(\d+)/, function (m0, p1) { return p1 + digits; }));
      }
    }
  }

  function fromCache() {
    try {
      var raw = localStorage.getItem(CACHE);
      if (!raw) return;
      var d = JSON.parse(raw);
      if (d && d.rows) apply(d.rows);
    } catch (e) {}
  }

  function load() {
    fromCache();
    try {
      fetch(BASE + '/rest/v1/site_content?site_id=eq.' + encodeURIComponent(SITE) + '&select=key,kind,value', {
        headers: { apikey: KEY },
        cache: 'no-store'
      }).then(function (r) {
        return r.ok ? r.json() : null;
      }).then(function (rows) {
        if (!rows) return;
        try { localStorage.setItem(CACHE, JSON.stringify({ t: Date.now(), rows: rows })); } catch (e) {}
        apply(rows);
      }).catch(function () {});
    } catch (e) {}
  }

  function idle(fn) {
    if (window.requestIdleCallback) requestIdleCallback(fn, { timeout: 3500 });
    else setTimeout(fn, 1400);
  }

  function track() {
    try { if (localStorage.getItem(ADMIN) === '1') return; } catch (e) {}
    if (navigator.webdriver) return;

    var ua = navigator.userAgent || '';
    if (/bot|crawl|spider|slurp|headless|phantom|preview|facebookexternalhit|whatsapp|telegram|discord|embedly|pinterest|vkshare/i.test(ua)) return;
    if (/^(localhost|127\.|0\.0\.0\.0|\[::1\]|10\.|192\.168\.)/.test(location.hostname)) return;

    var path = location.pathname || '/';
    var sk = 'cms.v:' + SITE + ':' + path;
    try {
      if (sessionStorage.getItem(sk)) return;
      sessionStorage.setItem(sk, '1');
    } catch (e) {}

    try {
      fetch(BASE + '/rest/v1/rpc/site_visit', {
        method: 'POST',
        keepalive: true,
        headers: { apikey: KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_site: SITE, p_path: path })
      }).catch(function () {});
    } catch (e) {}
  }

  load();

  if (document.readyState === 'complete') idle(track);
  else window.addEventListener('load', function () { idle(track); }, { once: true });
})();
