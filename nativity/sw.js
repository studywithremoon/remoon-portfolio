/* self-destructing worker: clears the old cache, unregisters, and sends people to the new address */
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    try {
      var keys = await caches.keys();
      await Promise.all(keys.map(function (k) { return caches.delete(k); }));
      await self.registration.unregister();
      var cs = await self.clients.matchAll({ type: 'window' });
      cs.forEach(function (c) { try { c.navigate('https://najmet-elmilad.pages.dev/'); } catch (err) {} });
    } catch (err) {}
  })());
});
self.addEventListener('fetch', function (e) {
  if (e.request.mode === 'navigate') {
    e.respondWith(Response.redirect('https://najmet-elmilad.pages.dev/', 302));
  }
});
