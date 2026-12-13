/* © 2026 Remoon Esam — Egypt. All rights reserved. Unauthorized copying, reuse or redistribution is prohibited. */
(function(){function late(f){var r=window.requestIdleCallback||function(g){setTimeout(g,1500)};if(document.readyState==='complete')return r(f);window.addEventListener('load',function(){r(f)},{once:true})}
function add(u,at){var s=document.createElement('script');s.src=u;s.async=true;for(var k in at)s.setAttribute(k,at[k]);document.head.appendChild(s)}
function ar(x){return String(x).replace(/\d/g,function(d){return'٠١٢٣٤٥٦٧٨٩'[d]})}
function get(u){return fetch(u,{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).catch(function(){return null})}
late(function(){var n=document.getElementById('vcn');
if(n&&window.fetch)get('https://giftree.pages.dev/api/stats').then(function(j){return j||get('https://giftree.pages.dev/api/stats')}).then(function(j){if(j&&typeof j.views==='number'&&j.views>0){var en=false;try{en=(localStorage.getItem('xt_lang')||document.documentElement.lang)==='en'}catch(e){}n.textContent=en?String(j.views):ar(j.views)}}).catch(function(){});})})();
