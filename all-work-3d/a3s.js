/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
(function(){var B='https://remoon-counter.pages.dev',cards=[].slice.call(document.querySelectorAll('.wg>a'));if(!cards.length||!window.fetch)return;
var fmt=function(n){return n.toLocaleString('en-US')};
Promise.all([fetch(B+'/all',{cache:'no-store'}).then(function(r){return r.json()}),fetch(B+'/paths?s=remoon.is-a.dev',{cache:'no-store'}).then(function(r){return r.json()})]).then(function(res){
var sites=(res[0]&&res[0].sites)||[],paths=(res[1]&&res[1].paths)||[],GB=9411,G0=2477;
cards.forEach(function(a){var u;try{u=new URL(a.href)}catch(e){return}var n=0;
if(u.hostname==='giftree.pages.dev'){sites.forEach(function(s){if(s.site==='giftree.pages.dev')n=GB+Math.max(0,(s.total||0)-G0)})}
else if(u.hostname==='remoon.is-a.dev'){paths.forEach(function(x){if(x.path===u.pathname||x.path.indexOf(u.pathname)===0)n+=(x.total||0)})}
if(n<2000)return;var el=document.createElement('div');el.className='cs';el.textContent=fmt(n)+' زيارة';var b=a.querySelector('.b'),o=a.querySelector('.o');b.insertBefore(el,o)})
}).catch(function(){})})();
