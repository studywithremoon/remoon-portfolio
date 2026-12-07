/* © 2026 Remoon Esam — Egypt. All rights reserved. Unauthorized copying, reuse or redistribution is prohibited. */
(function(){function late(f){var r=window.requestIdleCallback||function(g){setTimeout(g,1500)};if(document.readyState==='complete')return r(f);window.addEventListener('load',function(){r(f)},{once:true})}
function add(u,at){var s=document.createElement('script');s.src=u;s.async=true;for(var k in at)s.setAttribute(k,at[k]);document.head.appendChild(s)}
function ar(x){return String(x).replace(/\d/g,function(d){return'٠١٢٣٤٥٦٧٨٩'[d]})}
late(function(){var n=document.getElementById('vcn');if(n&&window.fetch)try{n.parentNode&&(n.parentNode.style.display='none')}catch(_){}
add('https://gc.zgo.at/count.js',{'data-goatcounter':'https://studywithremoon.goatcounter.com/count'})})})();