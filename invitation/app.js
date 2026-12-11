/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
(function(){
  'use strict';
  var SLUG='demo', API='https://invitation-rsvp.khedma-app.workers.dev';
  var WEDDING=Date.parse('2027-02-26T19:00:00+02:00');

  /* ---------- countdown ---------- */
  var d=document.getElementById('cd-d'),h=document.getElementById('cd-h'),
      m=document.getElementById('cd-m'),s=document.getElementById('cd-s');
  function pad(n){return n<10?'0'+n:''+n}
  function tick(){
    var left=WEDDING-Date.now();
    if(left<0)left=0;
    var dd=Math.floor(left/864e5), hh=Math.floor(left%864e5/36e5),
        mm=Math.floor(left%36e5/6e4), ss=Math.floor(left%6e4/1e3);
    d.textContent=dd; h.textContent=pad(hh); m.textContent=pad(mm); s.textContent=pad(ss);
  }
  tick(); setInterval(tick,1000);

  /* ---------- reveal ---------- */
  var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
  },{rootMargin:'0px 0px -8% 0px',threshold:.08}):null;
  document.querySelectorAll('.reveal').forEach(function(el){
    if(io) io.observe(el); else el.classList.add('in');
  });

  /* ---------- dock ---------- */
  var dock=document.getElementById('dock'),rsvp=document.getElementById('rsvp');
  window.addEventListener('scroll',function(){
    var past=window.scrollY>window.innerHeight*.75;
    var atRsvp=rsvp.getBoundingClientRect().top<window.innerHeight*.85;
    dock.classList.toggle('on',past&&!atRsvp);
  },{passive:true});
  document.getElementById('goRsvp').addEventListener('click',function(){
    document.getElementById('nm').focus({preventScroll:true});
    rsvp.scrollIntoView({behavior:'smooth',block:'start'});
  });

  /* ---------- lightbox ---------- */
  var lb=document.getElementById('lb'),lbi=document.getElementById('lbi');
  document.getElementById('gal').addEventListener('click',function(e){
    var b=e.target.closest('button[data-full]'); if(!b)return;
    lbi.src=b.getAttribute('data-full'); lb.classList.add('on'); document.body.style.overflow='hidden';
  });
  function closeLb(){lb.classList.remove('on');document.body.style.overflow='';lbi.src=''}
  document.getElementById('lbx').addEventListener('click',closeLb);
  lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeLb()});

  /* ---------- calendar ---------- */
  document.getElementById('ics').addEventListener('click',function(){
    var ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Remoon Esam//Invitation//AR','CALSCALE:GREGORIAN',
      'BEGIN:VEVENT','UID:demo-invitation-2027@remoon.is-a.dev','DTSTAMP:20261210T170000Z',
      'DTSTART:20270226T170000Z','DTEND:20270226T210000Z',
      'SUMMARY:زفاف سارة ويوسف','LOCATION:قاعة النخيل، التجمع الخامس، القاهرة',
      'DESCRIPTION:الاستقبال 7 بالليل','END:VEVENT','END:VCALENDAR'].join('\r\n');
    var a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar;charset=utf-8'}));
    a.download='wedding.ics'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){URL.revokeObjectURL(a.href)},4000);
  });

  /* ---------- share ---------- */
  document.getElementById('share').addEventListener('click',function(){
    var data={title:'سارة ويوسف — دعوة زفاف',text:'بكل الحب، بنشارككم أجمل يوم في حياتنا.',url:location.href};
    if(navigator.share){navigator.share(data).catch(function(){})}
    else if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(location.href).then(function(){toast('اتنسخ اللينك')}).catch(function(){toast(location.href)});
    } else { toast(location.href); }
  });
  function toast(t){
    var el=document.createElement('div');
    el.textContent=t;
    el.style.cssText='position:fixed;bottom:96px;right:50%;transform:translateX(50%);background:#f2dfb4;color:#1c1408;font:700 14px Tahoma,sans-serif;padding:10px 18px;z-index:300;box-shadow:0 10px 30px #0008';
    document.body.appendChild(el); setTimeout(function(){el.remove()},2200);
  }

  /* ---------- music (no files, synthesised) ---------- */
  var btns=[].slice.call(document.querySelectorAll('.musictog')),actx=null,master=null,playing=false,timer=null,
      step=0,nextTime=0,mutedByUser=false;
  var CH=[[293.66,369.99,440.00,587.33],[220.00,277.18,329.63,440.00],[246.94,293.66,369.99,493.88],[196.00,246.94,293.66,392.00]];
  var PAT=[0,1,2,3,2,1,3,2];
  function init(){
    var AC=window.AudioContext||window.webkitAudioContext; if(!AC)return false;
    actx=new AC();
    master=actx.createGain(); master.gain.value=0;
    var lp=actx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=2400;
    var dl=actx.createDelay(1.0); dl.delayTime.value=.32;
    var fb=actx.createGain(); fb.gain.value=.26;
    var dlf=actx.createBiquadFilter(); dlf.type='lowpass'; dlf.frequency.value=1800;
    master.connect(lp); lp.connect(actx.destination);
    lp.connect(dl); dl.connect(dlf); dlf.connect(fb); fb.connect(dl); dl.connect(actx.destination);
    return true;
  }
  function note(f,t,dur,vol,type){
    var o=actx.createOscillator(),g=actx.createGain();
    o.type=type||'triangle'; o.frequency.value=f;
    g.gain.setValueAtTime(0,t);
    g.gain.linearRampToValueAtTime(vol,t+.03);
    g.gain.exponentialRampToValueAtTime(.0008,t+dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t+dur+.05);
  }
  function schedule(){
    var beat=60/64, bar=beat*4;
    while(nextTime<actx.currentTime+.45){
      var chord=CH[Math.floor(step/8)%4], i=step%8;
      var t=nextTime, f=chord[PAT[i]];
      note(f,t,1.9,.11);
      note(f*2,t,1.1,.028,'sine');
      if(i===0){ note(chord[0]/2,t,bar*1.1,.10,'sine'); }
      if(i===4){ note(chord[2]/2,t,1.4,.055,'sine'); }
      nextTime+=beat/2; step++;
    }
  }
  function paint(){
    btns.forEach(function(b){
      b.classList.toggle('off',!playing); b.classList.toggle('on',playing);
      b.setAttribute('aria-pressed',playing?'true':'false');
      b.setAttribute('aria-label',playing?'اقفل الموسيقى':'تشغيل الموسيقى');
    });
  }
  function start(){
    if(!actx&&!init())return;
    if(actx.state==='suspended')actx.resume();
    playing=true; paint();
    master.gain.cancelScheduledValues(actx.currentTime);
    master.gain.setValueAtTime(master.gain.value,actx.currentTime);
    master.gain.linearRampToValueAtTime(.5,actx.currentTime+1.2);
    nextTime=actx.currentTime+.1; step=0;
    if(timer)clearInterval(timer);
    timer=setInterval(schedule,120);
  }
  function stop(){
    playing=false; paint();
    if(actx){master.gain.cancelScheduledValues(actx.currentTime);
      master.gain.setValueAtTime(master.gain.value,actx.currentTime);
      master.gain.linearRampToValueAtTime(0,actx.currentTime+.5);}
    if(timer){clearInterval(timer);timer=null}
  }
  btns.forEach(function(b){ b.addEventListener('click',function(){ if(playing){mutedByUser=true;stop()} else {mutedByUser=false;start()} }); });
  function auto(){
    if(playing||mutedByUser)return;
    document.removeEventListener('pointerdown',auto);
    document.removeEventListener('keydown',auto);
    start();
  }
  document.addEventListener('pointerdown',auto,{once:false});
  document.addEventListener('keydown',auto,{once:false});

  /* ---------- rsvp ---------- */
  var form=document.getElementById('f'),thanks=document.getElementById('th'),
      cntEl=document.getElementById('cnt'),sb=document.getElementById('sb');
  function countText(n){
    if(!n)return 'لسه محدش أكد';
    if(n===1)return 'شخص واحد أكد حضوره';
    if(n===2)return 'شخصين أكدوا حضورهم';
    if(n<=10)return n+' أشخاص أكدوا حضورهم';
    return n+' شخص أكدوا حضورهم';
  }
  fetch(API+'/count?slug='+SLUG,{cache:'no-store'}).then(function(r){return r.json()})
    .then(function(j){ if(j&&j.ok) cntEl.textContent=countText(j.count); }).catch(function(){ cntEl.textContent=''; });

  form.addEventListener('submit',function(e){
    e.preventDefault();
    var name=document.getElementById('nm').value.trim();
    if(name.length<2){ document.getElementById('nm').focus(); document.getElementById('nm').style.borderColor='#c9614f'; return; }
    var body={
      name:name,
      guests:parseInt(document.getElementById('gs').value,10)||1,
      attending:(form.querySelector('input[name=att]:checked')||{}).value||'yes',
      note:document.getElementById('nt').value.trim()
    };
    sb.disabled=true; sb.textContent='بيبعت...';
    fetch(API+'/rsvp?slug='+SLUG,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)})
      .then(function(r){return r.json()})
      .then(function(j){
        if(!j.ok)throw new Error(j.error||'fail');
        form.style.display='none'; thanks.classList.add('on');
        document.getElementById('thp').textContent=body.attending==='no'
          ? 'وحشتنا، وهنفتكرك في اليوم الكبير.'
          : 'مستنيينك نفرح بيك.';
        return fetch(API+'/count?slug='+SLUG,{cache:'no-store'});
      })
      .then(function(r){return r&&r.json()})
      .then(function(j){ if(j&&j.ok){cntEl.textContent=countText(j.count);cntEl.style.display='block'} })
      .catch(function(){
        sb.disabled=false; sb.textContent='ابعت التأكيد';
        toast('مش قادرين نبعت دلوقتي، جرّب تاني');
      });
  });
  document.getElementById('again').addEventListener('click',function(){
    form.reset(); thanks.classList.remove('on'); form.style.display='block';
    sb.disabled=false; sb.textContent='ابعت التأكيد';
    document.getElementById('nm').focus();
  });
})();
