/* © 2026 Remoon Esam. All rights reserved. */
(function(){
  if(window.__demoBadge)return;window.__demoBadge=1;
  var en=(document.documentElement.lang||'').toLowerCase().indexOf('en')==0;
  var T=en?{b:'Live site',s:'A live website',f:'Live website designed by',p:'Portfolio',c:'CV',h:'Want one like it? WhatsApp me'}
          :{b:'موقع شغّال',s:'موقع شغّال',f:'موقع شغّال من تصميم',p:'أعمالي',c:'السيرة الذاتية',h:'اعمل لي زيه'};
  var base='https://remoon.is-a.dev/';
  var st=document.createElement('style');
  st.textContent='.dmb{position:fixed;z-index:2147483000;bottom:12px;left:8px;white-space:nowrap;display:flex;align-items:center;gap:8px;background:#0b1511ee;color:#f1ecdf;border:1px solid #e8bd62;border-radius:99px;padding:7px 14px 7px 10px;font:700 12px/1.2 Tahoma,system-ui,sans-serif;text-decoration:none;box-shadow:0 8px 24px #0007;direction:ltr}.dmb{transition:opacity .25s,transform .25s}.dmb.hid{opacity:0;transform:translateY(24px);pointer-events:none}.dmb i{width:8px;height:8px;border-radius:50%;background:#e8bd62;box-shadow:0 0 0 3px #e8bd6233}.dmb span{opacity:.7;font-weight:500}.dmf{background:#08100d;color:#a5b4ad;text-align:center;padding:22px 16px 74px;font:13px/1.9 Tahoma,system-ui,sans-serif;border-top:1px solid #1f3029;position:relative;z-index:2}.dmf a{color:#e8bd62;text-decoration:none;margin:0 8px;font-weight:700}.dmf b{color:#f1ecdf}@media(max-width:520px){.dmb span{display:none}}';
  document.head.appendChild(st);
  var a=document.createElement('a');a.className='dmb';a.href=base+'all-work/';a.setAttribute('aria-label',T.s);a.innerHTML='<i></i>'+T.b+'<span>· '+T.p+'</span>';
  document.body.appendChild(a);
  function lift(){a.style.bottom='12px';var r=a.getBoundingClientRect(),need=0,els=document.querySelectorAll('body *');for(var i=0;i<els.length;i++){var e=els[i];if(e===a||a.contains(e))continue;var cs=getComputedStyle(e);if(cs.position!=='fixed'&&cs.position!=='sticky')continue;if(cs.visibility==='hidden'||cs.display==='none')continue;var q=e.getBoundingClientRect();if(q.width<40||q.height<18)continue;if(q.top<window.innerHeight*0.55)continue;if(!(r.right<=q.left||r.left>=q.right||r.bottom<=q.top||r.top>=q.bottom))need=Math.max(need,window.innerHeight-q.top+10);}if(need)a.style.bottom=Math.round(need)+'px';}
  lift();setTimeout(lift,300);setTimeout(lift,1200);setTimeout(lift,2500);setTimeout(lift,4000);window.addEventListener('resize',lift);window.addEventListener('scroll',function(){lift()},{passive:true,once:true});
  var __dmbScroll=0,tm;window.addEventListener('scroll',function(){a.classList.add('hid');clearTimeout(tm);tm=setTimeout(function(){a.classList.remove('hid')},700)},{passive:true});
  var f=document.createElement('div');f.className='dmf';f.dir=en?'ltr':'rtl';
  f.innerHTML=T.s+'<br>'+T.f+' <b>Remoon Esam</b><br><a href="'+base+'all-work/">'+T.p+'</a><a href="'+base+'cv/">'+T.c+'</a><a href="https://wa.me/201223352462" rel="noopener">'+T.h+'</a>';
  document.body.appendChild(f);
})();
