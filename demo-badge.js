/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* Demo badge: a fixed "demo sample" strip at the top of every sample page, plus the small
   "see my work" pill at the bottom. Both are injected here so every sample page gets the
   same wording without touching each page's own markup. */
(function(){
  if(window.__demoBadge)return;window.__demoBadge=1;
  var en=(document.documentElement.lang||'').toLowerCase().indexOf('en')==0;
  var T=en?{b:'Demo sample',s:'Demo sample',f:'Demo design by',p:'Portfolio',c:'CV',h:'Want one like this? Message me',
            strip:'Demo sample — this page shows a design. The business, the address and the phone number are placeholders, not a real business.'}
          :{b:'نموذج تجريبي',s:'نموذج تجريبي',f:'نموذج من تصميم',p:'أعمالي',c:'السيرة الذاتية',h:'عايز موقع زي ده؟ كلّمني',
            strip:'نموذج تجريبي — الصفحة دي لعرض التصميم. اسم النشاط والعنوان ورقم التليفون للعرض بس، مش نشاط حقيقي.'};
  var base='https://remoon.is-a.dev/';
  var st=document.createElement('style');
  st.textContent='.dmb{position:fixed;z-index:2147483000;bottom:12px;left:8px;white-space:nowrap;display:flex;align-items:center;gap:8px;background:#0b1511ee;color:#f1ecdf;border:1px solid #e8bd62;border-radius:99px;padding:7px 14px 7px 10px;font:700 12px/1.2 Tahoma,system-ui,sans-serif;text-decoration:none;box-shadow:0 8px 24px #0007;direction:ltr}.dmb{transition:opacity .25s,transform .25s}'
    +'.dmf{padding:20px 16px 64px;text-align:center;font:600 12.5px/2 system-ui,Tahoma,sans-serif;opacity:.82;letter-spacing:.01em}.dmf a{display:inline-block;margin:2px 9px;color:inherit;text-decoration:underline;text-underline-offset:2px}.dmf b{font-weight:800}.dmt{position:fixed;top:0;left:0;right:0;z-index:2147483005;background:#171105;color:#f6e7bd;border-bottom:1px solid #e8bd62;padding:8px 14px;font:700 12.5px/1.5 Tahoma,system-ui,sans-serif;text-align:center;box-shadow:0 6px 18px #0006}'
    +'.dmt b{color:#ffd479}'
    +'@media(max-width:480px){.dmt{font-size:11.5px;padding:7px 10px;line-height:1.45}}'
    +'@media(max-width:700px){.dmb{display:none!important}}';
  document.head.appendChild(st);

  var strip=document.createElement('div');
  strip.className='dmt';
  strip.setAttribute('dir',en?'ltr':'rtl');
  strip.setAttribute('role','note');
  strip.innerHTML='<b>'+(en?'Demo sample':'نموذج تجريبي')+'</b> · '+(en?'this page shows a design. The business, the address and the phone number are placeholders, not a real business.':'الصفحة دي لعرض التصميم. اسم النشاط والعنوان ورقم التليفون للعرض بس، مش نشاط حقيقي.')
    +' <a href="https://wa.me/201223352462" target="_blank" rel="noopener" style="color:#ffd479;text-decoration:underline;white-space:nowrap">'+(en?'Want a site like this? Message us':'عايز موقع زيك؟ كلّمنا')+'</a>';
  function shiftTop(){
    var sh=strip.getBoundingClientRect().height||34;
    var els=document.querySelectorAll('body *');
    for(var i=0;i<els.length;i++){var e=els[i];
      if(e===strip||strip.contains(e))continue;
      var cs=getComputedStyle(e);
      var absHdr=cs.position==='absolute'&&(e.tagName==='HEADER'||e.classList.contains('top')||e.classList.contains('hdr'));
      if(cs.position!=='fixed'&&cs.position!=='sticky'&&!absHdr)continue;
      if(cs.display==='none'||cs.visibility==='hidden')continue;
      var r=e.getBoundingClientRect();
      if(r.height<10||r.height>window.innerHeight*0.5)continue;
      if(absHdr&&r.top>2)continue;
      if(!e.hasAttribute('data-dmb-top'))e.setAttribute('data-dmb-top',cs.top);
      var ot=parseFloat(e.getAttribute('data-dmb-top'));
      if(isNaN(ot)||ot>200)continue;
      var want=(ot+sh)+'px';
      if(e.style.top!==want)e.style.top=want;
    }
  }
  function place(){
    if(!strip.parentNode){
      // keep the skip link the first focusable element: a keyboard user must be
      // able to reach the content before this banner
      var sk=document.querySelector('body > a.skip');
      if(sk) document.body.insertBefore(strip,sk.nextSibling);
      else document.body.insertBefore(strip,document.body.firstChild);
    }
    var h=strip.getBoundingClientRect().height||34;
    var _cur=parseFloat(getComputedStyle(document.body).paddingTop)||0;
    var _want=Math.max(h,_cur);
    if(Math.abs(_cur-_want)>0.5) document.body.style.paddingTop=_want+'px';
    shiftTop();
  }
  place();
  setTimeout(place,400);setTimeout(place,1500);setTimeout(place,3000);

  var a=document.createElement('a');a.className='dmb';a.href=base+'all-work/';a.setAttribute('aria-label',T.s);a.innerHTML='<i></i>'+T.b+'<span>· '+T.p+'</span>';
  document.body.appendChild(a);
  function lift(){a.style.bottom='12px';var r=a.getBoundingClientRect(),need=0,els=document.querySelectorAll('body *');for(var i=0;i<els.length;i++){var e=els[i];if(e===a||a.contains(e)||e===strip)continue;var cs=getComputedStyle(e);if(cs.position!=='fixed'&&cs.position!=='sticky')continue;if(cs.visibility==='hidden'||cs.display==='none')continue;var q=e.getBoundingClientRect();if(q.width<40||q.height<18)continue;if(q.bottom>window.innerHeight-8||q.left<window.innerWidth/2&&q.bottom>window.innerHeight-70){need=Math.max(need,window.innerHeight-q.top+8)}}if(need>0)a.style.bottom=need+'px'}
  lift();setTimeout(lift,300);setTimeout(lift,1200);setTimeout(lift,2500);setTimeout(lift,4000);window.addEventListener('resize',lift);window.addEventListener('resize',place);window.addEventListener('load',place);
  var __dmbScroll=0,tm;window.addEventListener('scroll',function(){a.classList.add('hid');clearTimeout(tm);tm=setTimeout(function(){a.classList.remove('hid')},700)},{passive:true});
  var f=document.createElement('div');f.className='dmf';f.dir=en?'ltr':'rtl';
  f.innerHTML=T.s+'<br>'+T.f+' <b>Remoon Esam</b><br><a href="'+base+'all-work/">'+T.p+'</a><a href="'+base+'cv/">'+T.c+'</a><a href="https://wa.me/201223352462" rel="noopener">'+T.h+'</a>';
  document.body.appendChild(f);
})();
