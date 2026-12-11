/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
(function(){
var G=[['all','الكل',null],['data','تحليل البيانات',['excel','data','powerbi','sql','sqlpro','python','stats']],['office','أوفيس',['excel','word','ppt']],['design','تصميم',['canva','design']],['work','شغل حر',['freelance']],['safe','أمان',['safe']]];
var cur='all',app=document.getElementById('app');if(!app)return;
function key(a){var m=(a.getAttribute('href')||'').match(/#\/course\/([^/]+)/);return m?m[1]:''}
function apply(){var s=document.getElementById('subj');if(!s)return;var set=null;G.forEach(function(g){if(g[0]===cur)set=g[2]});
 var n=0;[].forEach.call(s.querySelectorAll('.sc'),function(a){var k=key(a),ok=!set||!k||set.indexOf(k)>-1;a.style.display=ok?'':'none';if(ok&&k)n++});
 var b=document.getElementById('chips');if(b){[].forEach.call(b.querySelectorAll('button'),function(x){var on=x.getAttribute('data-g')===cur;x.className='chip'+(on?' on':'');x.setAttribute('aria-pressed',on?'true':'false')});
 var c=document.getElementById('chipn');if(c)c.textContent=n+' كورس'}}
function build(){var s=document.getElementById('subj');if(!s||document.getElementById('chips'))return;
 var d=document.createElement('div');d.id='chips';d.setAttribute('role','group');d.setAttribute('aria-label','فلترة الكورسات');
 G.forEach(function(g){var b=document.createElement('button');b.type='button';b.textContent=g[1];b.setAttribute('data-g',g[0]);b.className='chip';b.onclick=function(){cur=g[0];apply()};d.appendChild(b)});
 var c=document.createElement('span');c.id='chipn';c.className='chipn';d.appendChild(c);
 s.parentNode.insertBefore(d,s);apply()}
var st=document.createElement('style');st.textContent='#chips{display:flex;gap:8px;overflow-x:auto;padding:6px 2px 10px;margin:6px 0 4px;-webkit-overflow-scrolling:touch;scrollbar-width:none;align-items:center}#chips::-webkit-scrollbar{display:none}.chip{flex:0 0 auto;font:inherit;font-size:14px;font-weight:600;color:var(--txt,#fff);background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.18);border-radius:999px;padding:8px 16px;min-height:40px;cursor:pointer}.chip.on{background:linear-gradient(90deg,#C9A961,#C9A961);border-color:transparent;color:#fff}.chipn{flex:0 0 auto;font-size:12px;opacity:.7;margin-inline-start:auto;padding:0 6px}';document.head.appendChild(st);
var t=null;new MutationObserver(function(){if(t)return;t=setTimeout(function(){t=null;build()},80)}).observe(app,{childList:true,subtree:true});build();
})();
