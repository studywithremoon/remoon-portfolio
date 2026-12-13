/* كلمة — service worker */
var CACHE = 'kalima-v1.10.2';
var CORE = ['./', './index.html', './app.css', './app-core.js', './ui-home.js', './day-verses.js', './ui-reader.js', './ui-plan.js', './ui-search.js', './ui-stats.js', './app-boot.js',
  './books.json', './bible-nt.json', './conc-nt.json', './ui-push.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './badge-96.png', './apple-touch-icon.png',
  './amiri-400.woff2', './amiri-700.woff2', './plex-400.woff2', './plex-500.woff2', './plex-600.woff2'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(CORE.map(function (u) { return c.add(new Request(u, { cache: 'reload' })).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(function (r) {
      var cp = r.clone();
      caches.open(CACHE).then(function (c) { c.put('./index.html', cp); });
      return r;
    }).catch(function () {
      return caches.match('./index.html').then(function (r) { return r || caches.match('./'); });
    }));
    return;
  }

  e.respondWith(caches.match(req, { ignoreSearch: true }).then(function (hit) {
    if (hit) return hit;
    return fetch(req).then(function (r) {
      if (r && r.ok && (r.type === 'basic' || r.type === 'default')) {
        var cp = r.clone();
        caches.open(CACHE).then(function (c) { c.put(req, cp); });
      }
      return r;
    }).catch(function () {
      return new Response('', { status: 504, statusText: 'offline' });
    });
  }));
});

self.addEventListener('message', function (e) {
  if (e.data === 'skipWaiting') self.skipWaiting();
});

/* precise daily reminder */
function readSnap() {
  return new Promise(function (resolve) {
    try {
      var req = indexedDB.open('kalima', 1);
      req.onupgradeneeded = function () { req.result.createObjectStore('kv'); };
      req.onsuccess = function () {
        var db = req.result;
        try {
          var g = db.transaction('kv', 'readonly').objectStore('kv').get('snap');
          g.onsuccess = function () { resolve(g.result || null); };
          g.onerror = function () { resolve(null); };
        } catch (err) { resolve(null); }
      };
      req.onerror = function () { resolve(null); };
    } catch (err) { resolve(null); }
  });
}
function arNum(n) {
  return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
}
function due(snap) {
  if (!snap || !snap.reminderOn) return false;
  var now = new Date();
  var p = String(snap.reminderAt || '20:00').split(':');
  var mins = now.getHours() * 60 + now.getMinutes();
  var target = (+p[0]) * 60 + (+p[1]);
  var today = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
  if (snap.lastNotif === today) return false;
  return mins >= target;
}
function notify(snap) {
  var left = snap.left || 0;
  var title = left > 0 ? 'فاضلك ' + arNum(left) + (left === 1 ? ' إصحاح' : ' إصحاحات') + ' النهاردة' : 'لسه ما سجلتش قراية النهاردة';
  var body = left > 0 ? 'خد ١٠ دقايق واقرأهم قبل ما اليوم يخلص' : 'افتح «نجمة الميلاد» وسجّل اللي قرأته';
  return self.registration.showNotification(title, {
    body: body, icon: './icon-192.png', badge: './badge-96.png',
    tag: 'kalima-daily', renotify: true, dir: 'rtl', lang: 'ar', data: { url: './#/' }
  });
}
self.addEventListener('periodicsync', function (e) {
  if (e.tag !== 'kalima-daily') return;
  e.waitUntil(readSnap().then(function (s) { if (due(s)) return notify(s); }));
});
self.addEventListener('sync', function (e) {
  if (e.tag !== 'kalima-daily') return;
  e.waitUntil(readSnap().then(function (s) { if (due(s)) return notify(s); }));
});

self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = {}; }
  var title = d.title || 'نجمة الميلاد';
  var opts = {
    body: d.body || '',
    icon: './icon-192.png',
    badge: './badge-96.png',
    dir: 'rtl',
    lang: 'ar',
    tag: d.tag || 'kalima',
    renotify: !!d.renotify,
    data: { url: d.url || './#/' }
  };
  e.waitUntil(self.registration.showNotification(title, opts));
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    var target = (e.notification && e.notification.data && e.notification.data.url) || './#/';
    for (var i = 0; i < list.length; i++) {
      if ('focus' in list[i]) {
        try { if (list[i].navigate) list[i].navigate(target); } catch (err) {}
        return list[i].focus();
      }
    }
    if (clients.openWindow) return clients.openWindow(target);
  }));
});
