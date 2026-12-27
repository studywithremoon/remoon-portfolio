/* Gift tree service worker: network-first for pages and scripts, cache for images and fonts. */
const V='gt2';
const C='gt-'+V;
const SHELL=['/tree/','/tree/app.js','/tree/i18n.js','/tree/config.js','/tree/sb.js','/tree/favicon.ico'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(SHELL.map(u=>fetch(u,{cache:'reload'}).then(r=>{if(r&&r.ok)return c.put(u,r)}).catch(()=>{})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET')return;
 let u;try{u=new URL(r.url)}catch(_){return}
 if(u.origin!==location.origin)return;
 if(u.pathname.indexOf('/api/')===0||u.pathname==='/tree/ver.txt'||u.pathname==='/tree/sw.js')return;
 const isHTML=r.mode==='navigate'||String(r.headers.get('accept')||'').indexOf('text/html')>=0;
 const isJS=/\.js$/.test(u.pathname);
 if(isHTML||isJS){
  e.respondWith(fetch(r).then(res=>{if(res&&res.ok){const cl=res.clone();caches.open(C).then(c=>c.put(r,cl)).catch(()=>{})}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('/tree/')).then(m=>m||new Response('',{status:503,statusText:'offline'}))));
  return;
 }
 if(/\.(png|jpe?g|webp|woff2?|svg|ico)$/i.test(u.pathname)){
  e.respondWith(caches.open(C).then(async c=>{const m=await c.match(r);const f=fetch(r).then(res=>{if(res&&res.ok)c.put(r,res.clone()).catch(()=>{});return res}).catch(()=>m);return m||f}));
 }
});
/* Web Push: إشعار لصاحب الشجرة لما توصل هدية */
self.addEventListener('push',function(e){
  var d={};try{d=e.data?e.data.json():{}}catch(_){d={}}
  var t=d.title||'شجرة الأمنيات', b=d.body||'وصلتك هدية جديدة';
  e.waitUntil(self.registration.showNotification(t,{body:b,icon:'/tree/icon-192.png',badge:'/tree/icon-192.png',tag:d.tag||'gift',data:{url:d.url||'/tree/'},dir:'rtl',lang:'ar'}));
});
self.addEventListener('notificationclick',function(e){
  e.notification.close();
  var u=(e.notification.data&&e.notification.data.url)||'/tree/';
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(function(list){
    for(var i=0;i<list.length;i++){var c=list[i];if(c.url.indexOf(self.location.origin)===0){try{c.navigate(u)}catch(_){}return c.focus?c.focus():c}}
    return clients.openWindow(u);
  }));
});
