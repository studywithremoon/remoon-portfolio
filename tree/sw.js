/* Gift tree service worker: network-first for pages and scripts, cache for images and fonts. */
const V='gt3';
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
 const isNav=r.mode==='navigate';
 const accept=String(r.headers.get('accept')||'');
 const isHTML=isNav||accept.indexOf('text/html')>=0;
 const isAsset=/\.(js|css|webp|png|jpe?g|svg|ico|woff2?|json)$/i.test(u.pathname);

 // 1) NAVIGATION: network first, then the cached shell, then the offline page.
 //    Never hand a navigation a cached asset.
 if(isHTML){
  e.respondWith(fetch(r).then(res=>{if(res&&res.ok){const cl=res.clone();caches.open(C).then(c=>c.put(r,cl)).catch(()=>{})}return res})
   .catch(()=>caches.match(r).then(m=>m||caches.match('/tree/')).then(m=>m||caches.match('/offline.html')).then(m=>m||new Response('<h1>offline</h1>',{status:503,headers:{'content-type':'text/html; charset=utf-8'}}))));
  return;
 }
 // 2) SCRIPTS/STYLES/ASSETS: network first, then the EXACT cached copy.
 //    A failed asset must never receive HTML: that turns a slow network into a
 //    blank page (the browser parses the HTML as JavaScript and the app never boots).
 if(isAsset){
  e.respondWith(fetch(r).then(res=>{
    const ct=String(res.headers.get('content-type')||'');
    const good=res&&res.ok&&!(/\.(js|css|json)$/i.test(u.pathname)&&ct.indexOf('text/html')>=0);
    if(good){const cl=res.clone();caches.open(C).then(c=>c.put(r,cl)).catch(()=>{})}
    return res;
   }).catch(()=>caches.match(r).then(m=>m||new Response('',{status:503,statusText:'offline-asset'}))));
  return;
 }
 // 3) Images and fonts: cache first, then network.
 if(/\.(png|jpe?g|webp|woff2?|svg|ico)$/i.test(u.pathname)){
  e.respondWith(caches.open(C).then(async c=>{const m=await c.match(r);const f=fetch(r).then(res=>{if(res&&res.ok)c.put(r,res.clone()).catch(()=>{});return res}).catch(()=>m||new Response('',{status:504}));return m||f}));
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
