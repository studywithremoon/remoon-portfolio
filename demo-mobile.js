/* © 2026 Remoon Esam. All rights reserved. */
/* Phones only: no floating UI over content. Fixed buttons (WhatsApp bubbles, back-to-top,
   live-site badge) are hidden, and the WhatsApp link lives in the header/footer instead. */
(function(){
  if(window.__demoMobile)return;window.__demoMobile=1;
  var SEL='.fab,.wa-cta,.dmb,.top';
  function waVisible(sel){var w=document.querySelector(sel);if(!w)return 0;var c=0;
    w.querySelectorAll('a[href*="wa.me"],a[href*="whatsapp"]').forEach(function(x){var r=x.getBoundingClientRect(),cs=getComputedStyle(x);
      if(r.height>0&&r.width>0&&cs.display!=='none'&&cs.visibility!=='hidden')c++;});return c;}
  function ensureFooter(){
    if(document.querySelector('.dmf')||document.querySelector('.dmf-wa'))return;
    var f=document.createElement('div');f.className='dmf-wa';
    f.innerHTML='<a href="https://wa.me/201223352462" rel="noopener">WhatsApp</a>';
    document.body.appendChild(f);
  }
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
      }else if(e.__dmPrev!==undefined){e.style.display=e.__dmPrev;delete e.__dmPrev;}
    }
    var f=document.querySelector('.dmf-wa');
    if(!hide){if(f)f.style.display='none';return;}
    if(waVisible('header')+waVisible('footer')+waVisible('.dmf')>0){if(f)f.style.display='none';return;}
    ensureFooter();f=document.querySelector('.dmf-wa');if(f)f.style.display='block';
  }
  function boot(){apply();window.addEventListener('resize',apply);window.addEventListener('orientationchange',apply);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
  window.addEventListener('load',apply);setTimeout(apply,1200);
})();
