/* © 2026 Remoon Esam. All rights reserved. */
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.map(n=>caches.delete(n)))).then(()=>self.registration.unregister()).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{});
