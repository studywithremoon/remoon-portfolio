/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
(function(){
var wg=document.querySelector('.wg');if(!wg)return;
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var cards=[].slice.call(wg.children);
var TALL={'ra-k7f3q9':'todayskill','rafeeq':'rafeeq','codewithremoon':'cwr','d-1d1a6a':'delivery'};
cards.forEach(function(a){
 var u;try{u=new URL(a.href)}catch(e){return}
 var key=u.hostname==='giftree.pages.dev'?'giftree':TALL[u.pathname.replace(/\//g,'')];
 var im=a.querySelector('.im img');
 if(key&&im&&!rm){var t=new Image();t.onload=function(){var box=a.querySelector('.im').clientHeight,h=t.naturalHeight*(a.querySelector('.im').clientWidth/t.naturalWidth),d=Math.min(h-box,box*5);if(d<box*.3)return;im.src=t.src;im.className='pan';im.removeAttribute('loading');im.style.setProperty('--d',(-d)+'px');im.style.setProperty('--dur',Math.max(10,d/22)+'s')};t.src='/img/pf/tall-'+key+'.webp'}
});
if(rm)return;
var items=cards.map(function(a){var w=document.createElement('div');w.className='cw';a.parentNode.insertBefore(w,a);w.appendChild(a);return {w:w,a:a,im:a.querySelector('.im')}});
var vh=innerHeight,ticking=false;
function upd(){ticking=false;vh=innerHeight;items.forEach(function(it){var r=it.w.getBoundingClientRect();
 var p=Math.max(0,Math.min(1,(vh-r.top)/(vh*.6)));var e=1-Math.pow(1-p,3),k=1-e;
 it.w.style.opacity=(.6+.4*e).toFixed(3);
 it.w.style.transform=p>=1?'':'perspective(900px) translate3d(0,'+(k*44).toFixed(1)+'px,'+(-k*90).toFixed(0)+'px) rotateX('+(k*24).toFixed(1)+'deg) scale('+(.94+.06*e).toFixed(3)+')';
 var on=r.bottom>0&&r.top<vh;it.im.classList.toggle('off',!on)})}
function req(){if(!ticking){ticking=true;requestAnimationFrame(upd)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);upd();setInterval(function(){if(!document.hidden)upd()},300);
/* physical touch: tilt to the finger, press in, spring back */
items.forEach(function(it){var a=it.a;
 function tilt(e){var r=a.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  a.classList.add('tl');a.style.transform='perspective(700px) rotateX('+(-y*14).toFixed(2)+'deg) rotateY('+(x*16).toFixed(2)+'deg) translateZ(-18px) scale(.972)'}
 function rel(){a.classList.remove('tl');a.style.transform=''}
 a.addEventListener('pointerdown',tilt);
 a.addEventListener('pointermove',function(e){if(a.classList.contains('tl')||e.pointerType==='mouse')tilt(e)});
 ['pointerup','pointercancel','pointerleave'].forEach(function(t){a.addEventListener(t,rel)})});
})();
