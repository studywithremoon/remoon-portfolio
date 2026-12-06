/* © 2026 Remoon Esam. All rights reserved. */
(function(){
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var phones=[].slice.call(document.querySelectorAll('.ph'));
function setup(ph){var img=ph.querySelector('img');if(!img)return;
 function go(){var box=ph.querySelector('.scr').clientHeight,h=img.clientHeight,d=Math.min(h-box,box*4.2);if(d<box*.25)return;img.style.setProperty('--d',(-d)+'px');img.style.setProperty('--dur',Math.max(14,d/16)+'s');if(!rm)img.classList.add('pan')}
 if(img.complete&&img.naturalWidth)go();else img.addEventListener('load',go)}
phones.forEach(setup);
if('IntersectionObserver' in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){var im=e.target.querySelector('img');if(im)im.classList.toggle('off',!e.isIntersecting);if(e.isIntersecting&&!rm)e.target.classList.add('in')})},{rootMargin:'80px'});
 phones.forEach(function(p){if(!rm)p.classList.add('rise');io.observe(p)})}
/* real visit count, public only from 2,000 up */
fetch('https://remoon-counter.pages.dev/stats?s=giftree.pages.dev',{cache:'no-store'}).then(function(r){return r.json()}).then(function(d){
 var g=+d.total;var el=document.querySelector('.cs[data-site="giftree"]');
 if(el&&g>=2000){var n=9411+Math.max(0,g-2477);el.textContent=n.toLocaleString('en-US')+' زيارة'}}).catch(function(){});
})();
