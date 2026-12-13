/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam. All rights reserved. */
/* الزيارات: رقم لايف من عداد الشجرة نفسه، ولو الشبكة وقعت يفضل 30,000+ */
(function(){try{
  fetch('https://giftree.pages.dev/api/stats',{mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'})
   .then(function(r){return r.json()})
   .then(function(o){var v=+o.views;if(v>=30000){var e=document.getElementById('cvvisits');if(e)e.textContent=v.toLocaleString('en-US')}
   /* الشجرات والهدايا من نفس النداء؛ لو الحقل مش موجود بيفضل الرقم المكتوب */
   var t=+o.trees,g=+o.gifts;
   if(t>0){var te=document.getElementById('cvtrees');if(te)te.textContent=t.toLocaleString('en-US')}
   if(g>0){var ge=document.getElementById('cvgifts');if(ge)ge.textContent=g.toLocaleString('en-US')}
  })
   .catch(function(){});
}catch(e){}})();
