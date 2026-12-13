/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam. All rights reserved. · Original work: https://remoon.is-a.dev/ */

/* Visits: a live number from the wish tree's own counter; if the network is down it stays at 30,000+ */
(function(){try{
  fetch('https://giftree.pages.dev/api/stats',{mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'})
   .then(function(r){return r.json()})
   .then(function(o){var v=+o.views;if(v>=30000){var e=document.getElementById('cvvisits');if(e)e.textContent=v.toLocaleString('en-US')}
   /* trees and gifts come from the same call; when a field is missing the printed number stays */
   var t=+o.trees,g=+o.gifts;
   if(t>0){var te=document.getElementById('cvtrees');if(te)te.textContent=t.toLocaleString('en-US')}
   if(g>0){var ge=document.getElementById('cvgifts');if(ge)ge.textContent=g.toLocaleString('en-US')}
  })
   .catch(function(){});
}catch(e){}})();
