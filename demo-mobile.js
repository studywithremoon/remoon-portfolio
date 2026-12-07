/* © 2026 Remoon Esam. All rights reserved. */
/* On phones: no floating UI over content. Fixed buttons (WhatsApp bubbles, back-to-top,
   live-site badge) are hidden; WhatsApp stays in the header and footer. */
(function(){
  if(window.__demoMobile)return;window.__demoMobile=1;
  var SEL='.fab,.wa-cta,.dmb,.top';
  function apply(){
    var hide=window.matchMedia('(max-width:560px)').matches;
    var els=document.querySelectorAll(SEL);
    for(var i=0;i<els.length;i++){var e=els[i];
      if(hide){
        if(e.__dmPrev===undefined){
          if(getComputedStyle(e).position!=='fixed')continue;
          e.__dmPrev=e.style.display||'';
        }
        e.style.setProperty('display','none','important');
      }else if(e.__dmPrev!==undefined){
        e.style.display=e.__dmPrev;delete e.__dmPrev;
      }
    }
  }
  function boot(){apply();window.addEventListener('resize',apply);window.addEventListener('orientationchange',apply);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
  window.addEventListener('load',apply);
  setTimeout(apply,1200);
})();
