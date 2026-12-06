/* © 2026 Remoon Esam. All rights reserved. */
const __V="20261202ZL";
fetch("/tree/ver.txt?"+Date.now(),{cache:"no-store"}).then(r=>r.ok?r.text():"").then(t=>{t=t.trim();if(t&&t!==__V&&!sessionStorage.getItem("vr")){sessionStorage.setItem("vr","1");location.reload()}}).catch(()=>{})
;
window.ORN={"amethyst":"/tree/o/1-amethyst.webp?v=20261201ZK","angel":"/tree/o/2-angel.webp?v=20261201ZK","ball":"/tree/o/3-ball.webp?v=20261201ZK","bell":"/tree/o/4-bell.webp?v=20261201ZK","candle":"/tree/o/5-candle.webp?v=20261201ZK","candy":"/tree/o/6-candy.webp?v=20261201ZK","crown2":"/tree/o/7-crown2.webp?v=20261201ZK","crystal":"/tree/o/8-crystal.webp?v=20261201ZK","emerald":"/tree/o/9-emerald.webp?v=20261201ZK","flake":"/tree/o/10-flake.webp?v=20261201ZK","gem":"/tree/o/11-gem.webp?v=20261201ZK","gift":"/tree/o/12-gift.webp?v=20261201ZK","gift2":"/tree/o/13-gift2.webp?v=20261201ZK","globe":"/tree/o/14-globe.webp?v=20261201ZK","goldball":"/tree/o/15-goldball.webp?v=20261201ZK","heart":"/tree/o/16-heart.webp?v=20261201ZK","house":"/tree/o/17-house.webp?v=20261201ZK","medal":"/tree/o/18-medal.webp?v=20261201ZK","medal2":"/tree/o/19-medal2.webp?v=20261201ZK","pinkpearl":"/tree/o/20-pinkpearl.webp?v=20261201ZK","reindeer":"/tree/o/21-reindeer.webp?v=20261201ZK","ruby":"/tree/o/22-ruby.webp?v=20261201ZK","santa":"/tree/o/23-santa.webp?v=20261201ZK","sapphire":"/tree/o/24-sapphire.webp?v=20261201ZK","silverball":"/tree/o/25-silverball.webp?v=20261201ZK","star":"/tree/o/26-star.webp?v=20261201ZK","star2":"/tree/o/27-star2.webp?v=20261201ZK","stocking":"/tree/o/28-stocking.webp?v=20261201ZK","tree":"/tree/o/29-tree.webp?v=20261201ZK","wreath":"/tree/o/30-wreath.webp?v=20261201ZK"};window.ORN=new Proxy(window.ORN,{get:(t,k)=>t[k]||'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'});window.__ornP=null;window.loadOrn=function(){return window.__ornP||(window.__ornP=Promise.resolve())};
;window.__pt='';(function(){const pm=location.pathname.match(/^\/t\/(?:[A-Za-z0-9-]*-)?([A-Za-z0-9]{8})\/?$/);
if(pm){window.__pt=pm[1];return}
if(/!m=/.test(location.hash))return;
const hm=location.hash.match(/^#\/t\/(?:[A-Za-z0-9-]*-)?([A-Za-z0-9]{8})(?![A-Za-z0-9])/);
if(hm){window.__pt=hm[1];try{history.replaceState(null,'','/t/'+hm[1])}catch(e){}}})();
function navTree(id){window.__pt=id;if(location.pathname.indexOf('/t/')===0){try{history.replaceState(null,'','/t/'+id)}catch(e){}route()}else{location.hash='#/t/'+id}}
function missOn(){try{document.getElementById('missWrap').style.display=''}catch(e){}}
function missOff(){try{document.getElementById('missWrap').style.display='none'}catch(e){}}
const C=TREE_CONFIG,SBc=window.SB,$=i=>document.getElementById(i),ORN=window.ORN;
const FREE=[['ball',''],['star',''],['bell',''],['flake',''],['gift',''],['candle',''],['heart',''],['candy',''],['santa',''],['medal',''],['angel',''],['gem','']];
const PRO=[['sapphire','ياقوت أزرق'],['emerald','زمرد'],['ruby','ياقوت أحمر'],['wreath','لؤلؤ ذهبي'],['crystal','ندفة كريستال'],['crown2','شجرة مرصعة']];
const PRICE=id=>(C.PRO_PRICES&&C.PRO_PRICES[id])||100;
const isPro=id=>PRO.some(p=>p[0]==id);
const NAME=id=>([...FREE,...PRO].find(p=>p[0]==id)||[0,''])[1];
const EMO=['🎄','⭐','❄️','🎁','❤️','🔔','☃️','✨'];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
if(window.HERO_SRC)document.querySelectorAll('img[data-h]').forEach(i=>i.src=window.HERO_SRC);
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
let UNL=new Set();const unl=o=>UNL.has(o);
const mine=()=>{try{return JSON.parse(localStorage.getItem('xt_mine')||'[]')}catch(e){return[]}};
const myKey=id=>(mine().find(m=>m.id==id)||{}).key;
async function sb(path,o={}){const c=new AbortController();const tm=setTimeout(()=>{try{c.abort()}catch(e){}},10000);try{const r=await fetch(SBc.url+'/rest/v1/'+path,{cache:'no-store',...o,signal:c.signal,headers:{apikey:SBc.key,Authorization:'Bearer '+SBc.key,'Content-Type':'application/json',Prefer:'return=minimal',...(o.headers||{})}});if(!r.ok)throw new Error(await r.text());const t=await r.text();return t?JSON.parse(t):null}finally{clearTimeout(tm)}}
const rid=n=>{const a='ABCDEFGHJKMNPQRSTUVWXYZ23456789';let s='';const b=crypto.getRandomValues(new Uint8Array(n));for(const x of b)s+=a[x%a.length];return s};


/* import trees from the old address */
(function(){const m=location.hash.match(/!m=([A-Za-z0-9_-]+)/);if(!m)return;try{const a=JSON.parse(decodeURIComponent(escape(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')))));if(Array.isArray(a)&&confirm('تنقل شجرتك القديمة للرابط الجديد على الجهاز ده؟')){const cur=JSON.parse(localStorage.getItem('xt_mine')||'[]');a.forEach(x=>{if(x&&/^[A-Z0-9]{8}$/.test(x.id)&&/^[A-Z0-9]{10,40}$/.test(x.key||'')&&!cur.some(c=>c.id==x.id))cur.push({id:x.id,key:x.key})});localStorage.setItem('xt_mine',JSON.stringify(cur))}}catch(e){}history.replaceState(null,'',location.pathname+location.search+location.hash.replace(/!m=[A-Za-z0-9_-]+/,''))})();
/* auth (Google via Supabase, PKCE) */
const AU={get(){try{return JSON.parse(localStorage.getItem('xt_auth')||'null')}catch(e){return null}},set(a){try{a?localStorage.setItem('xt_auth',JSON.stringify(a)):localStorage.removeItem('xt_auth')}catch(e){}}};
function jwtEmail(t){try{return JSON.parse(atob(t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).email||''}catch(e){return''}}
function b64u(b){return btoa(String.fromCharCode.apply(null,new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function pkceNew(){const a=new Uint8Array(48);crypto.getRandomValues(a);return b64u(a)}
window.__pkceP=null;
(function(){const q=new URLSearchParams(location.search);const c=q.get('code');
 if(c){let v='';try{v=sessionStorage.getItem('xt_pkce')||''}catch(e){}
  q.delete('code');q.delete('state');q.delete('error');q.delete('error_description');const qs=q.toString();
  history.replaceState(null,'',location.pathname+(qs?'?'+qs:'')+location.hash);
  window.__pkceP=(async function(){try{const r=await fetch(SBc.url+'/auth/v1/token?grant_type=pkce',{method:'POST',headers:{apikey:SBc.key,'Content-Type':'application/json'},body:JSON.stringify({auth_code:c,code_verifier:v})});if(!r.ok)throw 0;const j=await r.json();if(!j.access_token)throw 0;AU.set({t:j.access_token,r:j.refresh_token||'',e:Date.now()+(j.expires_in||3600)*1000-60000,em:jwtEmail(j.access_token)});try{sessionStorage.removeItem('xt_pkce')}catch(_){}window.__justAuth=1}catch(e){try{sessionStorage.removeItem('xt_pkce')}catch(_){}}})();
  return}
 const h=location.hash;
 if(/access_token=/.test(h)){const p=new URLSearchParams(h.replace(/^#/,''));const t=p.get('access_token');if(t){AU.set({t,r:p.get('refresh_token')||'',e:Date.now()+(+p.get('expires_in')||3600)*1000-60000,em:jwtEmail(t)});window.__justAuth=1}history.replaceState(null,'',location.pathname+location.search+'#/')}else if(/error_description=/.test(h)){history.replaceState(null,'',location.pathname+'#/')}})();
async function authTok(){let a=AU.get();if(!a)return null;if(Date.now()<a.e)return a.t;if(!a.r){AU.set(null);return null}try{const r=await fetch(SBc.url+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:SBc.key,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:a.r})});if(!r.ok)throw 0;const j=await r.json();a={t:j.access_token,r:j.refresh_token||a.r,e:Date.now()+(j.expires_in||3600)*1000-60000,em:jwtEmail(j.access_token)};AU.set(a);return a.t}catch(e){AU.set(null);return null}}
async function rpcA(fn,body){const t=await authTok();if(!t)throw new Error('noauth');const r=await fetch(SBc.url+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:SBc.key,Authorization:'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify(body||{})});if(!r.ok)throw new Error(await r.text());return r.json()}
async function googleIn(){let v=pkceNew();try{sessionStorage.setItem('xt_pkce',v)}catch(e){}
 try{const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v));location.href=SBc.url+'/auth/v1/authorize?provider=google&flow_type=pkce&code_challenge_method=s256&code_challenge='+encodeURIComponent(b64u(d))+'&redirect_to='+encodeURIComponent(location.origin+'/')}
 catch(e){location.href=SBc.url+'/auth/v1/authorize?provider=google&redirect_to='+encodeURIComponent(location.origin+'/')}}
function signOut(){AU.set(null);location.hash='#/';location.reload()}
async function syncAuth(){if(window.__pkceP){const p=window.__pkceP;window.__pkceP=null;try{await p}catch(e){}}if(!AU.get())return;try{let r=await rpcA('xt_my_tree');if(!r||!r.length){const my=mine();if(my.length){const ok=await rpcA('xt_claim',{p_id:my[0].id,p_key:my[0].key});if(ok)r=[{id:my[0].id,edit_key:my[0].key}]}}
 if(r&&r.length){const m=mine().filter(x=>x.id!=r[0].id);m.unshift({id:r[0].id,key:r[0].edit_key});localStorage.setItem('xt_mine',JSON.stringify(m));const h=location.hash;if(!/^#\/(t|g)\//.test(h)||window.__justAuth){window.__justAuth=0;location.hash='#/t/'+r[0].id;route()}else if(T&&T.id==r[0].id&&!$('cta').querySelector('#aShare')){load(T.id,true)}}
 else if(window.__justAuth){window.__justAuth=0;formSheet(false)}}catch(e){}}
/* sheet */
function openSheet(title,sub,body,foot){$('sTitle').textContent=title;$('sSub').textContent=sub||'';$('sBody').innerHTML=body;$('sFoot').innerHTML=foot||'';$('back').classList.add('on');$('sheet').classList.add('on');$('sBody').scrollTop=0}
function closeSheet(){$('back').classList.remove('on');$('sheet').classList.remove('on')}
$('back').onclick=closeSheet;$('sClose').onclick=closeSheet;
function pingView(id){try{if(window.__pv)return;window.__pv=1;const b=JSON.stringify({p_tree:id||null,p_path:location.pathname});fetch(SBc.url+'/rest/v1/rpc/xt_view',{method:'POST',keepalive:true,headers:{apikey:SBc.key,Authorization:'Bearer '+SBc.key,'Content-Type':'application/json'},body:b}).catch(()=>{})}catch(e){}}
const url=id=>location.origin+(location.hostname==='remoon.is-a.dev'?'/tree/#/t/':'/t/')+id;
let T=null,G=[],timer=null,OPEN=Date.parse('2026-12-31T22:00:00Z'),SKEW=0,cdt=null;
const now=()=>Date.now()+SKEW,locked=()=>now()<OPEN;
function cdText(){let d=Math.max(0,OPEN-now()),D=Math.floor(d/864e5),H=Math.floor(d%864e5/36e5),M=Math.floor(d%36e5/6e4),S=Math.floor(d%6e4/1e3);return (D+' يوم  '+H+' ساعة  '+M+' دقيقة  '+S+' ثانية').replace(/\d/g,x=>'٠١٢٣٤٥٦٧٨٩'[x])}
function tick(){document.querySelectorAll('.cd').forEach(e=>e.textContent=cdText());if(!locked()&&T&&window._wasLocked){window._wasLocked=0;load(T.id,true)}}
setInterval(tick,1000);
const SLOTS=[[50,27],[41,37],[59,37],[33,47],[50,46],[67,47],[28,57],[41,56],[59,56],[72,57],[24,67],[37,66],[50,66],[63,66],[76,67],[22,77],[35,76],[48,76],[61,76],[78,77]];
function paintTree(){document.querySelectorAll('.hang').forEach(e=>e.remove());const tb=$('tb');G.forEach((g,i)=>{const s=SLOTS[i%SLOTS.length],d=Math.floor(i/SLOTS.length);const h=document.createElement('div');h.className='hang'+(isPro(g.ornament)?' pr':'');h.style.setProperty('--x',(s[0]-6+d*2)+'%');h.style.setProperty('--y',(s[1]+d*2.5)+'%');h.style.animationDelay=(-(i%7)*.7)+'s';h.innerHTML='<img src="'+(ORN[g.ornament]||ORN.ball)+'" alt="زينة الشجرة">';tb.appendChild(h)})}
function head(){const t=T;$('tSmall').textContent=t.owner_name?('هدايا '+t.owner_name):'';$('tBig').innerHTML=(t.emoji?'<em>'+esc(t.emoji)+'</em>':'')+esc(t.title||('شجرة '+(t.owner_name||'')));$('tSub').innerHTML=(G.length?(G.length+' هدية على الشجرة'):'لسه مفيش هدايا، كن أول واحد');window._wasLocked=locked()?1:0}
function ctaOwner(){$('cta').innerHTML='<button class="pill" id="aShare">شارك شجرتك</button><div class="two"><button class="pill ghost" id="aList">الهدايا ('+G.length+')</button><button class="pill ghost" id="aEdit">تعديل</button><button class="pill ghost" id="aDl">صورة</button></div><button class="pill ghost" id="aGift" style="padding:11px">اترك هدية على شجرتك</button>'+(AU.get()?'':'<button class="pill ghost" id="aSave" style="padding:11px;margin-top:8px">احفظ شجرتك بحساب جوجل</button>');if($('aSave'))$('aSave').onclick=googleIn;$('aGift').onclick=giftSheet;$('aShare').onclick=shareSheet;$('aList').onclick=listSheet;$('aEdit').onclick=()=>formSheet(true);$('aDl').onclick=download}
function ctaVisitor(){$('cta').innerHTML='<button class="pill" id="aGift">اترك هدية</button><div class="two"><button class="pill ghost" id="aList">الهدايا ('+G.length+')</button><button class="pill ghost" id="aMake">اعمل شجرتك</button><button class="pill ghost" id="aDl">صورة</button></div>';$('aGift').onclick=giftSheet;$('aList').onclick=listSheet;$('aMake').onclick=()=>formSheet(false);$('aDl').onclick=download}
const TC=id=>{try{return JSON.parse(localStorage.getItem('xt_t_'+id)||'null')}catch(e){return null}};
async function load(id,quiet){if(window.__ld===id)return;window.__ld=id;
 if(!quiet){const c=TC(id);if(c&&c.t&&Date.now()-(c.at||0)<600000&&(!T||T.id!==id)){try{T=c.t;G=c.g||[];head();paintTree();myKey(id)?ctaOwner():ctaVisitor()}catch(e){}}}
 if(!T||T.id!==id){try{$('tSub').textContent='بنجهّز الشجرة…'}catch(e){}}setTimeout(function(){if(window.__ld===id)window.__ld=""},1500);try{let t=null;for(let at=0;at<2;at++){try{t=await sb('rpc/xt_get_tree',{method:'POST',body:JSON.stringify({p_id:id})});break}catch(er){if(at){throw er}await new Promise(r=>setTimeout(r,700))}}if(!t||!t.length){const mm=mine();if(mm.some(x=>x.id==id)){localStorage.setItem('xt_mine',JSON.stringify(mm.filter(x=>x.id!=id)));if(!quiet){location.hash='#/';route();return}}if(!quiet)notFound();return}T=t[0];G=await sb('rpc/xt_get_gifts',{method:'POST',body:JSON.stringify({p_tree:id,p_key:myKey(id)||''})});if(G.length){OPEN=Date.parse(G[0].open_at);SKEW=Date.parse(G[0].server_now)-Date.now()}head();paintTree();try{localStorage.setItem('xt_t_'+id,JSON.stringify({t:T,g:G,at:Date.now()}))}catch(e){}UNL=new Set(((await sb('xt_unlocks?tree_id=eq.'+encodeURIComponent(id)+'&select=ornament').catch(()=>[]))||[]).map(x=>x.ornament));if(myKey(id)){ctaOwner()}else ctaVisitor();pingView(id)}catch(e){if(!quiet){$('tSmall').textContent='';$('tBig').textContent='تعذّر تحميل الشجرة';$('tSub').textContent=(navigator.onLine?'الخدمة مش مستجيبة دلوقتي':'مفيش إنترنت')+'، جرّب تاني بعد لحظات';$('cta').innerHTML='<button class="pill" id="aRetry">جرّب تاني</button>';$('aRetry').onclick=()=>load(id)}}}
function notFound(){$('tSmall').textContent='';$('tBig').textContent='الشجرة دي مش موجودة';$('tSub').textContent='تأكد من الرابط';ctaHome()}
const errMsg=e=>{const m=String(e&&e.message||e);return m.includes('xt_big')?'التسجيل كبير، سجّل تاني أقصر':m.includes('xt_bad')?'فيه كلام مش مناسب، عدّله وجرب تاني':m.includes('xt_rate')?'استنى شوية وجرب تاني':m.includes('xt_full')?'الشجرة وصلت للحد الأقصى من الهدايا':'حصلت مشكلة، جرب تاني'};
function ctaHome(){const a=AU.get();$('cta').innerHTML=(a?'<button class="pill" id="aMake">اعمل شجرتك</button><div class="two"><button class="pill ghost" id="aOut">خروج ('+esc(a.em||'حسابك')+')</button></div>':'<button class="pill" id="aG">سجّل دخول بحساب جوجل</button><button class="pill ghost" id="aMake" style="margin-top:10px">اعمل شجرتك من غير حساب</button><div style="margin-top:8px;font-size:12px;opacity:.7;text-align:center">لو عندك شجرة، دخولك بجوجل بيفتحها على طول</div>');$('aMake').onclick=()=>formSheet(false);if($('aG'))$('aG').onclick=googleIn;if($('aOut'))$('aOut').onclick=signOut}
function privacySheet(){openSheet('الخصوصية','باختصار، ومن غير كلام كتير','<div class="paper" style="margin-top:6px;padding-top:16px"><p style="margin:0 0 12px;line-height:1.95"><b>إيه اللي بنحفظه؟</b> اسم الشجرة، اسمك اللي بتكتبه، الإيموجي، والهدايا اللي أصحابك بيسيبوها (اسم المُهدي + نص الرسالة أو تسجيل صوتي).</p><p style="margin:0 0 12px;line-height:1.95"><b>الرسائل بتظهر لمين؟</b> الهدايا كلها مقفولة لحد ١ يناير ٢٠٢٧ الساعة ١٢ بالليل بتوقيت القاهرة، والقفل ده على السيرفر مش في المتصفح. بعد كده <b>صاحب الشجرة بس</b> هو اللي بيشوف نص الرسايل والتسجيلات الصوتية، بالكود اللي معاه. الزوار مش بيشوفوا أي رسالة، ومفيش رسالة بتظهر في أي صفحة عامة.</p><p style="margin:0 0 12px;line-height:1.95"><b>مفيش حسابات ولا إعلانات:</b> أصحابك بيسيبوا هدايا من غير تسجيل، ومفيش أي إعلانات ولا بيع بيانات لأي طرف تالت.</p><p style="margin:0 0 12px;line-height:1.95"><b>مسح المحتوى:</b> تقدر تطلب مسح شجرتك أو أي هدية في أي وقت، والخطوات في <a href="#/delete" class="inl">صفحة المسح</a>.</p><p style="margin:0;line-height:1.95">الاستخدام والمحتوى المسموح في <a href="#/terms" class="inl">شروط الاستخدام</a>.</p></div>','<button class="pill" id="pvClose">تمام</button>');$('pvClose').onclick=closeSheet}function termsSheet(){openSheet('شروط الاستخدام','الموقع مجاني، والشروط بسيطة','<div class="paper" style="margin-top:6px;padding-top:16px"><p style="margin:0 0 12px;line-height:1.95"><b>مجاني:</b> عمل الشجرة وترك الهدايا والزينة المجانية من غير أي رسوم أو اشتراك. فيه زينة مميزة (PRO) اختيارية، وسعرها مكتوب جنبها قبل ما تطلبها.</p><p style="margin:0 0 12px;line-height:1.95"><b>محتواك مسؤوليتك:</b> أي اسم أو رسالة أو تسجيل صوتي بتكتبه هو مسؤوليتك، ولازم يكون من حقك تنشره. متكتبش حاجة سرية أو بيانات حد غيرك.</p><p style="margin:0 0 12px;line-height:1.95"><b>ممنوع:</b> الشتم والتنمر والتهديد والمحتوى المسيء أو المخالف للقانون وانتحال شخصية حد. بنشيل أي محتوى كده لما يتبلغنا عنه.</p><p style="margin:0 0 12px;line-height:1.95"><b>مين يشوف الرسائل:</b> الهدايا مقفولة لحد ١ يناير ٢٠٢٧ الساعة ١٢ بالليل بتوقيت القاهرة. بعدها أي حد معاه لينك الشجرة يقدر يشوفها.</p><p style="margin:0 0 12px;line-height:1.95"><b>المسح:</b> تقدر تطلب مسح شجرتك أو أي هدية في أي وقت من <a href="#/delete" class="inl">صفحة المسح</a>.</p><p style="margin:0 0 12px;line-height:1.95"><b>الحقوق:</b> التصميم والزينة والكود حقوقهم لـ Remoon Esam، ومينفعش نسخهم أو إعادة نشرهم من غير إذن.</p><p style="margin:0;line-height:1.95"><b>الاسترجاع:</b> لو الزينة ماوصلتش أو حصل خطأ في التحويل، بنرجّع المبلغ كامل خلال ٤٨ ساعة.</p><p style="margin:0;line-height:1.95"><b>الموقع بيتقدم زي ما هو:</b> بنحاول إنه يشتغل من غير توقف، ولو حصل توقف بنصلحه في أسرع وقت. الشروط دي ممكن تتغير، واستمرارك في الاستخدام معناه موافقتك. تفاصيل البيانات في <a href="#/privacy" class="inl">الخصوصية</a>.</p></div>','<button class="pill" id="pvClose">تمام</button>');$('pvClose').onclick=closeSheet}
function deleteSheet(){const id=(T&&T.id)||'',msg='عايز أمسح من شجرة الأمنيات'+(id?' (شجرة رقم '+id+')':'')+': ',wa='https://wa.me/'+C.WHATSAPP_NUMBER+'?text='+encodeURIComponent(msg);openSheet('مسح شجرتك أو هدية','طلب المسح مجاني وبيتنفذ يدوي','<div class="paper" style="margin-top:6px;padding-top:16px"><ul class="steps"><li><b>١</b><span>اضغط الزرار تحت، هيفتح واتساب برسالة جاهزة.</span></li><li><b>٢</b><span>اكتب لينك شجرتك. ولو عايز تمسح هدية بس، اكتب اسم اللي سابها.</span></li><li><b>٣</b><span>بنمسحها ونرد عليك أول ما تتمسح. المسح نهائي ومبيترجعش.</span></li></ul><p style="margin:12px 0 0;line-height:1.9;font-size:.86rem;opacity:.85">بنمسح بس لو الطلب جاي من صاحب الشجرة أو اللي ساب الهدية.</p></div>','<a class="pill" href="'+wa+'" target="_blank" rel="noopener" style="text-align:center;text-decoration:none">ابعت طلب المسح على واتساب</a><button class="pill ghost" id="pvClose">رجوع</button>');$('pvClose').onclick=closeSheet}
function route(){clearInterval(timer);closeSheet();
 if(window.__pt&&(!location.hash||location.hash==='#'||location.hash==='#/')){missOff();document.title='شجرة الأمنيات';if(!T||T.id!==window.__pt)load(window.__pt);timer=setInterval(()=>{if(!$('sheet').classList.contains('on')&&!$('gp').classList.contains('on'))load(window.__pt,true)},20000);return}
 if(location.hash==='#/privacy'){hidePage();privacySheet();return}if(location.hash==='#/terms'){hidePage();termsSheet();return}if(location.hash==='#/delete'){deleteSheet();return}const gm=location.hash.match(/^#\/g\/([A-Za-z0-9]+)(\/w)?/);if(!gm)hidePage();else{(async()=>{if(!T||T.id!=gm[1])await load(gm[1],true);if(!T){location.hash='#/';return}gm[2]&&sel?composer():picker()})();return}
 const m=location.hash.match(/^#\/t\/(?:[A-Za-z0-9-]*-)?([A-Za-z0-9]{8})(?![A-Za-z0-9])/);if(m){missOff();document.title='شجرة الأمنيات';if(!T||T.id!==m[1])load(m[1]);timer=setInterval(()=>{if(!$('sheet').classList.contains('on')&&!$('gp').classList.contains('on'))load(m[1],true)},20000);return}
 const my=mine();if(my.length){location.replace('#/t/'+my[0].id);return}
 missOn();pingView(null);T=null;G=[];paintTree();$('tSmall').textContent='';$('tBig').textContent='شجرتك الخاصة';$('tSub').textContent='اعملها، شاركها، وخلي أصحابك يسيبوا لك هدايا';ctaHome()}
window.addEventListener('hashchange',route);
window.addEventListener('popstate',()=>{const pm=location.pathname.match(/^\/t\/(?:[A-Za-z0-9-]*-)?([A-Za-z0-9]{8})\/?$/);window.__pt=pm?pm[1]:'';route()});
$('bHome').onclick=()=>{const my=mine();if(my.length)location.hash='#/t/'+my[0].id;else formSheet(false)};
$('missGo').onclick=()=>{const c=($('missCode').value||'').trim().toUpperCase();if(/^[A-Z0-9]{8}$/.test(c)){navTree(c)}else{$('missCode').style.borderColor='#c66'}};$('missCode').onkeydown=e=>{if(e.key==='Enter')$('missGo').click()};
/* form */
let emo=EMO[0];
function formSheet(edit){const t=edit?T:{};emo=edit?(t.emoji||''):EMO[0];
 const body='<div class="paper" style="margin-top:6px;padding-top:16px"><div class="frow"><label>اسمك</label></div><input class="fld" id="fName" maxlength="30" placeholder="مثلاً: سارة" value="'+esc(t.owner_name||'')+'"><div class="frow"><label>اسم الشجرة</label></div><input class="fld" id="fTitle" maxlength="40" placeholder="مثلاً: شجرة العيلة" value="'+esc(t.title||'')+'"><div class="frow"><label>إيموجي</label></div><div class="emo" id="emoRow">'+EMO.map(e=>'<button type="button" class="'+(e==emo?'sel':'')+'">'+e+'</button>').join('')+'</div>'+'<div class="ok" id="fErr" style="color:#ffb3b3"></div></div>';
 openSheet(edit?'تعديل شجرتك':'اعمل شجرتك',edit?'':'لينك واحد تشاركه وأصحابك يسيبوا لك هدايا',body,'<button class="pill" id="fGo">'+(edit?'حفظ':'اعمل شجرتي')+'</button>');
 $('emoRow').onclick=e=>{const b=e.target.closest('button');if(!b)return;emo=b.textContent;[...$('emoRow').children].forEach(x=>x.classList.toggle('sel',x==b))};
 $('fGo').onclick=async()=>{const name=$('fName').value.trim(),title=$('fTitle').value.trim();if(!name){$('fErr').textContent='اكتب اسمك';return}
  $('fGo').disabled=true;$('fGo').textContent='ثواني...';
  try{if(edit){const ok=await fetch(SBc.url+'/rest/v1/rpc/xt_update_tree',{method:'POST',headers:{apikey:SBc.key,Authorization:'Bearer '+SBc.key,'Content-Type':'application/json'},body:JSON.stringify({p_id:T.id,p_key:myKey(T.id),p_title:title,p_emoji:emo,p_message:T.message||'',p_ornament:T.ornament||'star'})}).then(r=>r.json());if(!ok)throw 0;closeSheet();load(T.id)}
  else{const r=await sb('rpc/xt_create_tree',{method:'POST',body:JSON.stringify({p_name:name,p_title:title,p_emoji:emo})});const id=r[0].id,key=r[0].edit_key;const m=mine();m.unshift({id,key});localStorage.setItem('xt_mine',JSON.stringify(m));if(AU.get())rpcA('xt_claim',{p_id:id,p_key:key}).catch(()=>{});navTree(id);setTimeout(shareSheet,700)}}
  catch(e){$('fErr').textContent=errMsg(e);$('fGo').disabled=false;$('fGo').textContent='حاول تاني'}}}
/* share */
function shareSheet(){const u=url(T.id),base=(T.title||'شجرتي')+'\nسيب لي هدية على شجرتي:\n';
 const mkq=s=>{try{const q=qrcode(0,'M');q.addData(s);q.make();return q.createDataURL(6,4)}catch(e){return ''}};
 let cur=u;const waURL=s=>'https://wa.me/?text='+encodeURIComponent(base+s),SH=!!(navigator.share);
 openSheet('شجرتك جاهزة','شاركها مع أصحابك وخليهم يسيبوا لك هدايا','<div class="stack"><input class="linkbox" id="lnk" readonly value="'+esc(u)+'"><div class="ok" id="cp"></div><div class="qrw"><img id="qri" alt="QR" src="'+mkq(u)+'"></div><p class="hint" style="margin:0;text-align:center;font-size:.78rem">امسح الكود بالموبايل يفتح شجرتك على طول</p></div>','<a class="pill wa" id="wa" href="'+waURL(u)+'">شارك على واتساب</a>'+(SH?'<button class="pill ghost" id="shn">مشاركة من الموبايل</button>':'')+'<button class="pill ghost" id="cpb">انسخ الرابط</button><button class="pill ghost" id="qdl">حمّل صورة الكود</button>');
 if(typeof qrcode==='undefined'&&!window.__qrL){window.__qrL=1;const _s=document.createElement('script');_s.src='qr.js?v='+__V;_s.onload=()=>{const q=document.getElementById('qri');if(q)q.src=mkq(cur)};document.head.appendChild(_s)}
 const setLink=s=>{cur=s;$('lnk').value=s;$('qri').src=mkq(s);$('wa').setAttribute('href',waURL(s))};
 $('wa').onclick=e=>{e.preventDefault();const h=$('wa').getAttribute('href');try{location.href=h}catch(_){location.assign(h)}};
 if($('shn'))$('shn').onclick=()=>{try{navigator.share({title:T.title||'شجرتي',text:base.trim(),url:cur}).catch(()=>{})}catch(e){}};
 $('cpb').onclick=async()=>{try{await navigator.clipboard.writeText(cur)}catch(e){$('lnk').select();document.execCommand('copy')}$('cp').textContent='اتنسخ الرابط'};
 $('qdl').onclick=()=>{const a=document.createElement('a');a.href=$('qri').src;a.download='qr-'+T.id+'.png';document.body.appendChild(a);a.click();a.remove()};
}
/* list */
function listSheet(){const own=T&&myKey(T.id);const L=locked();
 const hideWho=false;
 const rows=G.slice().reverse().map(g=>'<div class="lrow"><img src="'+(ORN[g.ornament]||ORN.ball)+'" alt="زينة الشجرة"><div><b>'+(hideWho?'صاحب هدية':esc(g.name||'مجهول'))+'</b><span>'+(g.message?esc(g.message):g.has_voice?(L?'رسالة صوتية مقفولة':'رسالة صوتية'):(L?'رسالة مقفولة لحد رأس السنة':(own?'سابها على الشجرة':'رسالة خاصة — بتوصل لصاحب الشجرة بس')))+'</span></div>'+(L?'<svg class="lk2" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>':'')+'</div>').join('')||'<p class="hint">لسه مفيش هدايا</p>';
 const top=L?'<div class="lockcard"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg><h3>الرسائل مقفولة</h3><p>الهدايا بتتفتح ١ يناير ٢٠٢٧ الساعة ١٢ بالليل بتوقيت القاهرة</p><div class="cd">'+cdText()+'</div></div>':'';
 openSheet('الهدايا',G.length+' هدية',top+rows,'')}
/* gift */
let sel='ball';
let rec=null,chunks=[],vblob=null,vmime='',vtmr=null,vt0=0,mode='t';
const gp=()=>$('gp');
function oc(p,pro){const lock=pro&&!unl(p[0]);return '<button type="button" class="oc'+(pro?' pro':'')+'" data-o="'+p[0]+'"><span class="ci"><img src="'+ORN[p[0]]+'" alt="'+p[1]+'"></span>'+(pro?'<span class="pr">'+(lock?PRICE(p[0])+' '+C.CURRENCY:'مفعّلة')+'</span>':'')+'</button>'}
function gHead(t,back){return '<div class="gh"><button class="circ" id="gBack" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button><div class="gt"><h2>'+t+'</h2><p>على شجرة '+esc(T.owner_name||'')+'</p></div><span style="width:44px"></span></div>'}
function showPage(h,foot){const g=gp();g.innerHTML='<div class="gin">'+h+'</div>'+(foot?'<div class="gfoot">'+foot+'</div>':'');g.classList.add('on');g.scrollTop=0;document.body.style.overflow='hidden'}
function hidePage(){gp().classList.remove('on');document.body.style.overflow='';stopRec(true)}
function giftSheet(){location.hash='#/g/'+T.id}
function picker(){sel=null;
 showPage(gHead('اختار زينة')+'<p class="hint" style="text-align:center;margin:2px 0 18px">اختار الزينة اللي تعبّر عنك</p><div class="og">'+FREE.map(p=>oc(p,0)).join('')+'</div><div class="proh"><h3>زينة مميزة</h3><span class="badge">PRO</span></div><div class="og">'+PRO.map(p=>oc(p,1)).join('')+'</div>');
 $('gBack').onclick=()=>{navTree(T.id)};
 gp().querySelector('.gin').onclick=e=>{const b=e.target.closest('.oc');if(!b)return;const o=b.dataset.o;if(isPro(o)&&!unl(o)){paySheet(o);return}sel=o;location.hash='#/g/'+T.id+'/w'}}
function fmt(n){n=Math.floor(n);return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
function stopRec(silent){clearInterval(vtmr);if(rec&&rec.state!=='inactive'){if(silent)rec.onstop=null;try{rec.stop()}catch(e){}}if(rec&&rec.stream)rec.stream.getTracks().forEach(t=>t.stop());rec=null}
function composer(){mode='t';vblob=null;
 const nm=NAME(sel);
 showPage(gHead('اكتب هديتك')+'<div class="chosen"><span class="ci"><img src="'+ORN[sel]+'" alt="الزينة المختارة"></span><div><b>'+nm+'</b><a href="#/g/'+T.id+'" class="chg">غيّر الزينة</a></div></div><div class="paper"><input class="fld" id="gName" maxlength="30" placeholder="اسمك"><div class="seg"><button type="button" class="on" id="mT">رسالة نصية</button><button type="button" id="mV">رسالة صوتية</button></div><div id="pT"><textarea class="fld" id="gMsg" maxlength="500" placeholder="اكتب رسالتك..."></textarea><div class="cnt">باقي <span id="gC">500</span> حرف</div></div><div id="pV" style="display:none"><div class="vbox"><button type="button" class="mic" id="mic" aria-label="تسجيل"><svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg></button><div class="vt" id="vt">0:00 / 1:00</div><div class="vbar"><i id="vb"></i></div><div class="vh" id="vh">دوس على الميكروفون وابدأ تكلم (دقيقة كحد أقصى)</div><div id="vp"></div></div></div><div class="ok" id="gErr" style="color:#ffb3b3"></div></div>','<button class="pill" id="gGo">إرسال الهدية</button>');
 $('gBack').onclick=()=>{location.hash='#/g/'+T.id};
 $('gMsg').oninput=()=>$('gC').textContent=500-$('gMsg').value.length;
 const setMode=m=>{mode=m;if(m!='v')stopRec(true);$('mT').classList.toggle('on',m=='t');$('mV').classList.toggle('on',m=='v');$('pT').style.display=m=='t'?'':'none';$('pV').style.display=m=='v'?'':'none';$('gErr').textContent=''};
 $('mT').onclick=()=>setMode('t');$('mV').onclick=()=>setMode('v');
 $('mic').onclick=async()=>{if(rec){stopRec();return}
  try{if(!navigator.mediaDevices||!window.MediaRecorder)throw 1;const st=await navigator.mediaDevices.getUserMedia({audio:true});
   const cand=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg'];vmime=cand.find(m=>MediaRecorder.isTypeSupported(m))||'';
   rec=new MediaRecorder(st,vmime?{mimeType:vmime,audioBitsPerSecond:24000}:{audioBitsPerSecond:24000});chunks=[];vblob=null;$('vp').innerHTML='';
   rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
   rec.onstop=()=>{clearInterval(vtmr);const base=(rec&&rec.mimeType||vmime||'audio/webm').split(';')[0];vblob=new Blob(chunks,{type:base});rec=null;st.getTracks().forEach(t=>t.stop());$('mic').classList.remove('rec');$('vh').textContent='تمام، اسمع التسجيل قبل ما تبعته';$('vp').innerHTML='<audio controls src="'+URL.createObjectURL(vblob)+'"></audio>';if(vblob.size>440000){vblob=null;$('vp').innerHTML='';$('gErr').textContent='التسجيل كبير، سجّل تاني أقصر'}};
   rec.start();vt0=Date.now();$('mic').classList.add('rec');$('vh').textContent='بيسجّل... دوس تاني للإيقاف';
   vtmr=setInterval(()=>{const t=(Date.now()-vt0)/1000;$('vt').textContent=fmt(Math.min(t,60))+' / 1:00';$('vb').style.width=Math.min(100,t/60*100)+'%';if(t>=60)stopRec()},200)
  }catch(e){$('gErr').textContent='مش قادر أستخدم الميكروفون. اسمح بالوصول للميكروفون أو ابعت رسالة نصية'}};
 $('gGo').onclick=async()=>{const name=$('gName').value.trim();$('gErr').textContent='';if(!name){$('gErr').textContent='اكتب اسمك';return}
  let msg='',vpath=null;
  if(mode=='t'){msg=$('gMsg').value.trim();if(!msg){$('gErr').textContent='اكتب رسالة';return}if(msg.length>500){$('gErr').textContent='الرسالة أطول من 500 حرف';return}}
  else{if(rec){stopRec();$('gErr').textContent='استنى ثانية لحد ما التسجيل يخلص وبعدين ابعت';return}if(!vblob){$('gErr').textContent='سجّل رسالة صوتية الأول';return}}
  $('gGo').disabled=true;$('gGo').textContent='بيتبعت...';
  try{
   if(mode=='v'){const b64=await new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>res(String(fr.result).split(',')[1]||'');fr.onerror=rej;fr.readAsDataURL(vblob)});
    const c=new AbortController();const tm=setTimeout(()=>{try{c.abort()}catch(e){}},45000);
    try{const r=await fetch(SBc.url+'/rest/v1/rpc/xt_add_gift_voice',{method:'POST',cache:'no-store',signal:c.signal,headers:{apikey:SBc.key,Authorization:'Bearer '+SBc.key,'Content-Type':'application/json'},body:JSON.stringify({p_id:T.id,p_name:name,p_message:'',p_ornament:sel,p_b64:b64,p_mime:vblob.type||'audio/webm'})});if(!r.ok)throw new Error(await r.text())}finally{clearTimeout(tm)}
    vpath='v'}
   else await sb('rpc/xt_add_gift',{method:'POST',body:JSON.stringify({p_id:T.id,p_name:name,p_message:msg,p_ornament:sel,p_voice:null})});
   G.push({name,message:msg,ornament:sel,has_voice:!!vpath});head();paintTree();(myKey(T.id)?ctaOwner:ctaVisitor)();navTree(T.id);setTimeout(thanks,150)
  }catch(e){$('gErr').textContent=errMsg(e);$('gGo').disabled=false;$('gGo').textContent='إرسال الهدية'}}}
function thanks(){openSheet('وصلت هديتك','','<div class="thx"><img src="'+ORN[sel]+'" alt="الزينة المختارة"><h3>الهدية اتعلقت على الشجرة</h3><p>دورك الآن! اعمل شجرتك وخلي أصحابك يسيبوا لك هدايا كمان.</p></div>','<button class="pill" id="tMake">اعمل شجرتك</button><button class="pill ghost" id="tSee">شوف الشجرة</button>');$('tMake').onclick=()=>formSheet(false);$('tSee').onclick=closeSheet}
/* pay */
function paySheet(o){const pr=PRICE(o),nm=NAME(o),u=url(T.id);const msg='عايز أفعّل زينة '+nm+' ('+pr+' '+C.CURRENCY+')\nكود الشجرة: '+T.id+'\n'+u+'\nباعت لك سكرين التحويل';
 openSheet(nm,'زينة مميزة (PRO)','<div class="pbig"><div class="glow"><img src="'+ORN[o]+'" alt="زينة"></div></div><div class="price">'+pr+' <small>'+C.CURRENCY+'</small></div><ul class="steps"><li><b>١</b><span>حوّل '+pr+' '+C.CURRENCY+' على الرقم ده</span></li><li><b>٢</b><span>ابعت سكرين التحويل على واتساب (الرسالة جاهزة فيها كود شجرتك)</span></li><li><b>٣</b><span>بنفعّل الزينة لهدية واحدة على شجرتك خلال دقايق، وبعد ما تتبعت بترجع مقفولة</span></li></ul><div class="numbox"><div><div class="l">إنستا باي · محفظة موبايل</div><div class="n">'+esc(C.INSTAPAY_NUMBER)+'</div></div><button id="cpn">نسخ</button></div><p class="hint" style="margin-top:12px;color:#e9cf93">لو الزينة ماوصلتش أو حصل خطأ في التحويل، بنرجّع المبلغ كامل خلال ٤٨ ساعة.</p><p class="hint" style="margin-top:12px">كود الشجرة: <b style="color:#fff;letter-spacing:.1em">'+esc(T.id)+'</b></p>','<a class="pill wa" id="waPay" href="https://wa.me/'+C.WHATSAPP_NUMBER+'?text='+encodeURIComponent(msg)+'">ابعت السكرين على واتساب</a><button class="pill ghost" id="pBack">رجوع</button>');
 $('waPay').onclick=e=>{e.preventDefault();const h=$('waPay').getAttribute('href');try{location.href=h}catch(_){location.assign(h)}};
 $('cpn').onclick=async()=>{try{await navigator.clipboard.writeText(C.INSTAPAY_NUMBER)}catch(e){}$('cpn').textContent='اتنسخ'};$('pBack').onclick=closeSheet}
/* download */
function loadImg(src){return new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=src})}
async function download(){if(!T)return;const W=1080,H=1500,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 let g=x.createRadialGradient(W/2,H*.5,60,W/2,H*.5,H*.8);g.addColorStop(0,'#0f3a2a');g.addColorStop(1,'#04120d');x.fillStyle=g;x.fillRect(0,0,W,H);
 g=x.createRadialGradient(W/2,H*.52,10,W/2,H*.52,620);g.addColorStop(0,'rgba(255,207,112,.30)');g.addColorStop(1,'rgba(255,207,112,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
 const th=1000,tw=th*760/1014,tx=(W-tw)/2,ty=290;const h=await loadImg(window.HERO_SRC);x.drawImage(h,tx,ty,tw,th);
 for(let i=0;i<G.length;i++){const s=SLOTS[i%SLOTS.length],d=Math.floor(i/SLOTS.length),im=await loadImg(ORN[G[i].ornament]||ORN.ball),w=tw*.085,hh=w*im.height/im.width;x.drawImage(im,tx+tw*(s[0]-6+d*2)/100,ty+th*(s[1]+d*2.5)/100,w,hh)}
 x.textAlign='center';x.direction='rtl';x.fillStyle='#fff';x.font='700 76px Amiri,Cairo,serif';x.fillText(((T.emoji?T.emoji+' ':'')+(T.title||'')).trim(),W/2,170);x.fillStyle='#e9cf93';x.font='400 38px Cairo,sans-serif';x.fillText(G.length+' هدية على الشجرة',W/2,240);x.font='400 30px Cairo,sans-serif';x.fillStyle='#ffffffaa';x.direction='ltr';x.fillText(url(T.id).replace(/^https?:\/\//,''),W/2,H-50);
 c.toBlob(async b=>{const f=new File([b],'christmas-tree.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){}}const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='christmas-tree.png';document.body.appendChild(a);a.click();a.remove()})}
/* music: Silent Night (public domain), soft music-box, scheduled on the audio clock */
let au=null,on=false,mt=null,bus=null,nextT=0,idx=0;
const N={C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392,A4:440,B4:493.88,C5:523.25,D5:587.33,E5:659.25,F5:698.46,G5:783.99,C3:130.81,G3:196,F3:174.61};
const SN='G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 F5:1.5 D5:.5 B4:1 C5:3 E5:3 C5:1 G4:1 E4:1 G4:1.5 F4:.5 D4:1 C4:3'.split(' ').map(x=>{const p=x.split(':');return[N[p[0]],+p[1]]});
const BEAT=.62;
function mkBus(){const m=au.createGain();m.gain.value=.9;const d=au.createDelay(1);d.delayTime.value=.27;const fb=au.createGain();fb.gain.value=.33;const lp=au.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2600;d.connect(lp);lp.connect(fb);fb.connect(d);const wet=au.createGain();wet.gain.value=.38;lp.connect(wet);wet.connect(au.destination);m.connect(au.destination);m.connect(d);return m}
function note(f,t,len){const o=au.createOscillator(),o2=au.createOscillator(),g=au.createGain();o.type='sine';o2.type='sine';o.frequency.value=f;o2.frequency.value=f*2.0;const g2=au.createGain();g2.gain.value=.18;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+Math.min(2.2,len*BEAT+.9));o.connect(g);o2.connect(g2);g2.connect(g);g.connect(bus);o.start(t);o2.start(t);o.stop(t+2.4);o2.stop(t+2.4)}
function pad(f,t,len){const o=au.createOscillator(),g=au.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.035,t+.35);g.gain.linearRampToValueAtTime(0,t+len);o.connect(g);g.connect(bus);o.start(t);o.stop(t+len+.1)}
function pump(){if(!on)return;while(nextT<au.currentTime+1.5){const n=SN[idx%SN.length];note(n[0],nextT,n[1]);if(idx%SN.length==0)pad(N.C3,nextT,BEAT*3*8);nextT+=n[1]*BEAT;idx++;if(idx%SN.length==0)nextT+=BEAT*2}mt=setTimeout(pump,300)}
async function musicOn(){au=au||new (window.AudioContext||window.webkitAudioContext)();try{await au.resume()}catch(e){}
 try{const b=au.createBuffer(1,1,22050),s=au.createBufferSource();s.buffer=b;s.connect(au.destination);s.start(0)}catch(e){}
 if(!bus)bus=mkBus();nextT=au.currentTime+.15;idx=0;pump()}
$('bMusic').onclick=()=>{on=!on;$('bMusic').style.opacity=on?1:.6;$('bMusic').style.borderColor=on?'#e9cf93':'';if(on)musicOn();else{clearTimeout(mt);if(au)au.suspend()}};$('bMusic').style.opacity=.6;
document.addEventListener('visibilitychange',()=>{if(!au||!on)return;if(document.hidden){au.suspend()}else{au.resume().then(()=>{nextT=Math.max(nextT,au.currentTime+.1)})}});
/* dust */
(function(){const cv=$('fx');if(reduce)return;const x=cv.getContext('2d');let w,h,P=[];function rs(){w=cv.width=innerWidth;h=cv.height=innerHeight}rs();addEventListener('resize',rs);for(let i=0;i<34;i++)P.push({x:Math.random(),y:Math.random(),r:Math.random()*1.6+.4,v:Math.random()*.0004+.0001,p:Math.random()*6});
 (function f(t){x.clearRect(0,0,w,h);for(const p of P){p.y-=p.v;if(p.y<0)p.y=1;const a=.35+.35*Math.sin(t/700+p.p);x.fillStyle='rgba(255,224,150,'+a+')';x.beginPath();x.arc(p.x*w,p.y*h,p.r,0,7);x.fill()}requestAnimationFrame(f)})(0)})();
route();syncAuth();
(window.requestIdleCallback||function(f){setTimeout(f,300)})(function(){loadOrn().then(function(){try{route()}catch(e){}})});

;(function(){const h=location.hostname;if(!/^(giftree\.pages\.dev|remoon\.is-a\.dev|localhost|127\.0\.0\.1)$/.test(h)){document.addEventListener('DOMContentLoaded',()=>{const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:99999;background:#06241a;color:#f6efe2;display:grid;place-items:center;text-align:center;padding:24px;font:600 18px Cairo,sans-serif';d.textContent='ده مش الموقع الأصلي. الموقع الأصلي: giftree.pages.dev';document.body.appendChild(d)})}})();

/* home countdown */
(function(){const el=document.getElementById('cdHome');if(!el)return;const O=Date.parse('2026-12-31T22:00:00Z'),A='٠١٢٣٤٥٦٧٨٩',ar=n=>String(n).replace(/\d/g,d=>A[d]);function tick(){const d=O-Date.now();if(d<=0){el.textContent='الهدايا اتفتحت';return}const D=Math.floor(d/864e5),H=Math.floor(d%864e5/36e5),M=Math.floor(d%36e5/6e4);el.textContent=ar(D)+' يوم و'+ar(H)+' ساعة و'+ar(M)+' دقيقة'}tick();setInterval(tick,30000)})();
