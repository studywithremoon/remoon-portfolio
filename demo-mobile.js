/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* Phones only: no floating UI over content. Fixed buttons (WhatsApp bubbles, back-to-top,
   live-site badge) are hidden, and the WhatsApp link lives in the header/footer instead. */
(function(){
  if(window.__demoMobile)return;window.__demoMobile=1;
  var SEL='.fab,.wa-cta,.dmb,.top';
  var st=document.createElement('style');
  st.textContent='@media(max-width:560px){footer{padding-bottom:26px!important}}.legal-links{display:inline-block;margin-top:12px}.legal-links a{opacity:1!important;text-decoration:underline!important;text-underline-offset:2px;font-weight:700}.dmf-wa{display:none;text-align:center;padding:18px 16px 26px;font:700 15px/1.4 Tahoma,system-ui,sans-serif;background:#0b1511;border-top:1px solid #1f3029}.dmf-wa a{display:inline-block;background:#25d366;color:#062b16;text-decoration:none;padding:12px 24px;border-radius:99px}';
  (document.head||document.documentElement).appendChild(st);
  function waVisible(sel){var w=document.querySelector(sel);if(!w)return 0;var c=0;
    w.querySelectorAll('a[href*="wa.me"],a[href*="whatsapp"]').forEach(function(x){
      var r=x.getBoundingClientRect(),cs=getComputedStyle(x);
      if(cs.display==='none'||cs.visibility==='hidden')return;
      if(x.checkVisibility&&!x.checkVisibility())return;
      if(r.height<8||r.width<8)return;
      if(r.right<=0||r.left>=window.innerWidth)return;
      c++;});return c;}
  function ensureFooter(){
    if(document.querySelector('.dmf')||document.querySelector('.dmf-wa'))return;
    var f=document.createElement('div');f.className='dmf-wa';
    f.innerHTML='<a href="https://wa.me/201223352462" rel="noopener">WhatsApp</a>';
    document.body.appendChild(f);
  }

  function pars(c){var m=c.match(/[\d.]+/g);return m?m.map(Number):null;}
  function lum(rgb){var f=function(v){v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};return 0.2126*f(rgb[0])+0.7152*f(rgb[1])+0.0722*f(rgb[2]);}
  function ratio(a,b){var L1=lum(a),L2=lum(b);return (Math.max(L1,L2)+0.05)/(Math.min(L1,L2)+0.05);}
  function bgOf(el){var e=el;while(e){var b=getComputedStyle(e).backgroundColor;if(b&&b!=='rgba(0, 0, 0, 0)'&&b!=='transparent')return pars(b);e=e.parentElement;}return [255,255,255];}
  function legalContrast(){
    document.querySelectorAll('.legal-links a').forEach(function(a){
      if(a.__dmLegal)return;a.__dmLegal=1;
      var bg=bgOf(a.parentElement),dark=lum(bg)<0.25,cur=pars(getComputedStyle(a).color)||[0,0,0],target=dark?[255,255,255]:[0,0,0],best=cur;
      for(var t=0;t<=1.001;t+=0.05){var c=[0,1,2].map(function(i){return Math.round(cur[i]+(target[i]-cur[i])*t);});best=c;if(ratio(c,bg)>=4.6)break;}
      a.style.setProperty('color','rgb('+best.join(',')+')','important');
      a.style.setProperty('opacity','1','important');
      a.style.setProperty('text-decoration','underline','important');
    });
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
  function boot(){apply();legalContrast();window.addEventListener('resize',apply);window.addEventListener('orientationchange',apply);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
  window.addEventListener('load',function(){apply();legalContrast();});setTimeout(function(){apply();legalContrast();},1200);
})();
