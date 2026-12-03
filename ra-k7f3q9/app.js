(function(){
var app=document.getElementById('app');
document.documentElement.setAttribute('data-theme','dark');document.documentElement.setAttribute('data-v','a');document.documentElement.setAttribute('data-p','baby');
var KEY='remoon-academy-v1';
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}}
function save(s){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
function done(c,i){var s=load();return !!(s[c]&&s[c][i])}
function mark(c,i,v){var s=load();s[c]=s[c]||{};s[c][i]=v;save(s)}
function count(c){var n=0,L=COURSES[c].lessons;for(var i=0;i<L.length;i++)if(done(c,i))n++;return n}
function pct(c){var L=COURSES[c].lessons.length;return L?Math.round(count(c)/L*100):0}
function ar(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function overall(){var el=document.getElementById('overall');var c=COURSES.excel;el.textContent='تقدمك في Excel: '+ar(pct('excel'))+'٪'}
function home(){
  var h='<section class="hero"><h1>تعلّم مهارات الداتا والشغل الحر من الصفر</h1><p>كورسات بالعربي المبسّط، شرح خطوة بخطوة، تمارين وملفات تتحمّل، وتقدمك بيتحفظ على جهازك.</p></section>';
  var e=COURSES.excel,p=pct('excel'),n=count('excel');
  h+='<div class="welcome"><div><b>أهلاً بيك 👋</b><div style="color:#b9c6f2">'+(n?'كمّل من حيث وقفت في كورس Excel':'ابدأ بأول كورس: Excel من الصفر')+'</div></div><a class="btn" href="#/course/excel">'+(n?'كمّل التعلم':'ابدأ الآن')+'</a></div>';
  h+='<div class="grid">';
  ORDER.forEach(function(k){var c=COURSES[k];var live=c.lessons.length>0;
    h+='<a class="card'+(live?'':' soon')+'" '+(live?'href="#/course/'+k+'"':'href="javascript:void 0"')+'><div class="cover" style="background:'+c.grad+'">'+c.icon+'</div><div class="cbody">'+(live?'':'<span class="tag">قريبًا</span>')+'<h3>'+c.title+'</h3><p>'+c.desc+'</p>';
    if(live){var pp=pct(k);h+='<div class="meta"><span>📘 '+ar(c.lessons.length)+' دروس</span><span>⏱ '+c.time+'</span></div><div class="bar"><i style="width:'+pp+'%"></i></div><div class="pct"><span>نسبة الإنجاز</span><span>'+ar(pp)+'٪</span></div><span class="btn">عرض الكورس</span>'}
    h+='</div></a>'});
  h+='</div>';
  app.innerHTML=h}
function course(k){var c=COURSES[k];if(!c)return home();
  var h='<div class="crumb"><a href="#/">الرئيسية</a> › '+c.title+'</div><h1 class="t">'+c.title+'</h1><p style="color:var(--mut);margin:0">'+c.desc+'</p>';
  if(c.lessons.length)h+='<details class="box tip wyl"><summary>🎓 هتتعلم إيه في الكورس ده؟</summary><ul>'+c.lessons.map(function(l){return '<li>'+l.sub+'</li>'}).join('')+'</ul></details>';
  var pp=pct(k);
  h+='<div class="pct" style="margin-top:14px"><span>'+ar(count(k))+' من '+ar(c.lessons.length)+' دروس</span><span>'+ar(pp)+'٪</span></div><div class="bar"><i style="width:'+pp+'%"></i></div>';
  if(c.file)h+='<p><a class="btn alt" href="'+c.file+'" download>⬇ تحميل ملف التمارين (Excel)</a></p>';
  h+='<div class="lessons">';
  c.lessons.forEach(function(l,i){h+='<a class="les'+(done(k,i)?' done':'')+'" href="#/lesson/'+k+'/'+i+'"><span class="num">'+(done(k,i)?'✓':ar(i+1))+'</span><span><b>'+l.title+'</b><small>'+l.sub+'</small></span></a>'});
  h+='</div>';app.innerHTML=h}
function lesson(k,i){var c=COURSES[k];i=+i;var l=c&&c.lessons[i];if(!l)return home();
  var h='<div class="crumb"><a href="#/">الرئيسية</a> › <a href="#/course/'+k+'">'+c.title+'</a> › الدرس '+ar(i+1)+'</div><div class="lhead" style="--g:'+c.grad+'"><span class="lic">'+c.icon+'</span><div><small>الدرس '+ar(i+1)+' من '+ar(c.lessons.length)+'</small><h1 class="t">'+l.title+'</h1></div></div>'+(c.noaud?'':'<div class="aud" id="aud"><div>🎧 اسمع الشرح</div><audio controls preload="metadata" src="audio/aud-'+k+'-'+(i+1)+'.mp3"></audio></div>')+'<div class="article">'+l.html;
  if(l.quiz){h+='<h2>اختبر نفسك</h2><div class="quiz" id="quiz"><b>'+l.quiz.q+'</b>';l.quiz.o.forEach(function(o,j){h+='<button class="opt" data-j="'+j+'">'+o+'</button>'});h+='<div id="qres"></div></div>'}
  h+='</div><div class="nav">';
  h+=(i>0?'<a class="btn alt" href="#/lesson/'+k+'/'+(i-1)+'">→ الدرس السابق</a>':'<span></span>');
  h+='<button class="btn ok" id="fin">'+(done(k,i)?'✓ تم الإنجاز (اضغط للإلغاء)':'تم، خلّصت الدرس')+'</button>';
  h+=(i<c.lessons.length-1?'<a class="btn" href="#/lesson/'+k+'/'+(i+1)+'">الدرس التالي ←</a>':'<a class="btn" href="#/course/'+k+'">رجوع للكورس</a>');
  h+='</div>';app.innerHTML=h;
  var au=document.querySelector('#aud audio');if(au){var nm='aud-'+k+'-'+(i+1)+'.mp3',tryK=0;au.onerror=function(){tryK++;if(tryK>150){document.getElementById('aud').style.display='none';return}au.src='audio/'+tryK+'-'+nm};}document.getElementById('fin').onclick=function(){mark(k,i,!done(k,i));overall();lesson(k,i)};
  var q=document.getElementById('quiz');
  if(q)q.querySelectorAll('.opt').forEach(function(b){b.onclick=function(){var j=+b.dataset.j,ok=j===l.quiz.a;q.querySelectorAll('.opt').forEach(function(x){x.classList.remove('right','wrong')});b.classList.add(ok?'right':'wrong');document.getElementById('qres').innerHTML=ok?'<p>✅ إجابة صح! '+(l.quiz.e||'')+'</p>':'<p>🤔 قرّب، جرّب تاني.</p>'}})}
function route(){var p=location.hash.replace(/^#\/?/,'').split('/');overall();window.scrollTo(0,0);
  if(p[0]==='course')course(p[1]);else if(p[0]==='lesson')lesson(p[1],p[2]);else home()}
window.addEventListener('hashchange',route);route();
})();

/* real visitor counter (GoatCounter) */
(function(){
var GC='https://skilllab-k7f3.goatcounter.com';
function hit(){try{if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:location.pathname+location.hash.replace(/^#/,'')||'/'})}catch(e){}}
var tries=0;(function w(){if(window.goatcounter&&window.goatcounter.count){hit()}else if(tries++<40)setTimeout(w,250)})();
window.addEventListener('hashchange',hit);
function ar(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function show(){fetch(GC+'/counter/%2Fra-k7f3q9.json').then(function(r){return r.ok?r.json():null}).then(function(j){if(!j||!j.count)return;var n=String(j.count_unique||j.count).replace(/[^0-9]/g,'');if(!n||!Number(n))return;document.getElementById('vcn').textContent=ar(Number(n).toLocaleString('en-US'));document.getElementById('vc').hidden=false}).catch(function(){})}
setTimeout(show,1500);setInterval(show,60000);
})();

/* learner features: flip cards, course quiz, notes, search, streak, certificate, videos */
(function(){
var app=document.getElementById('app');
function ar(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function LS(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function SS(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function cardsOf(k,i){var l=COURSES[k].lessons[i],d=document.createElement('div');d.innerHTML=l.html;var out=[];
  [].forEach.call(d.querySelectorAll('table tr'),function(tr){var td=tr.querySelectorAll('td');if(td.length<2)return;var a=td[0].textContent.trim(),b=[].slice.call(td,1).map(function(x){return x.textContent.trim()}).filter(Boolean).join(' · ');if(a.length>=2&&a.length<60&&b&&!/^[\d\s.]+$/.test(a)&&!/^[A-Z]$/.test(a))out.push({f:a,b:b,k:k,i:i})});
  if(l.quiz)out.push({f:l.quiz.q,b:l.quiz.o[l.quiz.a],k:k,i:i});return out}
function courseCards(k){var o=[];COURSES[k].lessons.forEach(function(l,i){o=o.concat(cardsOf(k,i))});return o}
function doneN(k){var s=LS('remoon-academy-v1',{}),n=0;(COURSES[k].lessons||[]).forEach(function(l,i){if(s[k]&&s[k][i])n++});return n}
function deck(el,cards,key){
  if(!cards.length){el.innerHTML='<p style="color:var(--mut)">مفيش بطاقات للدرس ده.</p>';return}
  var idx=0,know=LS('skl-know',{});
  function draw(){var c=cards[idx],kn=know[key+idx];
    el.innerHTML='<div class="fc" id="fc"><div class="fci"><div class="ff"><small>السؤال · اضغط للقلب</small><div>'+esc(c.f)+'</div></div><div class="fb"><small>الإجابة</small><div>'+esc(c.b)+'</div></div></div></div><div class="fn"><button class="btn alt" id="fp">→</button><span>'+ar(idx+1)+' / '+ar(cards.length)+(kn?' ✓':'')+'</span><button class="btn alt" id="fx">←</button></div><div class="fk"><button class="btn alt" id="fr">🔁 راجعها تاني</button><button class="btn ok" id="ff2">✓ عرفتها</button></div>';
    el.querySelector('#fc').onclick=function(){this.classList.toggle('flip')};
    el.querySelector('#fp').onclick=function(){idx=(idx-1+cards.length)%cards.length;draw()};
    el.querySelector('#fx').onclick=function(){idx=(idx+1)%cards.length;draw()};
    el.querySelector('#ff2').onclick=function(){know[key+idx]=1;SS('skl-know',know);idx=(idx+1)%cards.length;draw()};
    el.querySelector('#fr').onclick=function(){delete know[key+idx];SS('skl-know',know);idx=(idx+1)%cards.length;draw()}}
  draw()}
function ytEmbed(v){var st=v.steps&&v.steps.length?'<ol class="vsteps">'+v.steps.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ol>':'';var id=esc(v.id);return '<div class="vid"><button type="button" class="vfac" data-id="'+id+'" aria-label="تشغيل الفيديو"><img loading="lazy" src="https://i.ytimg.com/vi/'+id+'/hqdefault.jpg" alt="'+esc(v.t||'فيديو')+'"><span class="vplay">▶</span><span class="vload">دوس للتشغيل — خفيف على النت</span></button><div class="vt">'+esc(v.t||'')+' <a href="https://www.youtube.com/watch?v='+id+'" target="_blank" rel="noopener">افتح على يوتيوب</a></div>'+st+'</div>'}
document.addEventListener('click',function(e){var b=e.target.closest?e.target.closest('.vfac'):null;if(!b)return;var id=b.getAttribute('data-id');var f=document.createElement('iframe');f.src='https://www.youtube.com/embed/'+id+'?autoplay=1&rel=0';f.title='فيديو';f.allow='accelerometer;autoplay;encrypted-media;picture-in-picture;fullscreen';f.allowFullscreen=true;b.replaceWith(f)});
function quizQs(k){var qs=[],cs=courseCards(k);
  COURSES[k].lessons.forEach(function(l,i){if(l.quiz)qs.push({q:l.quiz.q,o:l.quiz.o,a:l.quiz.a,i:i})});
  cs=cs.filter(function(c){return /[\u0600-\u06FF]/.test(c.b)&&c.b.length>5});var backs=cs.map(function(c){return c.b});
  cs.forEach(function(c){if(c.f===(COURSES[k].lessons[c.i].quiz||{}).q)return;var wr=shuf(backs.filter(function(b){return b!==c.b})).slice(0,2);if(wr.length<2)return;var o=shuf([c.b].concat(wr));qs.push({q:'إيه معنى أو استخدام: '+c.f+'؟',o:o,a:o.indexOf(c.b),i:c.i})});
  return shuf(qs).slice(0,12)}
function pageQuiz(k){var c=COURSES[k];if(!c)return;var qs=quizQs(k),n=0,score=0,wrong=[];
  function draw(){if(n>=qs.length){var p=Math.round(score/qs.length*100);app.innerHTML='<div class="crumb"><a href="#/course/'+k+'">'+c.title+'</a> › اختبار</div><div class="res"><div class="big">'+ar(p)+'٪</div><p>'+ar(score)+' من '+ar(qs.length)+' إجابات صح</p><p>'+(p>=80?'ممتاز! 🔥 مستواك عالي.':p>=50?'كويس! راجع الدروس اللي غلطت فيها.':'ولا يهمك، راجع البطاقات وجرب تاني.')+'</p>'+(wrong.length?'<h2>راجع:</h2>'+wrong.map(function(i){return '<a class="btn alt" href="#/lesson/'+k+'/'+i+'">الدرس '+ar(i+1)+'</a> '}).join(''):'')+'<p><button class="btn" id="again">اختبار جديد</button> <a class="btn alt" href="#/cards/'+k+'">🃏 البطاقات</a></p></div>';document.getElementById('again').onclick=function(){pageQuiz(k)};return}
    var q=qs[n];app.innerHTML='<div class="crumb"><a href="#/course/'+k+'">'+c.title+'</a> › اختبار الكورس</div><div class="bar"><i style="width:'+(n/qs.length*100)+'%"></i></div><div class="quiz big-q"><small>سؤال '+ar(n+1)+' من '+ar(qs.length)+'</small><b>'+esc(q.q)+'</b>'+q.o.map(function(o,j){return '<button class="opt" data-j="'+j+'">'+esc(o)+'</button>'}).join('')+'<div id="qr"></div></div>';
    [].forEach.call(app.querySelectorAll('.opt'),function(b){b.onclick=function(){var j=+b.dataset.j,ok=j===q.a;[].forEach.call(app.querySelectorAll('.opt'),function(x){x.disabled=true});b.classList.add(ok?'right':'wrong');if(!ok){app.querySelectorAll('.opt')[q.a].classList.add('right');wrong.indexOf(q.i)<0&&wrong.push(q.i)}else score++;document.getElementById('qr').innerHTML='<button class="btn" id="nx">'+(n+1<qs.length?'التالي ←':'شوف النتيجة')+'</button>';document.getElementById('nx').onclick=function(){n++;draw()}}})}
  draw()}
function pageCards(k){var c=COURSES[k];if(!c)return;app.innerHTML='<div class="crumb"><a href="#/course/'+k+'">'+c.title+'</a> › بطاقات المراجعة</div><h1 class="t">🃏 بطاقات '+c.title+'</h1><div id="dk"></div>';deck(document.getElementById('dk'),shuf(courseCards(k)),'c'+k)}
function pageCert(k){var c=COURSES[k];if(!c)return;var ok=doneN(k)===c.lessons.length;if(!ok){app.innerHTML='<div class="res"><p>خلّص كل دروس '+c.title+' الأول عشان تطلع الشهادة.</p><a class="btn" href="#/course/'+k+'">رجوع للكورس</a></div>';return}
  var nm=LS('skl-name','');app.innerHTML='<div class="crumb"><a href="#/course/'+k+'">'+c.title+'</a> › شهادة</div><p><input id="nm" class="inp" placeholder="اكتب اسمك" value="'+esc(nm)+'"> <button class="btn" id="pr">🖨 اطبع / احفظ PDF</button></p><div class="cert" id="ct"></div>';
  function r(){var v=document.getElementById('nm').value||'............';SS('skl-name',document.getElementById('nm').value);var d=new Date();document.getElementById('ct').innerHTML='<div class="cin"><small>Today Skill</small><h2>شهادة إتمام</h2><p>تشهد المنصة بأن</p><h1>'+esc(v)+'</h1><p>أتمّ بنجاح كورس</p><h3>'+esc(c.title)+'</h3><p>'+ar(d.getDate())+'/'+ar(d.getMonth()+1)+'/'+ar(d.getFullYear())+'</p></div>'}
  document.getElementById('nm').oninput=r;r();document.getElementById('pr').onclick=function(){window.print()}}
function streak(){var days=LS('skl-days',[]),t=new Date().toISOString().slice(0,10);if(days.indexOf(t)<0){days.push(t);SS('skl-days',days)}var s=0,d=new Date();for(;;){var x=d.toISOString().slice(0,10);if(days.indexOf(x)>=0){s++;d.setDate(d.getDate()-1)}else break}return s}
function enhance(){var p=location.hash.replace(/^#\/?/,'').split('/');
  if(p[0]==='quiz')return pageQuiz(p[1]);if(p[0]==='cards')return pageCards(p[1]);if(p[0]==='cert')return pageCert(p[1]);
  if(p[0]==='lesson'){var k=p[1],i=+p[2],c=COURSES[k],l=c&&c.lessons[i],a=document.querySelector('.article');if(!l||!a)return;
    var h='';if(l.video)h+='<h2>🎬 فيديو الدرس</h2>'+ytEmbed({id:l.video,t:l.title});
    h+='<h2>🃏 بطاقات المراجعة</h2><div id="dk"></div><h2>📝 ملاحظاتك</h2><textarea class="note" id="nt" placeholder="اكتب ملاحظاتك هنا (بتتحفظ على جهازك)"></textarea>';
    var w=document.createElement('div');w.innerHTML=h;a.appendChild(w);
    deck(document.getElementById('dk'),cardsOf(k,i),k+'-'+i+'-');
    var nt=document.getElementById('nt');nt.value=LS('skl-note-'+k+'-'+i,'');nt.oninput=function(){SS('skl-note-'+k+'-'+i,nt.value)};
    [].forEach.call(a.querySelectorAll('pre.f'),function(pr){var b=document.createElement('button');b.className='cp';b.textContent='نسخ';b.onclick=function(){try{navigator.clipboard.writeText(pr.textContent);b.textContent='تم ✓'}catch(e){}};pr.style.position='relative';pr.appendChild(b)})}
  else if(p[0]==='course'){var k=p[1],c=COURSES[k];if(!c)return;var ls=app.querySelector('.lessons');if(!ls)return;var h='<div class="acts"><a class="btn alt" href="#/cards/'+k+'">🃏 بطاقات الكورس</a><a class="btn alt" href="#/quiz/'+k+'">📝 اختبار الكورس</a>'+(doneN(k)===c.lessons.length?'<a class="btn ok" href="#/cert/'+k+'">🏆 شهادتك</a>':'')+'</div>';
    if(c.videos&&c.videos.length)h+='<h2>🎬 فيديوهات الكورس</h2><div class="vgrid">'+c.videos.map(ytEmbed).join('')+'</div>';
    var w=document.createElement('div');w.innerHTML=h;ls.parentNode.insertBefore(w,ls)}
  else{var g=app.querySelector('.grid');if(!g)return;var s=streak(),w=document.createElement('div');w.innerHTML='<div class="srch"><input id="sq" class="inp" placeholder="🔍 دوّر على أي درس (مثلاً: VLOOKUP أو JOIN)"><div id="sr"></div></div><div class="strk">🔥 '+ar(s)+' '+(s>1?'أيام متتالية':'يوم')+' · كمّل كل يوم عشان تحافظ على السلسلة</div>';g.parentNode.insertBefore(w,g);
    document.getElementById('sq').oninput=function(){var q=this.value.trim().toLowerCase(),o=[];if(q.length>1)ORDER.forEach(function(k){COURSES[k].lessons.forEach(function(l,i){if((l.title+' '+l.sub+' '+l.html.replace(/<[^>]+>/g,' ')).toLowerCase().indexOf(q)>=0&&o.length<12)o.push('<a class="les" href="#/lesson/'+k+'/'+i+'"><span class="num">'+COURSES[k].icon.slice(0,3)+'</span><span><b>'+l.title+'</b><small>'+COURSES[k].title+'</small></span></a>')})});document.getElementById('sr').innerHTML=o.join('')||(q.length>1?'<p style="color:var(--mut)">مفيش نتيجة.</p>':'')}}}
window.addEventListener('hashchange',enhance);enhance();
})();
/* learner features 2: continue card, reading size */
(function(){
function g(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function fs(){var s=g('skl-fs',100);document.documentElement.style.setProperty('--fs',s+'%')}
fs();
function run(){
  var p=location.hash.replace(/^#\/?/,'').split('/'),app=document.getElementById('app')||document.body;
  if(p[0]==='lesson'&&COURSES[p[1]]&&COURSES[p[1]].lessons[+p[2]]){
    try{localStorage.setItem('skl-last',JSON.stringify({k:p[1],i:+p[2]}))}catch(e){}
    var a=document.querySelector('.article');
    if(a&&!document.getElementById('fsb')){var b=document.createElement('div');b.id='fsb';b.className='fsb';b.innerHTML='<span>حجم الخط</span><button type="button" data-d="-10">أ-</button><button type="button" data-d="10">أ+</button>';a.parentNode.insertBefore(b,a);
      b.onclick=function(e){var d=+(e.target.getAttribute('data-d')||0);if(!d)return;var s=Math.max(80,Math.min(150,g('skl-fs',100)+d));localStorage.setItem('skl-fs',JSON.stringify(s));fs()}}
  }else if(!p[0]||p[0]==='home'){
    var l=g('skl-last',null),grid=document.querySelector('.grid');
    if(l&&COURSES[l.k]&&COURSES[l.k].lessons[l.i]&&grid&&!document.getElementById('cont')){
      var c=COURSES[l.k],ls=c.lessons[l.i],d=document.createElement('a');d.id='cont';d.className='cont';d.href='#/lesson/'+l.k+'/'+l.i;
      d.innerHTML='<small>كمّل من حيث وقفت</small><b>'+ls.title+'</b><span>'+c.title+'</span>';grid.parentNode.insertBefore(d,grid)}
  }
}
window.addEventListener('hashchange',function(){setTimeout(run,60)});setTimeout(run,120);
})();

/* learner features 3: challenge, XP, progress */
(function(){
var app=document.getElementById('app');
function g(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function ar(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function doneN(k){var s=g('remoon-academy-v1',{}),n=0;COURSES[k].lessons.forEach(function(l,i){if(s[k]&&s[k][i])n++});return n}
function xp(){var n=0;ORDER.forEach(function(k){n+=doneN(k)*20});return n+g('skl-cxp',0)}
function lvl(x){return Math.floor(x/100)+1}
function pool(){var q=[];ORDER.forEach(function(k){COURSES[k].lessons.forEach(function(l,i){if(l.quiz)q.push({q:l.quiz.q,o:l.quiz.o,a:l.quiz.a,k:k,i:i})})});return q}
function challenge(){
  var qs=shuf(pool()).slice(0,6).map(function(x){var o=shuf(x.o.map(function(t,j){return {t:t,r:j===x.a}}));return {q:x.q,o:o,k:x.k,i:x.i}}),n=0,sc=0;
  function draw(){
    if(n>=qs.length){var add=sc*10;sv('skl-cxp',g('skl-cxp',0)+add);var best=Math.max(g('skl-best',0),sc);sv('skl-best',best);
      app.innerHTML='<div class="crumb"><a href="#/">الرئيسية</a> › التحدي</div><div class="res"><div class="big">'+ar(sc)+'/'+ar(qs.length)+'</div><p>كسبت '+ar(add)+' نقطة ⚡</p><p>أفضل نتيجة ليك: '+ar(best)+' من '+ar(qs.length)+'</p><p>'+(sc===qs.length?'ممتاز! نتيجة كاملة 🔥':sc>=4?'جامد! كمّل كده.':'جرب تاني وهتتحسن.')+'</p><p><button class="btn" id="ag">تحدي جديد</button> <a class="btn alt" href="#/progress">📊 تقدمك</a></p></div>';
      document.getElementById('ag').onclick=challenge;return}
    var q=qs[n];app.innerHTML='<div class="crumb"><a href="#/">الرئيسية</a> › ⚡ التحدي</div><div class="bar"><i style="width:'+(n/qs.length*100)+'%"></i></div><div class="quiz big-q"><small>سؤال '+ar(n+1)+' من '+ar(qs.length)+' · '+esc(COURSES[q.k].title)+'</small><b>'+esc(q.q)+'</b>'+q.o.map(function(o,j){return '<button class="opt" data-j="'+j+'">'+esc(o.t)+'</button>'}).join('')+'<div id="qr"></div></div>';
    [].forEach.call(app.querySelectorAll('.opt'),function(b){b.onclick=function(){var j=+b.dataset.j,ok=q.o[j].r;[].forEach.call(app.querySelectorAll('.opt'),function(x,m){x.disabled=true;if(q.o[m].r)x.classList.add('right')});if(ok)sc++;else b.classList.add('wrong');
      document.getElementById('qr').innerHTML=(ok?'<p class="ok">✔ صح!</p>':'<p class="no">✘ غلط. راجع <a href="#/lesson/'+q.k+'/'+q.i+'">الدرس '+ar(q.i+1)+'</a></p>')+'<button class="btn" id="nx">'+(n+1<qs.length?'التالي ←':'شوف النتيجة')+'</button>';document.getElementById('nx').onclick=function(){n++;draw()}}})}
  draw()}
function progress(){var x=xp(),l=lvl(x),h='<div class="crumb"><a href="#/">الرئيسية</a> › تقدمك</div><h1 class="t">📊 تقدمك</h1><div class="xpc"><div class="xr"><b>المستوى '+ar(l)+'</b><span>⚡ '+ar(x)+' نقطة</span></div><div class="bar"><i style="width:'+(x%100)+'%"></i></div><small>باقي '+ar(100-x%100)+' نقطة للمستوى الجاي</small></div>';
  ORDER.forEach(function(k){var c=COURSES[k],t=c.lessons.length;if(!t)return;var d=doneN(k),p=Math.round(d/t*100);h+='<a class="pr" href="#/course/'+k+'"><span>'+c.title+'</span><em>'+ar(d)+'/'+ar(t)+'</em><div class="bar"><i style="width:'+p+'%"></i></div></a>'});
  h+='<p><a class="btn" href="#/challenge">⚡ ابدأ تحدي</a></p>';app.innerHTML=h}
function home(){var grid=document.querySelector('.grid');if(!grid||document.getElementById('xpc'))return;var x=xp(),w=document.createElement('div');w.id='xpc';w.className='xpc';
  w.innerHTML='<div class="xr"><b>المستوى '+ar(lvl(x))+'</b><span>⚡ '+ar(x)+' نقطة</span></div><div class="bar"><i style="width:'+(x%100)+'%"></i></div><div class="acts"><a class="btn" href="#/challenge">⚡ تحدي سريع</a><a class="btn alt" href="#/progress">📊 تقدمك</a></div>';grid.parentNode.insertBefore(w,grid)}
function go(){var p=location.hash.replace(/^#\/?/,'').split('/');if(p[0]==='challenge')return challenge();if(p[0]==='progress')return progress();if(!p[0]||p[0]==='home')setTimeout(home,200)}
window.addEventListener('hashchange',function(){setTimeout(go,40)});setTimeout(go,250);
})();

/* learner features 4: subject entry, final exams */
(function(){
var app=document.getElementById('app'),tim=null;
function g(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function ar(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function doneN(k){var s=g('remoon-academy-v1',{}),n=0;COURSES[k].lessons.forEach(function(l,i){if(s[k]&&s[k][i])n++});return n}
var PASS=70,NQ=20,MINS=30,COOL=2;
function pairs(k){var o=[];COURSES[k].lessons.forEach(function(l,i){var d=document.createElement('div');d.innerHTML=l.html;[].forEach.call(d.querySelectorAll('tr'),function(tr){var c=tr.querySelectorAll('td');if(c.length<2)return;var f=c[0].textContent.trim(),b=c[1].textContent.trim();if(f&&b&&f!==b&&f.length>=3&&b.length>=3&&f.length<60&&b.length<70)o.push({f:f,b:b,i:i})})});return o}
function build(k){var L=COURSES[k].lessons,qs=[],pr=pairs(k),hd=(typeof HARD!=='undefined'&&HARD[k]||[]).map(function(h){var o=shuf(h.slice(1).map(function(t,j){return {t:t,r:j===0}}));return {q:h[0],o:o,i:0,hard:1}});hd=shuf(hd).slice(0,8),allQ=L.filter(function(l){return l.quiz});
  allQ.forEach(function(l){var i=L.indexOf(l),q=l.quiz,cor=q.o[q.a],ex=[];allQ.forEach(function(m){if(m!==l){var t=m.quiz.o[m.quiz.a];if(t!==cor&&q.o.indexOf(t)<0&&ex.indexOf(t)<0)ex.push(t)}});var o=q.o.slice();if(ex.length)o.push(shuf(ex)[0]);o=shuf(o.map(function(t){return {t:t,r:t===cor}}));qs.push({q:q.q,o:o,i:i})});
  var backs=pr.map(function(x){return x.b}),fronts=pr.map(function(x){return x.f});
  pr.forEach(function(x,n){var wr=shuf(backs.filter(function(b){return b!==x.b})).slice(0,3);if(wr.length>=3){var o=shuf([{t:x.b,r:true}].concat(wr.map(function(t){return {t:t,r:false}})));qs.push({q:'ما الذي يرتبط بـ: '+x.f+'؟',o:o,i:x.i})}
    if(n%2===0){var wf=shuf(fronts.filter(function(f){return f!==x.f})).slice(0,3);if(wf.length>=3){var o2=shuf([{t:x.f,r:true}].concat(wf.map(function(t){return {t:t,r:false}})));qs.push({q:'أي عنصر يناسب الوصف: '+x.b+'؟',o:o2,i:x.i})}}});
  var seen={},u=hd.slice();hd.forEach(function(q){seen[q.q]=1});shuf(qs).forEach(function(q){if(!seen[q.q]){seen[q.q]=1;u.push(q)}});return shuf(u.slice(0,NQ))}
function stopT(){if(tim){clearInterval(tim);tim=null}}
function exam(k){stopT();var c=COURSES[k];if(!c||!c.lessons.length)return;
  var ps=g('skl-pass',{}),st=g('skl-exam',{}),last=st[k]||{},wait=last.t?Math.ceil((last.t+COOL*60000-Date.now())/60000):0,all=doneN(k)===c.lessons.length;
  var h='<div class="crumb"><a href="#/course/'+k+'">'+c.title+'</a> › الامتحان النهائي</div><div class="exm"><h1 class="t">🎓 الامتحان النهائي: '+esc(c.title)+'</h1><ul class="rules"><li>'+ar(NQ)+' سؤال عشوائي، كل سؤال بـ٤ اختيارات.</li><li>الوقت: '+ar(MINS)+' دقيقة.</li><li>درجة النجاح: '+ar(PASS)+'٪.</li><li>مفيش إجابات بتظهر أثناء الامتحان.</li><li>لو رسبت تقدر تعيد بعد '+ar(COOL)+' دقايق وبأسئلة جديدة.</li><li>الشهادة بتطلع للناجحين بس.</li></ul>';
  if(ps[k])h+='<p class="okm">✅ انت ناجح بدرجة '+ar(ps[k].s)+'٪. <a class="btn" href="#/cert/'+k+'">🏆 شهادتك</a></p>';
  if(!all)h+='<p class="no">لازم تخلّص كل دروس الكورس الأول ('+ar(doneN(k))+' من '+ar(c.lessons.length)+').</p><a class="btn" href="#/course/'+k+'">كمّل الدروس</a>';
  else if(wait>0)h+='<p class="no">تقدر تعيد الامتحان بعد '+ar(wait)+' دقيقة.</p>';
  else h+='<p><button class="btn" id="go">ابدأ الامتحان ←</button></p>';
  app.innerHTML=h+'</div>';var b=document.getElementById('go');if(b)b.onclick=function(){run(k)}}
function run(k){var c=COURSES[k],qs=build(k),ans=[],n=0,end=Date.now()+MINS*60000;
  function fin(){stopT();var sc=0,wr=[];qs.forEach(function(q,j){var a=ans[j];if(a!=null&&q.o[a].r)sc++;else if(!q.hard&&wr.indexOf(q.i)<0)wr.push(q.i)});var p=Math.round(sc/qs.length*100),ok=p>=PASS;
    var st=g('skl-exam',{});st[k]={t:Date.now()};sv('skl-exam',st);if(ok){var ps=g('skl-pass',{});if(!ps[k]||ps[k].s<p){ps[k]={s:p,d:Date.now()};sv('skl-pass',ps)}}
    app.innerHTML='<div class="crumb"><a href="#/course/'+k+'">'+c.title+'</a> › نتيجة الامتحان</div><div class="res"><div class="big '+(ok?'okc':'noc')+'">'+ar(p)+'٪</div><p>'+ar(sc)+' من '+ar(qs.length)+' إجابة صح</p><h2>'+(ok?'🎉 مبروك، انت نجحت!':'للأسف مجتزتش. درجة النجاح '+ar(PASS)+'٪')+'</h2>'+(ok?'<p><a class="btn" href="#/cert/'+k+'">🏆 اطبع شهادتك</a></p>':(wr.length?'<p>راجع الدروس دي وبعدين أعد الامتحان:</p><p>'+wr.slice(0,10).map(function(i){return '<a class="btn alt" href="#/lesson/'+k+'/'+i+'">الدرس '+ar(i+1)+'</a>'}).join(' ')+'</p>':''))+'<p><a class="btn alt" href="#/course/'+k+'">رجوع للكورس</a></p></div>'}
  function draw(){var q=qs[n];app.innerHTML='<div class="crumb"><a href="#/course/'+k+'">'+c.title+'</a> › الامتحان النهائي</div><div class="exh"><span id="tm">⏱</span><span>سؤال '+ar(n+1)+' من '+ar(qs.length)+'</span></div><div class="bar"><i style="width:'+((n+1)/qs.length*100)+'%"></i></div><div class="quiz big-q"><b>'+esc(q.q)+'</b>'+q.o.map(function(o,j){return '<button class="opt'+(ans[n]===j?' sel':'')+'" data-j="'+j+'">'+esc(o.t)+'</button>'}).join('')+'</div><div class="nav">'+(n>0?'<button class="btn alt" id="pv">→ السابق</button>':'<span></span>')+(n<qs.length-1?'<button class="btn" id="nx">التالي ←</button>':'<button class="btn ok" id="sb">إنهاء وتسليم</button>')+'</div>';
    [].forEach.call(app.querySelectorAll('.opt'),function(b){b.onclick=function(){ans[n]=+b.dataset.j;[].forEach.call(app.querySelectorAll('.opt'),function(x){x.classList.remove('sel')});b.classList.add('sel')}});
    var a=document.getElementById('pv'),b=document.getElementById('nx'),d=document.getElementById('sb');if(a)a.onclick=function(){n--;draw()};if(b)b.onclick=function(){n++;draw()};if(d)d.onclick=function(){if(ans.filter(function(x){return x!=null}).length<qs.length&&!confirm('فيه أسئلة من غير إجابة. تسلّم؟'))return;fin()};tick()}
  function tick(){var e=document.getElementById('tm');if(!e)return;var r=Math.max(0,end-Date.now()),m=Math.floor(r/60000),sx=Math.floor(r/1000)%60;e.textContent='⏱ '+ar(m)+':'+ar(('0'+sx).slice(-2))}
  if(qs.length<5){app.innerHTML='<div class="res"><p>الامتحان لسه مجهز.</p></div>';return}
  draw();stopT();tim=setInterval(function(){if(!document.getElementById('tm')){stopT();return}tick();if(Date.now()>=end){fin()}},1000)}
function hash(t){var h=2166136261;for(var i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(36).toUpperCase().padStart(7,'0')}

var SALT='sl-v1-9f3a';
function b64e(o){return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function b64d(t){t=t.replace(/-/g,'+').replace(/_/g,'/');while(t.length%4)t+='=';return JSON.parse(decodeURIComponent(escape(atob(t))))}
function sig(p){var b=new TextEncoder().encode(SALT+'|'+p+'|'+SALT);return crypto.subtle.digest('SHA-256',b).then(function(h){return Array.prototype.map.call(new Uint8Array(h).slice(0,5),function(x){return ('0'+x.toString(16)).slice(-2)}).join('').toUpperCase()})}
function mkCert(k,n,sc,t){var p=b64e({n:n,k:k,s:sc,d:t});return sig(p).then(function(g8){return {id:'SL-'+String(k).slice(0,3).toUpperCase()+'-'+g8,code:p+'.'+g8,p:p,g:g8}})}
function verifyPage(pre){var a=document.getElementById('app');
  a.innerHTML='<div class="crumb"><a href="#/">الرئيسية</a> › التحقق من شهادة</div><div class="res vf"><h2>🔎 التحقق من شهادة</h2><p>الصق رابط التحقق أو كود الشهادة الموجود على الشهادة، أو رقم الشهادة لو الشهادة اتعملت على نفس الجهاز.</p><input id="vi" class="inp" dir="ltr" placeholder="SL-EXC-XXXXXXXXXX أو رابط التحقق"><p><button class="btn" id="vb">تحقق</button></p><div id="vr"></div><p class="vnote">شهادة إتمام من منصة Today Skill، مش اعتماد رسمي من جهة حكومية أو أكاديمية.</p></div>';
  function chk(){var v=document.getElementById('vi').value.trim(),r=document.getElementById('vr');if(!v){return}
    var m=v.match(/verify\/([A-Za-z0-9_\-\.]+)/);if(m)v=m[1];
    function bad(){r.innerHTML='<div class="vbad">❌ مش لاقيين شهادة بالبيانات دي. اتأكد من الكود أو الرابط.</div>'}
    if(v.indexOf('.')>0){var q=v.split('.');if(q.length!==2)return bad();sig(q[0]).then(function(g8){if(g8!==q[1].toUpperCase())return bad();try{var o=b64d(q[0]),d=new Date(o.d),c=COURSES[o.k];if(!c)return bad();
      r.innerHTML='<div class="vok">✅ شهادة صحيحة وصادرة من Today Skill<table><tr><td>الاسم</td><td><b>'+esc(o.n||'')+'</b></td></tr><tr><td>الكورس</td><td><b>'+esc(c.title)+'</b></td></tr><tr><td>الدرجة</td><td><b>'+ar(o.s)+'٪</b></td></tr><tr><td>التاريخ</td><td><b>'+ar(d.getDate())+'/'+ar(d.getMonth()+1)+'/'+ar(d.getFullYear())+'</b></td></tr><tr><td>رقم الشهادة</td><td dir="ltr"><b>SL-'+String(o.k).slice(0,3).toUpperCase()+'-'+g8+'</b></td></tr></table></div>'}catch(e){bad()}});return}
    var reg=g('skl-certs',{}),e=reg[v.toUpperCase()];if(e){var c2=COURSES[e.k],d2=new Date(e.d);r.innerHTML='<div class="vok">✅ شهادة صحيحة (متسجلة على الجهاز ده)<table><tr><td>الاسم</td><td><b>'+esc(e.n)+'</b></td></tr><tr><td>الكورس</td><td><b>'+esc(c2.title)+'</b></td></tr><tr><td>الدرجة</td><td><b>'+ar(e.s)+'٪</b></td></tr><tr><td>التاريخ</td><td><b>'+ar(d2.getDate())+'/'+ar(d2.getMonth()+1)+'/'+ar(d2.getFullYear())+'</b></td></tr></table></div>'}
    else r.innerHTML='<div class="vbad">الرقم ده مش متسجل على الجهاز ده. استخدم رابط التحقق الكامل المكتوب على الشهادة.</div>'}
  document.getElementById('vb').onclick=chk;if(pre){document.getElementById('vi').value=pre;chk()}}

var TRACK={excel:'مهارات الجداول والبيانات',data:'تحليل البيانات',powerbi:'ذكاء الأعمال وتحليل البيانات',sql:'قواعد البيانات',sqlpro:'قواعد البيانات',python:'البرمجة',canva:'التصميم الجرافيكي',freelance:'العمل الحر',word:'مهارات المكتب',ppt:'العروض التقديمية',safe:'الأمان الرقمي',stats:'الإحصاء وتحليل الأرقام'};
function sealSVG(){var p=[],n=32;for(var i=0;i<n*2;i++){var r=i%2?44:50,a=Math.PI*i/n;p.push((60+r*Math.cos(a)).toFixed(1)+','+(60+r*Math.sin(a)).toFixed(1))}
return '<svg viewBox="0 0 120 120" class="c3sv"><polygon points="'+p.join(' ')+'" fill="#0b1b3a"/><circle cx="60" cy="60" r="38" fill="none" stroke="#7cc4f5" stroke-width="2"/><circle cx="60" cy="60" r="33" fill="none" stroke="#7cc4f5" stroke-width="0.8"/><text x="60" y="70" text-anchor="middle" font-size="30" font-weight="800" fill="#bfe3fb" font-family="Cairo,sans-serif">T</text><text x="60" y="26" text-anchor="middle" font-size="7" fill="#7cc4f5" font-family="Cairo,sans-serif" letter-spacing="1.5">TODAY SKILL</text><text x="60" y="102" text-anchor="middle" font-size="6.5" fill="#7cc4f5" font-family="Cairo,sans-serif" letter-spacing="1.5">COMPLETED</text></svg>'}
function certHTML(c,k,v,sc,d,id){var dt=ar(d.getDate())+' / '+ar(d.getMonth()+1)+' / '+ar(d.getFullYear());
return '<div class="c3"><div class="c3b"><div class="c3h"><span class="c3w"><i>T</i>Today Skill</span><span class="c3k">CERTIFICATE OF COMPLETION</span></div>'+
'<div class="c3t">شهادة إتمام دورة تدريبية</div><p class="c3l">تؤكد منصة Today Skill التعليمية أن</p><div class="c3n">'+(v?esc(v):'اسم المتعلّم')+'</div><p class="c3l">قد أتمّ بنجاح الدورة التدريبية</p><div class="c3c">'+esc(c.title)+'</div>'+
'<div class="c3tr"><span>المسار: <b>'+esc(TRACK[k]||'')+'</b></span><span>عدد الدروس: <b>'+ar(c.lessons.length)+'</b></span><span>المدة: <b>'+esc(c.time||'')+'</b></span></div>'+
'<p class="c3l c3x">بعد اجتياز الامتحان النهائي بدرجة <b>'+ar(sc)+'٪</b></p>'+
'<div class="c3f"><div><small>تاريخ الإصدار</small><b>'+dt+'</b></div><div class="c3s">'+sealSVG()+'</div><div><small>رقم الشهادة</small><b dir="ltr" class="c3i">'+id+'</b></div></div>'+
'<p class="c3v">للتحقق من صحة الشهادة: افتح صفحة «التحقق من شهادة» في المنصة وأدخل رابط التحقق الخاص بها.</p>'+
'<p class="c3d">هذه شهادة إتمام صادرة عن منصة Today Skill التعليمية، وهي ليست اعتمادًا أكاديميًا أو حكوميًا رسميًا.</p></div></div>'}
function certGuard(k){var c=COURSES[k];if(!c)return;var ps=g('skl-pass',{});if(!ps[k]){app.innerHTML='<div class="res"><p>الشهادة بتطلع بعد ما تنجح في الامتحان النهائي ('+ar(PASS)+'٪ أو أكتر).</p><a class="btn" href="#/exam/'+k+'">🎓 امتحان '+esc(c.title)+'</a></div>';return}
  var nm=g('skl-name','');app.innerHTML='<div class="crumb"><a href="#/course/'+k+'">'+esc(c.title)+'</a> › شهادة</div><p class="cin-ctl"><input id="nm" class="inp" placeholder="اكتب اسمك زي ما تحب يظهر في الشهادة" value="'+esc(nm)+'"> <button class="btn" id="pr">🖨 اطبع / احفظ PDF</button> <button class="btn alt" id="cl">🔗 انسخ رابط التحقق</button> <a class="btn alt" href="#/verify">🔎 التحقق من شهادة</a></p><div class="cert2" id="ct"></div>';
  function r(){var v=document.getElementById('nm').value.trim();sv('skl-name',v);var t=ps[k].d||Date.now(),d=new Date(t);mkCert(k,v||'x',ps[k].s,t).then(function(C){var id=C.id;var reg=g('skl-certs',{});reg[id]={n:v||'x',k:k,s:ps[k].s,d:t};sv('skl-certs',reg);var link=location.origin+location.pathname+'#/verify/'+C.code;window._vl=link;
    document.getElementById('ct').innerHTML=certHTML(c,k,v,ps[k].s,d,id)})}
  document.getElementById('nm').oninput=r;r();document.getElementById('pr').onclick=function(){window.print()};document.getElementById('cl').onclick=function(){var b=this;(navigator.clipboard?navigator.clipboard.writeText(window._vl||''):Promise.reject()).then(function(){b.textContent='✅ اتنسخ'},function(){prompt('انسخ الرابط',window._vl)})}}
function home(){var grid=document.querySelector('.grid');if(!grid||document.getElementById('subj'))return;var ps=g('skl-pass',{}),s=g('remoon-academy-v1',{});
  var h='<h2 class="sh">اختار المادة اللي عايز تذاكرها</h2><div id="subj">';
  ORDER.forEach(function(k){var c=COURSES[k],t=c.lessons.length;if(!t)return;var d=doneN(k),p=Math.round(d/t*100);h+='<a class="sc" href="#/course/'+k+'"><span class="sci">'+esc(c.icon.slice(0,4))+'</span><span class="sct"><b>'+esc(c.title)+'</b><small>'+esc(c.desc)+'</small><span class="scm">'+ar(t)+' درس · '+esc(c.time||'')+(ps[k]?' · 🏆 ناجح':'')+'</span><span class="bar"><i style="width:'+p+'%"></i></span></span><span class="sca">←</span></a>'});
  var w=document.createElement('div');w.innerHTML=h+'</div><a class="sc" href="#/verify"><span class="sci">🔎</span><span class="sct"><b>التحقق من شهادة</b><small>ادخل رقم أو رابط الشهادة وشوف بياناتها</small></span><span class="sca">←</span></a>';grid.parentNode.replaceChild(w,grid)}
function course(k){var c=COURSES[k];if(!c||!c.lessons.length)return;var a=app.querySelector('.acts');if(!a)return;var cb=a.querySelector('a[href^="#/cert"]');if(cb)cb.remove();var ps=g('skl-pass',{});var e=document.createElement('a');e.className='btn';e.href='#/exam/'+k;e.textContent='🎓 الامتحان النهائي';a.appendChild(e);if(ps[k]){var f=document.createElement('a');f.className='btn ok';f.href='#/cert/'+k;f.textContent='🏆 شهادتك';a.appendChild(f)}}
function go(){stopT();var p=location.hash.replace(/^#\/?/,'').split('/');if(p[0]==='exam')return exam(p[1]);if(p[0]==='cert')return certGuard(p[1]);if(p[0]==='verify')return verifyPage(p.slice(1).join('/'));if(p[0]==='course')return setTimeout(function(){course(p[1])},120);if(!p[0]||p[0]==='home')setTimeout(home,260)}
window.addEventListener('hashchange',function(){setTimeout(go,50)});setTimeout(go,300);
})();

/* learner features 5: atmosphere */
(function(){
var w=document.createElement('div');w.className='wm';w.textContent='T';document.body.appendChild(w);
function hs(){var h=document.querySelector('.hero');if(!h||h.querySelector('.hst'))return;var L=0,C=0;ORDER.forEach(function(k){if(COURSES[k].lessons.length){C++;L+=COURSES[k].lessons.length}});var d=document.createElement('div');d.className='hst';d.innerHTML='<div><b>'+String(C).replace(/\d/g,function(x){return '٠١٢٣٤٥٦٧٨٩'[x]})+'</b><span>مادة</span></div><div><b>'+String(L).replace(/\d/g,function(x){return '٠١٢٣٤٥٦٧٨٩'[x]})+'</b><span>درس</span></div><div><b>'+String(C).replace(/\d/g,function(x){return '٠١٢٣٤٥٦٧٨٩'[x]})+'</b><span>امتحان نهائي</span></div>';h.appendChild(d)}
window.addEventListener('hashchange',function(){setTimeout(hs,100)});setTimeout(hs,150);
})();
;(function(){function by(){if(document.getElementById('bystrip'))return;var h=document.querySelector('header.top');if(!h)return;var d=document.createElement('div');d.id='bystrip';d.className='bystrip';d.innerHTML='<span>إعداد: <b dir="ltr">Remoon Esam</b></span>';h.parentNode.insertBefore(d,h.nextSibling)}by();window.addEventListener('DOMContentLoaded',by)})();
;(function(){function fl(){if(document.getElementById('follow'))return;var f=document.querySelector('footer');if(!f)return;var d=document.createElement('div');d.id='follow';d.className='follow';d.innerHTML='<span>تابعنا</span><a href="https://www.youtube.com/@MaharaBasita" target="_blank" rel="noopener">▶ يوتيوب</a><a href="https://web.facebook.com/profile.php?id=61597200654591" target="_blank" rel="noopener">f فيسبوك</a>';f.insertBefore(d,f.firstChild)}fl();window.addEventListener('DOMContentLoaded',fl)})();

;(function(){
var GC='https://skilllab-k7f3.goatcounter.com',B='/ra-k7f3q9';
try{if(/[?&]owner=1/.test(location.search)){localStorage.setItem('skl-owner','1');localStorage.setItem('skipgc','t');history.replaceState(null,'',location.pathname+location.hash)}
if(/[?&]owner=0/.test(location.search)){localStorage.removeItem('skl-owner');localStorage.removeItem('skipgc');history.replaceState(null,'',location.pathname+location.hash)}}catch(e){}
function own(){try{return localStorage.getItem('skl-owner')==='1'}catch(e){return false}}
function cnt(p){return fetch(GC+'/counter/'+encodeURIComponent(B+p)+'.json').then(function(r){return r.ok?r.json():{count:'0',count_unique:'0'}}).then(function(j){return {c:+String(j.count).replace(/[^0-9]/g,'')||0,u:+String(j.count_unique).replace(/[^0-9]/g,'')||0}}).catch(function(){return {c:0,u:0}})}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function nm(n){return Number(n).toLocaleString('ar-EG')}
function panel(){var a=document.getElementById('app');if(!a)return;
 a.innerHTML='<div class="crumb"><a href="#/">الرئيسية</a> › الإحصائيات</div><div class="res own"><h2>📊 إحصائيات المنصة</h2><p class="vnote">أرقام حقيقية من العدّاد المجاني. بتتحدّث تقريباً كل دقايق. (لوحة GoatCounter الكاملة خاصة وبتتفتح بالحساب بس.)</p><div id="ow">⏳ بنحمّل الأرقام…</div></div>';
 var ks=(window.ORDER||[]).filter(function(k){return COURSES[k]&&COURSES[k].lessons.length});
 var reqs=[cnt(''),cnt('/')].concat(ks.map(function(k){return cnt('//course/'+k)})).concat(ks.map(function(k){return cnt('//exam/'+k)})).concat(ks.map(function(k){return cnt('//cert/'+k)})).concat([cnt('//verify')]);
 Promise.all(reqs).then(function(r){var n=ks.length,home=r[0],rows=[],tc=0,te=0,tf=0;
  ks.forEach(function(k,i){var c=r[2+i].c,e=r[2+n+i].c,f=r[2+2*n+i].c;tc+=c;te+=e;tf+=f;rows.push({k:k,c:c,e:e,f:f})});
  rows.sort(function(x,y){return y.c-x.c});
  var h='<div class="ownk"><div><b>'+nm(home.u)+'</b><small>زوّار الصفحة الرئيسية</small></div><div><b>'+nm(home.c)+'</b><small>مرّات فتح الرئيسية</small></div><div><b>'+nm(tc)+'</b><small>فتحوا صفحات كورسات</small></div><div><b>'+nm(te)+'</b><small>دخلوا امتحانات</small></div><div><b>'+nm(tf)+'</b><small>فتحوا شهادات</small></div></div><h3>الكورسات حسب الاهتمام</h3><table class="ex"><tr><th>الكورس</th><th>فتحوا الكورس</th><th>امتحان</th><th>شهادة</th></tr>';
  rows.forEach(function(x){h+='<tr><td>'+esc(COURSES[x.k].title)+'</td><td>'+nm(x.c)+'</td><td>'+nm(x.e)+'</td><td>'+nm(x.f)+'</td></tr>'});
  document.getElementById('ow').innerHTML=h+'</table><p class="vnote">الأرقام دي مبنية على فتح الصفحات. زياراتك انت مش بتتحسب لأن وضع المالك شغّال على جهازك.</p>'})}
function route(){var p=location.hash.replace(/^#\/?/,'').split('/');if(p[0]==='owner'&&own())setTimeout(panel,80)}
function link(){if(!own()||document.getElementById('owl'))return;var h=document.querySelector('header.top');if(!h)return;var a=document.createElement('a');a.id='owl';a.className='owl';a.href='#/owner';a.textContent='📊 الإحصائيات';h.appendChild(a)}
window.addEventListener('hashchange',route);link();route();window.addEventListener('DOMContentLoaded',function(){link();route()});
})();

;(function(){
function g(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function ar(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function ks(){return (window.ORDER||[]).filter(function(k){return COURSES[k]&&COURSES[k].lessons.length})}
function total(){var s=g('remoon-academy-v1',{}),n=0;ks().forEach(function(k){COURSES[k].lessons.forEach(function(l,i){if(s[k]&&s[k][i])n++})});return n}
function courseDone(){var s=g('remoon-academy-v1',{}),n=0;ks().forEach(function(k){var c=0;COURSES[k].lessons.forEach(function(l,i){if(s[k]&&s[k][i])c++});if(c===COURSES[k].lessons.length)n++});return n}
function weekStart(){var d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+1)%7));return d.getTime()}
function wk(){var w=g('skl-wk',null),ws=weekStart(),t=total();if(!w||w.s!==ws){w={s:ws,b:t,goal:(w&&w.goal)||5};sv('skl-wk',w)}if(t<w.b){w.b=t;sv('skl-wk',w)}return {goal:w.goal,done:t-w.b}}
function bms(){return g('skl-bm',[])}
function streakN(){var days=g('skl-days',[]),s=0,d=new Date();for(;;){var x=d.toISOString().slice(0,10);if(days.indexOf(x)>=0){s++;d.setDate(d.getDate()-1)}else break}return s}
function badges(){var t=total(),p=Object.keys(g('skl-pass',{})).length,w=wk(),b=bms().length,st=streakN();
return [
 ['🌱','أول درس',t>=1,'خلّص أول درس'],['📘','١٠ دروس',t>=10,'خلّص ١٠ دروس'],['🚀','٢٥ درس',t>=25,'خلّص ٢٥ درس'],['🏔️','٥٠ درس',t>=50,'خلّص ٥٠ درس'],
 ['🎓','كورس كامل',courseDone()>=1,'خلّص كل دروس كورس'],['🏆','أول امتحان ناجح',p>=1,'انجح في امتحان نهائي'],['⭐','٣ امتحانات',p>=3,'انجح في ٣ امتحانات'],
 ['🔥','٣ أيام ورا بعض',st>=3,'ادخل ٣ أيام متتالية'],['📅','٧ أيام ورا بعض',st>=7,'ادخل ٧ أيام متتالية'],['🎯','هدف الأسبوع',w.done>=w.goal,'حقق هدف الأسبوع'],['🔖','قارئ منظّم',b>=3,'احفظ ٣ دروس']]}
function hasBm(k,i){return bms().some(function(x){return x.k===k&&x.i===i})}
function toggleBm(k,i){var l=bms(),j=-1;l.forEach(function(x,n){if(x.k===k&&x.i===i)j=n});if(j>=0)l.splice(j,1);else l.push({k:k,i:i});sv('skl-bm',l)}
function bmBtn(){var p=location.hash.replace(/^#\/?/,'').split('/');if(p[0]!=='lesson'||!COURSES[p[1]])return;var k=p[1],i=+p[2];var old=document.getElementById('bmb');var fs=document.getElementById('fsb');if(!fs)return;
 if(!old){old=document.createElement('button');old.id='bmb';old.type='button';old.className='bmb';fs.appendChild(old);old.onclick=function(){toggleBm(k,i);upd()}}
 function upd(){old.textContent=hasBm(k,i)?'🔖 محفوظ':'🔖 احفظ الدرس'}upd();old.onclick=function(){toggleBm(k,i);upd()}}
function savedPage(){var a=document.getElementById('app'),l=bms().filter(function(x){return COURSES[x.k]&&COURSES[x.k].lessons[x.i]}),h='<div class="crumb"><a href="#/">الرئيسية</a> › المحفوظات</div><div class="res own"><h2>🔖 دروسك المحفوظة</h2>';
 if(!l.length)h+='<p>لسه مفيش دروس محفوظة. افتح أي درس واضغط «احفظ الدرس».</p>';else l.forEach(function(x){var c=COURSES[x.k];h+='<a class="sc" href="#/lesson/'+x.k+'/'+x.i+'"><span class="sci">'+esc(c.icon.slice(0,4))+'</span><span class="sct"><b>'+esc(c.lessons[x.i].title)+'</b><small>'+esc(c.title)+' · الدرس '+ar(x.i+1)+'</small></span><span class="sca">←</span></a>'});
 a.innerHTML=h+'</div>'}
function mePage(){var a=document.getElementById('app'),w=wk(),b=badges(),n=b.filter(function(x){return x[2]}).length,pc=Math.min(100,Math.round(w.done/w.goal*100));
 var h='<div class="crumb"><a href="#/">الرئيسية</a> › إنجازاتك</div><div class="res own"><h2>🎯 هدف الأسبوع</h2><div class="wkc"><b>'+ar(Math.min(w.done,w.goal))+' / '+ar(w.goal)+'</b><span>درس الأسبوع ده</span><div class="bar"><i style="width:'+pc+'%"></i></div>'+(w.done>=w.goal?'<p class="okm">🎉 حققت هدف الأسبوع!</p>':'')+'<p class="gset">غيّر الهدف: '+[3,5,10].map(function(v){return '<button type="button" class="btn alt gb" data-g="'+v+'"'+(v===w.goal?' style="outline:2px solid #38bdf8"':'')+'>'+ar(v)+' دروس</button>'}).join(' ')+'</p></div>'+
 '<h2>🏅 شاراتك ('+ar(n)+' من '+ar(b.length)+')</h2><div class="bgs">'+b.map(function(x){return '<div class="bg'+(x[2]?' on':'')+'"><i>'+x[0]+'</i><b>'+x[1]+'</b><small>'+(x[2]?'✅ اتحققت':x[3])+'</small></div>'}).join('')+'</div><p><a class="btn alt" href="#/saved">🔖 المحفوظات ('+ar(bms().length)+')</a> <a class="btn alt" href="#/progress">📊 تقدمك</a></p></div>';
 a.innerHTML=h;Array.prototype.forEach.call(a.querySelectorAll('.gb'),function(e){e.onclick=function(){var q=g('skl-wk',null)||{s:weekStart(),b:total()};q.goal=+e.getAttribute('data-g');sv('skl-wk',q);mePage()}})}
function homeCard(){var gr=document.getElementById('subj');if(!gr||document.getElementById('meCard'))return;var w=wk(),b=badges().filter(function(x){return x[2]}).length,pc=Math.min(100,Math.round(w.done/w.goal*100));
 var d=document.createElement('a');d.id='meCard';d.className='sc mecard';d.href='#/me';d.innerHTML='<span class="sci">🎯</span><span class="sct"><b>هدف الأسبوع: '+ar(Math.min(w.done,w.goal))+' من '+ar(w.goal)+' دروس</b><small>🏅 '+ar(b)+' شارات · 🔖 '+ar(bms().length)+' محفوظ</small><span class="bar"><i style="width:'+pc+'%"></i></span></span><span class="sca">←</span>';gr.parentNode.insertBefore(d,gr)}
function run(){var p=location.hash.replace(/^#\/?/,'').split('/');if(p[0]==='saved')return savedPage();if(p[0]==='me')return mePage();bmBtn();if(!p[0]||p[0]==='home')homeCard()}
window.addEventListener('hashchange',function(){setTimeout(run,420)});setTimeout(run,700);setTimeout(run,1400);
})();

;(function(){function sh(){var f=document.getElementById('follow');if(!f||document.getElementById('shr'))return;var b=document.createElement('a');b.id='shr';b.href='#';b.textContent='📤 شارك المنصة';b.onclick=function(e){e.preventDefault();var u=location.origin+location.pathname,x={title:'Today Skill',text:'كورسات مجانية بالعربي: Excel وتحليل البيانات وPower BI وSQL وغيرها، بامتحانات وشهادات.',url:u};if(navigator.share){navigator.share(x).catch(function(){})}else if(navigator.clipboard){navigator.clipboard.writeText(u).then(function(){b.textContent='✅ اتنسخ الرابط'})}else{prompt('انسخ الرابط',u)}};f.appendChild(b)}setTimeout(sh,900);window.addEventListener('hashchange',function(){setTimeout(sh,500)})})();

;(function(){
function g(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function ar(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function C(x){return '<pre class="cd" dir="ltr">'+esc(x)+'</pre>'}
var P={
excel:{intro:'التمارين دي على اللي اتعلمناه في كورس Excel. افتح Excel (أو ملف التمارين من أعلى صفحة الكورس) وحل بنفسك قبل ما تفتح الحل.',ex:[
['أول جدول ليك','اعمل جدول مصروف الأسبوع: عمود "البند" وعمود "المبلغ" لخمس بنود (مواصلات، أكل، مكالمات). خلّي الصف الأول عريض وملوّن، ووسّع الأعمدة لو الكلام اتقطع.','اكتب العناوين في A1 وB1 والبيانات تحتها، والتنسيق من تبويب Home.','<p>اكتب <b>البند</b> في A1 و<b>المبلغ</b> في B1، وتحتهم الخمس بنود بأرقامها.</p><p>حدد الصف الأول واضغط <b>B</b> ولوّنه بأيقونة الدلو. لو عمود ضيق: دبل كليك على الخط بين حرفي الأعمدة عشان يوسّع لوحده.</p>'],
['إجمالي كل منتج','في عمود A الأسعار (10، 25، 8) وفي عمود B الكميات (3، 2، 5). احسب إجمالي كل منتج في عمود C بمعادلة واحدة تكتبها مرة وتسحبها لتحت.','المعادلة بتبدأ بـ = وبتستخدم أسماء الخلايا، والسحب من المربع الصغير في ركن الخلية.',C('=A2*B2')+'<p>اكتبها في C2 وبعدين اسحبها لحد C4. Excel بيغيّر أرقام الصفوف لوحده، فـ C3 بتبقى <code>=A3*B3</code> وهكذا. النتايج: 30، 50، 40.</p>'],
['الدوال الخمس','درجاتك في A1:A5 هي: 80، 90، 70، 100، 60. احسب المجموع والمتوسط وأعلى وأقل درجة وعدد المواد.','SUM وAVERAGE وMAX وMIN وCOUNT، والنطاق بيتكتب بنقطتين كده A1:A5.',C('=SUM(A1:A5)     -> 400\n=AVERAGE(A1:A5) -> 80\n=MAX(A1:A5)     -> 100\n=MIN(A1:A5)     -> 60\n=COUNT(A1:A5)   -> 5')],
['الخصم الثابت ودالة IF','نسبة الخصم 10% مكتوبة في E1 (اكتب 0.1)، والأسعار في A2:A6. احسب السعر بعد الخصم في عمود B بحيث لو غيّرت E1 كل النتايج تتغيّر لوحدها. وبعدين في عمود C اكتب "غالي" لو السعر بعد الخصم أكبر من 100، وغير كده "مناسب".','علامة $ بتثبّت الخلية أثناء السحب، وIF بتاخد شرط ونتيجتين.',C('=A2-A2*$E$1')+'<p>اكتبها في B2 واسحبها لتحت. الخلية E1 بتفضل ثابتة بفضل علامات $.</p>'+C('=IF(B2>100,"غالي","مناسب")')+'<p>الكلام لازم يكون بين علامتي تنصيص، أما الأرقام فلأ.</p>'],
['SUMIF و COUNTIF','جدول مبيعات: عمود B فيه اسم المنتج وعمود E فيه الإجمالي. احسب مجموع مبيعات "شاي" بس، وبعدين عدّ كام عملية بيع اتعملت للمنتج "قهوة".','في دالة بتجمع بشرط ودالة بتعدّ بشرط.',C('=SUMIF(B:B,"شاي",E:E)\n=COUNTIF(B:B,"قهوة")')+'<p>SUMIF بتراجع عمود المنتج، وكل ما تلاقي "شاي" بتجمع القيمة المقابلة ليه من عمود الإجمالي. وCOUNTIF بتعد الصفوف اللي المنتج فيها "قهوة" بس.</p>'],
['دوّر بدالي','في شيت Products العمود A فيه المنتج والعمود B فئته. وفي شيت Sales المنتج مكتوب في B2. هات فئته في الخلية اللي جنبه من غير ما تدوّر بإيدك. وبعدها اعمل Pivot Table يلخّص الإجمالي حسب المنتج.','XLOOKUP بتاخد ثلاث حاجات: اللي بتدوّر عليه، عمود البحث، عمود النتيجة. والـ Pivot بيتعمل من تبويب Insert.',C('=XLOOKUP(B2, Products!A:A, Products!B:B)')+'<p>وللـ Pivot: حدد جدول المبيعات، ومن Insert اختار PivotTable، اسحب المنتج لخانة Rows والإجمالي لخانة Values.</p>']]},
powerbi:{intro:'التمارين دي على كورس Power BI. هتحتاج Power BI Desktop (مجاني من موقع Microsoft) وملف بيانات زي ملف تمارين Excel بتاعنا.',ex:[
['التحميل والاستيراد','نزّل Power BI Desktop مجاناً من موقع Microsoft، وبعدين استورد ملف excel-practice.xlsx بتاع كورس Excel من زر Get Data.','Get Data ثم Excel workbook، اختار الشيت واضغط Load.','<p>من موقع Microsoft الرسمي نزّل Power BI Desktop، هو مجاني.</p><p>افتح البرنامج، ومن الشريط العلوي اختار <b>Get Data</b> ثم <b>Excel workbook</b>، حدد الملف، علّم على الشيت واضغط <b>Load</b>.</p>'],
['تنضيف البيانات','بدل ما تضغط Load على طول، اضغط Transform Data وادخل Power Query. احذف أي صفوف فاضية، وتأكد إن عمود السعر نوعه رقم وعمود التاريخ نوعه تاريخ.','نوع العمود بيتغيّر من الأيقونة الصغيرة جنب اسمه، وحذف الصفوف الفاضية من Remove Rows.','<p>في Power Query: من <b>Home</b> اختار <b>Remove Rows</b> ثم <b>Remove Empty Rows</b>.</p><p>اضغط على أيقونة النوع جنب اسم العمود واختار <b>Decimal Number</b> للسعر و<b>Date</b> للتاريخ، وبعدين <b>Close & Apply</b>.</p><p>كل خطوة بتتسجّل في قائمة Applied Steps على اليمين، وتقدر تمسح أي خطوة منها.</p>'],
['الربط بين الجداول','استورد شيتين: Sales وProducts، ومن صفحة Model اعمل علاقة بينهم على عمود المنتج. إيه نوع العلاقة الصح وليه؟','اسأل نفسك: المنتج بيتكرر في أنهي جدول؟','<p>افتح تبويب <b>Model</b> واسحب عمود المنتج من جدول Products وحطّه على عمود المنتج في Sales.</p><p>العلاقة <b>واحد إلى كثير</b>: كل منتج موجود مرة واحدة بس في Products، لكنه بيتكرر في عمليات بيع كتير في Sales.</p>'],
['أول تقرير','اعمل صفحة تقرير فيها حاجتين: كارت (Card) بإجمالي المبيعات، ورسم أعمدة (Column chart) بيبيّن المبيعات حسب المنتج.','اسحب الحقل من قائمة Fields على اللوحة، وبعدين غيّر نوع الشكل من قائمة Visualizations.','<p>اسحب حقل الإجمالي على اللوحة الفاضية، ومن قائمة Visualizations اختار <b>Card</b>.</p><p>للرسم: اختار <b>Stacked column chart</b>، حط المنتج في المحور (Axis) والإجمالي في القيم (Values).</p>'],
['أول Measure بـ DAX','اكتب Measure اسمه Total Sales بيجمع عمود الإجمالي، واستخدمه في الكارت بدل الحقل المباشر. إيه ميزة الـ Measure على العمود المحسوب؟','كليك يمين على الجدول ثم New measure، والدالة اللي بتجمع اسمها SUM.',C('Total Sales = SUM(Sales[Total])')+'<p>(استبدل Total باسم عمود الإجمالي عندك).</p><p>الـ Measure <b>بيتعاد حسابه مع الفلاتر</b>: لو اخترت سنة معينة من slicer القيمة بتتغيّر لوحدها، عكس العمود المحسوب اللي بيفضل ثابت.</p>'],
['التفاعل والنشر','ضيف Slicer بالسنة (أو المدينة) وشوف التقرير كله بيتفاعل مع اختيارك. وبعدين راجع خطوات النشر: إيه اللي بيحصل لما تضغط Publish؟','الـ Slicer نوع من أنواع الـ Visuals، والنشر من زر Publish في تبويب Home.','<p>ضيف Visual نوعه <b>Slicer</b> وحط فيه حقل السنة. اختار سنة معينة ولاحظ إن كل الرسوم والكروت بتتفلتر معاك.</p><p>زر <b>Publish</b> بيرفع التقرير على حساب Power BI المجاني (بيحتاج إيميل شغل أو جامعة)، ومنه تقدر تعرض تقريرك لأي حد.</p>']]},
data:{intro:'تمارين تطبيقية على الأرقام. حلّها بالورقة والقلم الأول وبعدين افتح الحل.',ex:[
['المتوسط والوسيط والمنوال','مبيعات خمس أيام: 120، 150، 180، 150، 400. احسب المتوسط والوسيط والمنوال، وقول أنهي أنسب للقيمة المعتادة.','رتّب الأرقام الأول.','<p>المجموع ١٠٠٠ ÷ ٥ = المتوسط <b>٢٠٠</b>.</p><p>بعد الترتيب (١٢٠، ١٥٠، ١٥٠، ١٨٠، ٤٠٠) الوسيط <b>١٥٠</b>، والمنوال <b>١٥٠</b>.</p><p>الأنسب هنا الوسيط، لأن ٤٠٠ قيمة كبيرة رفعت المتوسط.</p>'],
['معدل التحويل','موقع جاله ٨٠٠٠ زائر واشترى منه ٢٤٠. احسب معدل التحويل. لو الزوار بقوا ١٠٠٠٠ والمعدل ثابت، كام مشتري متوقع؟','المعدل = المشترين ÷ الزوار × ١٠٠.','<p>٢٤٠ ÷ ٨٠٠٠ × ١٠٠ = <b>٣٪</b>.</p><p>٣٪ من ١٠٠٠٠ = <b>٣٠٠</b> مشتري.</p>'],
['متوسط قيمة الطلب والهامش','الإيراد ٩٠٠٠ من ٤٥ طلب، والتكلفة ٦٣٠٠. احسب متوسط قيمة الطلب وهامش الربح.','هامش الربح = (الإيراد − التكلفة) ÷ الإيراد.','<p>متوسط الطلب = ٩٠٠٠ ÷ ٤٥ = <b>٢٠٠</b>.</p><p>الهامش = (٩٠٠٠ − ٦٣٠٠) ÷ ٩٠٠٠ = <b>٣٠٪</b>.</p>'],
['نمو ثم نزول','المبيعات: يناير ٥٠٠، فبراير ٦٢٥، مارس ٥٠٠. احسب نسبة التغيير في فبراير وفي مارس. هل النمو والنزول متساويين؟','كل نسبة بتتحسب على القيمة القديمة بتاعتها.','<p>فبراير: (٦٢٥ − ٥٠٠) ÷ ٥٠٠ = <b>+٢٥٪</b>.</p><p>مارس: (٥٠٠ − ٦٢٥) ÷ ٦٢٥ = <b>−٢٠٪</b>.</p><p>مش متساويين لأن الأساس اتغيّر، وبرضه رجعنا لـ٥٠٠.</p>'],
['خطة تنضيف','عمود المدينة فيه: «القاهرة»، «قاهره»، «Cairo»، «القاهرة » (بمسافة زيادة). وعمود السن فيه ٢٠٠ وخلايا فاضية. اكتب خطوات التنضيف.','فكّر: توحيد، مسافات، قيم غريبة، قيم ناقصة، وتوثيق.','<ol><li>اشتغل على نسخة من الملف.</li><li>شيل المسافات الزيادة.</li><li>وحّد كل أشكال المدينة على «القاهرة».</li><li>راجع مصدر السن ٢٠٠. غالباً خطأ إدخال، يتصلّح أو يتحوّل لخلية ناقصة.</li><li>الخلايا الفاضية: قرّر تحذف أو تعوّض أو تسيبها، وسجّل قرارك.</li><li>سجّل كل خطوة وراجع عدد الصفوف.</li></ol>'],
['ارتباط وسبب','الارتباط بين ساعات المذاكرة والدرجة طلع ٠٫٨. إيه معنى الرقم؟ هل ينفع نقول إن المذاكرة هي السبب الوحيد في الدرجة؟','الرقم قريب من ١ ولا من ٠؟','<p>٠٫٨ ارتباط <b>موجب وقوي</b>: كل ما الساعات زادت الدرجات بتميل تزيد.</p><p>لكن ده مش دليل على سبب وحيد. ممكن عوامل تانية (مستوى الطالب، النوم، جودة المذاكرة). لإثبات السبب محتاجين تجربة مصممة صح.</p>'],
['اختيار الشارت','اختار شارت لكل حالة: (أ) مبيعات ٢٤ شهر. (ب) مقارنة مبيعات ٥ فروع. (ج) علاقة بين سعر المنتج وعدد المبيعات.','المقارنة، الزمن، العلاقة.','<p>(أ) <b>خط</b> لأنه زمن. (ب) <b>أعمدة</b> لأنها مقارنة بين فئات. (ج) <b>نقاط (Scatter)</b> لأنها علاقة بين رقمين.</p>']]},
sql:{intro:'التمارين دي على جدول طلبات: orders(id, customer, city, amount, order_date). اكتب الاستعلام قبل ما تفتح الحل.',ex:[
['فلترة','هات اسم العميل والمبلغ لكل الطلبات اللي مبلغها أكبر من 500.','WHERE بعد FROM.',C('SELECT customer, amount\nFROM orders\nWHERE amount > 500;')],
['العدّ','كام طلب موجود في الجدول؟','COUNT(*).',C('SELECT COUNT(*) AS total_orders\nFROM orders;')],
['تجميع','مجموع المبيعات لكل مدينة.','GROUP BY على العمود اللي بتجمّع عليه.',C('SELECT city, SUM(amount) AS total\nFROM orders\nGROUP BY city;')],
['أعلى ٣','أعلى ٣ طلبات من حيث المبلغ.','رتّب تنازلياً وحدّد العدد.',C('SELECT *\nFROM orders\nORDER BY amount DESC\nLIMIT 3;')],
['شرط على المجاميع','المدن اللي مجموع مبيعاتها أكبر من 10000.','شرط على مجموع يتكتب بـ HAVING مش WHERE.',C('SELECT city, SUM(amount) AS total\nFROM orders\nGROUP BY city\nHAVING SUM(amount) > 10000;')],
['ربط جدولين','عندك customers(id, name) وorders(id, customer_id, amount). هات اسم كل عميل ومجموع مشترياته.','JOIN على customer_id = id ثم GROUP BY.',C('SELECT c.name, SUM(o.amount) AS total\nFROM customers c\nJOIN orders o ON o.customer_id = c.id\nGROUP BY c.name;')+'<p>ملاحظة: JOIN العادي بيرجّع العملاء اللي عندهم طلبات بس. لو عايز كل العملاء استخدم LEFT JOIN.</p>']]},
sqlpro:{intro:'التمارين دي على الجداول: customers(id, name, city, join_date) وorders(id, customer_id, amount, order_date) وorder_items(order_id, product_id, qty) وproducts(id, name, category, price). اكتب الاستعلام بنفسك الأول وبعدين افتح الحل.',ex:[
['الخطة قبل الكود','من غير ما تكتب SQL: اكتب خطة من ٥ نقاط للسؤال «أعلى ٥ عملاء إنفاقاً في ٢٠٢٦»، وبعدين قارنها بالحل.','الهدف، الجداول، الفلترة، التجميع، الترتيب والحد.','<p>١. الهدف: أكبر ٥ عملاء من حيث مجموع الإنفاق. ٢. الجداول: orders تكفي (customer_id وamount). ٣. الفلترة: طلبات ٢٠٢٦. ٤. التجميع: GROUP BY customer_id مع SUM. ٥. الترتيب تنازلي مع LIMIT 5.</p>'+C('SELECT customer_id, SUM(amount) AS total\nFROM orders\nWHERE EXTRACT(YEAR FROM order_date)=2026\nGROUP BY customer_id\nORDER BY total DESC\nLIMIT 5;')],
['التجميع الشرطي','هات لكل مدينة إجمالي مبيعات ٢٠٢٥ و٢٠٢٦ في عمودين جنب بعض.','CASE WHEN جوّه SUM لكل سنة.','<p>'+C('SELECT city,\n  SUM(CASE WHEN EXTRACT(YEAR FROM order_date)=2025 THEN amount ELSE 0 END) AS y2025,\n  SUM(CASE WHEN EXTRACT(YEAR FROM order_date)=2026 THEN amount ELSE 0 END) AS y2026\nFROM orders\nGROUP BY city\nORDER BY y2026 DESC;')+'</p>'],
['اكتشف التضخيم','الكود ده بيدّي مجموع أرصدة العملاء: SELECT SUM(c.balance) FROM customers c JOIN orders o ON o.customer_id=c.id; فيه غلطة. اشرحها واكتب الصح.','اسأل: الرصيد بيتكرر كام مرة بعد الدمج؟','<p>الغلطة: كل عميل رصيده بيتكرر بعدد طلباته، فيتجمع أكتر من مرة. الصح من غير دمج:</p>'+C('SELECT SUM(balance) FROM customers;')+'<p>ولو محتاج الدمج لسبب، جمّع الرصيد في CTE لوحده وادمجه مع ملخص الطلبات.</p>'],
['قمع بـ CTE','اكتب بـ CTE: عدد الطلبات لكل عميل في خطوة، وبعدين توزيع العملاء: كام عميل طلب مرة، وكام طلب مرتين أو أكتر.','الخطوة الأولى GROUP BY customer_id، والتانية تجمّع على النتيجة.','<p>'+C('WITH per_customer AS (\n  SELECT customer_id, COUNT(*) AS n\n  FROM orders\n  GROUP BY customer_id\n)\nSELECT\n  COUNT(CASE WHEN n=1 THEN 1 END) AS once,\n  COUNT(CASE WHEN n>=2 THEN 1 END) AS twice_plus\nFROM per_customer;')+'</p>'],
['ترتيب داخل المجموعة','هات أفضل ٣ طلبات (من حيث المبلغ) في كل مدينة.','ROW_NUMBER مع PARTITION BY city، وبعدين فلترة على الترتيب.','<p>'+C('SELECT city, id, amount\nFROM (\n  SELECT city, id, amount,\n    ROW_NUMBER() OVER (PARTITION BY city ORDER BY amount DESC) AS rn\n  FROM orders\n) t\nWHERE rn <= 3\nORDER BY city, rn;')+'</p>'],
['مشروعك الأول','ابدأ مشروع CV: اختار بيانات عامة، واكتب قائمة بـ ١٠ استعلامات وصفيّة، وحدد سؤالين تجاريين هتجاوبهم. اكتب الخطة نصاً.','فكر في: الهدف، البيانات، الأسئلة، المخرَج، سطر الـ CV.','<p>نموذج خطة: ١. بيانات مبيعات عامة ٥٠٠٠ صف. ٢. سؤالان: أنهي فئة الأعلى إيراداً، وأنهي شهر الأقوى. ٣. عشر استعلامات: إجمالي شهري، أفضل مدن، أفضل فئات، متوسط طلب، عملاء متكررين، اتجاه أسبوعي، أكبر طلبات، توزيع المدن، نسبة الإلغاء، مقارنة سنوية. ٤. المخرَج: ملف SQL منظم + ملخص صفحة واحدة. ٥. سطر الـ CV: <span dir="ltr">Analyzed 5,000 orders with SQL and identified the top revenue drivers.</span></p>']]},
python:{intro:'اكتب الكود بنفسك في أي محرر بايثون (أو على جهازك) وبعدين قارن بالحل.',ex:[
['متغيرات وطباعة','سعر المنتج 250 والكمية 3. احسب الإجمالي واطبعه.','اضرب المتغيرين.',C('price = 250\nqty = 3\ntotal = price * qty\nprint(total)  # 750')],
['متوسط قايمة','احسب متوسط القايمة [4, 8, 15, 16, 23, 42].','sum وlen.',C('nums = [4, 8, 15, 16, 23, 42]\navg = sum(nums) / len(nums)\nprint(avg)  # 18.0')],
['حلقة وشرط','اطبع الأرقام الزوجية من 1 لـ10.','باقي القسمة على ٢ يساوي صفر.',C('for n in range(1, 11):\n    if n % 2 == 0:\n        print(n)\n# 2 4 6 8 10')],
['دالة','اكتب دالة grade بتاخد درجة وترجّع "ناجح" لو ٥٠ أو أكتر، وغير كده "راسب".','def وreturn وif.',C('def grade(score):\n    if score >= 50:\n        return "ناجح"\n    return "راسب"\n\nprint(grade(72))  # ناجح\nprint(grade(30))  # راسب')],
['عدّ بالقاموس','عُد تكرار كل كلمة في القايمة ["a", "b", "a", "c", "a"].','قاموس فاضي وأضف 1 لكل كلمة.',C('words = ["a", "b", "a", "c", "a"]\ncount = {}\nfor w in words:\n    count[w] = count.get(w, 0) + 1\nprint(count)  # {\'a\': 3, \'b\': 1, \'c\': 1}')],
['تحليل بسيط بـ pandas','عندك جدول df فيه الأعمدة city وprice وqty. أضف عمود total وجمّعه حسب المدينة. (لو عندك مكتبة pandas)','العمود الجديد = price * qty ثم groupby.',C('import pandas as pd\n\ndf["total"] = df["price"] * df["qty"]\nprint(df.groupby("city")["total"].sum())')]]},
stats:{intro:'تمارين إحصاء بسيطة. احسبها بالورقة والقلم أو الآلة قبل ما تفتح الحل.',ex:[
['المتوسط والوسيط','درجات ٥ طلاب: 70، 85، 90، 85، 100. احسب المتوسط والوسيط.','المتوسط = المجموع ÷ العدد. والوسيط بعد الترتيب هو اللي في النص.','<p>المجموع ٤٣٠ ÷ ٥ = المتوسط <b>٨٦</b>.</p><p>بعد الترتيب (70، 85، 85، 90، 100) الوسيط <b>85</b>.</p>'],
['المنوال','مقاسات الأحذية اللي اتباعت النهارده: 38، 40، 38، 42، 38، 40. إيه المنوال وإيه فايدته لصاحب المحل؟','المنوال هو القيمة الأكتر تكراراً.','<p>38 اتكررت ٣ مرات، يعني المنوال <b>38</b>. فايدته: يقوله يخزّن من المقاس ده أكتر.</p>'],
['النسبة المئوية','نجح ٤٥ طالب من ٦٠. احسب نسبة النجاح.','النسبة = الجزء ÷ الكل × ١٠٠.','<p>٤٥ ÷ ٦٠ × ١٠٠ = <b>٧٥٪</b>.</p>'],
['قراءة ارتباط','الارتباط بين ساعات التلفزيون اليومية والدرجات طلع −0.9. إيه معناه؟ وهل نقدر نقول إن التلفزيون هو السبب الأكيد؟','الإشارة السالبة معناها علاقة عكسية، والقيمة قريبة من ١ يعني قوية.','<p>علاقة <b>عكسية قوية</b>: كل ما ساعات التلفزيون زادت، الدرجات بتميل تقل.</p><p>لكن الارتباط وحده مش إثبات سببية: ممكن عامل تالت (وقت المذاكرة مثلاً) هو المؤثر الحقيقي.</p>'],
['اختيار المقياس المناسب','رواتب ٧ موظفين: ٤٠٠٠، ٤٥٠٠، ٤٥٠٠، ٥٠٠٠، ٥٥٠٠، ٦٠٠٠، ٦٠٠٠٠ (مدير). أنهي مقياس يعبّر عن «الراتب المعتاد» أحسن: المتوسط ولا الوسيط؟ وليه؟','فكّر: أنهي واحد بيتأثر بالقيم الشاذة؟','<p><b>الوسيط (٥٠٠٠)</b>. المتوسط طلع حوالي ١٢٧١٤ بسبب راتب المدير الشاذ، وهو مش بيمثل الموظف العادي. الوسيط بيتجاهل القيمة الشاذة وبياخد القيمة اللي في النص.</p>']]},
word:{intro:'التمارين دي على Word (أو Google Docs المجاني، نفس الخطوات تقريباً). نفّذ كل خطوة بإيدك وبعدين افتح الحل تقارن.',ex:[
['تنسيق مستند رسمي','اكتب عنوان «تقرير المبيعات الشهري» وتحته سطر نص عادي. خلّي العنوان بخط ١٨ عريض وفي النص، والنص العادي خط ١٢.','التنسيق من شريط Home: حجم الخط، العريض (B)، والتوسيط.','<ol><li>اكتب العنوان وحدّده.</li><li>من Home اختار الحجم ١٨ واضغط <b>B</b> وزر التوسيط.</li><li>اكتب النص في سطر جديد وحدده وخلّيه ١٢ من غير عريض.</li></ol>'],
['قائمة نقطية','اعمل قائمة نقطية من ٥ بنود لمهام أسبوعك.','زر الـ Bullets في تبويب Home.','<ol><li>اكتب كل بند في سطر.</li><li>حدد الأسطر الخمسة.</li><li>اضغط زر <b>Bullets</b> في Home. بنقرة تانية على السهم جنبه تقدر تغيّر شكل النقطة.</li></ol>'],
['جدول مبيعات','اعمل جدول ٤ صفوف × ٣ أعمدة: الصف الأول عناوين (المنتج، الكمية، الإجمالي) وخلّيه عريض، واملأ ٣ صفوف بيانات.','Insert ثم Table.','<ol><li>من <b>Insert ← Table</b> اختار ٣ أعمدة و٤ صفوف.</li><li>اكتب العناوين في الصف الأول وحددها واضغط <b>B</b>.</li><li>املأ باقي الصفوف، وبالزرار Tab بتتنقل بين الخلايا.</li></ol>'],
['ترقيم الصفحات','ضيف رقم صفحة أسفل كل صفحة في المستند.','من تبويب Insert.','<ol><li>من <b>Insert ← Page Number</b>.</li><li>اختار <b>Bottom of Page</b> والشكل اللي يعجبك.</li><li>اقفل تعديل الهيدر/الفوتر بزر Close أو دبل كليك في الصفحة.</li></ol>'],
['حفظ كـ PDF','احفظ المستند نسخة PDF علشان تبعتها من غير ما حد يعدّلها.','من File ← Save As أو Export.','<ol><li>من <b>File ← Save As</b> اختار المكان.</li><li>من قائمة نوع الملف اختار <b>PDF</b> واحفظ.</li><li>في Google Docs: File ← Download ← PDF.</li></ol>']]},
ppt:{intro:'التمارين دي على PowerPoint (أو Google Slides المجاني). نفّذ كل خطوة وبعدين قارن بالحل.',ex:[
['هيكل عرض من ٥ سلايدات','اعمل عرض عن «مشروعي الصغير» من ٥ سلايدات: عنوان، المشكلة، الحل، أرقام، ختام ودعوة لتواصل.','سلايد جديد من Home ← New Slide، وكل سلايد ليها رسالة واحدة.','<ol><li>السلايد الأولى: اسم المشروع وجملة واحدة عنه.</li><li>التانية: المشكلة في ٣ نقاط.</li><li>التالتة: الحل في ٣ نقاط.</li><li>الرابعة: رقمين أو تلاتة مهمين بخط كبير.</li><li>الخامسة: «تواصل معنا» ووسيلة التواصل.</li></ol>'],
['قاعدة ٦×٦','عندك سلايد فيها ١٢ سطر كلام. اختصرها لحد أقصى ٦ أسطر، كل سطر حوالي ٦ كلمات.','الجمهور بيسمعك، مش بيقرا. الكلام الكامل في لسانك مش على السلايد.','<p>اختار الفكرة من كل سطرين وادمجهم في سطر واحد قصير. مثال: «شركتنا اتأسست سنة ٢٠٢٤ في القاهرة بهدف تقديم خدمات متميزة» تصبح «اتأسسنا ٢٠٢٤ في القاهرة».</p>'],
['شارت بدل جدول','عندك جدول مبيعات ٤ منتجات في سلايد. حوّله لشارت أعمدة يبيّن الأعلى مبيعات بسرعة.','Insert ← Chart ← Column.','<ol><li>امسح الجدول ومن <b>Insert ← Chart</b> اختار <b>Column</b>.</li><li>اكتب أسماء المنتجات ومبيعاتها في جدول البيانات الصغير.</li><li>خلّي عمود المنتج الأعلى بلون مميز عن الباقي.</li></ol>'],
['التباين والخط','سلايد خلفيتها كحلي والنص رمادي غامق وصغير. ظبطها علشان تتقري من آخر القاعة.','فكر في: لون النص مقابل الخلفية، وحجم الخط.','<ol><li>خلّي النص أبيض أو أصفر فاتح على الكحلي (تباين عالي).</li><li>كبّر العنوان لـ ٤٠+ والنص لـ ٢٤+.</li><li>جرّب تقف في آخر أوضة وتبص على الشاشة: لو مش واضح، كبّر تاني.</li></ol>'],
['تصدير وتقديم','جهّز العرض للتسليم: نسخة PDF للإرسال، وطريقة تعرض بيها مع ملاحظاتك.','PDF من File، والملاحظات في جزء Notes تحت كل سلايد.','<ol><li>اكتب ملاحظاتك تحت كل سلايد في خانة <b>Notes</b>.</li><li>اعرض بـ <b>Slide Show ← Presenter View</b> علشان تشوف ملاحظاتك والجمهور يشوف السلايد بس.</li><li>صدّر نسخة <b>PDF</b> من File ← Save As لو هتبعت العرض لحد.</li></ol>']]},
canva:{intro:'التمارين دي على Canva (المجانية) من الموبايل أو المتصفح. نفّذ كل تمرين كتصميم حقيقي وبعدين قارن بالحل.',ex:[
['أول بوست','اعمل بوست إنستجرام 1080×1080 عن «خصم نهاية الأسبوع»: عنوان كبير، صورة، ولونين بس من ألوان برندك.','ابدأ بقالب جاهز وعدّل عليه، مش من صفحة فاضية.','<ol><li>ابحث في Canva عن <b>Instagram Post</b>.</li><li>اختار قالب بسيط وغيّر النص للعرض بتاعك.</li><li>بدّل الصورة بصورة منتجك، وخلّي الألوان لونين أساسيين بس.</li><li>حمّل PNG من زر <b>Share ← Download</b>.</li></ol>'],
['تجميع العناصر','عندك عنوان وسعر وصورة منتج في التصميم. جمّعهم مع بعض علشان تتحركوا كوحدة واحدة.','التحديد المتعدد بـ Shift أو السحب، وبعدين Group.','<ol><li>حدد العناصر التلاتة (اضغط Shift ودوس على كل واحد، أو اسحب مربع حواليهم).</li><li>اضغط <b>Group</b> من الشريط اللي فوق.</li><li>جرّب حرّكهم: بيتحركوا كلهم مع بعض. Ungroup بيفكهم.</li></ol>'],
['الشفافية والطبقات','صورة خلفيتك غامقة وبتغطي على النص. استخدم الشفافية علشان النص يبقى واضح من غير ما تشيل الصورة.','أيقونة الشفافية (المربعات) في الشريط العلوي بعد تحديد الصورة.','<ol><li>حدد صورة الخلفية.</li><li>من أيقونة <b>Transparency</b> قلّل القيمة لحوالي ٣٠–٤٠.</li><li>لو النص تحت الصورة أصلاً، استخدم <b>Position ← Backward</b> علشان تظبط ترتيب الطبقات.</li></ol>'],
['لوجو بسيط','اعمل لوجو نصي لاسم مشروعك: اسمك بخط عريض + أيقونة واحدة، على خلفية شفافة (PNG).','مقاس Logo 500×500، والتصدير بخلفية شفافة اختيار عند التحميل.','<ol><li>ابحث عن <b>Logo</b> واختار مقاس 500×500.</li><li>اكتب اسم المشروع بخط واضح وزوّد أيقونة واحدة من Elements.</li><li>عند التحميل اختار PNG وعلّم على <b>Transparent background</b> لو متاحة في حسابك.</li></ol>'],
['نفس التصميم بمقاسين','حوّل بوست الإنستجرام بتاعك لستوري 1080×1920 من غير ما تعيد التصميم من الصفر.','Magic Resize أو انسخ العناصر لمقاس جديد.','<ol><li>من <b>Resize</b> (أو File ← Magic Switch) اختار مقاس Story.</li><li>لو الميزة مش متاحة في المجاني: انشئ تصميم ستوري جديد، وانسخ العناصر من البوست والصقها، وبعدين رتّبها رأسياً.</li><li>راجع إن النص مابيتقطعش في المقاس الطويل.</li></ol>']]},
safe:{intro:'تمارين أمان رقمي عملية. طبّقها على حساباتك وجهازك بنفسك، وبعدين افتح الحل تقارن.',ex:[
['كلمة مرور قوية','غيّر كلمة مرور حساب مهم عندك لعبارة مرور: ٤ كلمات مش مرتبطة ببعض + رقم ورمز. اكتب قاعدة عملها (مش كلمة السر نفسها!).','الطول أهم من التعقيد. عبارة طويلة أسهل في الفتكر وأصعب في التخمين.','<p>القاعدة: اختار ٤ كلمات عشوائية (زي: قمر كتاب قهوة نهر)، زوّد رقم ورمز، ومتستخدمهاش في حتة تانية. مثال على الشكل: <span dir="ltr">Qamar-Ketab-Qahwa-Nahr-27!</span></p>'],
['التحقق بخطوتين','فعّل التحقق بخطوتين (2FA) على إيميلك الأساسي.','من إعدادات الأمان في الحساب.','<ol><li>افتح إعدادات الحساب ← <b>الأمان / Security</b>.</li><li>فعّل <b>التحقق بخطوتين / 2-Step Verification</b>.</li><li>اختار تطبيق مصادقة (زي Google Authenticator المجاني) بدل SMS لو متاح.</li><li>احفظ رموز الاسترداد (Backup codes) في مكان آمن.</li></ol>'],
['صيد الرسائل المشبوهة','وصلتك رسالة: «مبروك! كسبت جايزة، دوس على الرابط واكتب بياناتك». اكتب ٤ علامات تكشف إنها احتيال.','فكر في: المرسل، الاستعجال، الرابط، والطلب.','<ol><li>المرسل رقم أو إيميل غريب مش جهة رسمية.</li><li>استعجال وإغراء: جايزة، عرض بينتهي النهارده.</li><li>رابط مختصر أو مشابه لاسم موقع معروف بحرف مختلف.</li><li>طلب بيانات حساسة: كلمة سر، كارت، كود تحقق. التصرف الصح: متدوسش، احذف وبلّغ عن الرسالة.</li></ol>'],
['التحديثات','راجع جهازك: هل نظام التشغيل والتطبيقات المهمة محدّثة؟ فعّل التحديث التلقائي لو مش مفعّل.','التحديثات بتسد ثغرات أمنية حقيقية، مش مجرد شكل.','<ol><li>افتح إعدادات الجهاز ← <b>تحديث النظام / Software Update</b>.</li><li>ثبّت أي تحديث موجود.</li><li>فعّل <b>التحديث التلقائي</b> للنظام وللمتجر (Play Store / App Store).</li></ol>'],
['نسخ احتياطي','اعمل نسخة احتياطية لصورك وملفاتك المهمة على Google Drive أو خدمة سحابية مجانية.','١٥ جيجا مجاناً في Google Drive.','<ol><li>نزّل تطبيق Google Drive أو Google Photos.</li><li>فعّل <b>النسخ الاحتياطي / Backup</b> من الإعدادات.</li><li>تأكد إن أهم فولدر اترفع فعلاً: افتحه من المتصفح على drive.google.com وشوف الملفات موجودة.</li></ol>']]},
freelance:{intro:'تمارين عمل حر تطبيقية. نفّذها كأنك بتبدأ شغل فعلاً، وبعدين قارن بالحل.',ex:[
['خدمة محددة','حوّل الجملة العامة «أنا بعمل أي حاجة في التصميم» لخدمة محددة بسعر وتسليم واضحين.','العميل بيشتري نتيجة محددة مش وقتك.','<p>مثال: «أصمملك ٥ بوستات سوشيال ميديا لبرندك بالهوية البصرية بتاعتك، التسليم خلال ٣ أيام، مع تعديلين مجانيين، بـ ٢٥$». الخدمة المحددة بتسهّل على العميل يقول أيوه.</p>'],
['بروفايل يبيع','اكتب عنوان ونبذة لبروفايلك: العنوان يقول إنت بتعمل إيه ولمن، والنبذة ٣ أسطر: خبرتك، طريقة شغلك، وإيه اللي هياخده العميل.','العنوان أول سطر بيتقري. خلّيه نتيجة مش مسمى وظيفي.','<p>مثال عنوان: «مدخل بيانات ومحلل Excel — أحوّل ملفاتك المبعثرة لتقارير جاهزة». النبذة: سطر عن خبرتك، سطر عن طريقة شغلك (التزام بالمواعيد، تسليم منظم)، سطر عن النتيجة للعميل. زوّد ٣ نماذج أعمال من تمارينك.</p>'],
['تسعير مشروع','عميل طلب شغل هياخد منك ١٠ ساعات، وسعرك ٥$ للساعة. احسب السعر، وزوّد هامش ٢٠٪ للتعديلات والمفاجآت.','الساعات × السعر، وبعدين الهامش.','<p>١٠ × ٥ = ٥٠$. هامش ٢٠٪ = ١٠$. السعر النهائي <b>٦٠$</b>. قدّمه كسعر مشروع ثابت مش سعر ساعة: العملاء بيحبوا يعرفوا الرقم النهائي من الأول.</p>'],
['رسالة عرض احترافية','اكتب رسالة عرض (proposal) قصيرة لمشروع «إدخال ٥٠٠ صف بيانات في Excel». ٤ أسطر: فهمك للمطلوب، خطتك، مدة التسليم، وسؤال ذكي.','أول سطر بيثبت إنك قريت المشروع فعلاً.','<p>مثال: «فهمت إنك محتاج ٥٠٠ صف يتنقلوا لملف Excel منظم بأعمدة محددة. هبدأ بـ ٥٠ صف كعينة تتأكد منها قبل ما أكمل الباقي، والتسليم خلال ٤ أيام. سؤال: هل في صيغة معينة للتواريخ والأرقام عندك؟»</p>'],
['اطلب تقييم','سلّمت مشروع والعميل مبسوط. اكتب رسالة قصيرة وأدبة تطلب فيها تقييم ٥ نجوم.','الطلب في لحظة الرضا، وبشكل بسيط من غير إلحاح.','<p>مثال: «سعيد إن الشغل عجبك! لو يناسبك، تقييمك على المنصة هيساعدني أوصل لعملاء جداد. شكراً على ثقتك، وتحت أمرك في أي مشروع جاي.»</p>']]}
};
function pagePr(k){var a=document.getElementById('app'),c=COURSES[k],p=P[k];if(!c||!p)return;var dn=g('skl-pr',{}),d=dn[k]||{};
 var h='<div class="crumb"><a href="#/course/'+k+'">'+esc(c.title)+'</a> › تمارين</div><div class="res own prx"><h2>🧪 تمارين تطبيقية: '+esc(c.title)+'</h2><p class="vnote">'+p.intro+'</p>';
 p.ex.forEach(function(e,i){h+='<div class="box task prq"><b>تمرين '+ar(i+1)+': '+e[0]+'</b><p>'+e[1]+'</p><details><summary>💡 تلميح</summary><p>'+e[2]+'</p></details><details><summary>✅ الحل</summary>'+e[3]+'</details><label class="prd"><input type="checkbox" data-i="'+i+'"'+(d[i]?' checked':'')+'> حليته</label><span class="prslot"></span></div>'});
 var n=p.ex.filter(function(e,i){return d[i]}).length;a.innerHTML=h+'<p id="prn">أنجزت '+ar(n)+' من '+ar(p.ex.length)+'</p><p><a class="btn alt" href="#/course/'+k+'">رجوع للكورس</a></p></div>';
 Array.prototype.forEach.call(a.querySelectorAll('input[type=checkbox]'),function(b){b.onchange=function(){var z=g('skl-pr',{});z[k]=z[k]||{};z[k][b.getAttribute('data-i')]=b.checked?1:0;sv('skl-pr',z);var m=0;p.ex.forEach(function(e,i){if(z[k][i])m++});document.getElementById('prn').textContent='أنجزت '+ar(m)+' من '+ar(p.ex.length);if(b.checked&&window.Scratch)Scratch.add(b.closest('.prq'),k,+b.getAttribute('data-i'),p.ex[+b.getAttribute('data-i')][0])}})}
function btn(){var p=location.hash.replace(/^#\/?/,'').split('/');if(p[0]!=='course'||!P[p[1]])return;var a=document.querySelector('.acts');if(!a||document.getElementById('prb'))return;var e=document.createElement('a');e.id='prb';e.className='btn alt';e.href='#/practice/'+p[1];e.textContent='🧪 تمارين تطبيقية';a.appendChild(e)}
function run(){var p=location.hash.replace(/^#\/?/,'').split('/');if(p[0]==='practice')return pagePr(p[1]);btn()}
window.addEventListener('hashchange',function(){setTimeout(run,520)});setTimeout(run,800);setTimeout(run,1500);
})();
