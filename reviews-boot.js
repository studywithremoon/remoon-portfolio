
(function(){
  var KEY='sb_publishable_VvYkTE4e2-zXEDTmPqI8GA_aUSysAxz';
  var BASE='https://jwxgewsmiltfhysbtpvn.supabase.co/rest/v1/rpc/';
  var API=BASE+'rv_public', STATS=BASE+'rv_public';
  var SITES=['remoon.is-a.dev','sites','work','all-work','contact','faq','en','cv','tree','status','awwal-fani','demo-cafe','demo-clothing','demo-pharmacy','demo-realestate','demo-premium','demo-barber','demo-clinic','demo-restaurant','demo-accessories','codewithremoon','d-1d1a6a','rafeeq','giftree.pages.dev'];
  var NM={'remoon.is-a.dev':'الموقع الرئيسي','sites':'صفحة المواقع','work':'شغلي','all-work':'كل الأعمال','contact':'تواصل','faq':'أسئلة شائعة','en':'النسخة الإنجليزية','cv':'السيرة الذاتية','tree':'شجرة الأمنيات (الصفحة)','status':'حالة المواقع','awwal-fani':'أول فني','demo-cafe':'موقع كافيه','demo-clothing':'موقع ملابس','demo-pharmacy':'موقع صيدلية','demo-realestate':'موقع عقارات','demo-premium':'المواقع البريميوم','demo-barber':'موقع صالون حلاقة','demo-clinic':'موقع عيادة','demo-restaurant':'موقع مطعم','demo-accessories':'موقع إكسسوارات','codewithremoon':'CodeWithRemoon','d-1d1a6a':'التوصيل السريع','rafeeq':'رفيق','giftree.pages.dev':'شجرة الأمنيات'};function nm(x){return NM[x]||x}
  var all=[];
  function stars(n){var s='';for(var i=1;i<=5;i++)s+=i<=n?'★':'☆';return s}
  function when(iso){try{var d=new Date(iso);return d.getFullYear()+'/'+(d.getMonth()+1)+'/'+d.getDate()}catch(e){return ''}}
  function esc(t){var d=document.createElement('div');d.textContent=t==null?'':t;return d.innerHTML}
  function render(){
    var f=document.getElementById('f').value;
    var items=all.filter(function(x){return !f||x.site===f});
    items.sort(function(a,b){return new Date(b.created_at)-new Date(a.created_at)});
    var list=document.getElementById('list');list.innerHTML='';
    var _em=document.getElementById('empty');
    _em.hidden=items.length>0;
    _em.textContent='لسه مفيش آراء منشورة. أول رأي يوصل هينشر هنا بعد المراجعة.';
    var sum=0,n=0;
    for(var i=0;i<items.length;i++){sum+=Number(items[i].rating||0);n++}
    var avg=n?(Math.round(sum/n*10)/10):0;
    document.getElementById('tot').innerHTML=n?('· <b>'+avg+'</b> من 5 · '+n+' رأي'):'';
    for(var j=0;j<items.length;j++){
      var it=items[j];
      var d=document.createElement('div');d.className='card';
      d.innerHTML='<div class="top"><span class="name">'+esc(it.name||'زائر')+'</span><span class="star">'+stars(it.rating||0)+'</span></div>'
        +'<p>'+esc(it.body||'')+'</p>'
        +'<div class="meta"><span>'+esc(nm(it.site))+'</span><span>'+when(it.created_at)+'</span></div>';
      list.appendChild(d);
    }
  }
  function starRow(avg){var full=Math.round(avg);return stars(full)}
  var RVALL='https://remoon-reviews.khedma-app.workers.dev/';
  function addCard(site,avg,total){
    var box=document.getElementById('sites');
    var el=document.createElement('div');el.className='scard';
    el.innerHTML='<div class="sn">'+esc(nm(site))+'</div><div class="sa">'+starRow(avg)+' <b>'+(Math.round(avg*10)/10)+'</b></div><div class="sc">'+total+' مقيّم';
    box.appendChild(el);
  }
  function legacyLoad(){
    fetch(STATS,{method:'POST',headers:{'Content-Type':'application/json',apikey:KEY,Authorization:'Bearer '+KEY},body:JSON.stringify({p_site:'all',p_limit:1})})
      .then(function(r){return r.json()}).then(function(d){
        if(d&&(d.total||d.count)>0){document.getElementById('overall').innerHTML='· المتوسط العام <b>'+(Math.round(sum/tot*10)/10)+'</b> من 5 · '+tot+' تقييم';}
      }).catch(function(){});
    var done=0;
    SITES.forEach(function(site){
      fetch(API,{method:'POST',headers:{'Content-Type':'application/json',apikey:KEY,Authorization:'Bearer '+KEY},body:JSON.stringify({p_limit:60,p_site:site})})
        .then(function(r){return r.json()})
        .then(function(d){
          if(d&&d.items&&d.items.length){d.items.forEach(function(it){all.push({name:it.name,body:it.body,rating:it.rating,created_at:it.created_at,site:site})})}
        })
        .catch(function(){})
        .then(function(){done++;if(done===SITES.length)render()});
    });
    setTimeout(function(){if(done<SITES.length)render()},6000);
  }
  function loadStats(){
    var ctl=null,tm=null;
    try{ctl=new AbortController();tm=setTimeout(function(){try{ctl.abort()}catch(e){}},8000)}catch(e){}
    fetch(RVALL,{cache:'no-store',signal:ctl?ctl.signal:undefined})
      .then(function(r){if(tm)clearTimeout(tm);if(!r.ok)throw 0;return r.json()})
      .then(function(d){
        if(!d||!d.sites)throw 0;
        var keys=Object.keys(d.sites).sort(function(a,b){return SITES.indexOf(a)-SITES.indexOf(b)});
        var tot=0,sum=0;
        keys.forEach(function(site){
          var g=d.sites[site]||{},its=g.items||[];
          var n=Number(g.total)||its.length,a=Number(g.avg)||0;
          its.forEach(function(it){all.push({name:it.name,body:it.body,rating:it.rating,created_at:it.created_at,site:site})});
          addCard(site,a,n);tot+=n;sum+=a*n;
        });
        if(tot>0){document.getElementById('overall').innerHTML='· المتوسط العام <b>'+(Math.round(sum/tot*10)/10)+'</b> من 5 · '+tot+' تقييم';}
        render();
      })
      .catch(function(){if(tm)clearTimeout(tm);legacyLoad()});
  }
  loadStats();
  document.getElementById('f').addEventListener('change',render);
  var sel=document.getElementById('f');
  for(var s=0;s<SITES.length;s++){var o=document.createElement('option');o.value=SITES[s];o.textContent=nm(SITES[s]);sel.appendChild(o)}
})();
