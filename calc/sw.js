/* آلة حاسبة — © 2026 Remoon Esam — Egypt. All rights reserved. */
var CACHE = 'calc-v1';
var FILES = [
  '/calc/',
  '/calc/index.html',
  '/calc/style.css?v=1',
  '/calc/app.js?v=1',
  '/calc/manifest.webmanifest',
  '/ed.css?v=20261213',
  '/icon-192.png',
  '/fonts/ibmplexsansa-400-ar.normal.woff2',
  '/fonts/ibmplexsansa-400-la.normal.woff2',
  '/fonts/ibmplexsansa-600-ar.normal.woff2',
  '/fonts/ibmplexsansa-600-la.normal.woff2'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      /* كل ملف لوحده، عشان ملف ناقص ما يوقفش التثبيت */
      return Promise.all(FILES.map(function (u) { return c.add(u).catch(function () {}); }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;

  var isPage = req.mode === 'navigate' || (req.headers.get('accept') || '').indexOf('text/html') >= 0;

  /* الصفحة نفسها: الشبكة الأول (عشان أي تحديث يبان)، والكاش لو مفيش نت */
  if (isPage) {
    e.respondWith(
      fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put('/calc/index.html', copy); }).catch(function () {});
        }
        return res;
      }).catch(function () {
        return caches.match('/calc/index.html', { ignoreSearch: true }).then(function (hit) {
          return hit || caches.match('/calc/', { ignoreSearch: true });
        });
      })
    );
    return;
  }

  /* الملفات: الكاش الأول */
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.ok && res.type === 'basic') {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); }).catch(function () {});
        }
        return res;
      });
    })
  );
});
