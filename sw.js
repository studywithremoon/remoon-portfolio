/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* Service worker: keeps the site installable and fast, and never serves stale HTML.
   Rules:
   - HTML and navigations: network-first, cache only a copy for offline fallback.
   - Scripts and styles: network-first, so a number or a fix shows on the first load.
   - Fonts and images: stale-while-revalidate, one versioned cache.
   - Never cached: /stats, /hit, /all, counter, any POST/PUT/DELETE, any cross-origin request,
     any JSON or API call, and anything under the counter or tree data endpoints.
   - If anything throws, the request goes straight to the network. */
'use strict';

var VERSION = 'v1-20261221';
var STATIC_CACHE = 're-static-' + VERSION;
var PAGE_CACHE = 're-pages-' + VERSION;
var OFFLINE_URL = '/offline.html';
var NEVER = [/\/stats/i, /\/hit/i, /\/all(\b|\/|$)/i, /counter/i, /\/api\//i, /\/_status\//i, /\.json(\?|$)/i];

function isNever(url) {
  for (var i = 0; i < NEVER.length; i++) if (NEVER[i].test(url.pathname + url.search)) return true;
  return false;
}

self.addEventListener('install', function (e) {
  e.waitUntil((function () {
    return caches.open(STATIC_CACHE).then(function (c) {
      return c.addAll(['/icon-192.png', '/icon-512.png', '/manifest.webmanifest']).catch(function () {});
    });
  })().then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil((function () {
    return caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== STATIC_CACHE && k !== PAGE_CACHE) return caches.delete(k);
      }));
    });
  })().then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;
  if (isNever(url)) return;

  var isHTML = req.mode === 'navigate' || (req.headers.get('accept') || '').indexOf('text/html') > -1;

  if (isHTML) {
    e.respondWith(
      fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(PAGE_CACHE).then(function (c) { c.put(req, copy); }).catch(function () {});
        }
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) {
          return hit || caches.match(OFFLINE_URL) || new Response('', { status: 503, statusText: 'offline' });
        });
      })
    );
    return;
  }

  if (/\.(css|js|mjs)(\?|$)/i.test(url.pathname)) {
    /* network-first: a stale counts.js is how a visitor ends up seeing old numbers */
    e.respondWith(
      fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(STATIC_CACHE).then(function (c) { c.put(req, copy); }).catch(function () {});
        }
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) { return hit || Response.error(); });
      })
    );
    return;
  }

  if (/\.(woff2?|png|jpe?g|webp|avif|svg|ico)(\?|$)/i.test(url.pathname)) {
    e.respondWith(
      caches.open(STATIC_CACHE).then(function (c) {
        return c.match(req).then(function (hit) {
          var net = fetch(req).then(function (res) {
            if (res && res.ok) c.put(req, res.clone()).catch(function () {});
            return res;
          }).catch(function () { return hit; });
          return hit || net;
        });
      })
    );
  }
});
