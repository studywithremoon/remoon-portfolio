/* © 2026 Remoon Esam — Egypt. All rights reserved. */
'use strict';
const S=window.SB||{url:'https://gneyvisgmyjxslpcnflj.supabase.co',key:'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImduZXl2aXNnbXlqeHNscGNuZmxqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYxNTA0ODgsImV4cCI6MjExMTcyNjQ4OH0.WLDud8_SZSIkWovcB29Ow6uwGjN2JAdobSxvNrCC1P4'},AD='remooesam8@gmail.com';
const q=(i)=>document.getElementById(i);
const T=(i,t)=>{const e=q(i);if(e)e.textContent=t};
let AT=null,ROWS=[],NUMS=[],PAGE=0,PER=50,VIEW=[],AUTO=null,REQLIST=[];
const SESS_FNS={xt_admin_tree_phone:1,xt_admin_reset_list:1,xt_admin_gifts:1,xt_admin_unlock2:1,xt_admin_transfer:1,xt_admin_hide_names:1,xt_admin_pass_change:1,xt_admin_lock:1,xt_admin_all_msgs:1,xt_admin_gift_del:1,xt_admin_pass_clear_reset:1};
const ORN=[['sapphire','ياقوت أزرق — 80 جنيه'],['amethyst','ياقوت بنفسجي — 70 جنيه'],['emerald','زمرد — 50 جنيه'],['ruby','ياقوت أحمر — 120 جنيه'],['pinkpearl','لؤلؤ وردي — 60 جنيه'],['wreath','لؤلؤ ذهبي — 90 جنيه'],['crystal','ندفة كريستال — 150 جنيه'],['goldball','كرة ذهبية منقوشة — 100 جنيه'],['crown2','شجرة مرصعة — 200 جنيه']];
const MSG={denied:'الجلسة خلصت — اكتب كلمة السر تاني',throttled:'اتقفل الدخول 10 دقايق بسبب محاولات غلط كتير',bad_pass:'كلمة السر غلط',no_pass:'مفيش كلمة سر معينة',weak:'كلمة السر لازم ٨ حروف أو أكتر',has_pass:'في كلمة سر موجودة',no_tree:'الشجرة مش موجودة',bad:'زينة غير معروفة',no_row:'مش موجود',already:'محذوفة أصلاً',locked_msgs:'الرسايل مقفولة لحد ١ يناير ٢٠٢٧',net:'مفيش اتصال — جرب تاني',unknown:'حصلت مشكلة — جرب تاني',notadmin:'الإيميل ده مش إيميل الأدمن',failed:'العملية مانجحتش — جرب تاني'};
function say(t,ok){const m=q('msg');if(!m)return;m.textContent=t||'';m.className=ok?'ok':'er'}
const sess=()=>{try{return sessionStorage.getItem('xt_adm_sess')||''}catch(e){return ''}};
const setSess=(t)=>{try{t?sessionStorage.setItem('xt_adm_sess',t):sessionStorage.removeItem('xt_adm_sess')}catch(e){}};
function mkErr(code,extra){return {ok:false,code:code,msg:MSG[code]||MSG.unknown,extra:extra||null}}
function normalize(j,opt){
  opt=opt||{};
  if(j===null||j===undefined)return mkErr('unknown');
  if(Array.isArray(j))return {ok:true,data:j};
  if(j===true)return {ok:true,data:true};
  if(j===false)return mkErr('failed');
  if(typeof j==='string'){
    if(j==='ok')return {ok:true,data:'ok'};
    if(j==='locked'&&opt.lockedMeans==='msgs')return mkErr('locked_msgs');
    if(j==='locked')return mkErr('throttled');
    if(j!=='ok'&&MSG[j])return mkErr(j);
    if(j==='yes'||j==='no'||/^[0-9a-f]{48}$/.test(j))return {ok:true,data:j};
    return mkErr('unknown',j);
  }
  if(typeof j==='object'){if(j.ok===false)return mkErr(j.err||'denied');return {ok:true,data:j}}
  return mkErr('unknown');
}
async function rpc(name,body,opt){
  body=Object.assign({},body||{});
  if(SESS_FNS[name])body.p_sess=sess();
  let res;
  try{res=await fetch(S.url+'/rest/v1/rpc/'+name,{method:'POST',headers:{apikey:S.key,Authorization:'Bearer '+AT,'Content-Type':'application/json'},body:JSON.stringify(body)})}
  catch(e){return mkErr('net')}
  let j=null;try{j=await res.json()}catch(e){j=null}
  if(!res.ok){
    if(res.status===401||res.status===403)return mkErr('denied');
    const c=(j&&(j.message||j.error_description||j.msg))||('HTTP '+res.status);
    return mkErr('unknown',c);
  }
  const r=normalize(j,opt);
  if(!r.ok&&r.code==='denied'&&SESS_FNS[name])relock();
  return r;
}
function relock(){setSess('');q('panel').hidden=true;q('gate').hidden=false;q('gInRow').hidden=true;q('pwRow').hidden=false;q('pSetRow').hidden=true;T('gTitle','دخول اللوحة');say(MSG.denied);try{q('pw').focus()}catch(e){}}
const jw=()=>{try{let p=String(AT).split('.')[1]||'';p=p.replace(/-/g,'+').replace(/_/g,'/');while(p.length%4)p+='=';return JSON.parse(decodeURIComponent(escape(atob(p))))}catch(e){return null}};
const tokOk=(t)=>typeof t==='string'&&/^[0-9a-f]{48}$/.test(t);
const codeOf=(v)=>{let t=String(v||'').trim();const m=t.match(/#\/t\/([A-Za-z0-9]+)/)||t.match(/\/t\/([A-Za-z0-9]{8})/);if(m)t=m[1];return t.toUpperCase()};
const isCode=(t)=>/^[A-Z0-9]{8}$/.test(t);
function waNorm(p){let d=String(p||'').replace(/[^0-9]/g,'');if(!d)return '';if(d.slice(0,2)==='00')d=d.slice(2);if(d[0]==='0'&&d.length===11)d='20'+d.slice(1);else if(d[0]==='1'&&d.length===10)d='20'+d;else if(d.slice(0,2)==='20'&&d.length===12&&d[2]==='1')d='20'+d.slice(2);else if(d.slice(0,2)==='20'&&d.length===13&&d[2]==='0')d='20'+d.slice(3);else if(d.slice(0,2)==='20'&&d.length===11&&d[2]==='0')d='20'+d.slice(2).replace(/^0+/,'');if(d.length<8||d.length>15||!/^[1-9][0-9]+$/.test(d))return '';return d}
const dts=(v)=>{const e=node('span','',dt(v));e.dir='ltr';return e};
const dt=(v)=>{if(!v)return '—';try{const d=new Date(v),p=(n)=>String(n).padStart(2,'0');return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+' '+p(d.getHours())+':'+p(d.getMinutes())}catch(e){return String(v)}}
function node(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
function busy(btn,on){if(!btn)return;if(on){btn.dataset.old=btn.textContent;btn.disabled=true;btn.textContent='…'}else{btn.disabled=false;if(btn.dataset.old){btn.textContent=btn.dataset.old;delete btn.dataset.old}}}
function showTab(n){document.querySelectorAll('.tab').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.tab===n)));['msgs','nums','orn','tree','req','acct'].forEach(k=>{q('tab-'+k).hidden=(k!==n)});if(n==='msgs'&&!ROWS.length)loadMsgs();if(n==='nums'&&!NUMS.length)loadNums();if(n==='acct')T('acctSess','الجلسة شغالة ١٢ ساعة من آخر دخول. لو خلصت هتطلب كلمة السر تاني.')}
function openPanel(){q('gate').hidden=true;q('panel').hidden=false;q('stats').hidden=false;showTab('msgs');loadStats();startAuto()}

/* ---------- boot / gate ---------- */
async function boot(){
  const h=location.hash,sp=new URLSearchParams(location.search||''),code=sp.get('code');
  const qErr=sp.get('error_description')||sp.get('error')||'';
  let bootMsg='';
  if(code){
    T('gTitle','بندوّر على الجلسة…');say('بنجيب جلستك من جوجل…');
    const ex=await pkceExchange(code);
    try{history.replaceState(null,'',location.pathname)}catch(e){}
    if(ex.token){AT=ex.token;try{sessionStorage.setItem('xt_adm',AT)}catch(e){}}
    else{bootMsg=ex.msg||'الدخول مانجحش — دوس «دخول الأدمن بجوجل» تاني'}
  }else if(qErr){bootMsg='جوجل رجّع خطأ: '+String(qErr).slice(0,140)}
  if(!AT&&/error_description=/.test(h)){try{const p=new URLSearchParams(h.slice(1));bootMsg='جوجل رجّع خطأ: '+String(p.get('error_description')||p.get('error')||'').slice(0,140)}catch(e){}}
  if(!AT&&/access_token=/.test(h)){const p=new URLSearchParams(h.slice(1));AT=p.get('access_token');try{sessionStorage.setItem('xt_adm',AT)}catch(e){}history.replaceState(null,'',location.pathname)}
  if(!AT){try{AT=sessionStorage.getItem('xt_adm')}catch(e){}}
  q('orn').innerHTML=ORN.map(o=>'<option value="'+o[0]+'">'+o[1]+'</option>').join('');
  q('gInRow').hidden=false;q('pwRow').hidden=true;q('pSetRow').hidden=true;
  const j=AT?jw():null;
  if(!j||!j.exp||j.exp*1000<=Date.now()){T('who','');T('gTitle','دخول اللوحة');say(bootMsg||(AT?'الجلسة القديمة خلصت — ادخل بجوجل تاني':'ادخل بحساب جوجل الأدمن'));return}
  const em=String(j.email||'').toLowerCase();
  T('who',em);
  if(em!==AD){T('gTitle','مش مسموح');q('gInRow').hidden=false;say(MSG.notadmin);return}
  q('gInRow').hidden=true;
  if(sess()){
    q('gate').hidden=false;q('pwRow').hidden=false;T('gTitle','دخول اللوحة');T('gHint','الجلسة محفوظة — أكد كلمة السر أو دوس دخول.');
    rpc('xt_admin_all_msgs',{p_limit:1}).then(r=>{if(r.ok)openPanel();else if(r.code==='denied'){T('gHint','الجلسة خلصت — اكتب كلمة السر.');say(MSG.denied)}else say(r.msg)});
  }else{
    T('gTitle','دخول اللوحة');
    rpc('xt_admin_has_pass',{}).then(r=>{
      if(r.ok&&r.data==='yes'){q('pwRow').hidden=false;say('اكتب كلمة سر اللوحة')}
      else if(r.ok&&r.data==='no'){q('pSetRow').hidden=false;say('اعمل كلمة سر للوحة — أول مرة')}
      else say(r.msg||MSG.unknown);
    });
  }
}
const REDIRECT='https://remoon.is-a.dev/k7f3-admin-9q2/';
const PKCE_KEY='xt_adm_pkce';
function b64u(buf){const b=new Uint8Array(buf);let s='';for(let i=0;i<b.length;i++)s+=String.fromCharCode(b[i]);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
async function pkceExchange(code){
  let v='';try{v=localStorage.getItem(PKCE_KEY)||''}catch(e){}
  if(!v)return {token:'',msg:'الجلسة اتفتحت في متصفح أو تبويب تاني — دوس «دخول الأدمن بجوجل» من هنا تاني.'};
  try{
    const res=await fetch(S.url+'/auth/v1/token?grant_type=pkce',{method:'POST',headers:{'Content-Type':'application/json',apikey:S.key},body:JSON.stringify({auth_code:code,code_verifier:v})});
    const j=await res.json().catch(function(){return null});
    try{localStorage.removeItem(PKCE_KEY)}catch(e){}
    if(res.ok&&j&&j.access_token){try{if(j.refresh_token)localStorage.setItem('xt_adm_rt',j.refresh_token)}catch(e){}return {token:j.access_token}}
    const m=(j&&(j.msg||j.error_description||j.error_code))||('HTTP '+res.status);
    return {token:'',msg:'التبادل فشل ('+String(m).slice(0,120)+') — دوس «دخول الأدمن بجوجل» تاني.'};
  }catch(e){return {token:'',msg:'مفيش اتصال بسوبابيز — جرب تاني.'}}
}
q('gIn').onclick=async()=>{try{localStorage.setItem('admin_return','1')}catch(e){}
  let u=S.url+'/auth/v1/authorize?provider=google&redirect_to='+encodeURIComponent(REDIRECT);
  try{
    const v=b64u(crypto.getRandomValues(new Uint8Array(48)));
    const ch=b64u(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)));
    localStorage.setItem(PKCE_KEY,v);
    u+='&code_challenge='+ch+'&code_challenge_method=s256';
  }catch(e){}
  location.href=u};
q('pGo').onclick=async()=>{const p=q('pw').value;if(!p){say('اكتب كلمة السر');return}
  busy(q('pGo'),1);const r=await rpc('xt_admin_pass',{p});busy(q('pGo'),0);
  if(r.ok&&tokOk(r.data)){setSess(r.data);q('pw').value='';openPanel();say('اتفتحت اللوحة',1)}
  else if(r.code==='no_pass'){q('pwRow').hidden=true;q('pSetRow').hidden=false;say(MSG.no_pass)}
  else say(r.msg)};
q('pSet').onclick=async()=>{const a=q('pw1').value,b=q('pw2').value;
  if(a.length<8){say(MSG.weak);return}if(a!==b){say('التأكيد مش مطابق');return}
  busy(q('pSet'),1);const r=await rpc('xt_admin_pass_set',{p:a});
  if(r.ok){const t=await rpc('xt_admin_pass',{p:a});busy(q('pSet'),0);
    if(t.ok&&tokOk(t.data)){setSess(t.data);q('pw1').value='';q('pw2').value='';openPanel();say('اتعملت كلمة السر واتفتحت اللوحة',1)}
    else say(t.msg||'اتعملت كلمة السر — اكتبها للدخول')}
  else{busy(q('pSet'),0);
    if(r.code==='has_pass'){q('pSetRow').hidden=true;q('pwRow').hidden=false;say(MSG.has_pass)}else say(r.msg)}};
q('pForgot').onclick=()=>{q('pResetRow').hidden=false;say('اكتب كلمة السر الجديدة مرتين');try{q('pr1').focus()}catch(e){}};
q('pReset').onclick=async()=>{const a=q('pr1').value,b=q('pr2').value;
  if(a.length<8){say(MSG.weak);return}if(a!==b){say('التأكيد مش مطابق');return}
  busy(q('pReset'),1);const r=await rpc('xt_admin_pass_reset',{p_new:a});busy(q('pReset'),0);
  if(r.ok){q('pr1').value='';q('pr2').value='';q('pResetRow').hidden=true;
    const t=await rpc('xt_admin_pass',{p:a});
    if(t.ok&&tokOk(t.data)){setSess(t.data);openPanel()}
    say('اتعملت كلمة السر الجديدة. سجّلها في مكان آمن.',1)}
  else if(r.code==='denied')say('مش مسموح — ادخل بحساب جوجل الأدمن الأول');
  else say(r.msg)};
q('pCh').onclick=async()=>{const o=q('pwo').value,n=q('pwn').value;
  if(!o||n.length<8){say('اكتب الحالية والجديدة (٨ حروف أو أكتر)');return}
  busy(q('pCh'),1);const r=await rpc('xt_admin_pass_change',{p_old:o,p_new:n});busy(q('pCh'),0);
  if(r.ok){q('pwo').value='';q('pwn').value='';say('كلمة السر اتغيرت',1)}else say(r.msg)};
q('pOut').onclick=()=>{setSess('');try{sessionStorage.removeItem('xt_adm')}catch(e){}location.href='/'};

/* ---------- stats ---------- */
async function loadStats(){
  const r=await rpc('xt_stats',{});
  if(!r.ok||!r.data)return;
  const d=r.data,n=(v)=>Number(v||0).toLocaleString('en-US');
  q('stats').innerHTML='<div class="stat"><b>'+n(d.views)+'</b><span>مشاهدة</span></div><div class="stat"><b>'+n(d.trees)+'</b><span>شجرة</span></div><div class="stat"><b>'+n(d.gifts)+'</b><span>هدية</span></div>';
}

/* ---------- messages ---------- */
async function loadMsgs(quiet){
  if(!quiet)busy(q('mReload'),1);
  const r=await rpc('xt_admin_all_msgs',{p_limit:1000});
  if(!quiet)busy(q('mReload'),0);
  if(!r.ok){if(!quiet)say(r.msg);return}
  ROWS=r.data||[];
  const trees=[...new Set(ROWS.map(x=>x.tree_id).filter(Boolean))].sort();
  const sel=q('fTree'),cur=sel.value;
  sel.innerHTML='<option value="">كل الأشجار ('+trees.length+')</option>'+trees.map(t=>'<option value="'+t+'">'+t+'</option>').join('');
  if(cur&&trees.includes(cur))sel.value=cur;
  applyFilter();
}
function applyFilter(){
  const term=String(q('q').value||'').trim().toLowerCase();
  const kind=q('fKind').value,tree=q('fTree').value;
  VIEW=ROWS.filter(x=>{
    if(tree&&x.tree_id!==tree)return false;
    if(kind==='voice'&&!x.has_voice)return false;
    if(kind==='text'&&x.has_voice)return false;
    if(kind==='hidden'&&!x.hidden)return false;
    if(kind!=='hidden'&&x.hidden)return false;
    if(!term)return true;
    return [x.name,x.tree_id,x.title,x.owner_name,x.message,x.phone,x.country].some(v=>String(v||'').toLowerCase().includes(term));
  });
  PAGE=0;renderMsgs();
}
function renderMsgs(){
  const L=q('mList');L.innerHTML='';
  const total=VIEW.length,pages=Math.max(1,Math.ceil(total/PER));
  if(PAGE>=pages)PAGE=pages-1;
  const slice=VIEW.slice(PAGE*PER,PAGE*PER+PER);
  T('mCount',total?total+' من '+ROWS.length:'مفيش نتايج');
  if(!slice.length){L.appendChild(node('p','hint',ROWS.length?'مفيش رسايل مطابقة للفلتر':'مفيش رسايل لسه'));q('mPager').hidden=true;return}
  slice.forEach(g=>{
    const it=node('div','item'+(g.hidden?' gone':''));
    const top=node('div','top');
    top.appendChild(node('b','',g.name||'بدون اسم'));
    top.appendChild(node('span','meta',g.tree_id||''));
    it.appendChild(top);
    const meta=node('div','meta');
    meta.appendChild(node('span','',(g.title||'')+(g.owner_name?' · '+g.owner_name:'')));
    meta.appendChild(dts(g.created_at));
    it.appendChild(meta);
    const body=node('p','body clip',g.message&&g.message.length?g.message:(g.has_voice?'(رسالة صوتية)':'(بدون نص)'));
    body.onclick=()=>body.classList.toggle('clip');
    it.appendChild(body);
    const foot=node('div','foot');
    const ph=node('span','',g.phone||'—');ph.dir='ltr';
    foot.appendChild(ph);
    const act=node('span','');
    if(g.has_voice)act.appendChild(node('span','', 'صوت · '));
    if(g.hidden){act.appendChild(node('span','','محذوفة'))}
    else{
      const b=node('button','btn sm ghost','حذف');
      b.onclick=async()=>{
        if(b.dataset.k!=='1'){b.dataset.k='1';b.textContent='متأكد؟';setTimeout(()=>{if(b.dataset.k==='1'){b.dataset.k='';b.textContent='حذف'}},4000);return}
        busy(b,1);const r=await rpc('xt_admin_gift_del',{p_gift:Number(g.id)});busy(b,0);
        if(r.ok||r.code==='already'){g.hidden=true;it.classList.add('gone');b.remove();act.appendChild(node('span','','محذوفة'));say('اتحذفت',1)}
        else say(r.msg);
      };
      act.appendChild(b);
    }
    foot.appendChild(act);
    it.appendChild(foot);
    L.appendChild(it);
  });
  q('mPager').hidden=pages<=1;
  T('mPage','صفحة '+(PAGE+1)+' / '+pages);
  q('mPrev').disabled=PAGE===0;q('mNext').disabled=PAGE>=pages-1;
}
q('q').addEventListener('input',()=>{clearTimeout(q('q')._t);q('q')._t=setTimeout(applyFilter,140)});
q('fKind').addEventListener('change',applyFilter);
q('fTree').addEventListener('change',applyFilter);
q('mReload').onclick=()=>loadMsgs();
q('mPrev').onclick=()=>{if(PAGE>0){PAGE--;renderMsgs();window.scrollTo({top:0,behavior:'smooth'})}};
q('mNext').onclick=()=>{PAGE++;renderMsgs();window.scrollTo({top:0,behavior:'smooth'})};
q('mAuto').onchange=()=>startAuto();
function startAuto(){clearInterval(AUTO);if(q('mAuto').checked&&!q('panel').hidden)AUTO=setInterval(()=>{if(!q('tab-msgs').hidden&&q('panel').hidden===false)loadMsgs(true)},30000)}

/* ---------- CSV ---------- */
function csvCell(v){const s=String(v===null||v===undefined?'':v);return /[",\n\r;]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s}
function download(name,rows){
  const body=rows.map(r=>r.map(csvCell).join(',')).join('\r\n');
  const blob=new Blob(['\uFEFF'+body],{type:'text/csv;charset=utf-8'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);
}
const stamp=()=>{const d=new Date(),p=(n)=>String(n).padStart(2,'0');return d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+'-'+p(d.getHours())+p(d.getMinutes())};
q('mCsv').onclick=()=>{
  if(!VIEW.length){say('مفيش رسايل تتصدر');return}
  const head=['id','tree_id','title','owner_name','sender','phone','country','created_at','has_voice','hidden','message'];
  const rows=[head].concat(VIEW.map(g=>[g.id,g.tree_id,g.title,g.owner_name,g.name,g.phone,g.country,g.created_at,g.has_voice?'1':'',g.hidden?'1':'',g.message]));
  download('giftree-messages-'+stamp()+'.csv',rows);
  say('اتصدّر '+VIEW.length+' رسالة',1);
};

/* ---------- numbers ---------- */
async function loadNums(){
  busy(q('nReload'),1);
  if(!ROWS.length)await loadMsgs(true);
  busy(q('nReload'),0);
  const map=new Map();
  ROWS.forEach(g=>{
    const k=String(g.phone||'').trim();if(!k)return;
    const e=map.get(k)||{phone:k,n:0,trees:new Set(),last:''};
    e.n++;if(g.tree_id)e.trees.add(g.tree_id);
    if(!e.last||g.created_at>e.last)e.last=g.created_at;
    map.set(k,e);
  });
  NUMS=[...map.values()].sort((a,b)=>b.n-a.n);
  renderNums();
}
function renderNums(){
  const L=q('nList');L.innerHTML='';
  T('nCount',NUMS.length?NUMS.length+' رقم':'مفيش أرقام');
  if(!NUMS.length){L.appendChild(node('p','hint','مفيش أرقام لسه'));return}
  NUMS.forEach(e=>{
    const it=node('div','item'),top=node('div','top'),a=node('a','',e.phone);
    a.href='https://wa.me/'+(waNorm(e.phone)||e.phone.replace(/[^0-9]/g,''));a.target='_blank';a.rel='noopener';a.dir='ltr';
    top.appendChild(a);top.appendChild(node('span','meta',e.n+' هدية · '+e.trees.size+' شجرة'));
    it.appendChild(top);const m2=node('div','meta');m2.appendChild(dts(e.last));it.appendChild(m2);
    L.appendChild(it);
  });
}
q('nReload').onclick=()=>loadNums();
q('nCsv').onclick=()=>{
  if(!NUMS.length){say('مفيش أرقام تتصدر');return}
  const rows=[['phone','gifts','trees','last']].concat(NUMS.map(e=>[e.phone,e.n,e.trees.size,e.last]));
  download('giftree-numbers-'+stamp()+'.csv',rows);say('اتصدّر '+NUMS.length+' رقم',1);
};

/* ---------- ornaments ---------- */
q('go').onclick=async()=>{const t=codeOf(q('tr').value);if(!t){say('اكتب كود الشجرة');return}
  busy(q('go'),1);const r=await rpc('xt_admin_unlock2',{p_tree:t,p_orn:q('orn').value});busy(q('go'),0);
  if(r.ok)say('اتفعّلت الزينة على الشجرة '+t,1);else say(r.msg)};
q('lock').onclick=async()=>{const t=codeOf(q('tr').value);if(!t){say('اكتب كود الشجرة');return}
  busy(q('lock'),1);const r=await rpc('xt_admin_lock',{p_tree:t,p_orn:q('orn').value});busy(q('lock'),0);
  if(r.ok)say('الزينة اتشالت من الشجرة '+t,1);else say(r.msg)};

/* ---------- tree ---------- */
async function hideNames(v){
  const t=codeOf(q('ht').value);if(!isCode(t)){say('اكتب كود الشجرة (٨ حروف)');return}
  busy(q('hOn'),1);busy(q('hOff'),1);
  const r=await rpc('xt_admin_hide_names',{p_tree:t,p_hide:v});busy(q('hOn'),0);busy(q('hOff'),0);
  if(r.ok)say(v?'الأسماء اتخفت عن الزوار في '+t:'الأسماء بقت ظاهرة في '+t,1);else say(r.msg);
}
q('hOn').onclick=()=>hideNames(true);
q('hOff').onclick=()=>hideNames(false);
q('rGo').onclick=async()=>{
  const t=codeOf(q('rt').value),c=codeOf(q('rc').value),e=String(q('re').value||'').trim();
  if(!isCode(t)||!/^[^@\s]+@[^@\s]+$/.test(e)){say('اكتب كود الشجرة (٨ حروف) وإيميل صح');return}
  if(t!==c){say('كود التأكيد مش مطابق — اكتب كود الشجرة تاني');return}
  busy(q('rGo'),1);const r=await rpc('xt_admin_transfer',{p_tree:t,p_email:e});busy(q('rGo'),0);
  if(r.ok){q('rt').value='';q('rc').value='';q('re').value='';say('اتنقلت ملكية '+t+' للإيميل '+e,1)}
  else say(r.code==='failed'?'فشل النقل — اتأكد من كود الشجرة والإيميل':r.msg);
};
q('ptGo').onclick=async()=>{const t=codeOf(q('ptt').value);if(!isCode(t)){say('اكتب كود الشجرة (٨ حروف)');return}
  busy(q('ptGo'),1);const r=await rpc('xt_admin_tree_phone',{p_tree:t});busy(q('ptGo'),0);
  const o=q('ptOut');o.innerHTML='';
  if(!r.ok){o.textContent=r.msg;return}
  const ph=(r.data&&r.data.phone)||'';
  if(!ph){o.textContent='مفيش رقم مربوط بالشجرة دي';return}
  const a=node('a','',ph);a.href='https://wa.me/'+(waNorm(ph)||ph.replace(/[^0-9]/g,''));a.target='_blank';a.rel='noopener';a.dir='ltr';a.style.color='var(--gold)';
  o.appendChild(a);
};
q('gGo').onclick=async()=>{const t=codeOf(q('gt').value);if(!isCode(t)){say('اكتب كود الشجرة (٨ حروف)');return}
  busy(q('gGo'),1);const r=await rpc('xt_admin_gifts',{p_tree:t},{lockedMeans:'msgs'});busy(q('gGo'),0);
  const L=q('gifts');L.innerHTML='';
  if(!r.ok){L.appendChild(node('p','hint',r.msg));say(r.code==='locked_msgs'?'الرسايل مقفولة لحد ١ يناير ٢٠٢٧ 00:00 القاهرة':r.msg);return}
  const arr=r.data||[];
  if(!arr.length){L.appendChild(node('p','hint','مفيش هدايا على الشجرة دي'));say('مفيش هدايا',1);return}
  arr.forEach(g=>{
    const it=node('div','item'),top=node('div','top');
    top.appendChild(node('b','',g.name||'بدون اسم'));const mt=node('span','meta');mt.appendChild(dts(g.created_at));top.appendChild(mt);
    it.appendChild(top);
    it.appendChild(node('p','body',g.message&&g.message.length?g.message:(g.has_voice?'(رسالة صوتية)':'(بدون نص)')));
    if(g.ornament)it.appendChild(node('div','meta',g.ornament));
    L.appendChild(it);
  });
  say('اتقرأت '+arr.length+' رسالة',1);
};

/* ---------- reset requests ---------- */
async function loadReqs(){
  busy(q('rrGo'),1);const r=await rpc('xt_admin_reset_list',{});busy(q('rrGo'),0);
  const L=q('rrOut');L.innerHTML='';
  if(!r.ok){L.appendChild(node('p','hint',r.msg));T('rrCount','');return}
  REQLIST=(r.data&&r.data.list)||[];
  T('rrCount',REQLIST.length?REQLIST.length+' طلب':'مفيش طلبات');
  if(!REQLIST.length){L.appendChild(node('p','hint','مفيش طلبات'));return}
  REQLIST.forEach(x=>{
    const it=node('div','item'),top=node('div','top'),a=node('a','',x.phone);
    a.href='https://wa.me/'+(waNorm(x.phone)||String(x.phone).replace(/[^0-9]/g,''));a.target='_blank';a.rel='noopener';a.dir='ltr';
    top.appendChild(a);top.appendChild(node('span','meta',(x.trees||0)+' شجرة'));
    it.appendChild(top);const m3=node('div','meta');m3.appendChild(dts(x.at));it.appendChild(m3);
    if(x.note)it.appendChild(node('div','meta',x.note));
    const b=node('button','btn sm ghost','شيل الطلب');
    b.onclick=async()=>{busy(b,1);const d=await rpc('xt_admin_pass_clear_reset',{p_phone:x.phone});busy(b,0);
      if(d.ok){it.remove();T('rrCount','اتشال طلب');say('اتشال الطلب',1)}else say(d.msg)};
    const foot=node('div','foot');foot.appendChild(node('span','',''));foot.appendChild(b);it.appendChild(foot);
    L.appendChild(it);
  });
}
q('rrGo').onclick=()=>loadReqs();

/* ---------- tabs + boot ---------- */
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>showTab(b.dataset.tab));
boot();
