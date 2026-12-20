/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam. All rights reserved. · Original work: https://remoon.is-a.dev/ */

const P=[{"url": "https://remoon.is-a.dev/d-latoya/", "kind": "site", "img": "/img/card-latoya.webp", "title": "Latoya Store", "desc": "Fashion-store demo in Minya: a gallery, a clear WhatsApp order button and one fast mobile-first page."}, {"url": "https://remoon.is-a.dev/d-nada/", "kind": "site", "img": "/img/card-nada.webp", "title": "Nada Elmahalwy Salon", "desc": "Beauty-salon demo in Cairo: services, sample packages, gallery, before-and-after, and a booking form that opens WhatsApp."}, {"url": "https://remoon.is-a.dev/ra-k7f3q9/en/", "kind": "site", "img": "/img/card-todayskill3.webp", "title": "Today Skill", "desc": "Learning platform: 13 free data courses and 113 short lessons taught in Egyptian Arabic, with exercises and exams."}, {"url": "https://remoon.is-a.dev/codewithremoon/", "kind": "site", "img": "/img/pf/cwr.webp", "title": "CodeWithRemoon", "desc": "A full programming course in Arabic: 16 units and 50 lessons, free with no signup, with interactive lessons and quizzes."}, {"url": "https://giftree.pages.dev/", "kind": "site", "img": "/img/pf/giftree.webp", "title": "Wishing Tree", "desc": "A wish-tree site: friends write notes and hang decorations on the tree, and everyone sees them in one place."}, {"url": "https://remoon.is-a.dev/rafeeq/", "kind": "site", "img": "/img/pf/rafeeq.webp", "title": "Rafeeq", "desc": "A study app: it summarises the material, then turns it into flashcards and questions you can test yourself with."}, {"url": "https://remoon.is-a.dev/d-1d1a6a/", "kind": "live", "img": "/img/pf/delivery.webp", "title": "Fast Delivery", "desc": "A live delivery site: the service explained, an order page, and ordering straight through WhatsApp."}, {"url": "https://remoon.is-a.dev/demo-cafe/", "kind": "live", "img": "/img/pf/cafe.webp", "title": "Café site", "desc": "Menu, prices and the branch location."}, {"url": "https://remoon.is-a.dev/demo-restaurant/", "kind": "live", "img": "/img/pf/restaurant.webp", "title": "Restaurant site", "desc": "Menu, photos and direct orders on WhatsApp."}, {"url": "https://remoon.is-a.dev/demo-pharmacy/", "kind": "live", "img": "/img/pf/pharmacy.webp", "title": "Pharmacy site", "desc": "Services, products and quick ordering."}, {"url": "https://remoon.is-a.dev/demo-dental/", "kind": "live", "img": "/img/pf/dental.webp", "title": "Dental clinic site", "desc": "Services, prices and online booking for a checkup."}, {"url": "https://remoon.is-a.dev/demo-realestate/", "kind": "live", "img": "/img/pf/realestate.webp", "title": "Real estate site", "desc": "Listed units and a scheduled viewing."}, {"url": "https://remoon.is-a.dev/demo-accessories/", "kind": "live", "img": "/img/pf/accessories.webp", "title": "Accessories store", "desc": "Products, a cart and orders on WhatsApp."}, {"url": "https://najmet.pages.dev/", "kind": "site", "img": "/img/pf/najmet.webp", "title": "Najmet Al-Milad", "desc": "An Arabic Bible reading app with a plan for the Advent fast, and a star that lights up every day you finish."}, {"url": "https://zaki-ten-zeta.vercel.app/", "kind": "site", "img": "/img/pf/zeki.webp", "title": "Zeki", "desc": "A personal assistant that installs on your phone: chat in Egyptian Arabic, reminders and notes that work with no connection."}];
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile=matchMedia('(max-width:820px)').matches;

/* ---------- UI (runs immediately, no dependency on three) ---------- */
document.querySelectorAll('.split').forEach(function(el){
  var txt=el.textContent.trim(); el.textContent='';
  var words=txt.split(/\s+/), k=0;
  words.forEach(function(word,wi){
    var w=document.createElement('i');
    w.style.cssText='font-style:normal;display:inline-block;white-space:nowrap';
    [].forEach.call(word,function(ch){
      var sp=document.createElement('span'); sp.textContent=ch;
      sp.style.transitionDelay=(k++*22)+'ms'; w.appendChild(sp);
    });
    el.appendChild(w);
    if(wi<words.length-1){ el.appendChild(document.createTextNode(' ')); k++; }
  });
});
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.2});
  document.querySelectorAll('.split,.wrow').forEach(function(el){io.observe(el)});
  var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target;io2.unobserve(el);
    var to=+el.dataset.to,sfx=el.dataset.suffix||'',st=performance.now();
    if(rm){el.textContent=to+sfx;return}
    (function step(t){var p=Math.min(1,(t-st)/1300),v=Math.round(to*(1-Math.pow(1-p,3)));el.textContent=v+sfx;if(p<1)requestAnimationFrame(step)})(st);
  })},{threshold:.4});
  document.querySelectorAll('.stat .v').forEach(function(el){io2.observe(el)});
}else{document.querySelectorAll('.split,.wrow').forEach(function(el){el.classList.add('on')})}

/* marquee speed follows scroll velocity */
var mq=document.getElementById('mq'),mx=0,lastY=scrollY,vel=0,mqHalf=0;
function marquee(){
  if(!mq) return;
  vel*=0.92; mx-=(0.55+Math.min(6,Math.abs(vel)*0.12));
  if(mqHalf&&-mx>=mqHalf) mx+=mqHalf;
  mq.style.transform='translate3d('+mx+'px,0,0)';
}

/* magnetic buttons + cursor */
var cur=document.getElementById('cur'),cx=0,cy=0,mtx=0,mty=0,mxN=0,myN=0,curOn=false;
if(!rm&&matchMedia('(hover:hover)').matches){
  addEventListener('mousemove',function(e){mtx=e.clientX;mty=e.clientY;mxN=e.clientX/innerWidth;myN=e.clientY/innerHeight;if(!curOn){curOn=true;cur.style.opacity='1'}},{passive:true});
  document.querySelectorAll('a,.svc .item').forEach(function(el){
    el.addEventListener('mouseenter',function(){cur.classList.add('big')});
    el.addEventListener('mouseleave',function(){cur.classList.remove('big')});
  });
  document.querySelectorAll('.mag').forEach(function(el){
    el.addEventListener('mousemove',function(e){
      var r=el.getBoundingClientRect();
      el.style.transform='translate('+((e.clientX-(r.left+r.width/2))*.22).toFixed(1)+'px,'+((e.clientY-(r.top+r.height/2))*.32).toFixed(1)+'px)';
    },{passive:true});
    el.addEventListener('mouseleave',function(){el.style.transform=''},{passive:true});
  });
}

/* work overlay copy */
var wttl=document.getElementById('wttl'),wdesc=document.getElementById('wdesc'),wlink=document.getElementById('wlink'),
    wcount=document.getElementById('wcount'),wbar=document.getElementById('wbar'),
    heroWrap=document.getElementById('heroWrap'),workWrap=document.getElementById('workWrap');
var activeIdx=-1;
function setActive(i){
  if(i===activeIdx) return; activeIdx=i;
  var p=P[i]; if(!p) return;
  wttl.textContent=p.title; wdesc.textContent=p.desc; wlink.href=p.url;
  wcount.textContent=String(i+1).padStart(2,'0')+' / '+String(P.length).padStart(2,'0');
}
setActive(0);
var geo={hTop:0,hH:1,wTop:0,wH:1},lastPct=-1;
function geoMeasure(){
  try{
    var sy=window.scrollY||0;
    geo.hTop=heroWrap.getBoundingClientRect().top+sy; geo.hH=heroWrap.offsetHeight||1;
    geo.wTop=workWrap.getBoundingClientRect().top+sy; geo.wH=workWrap.offsetHeight||1;
    if(mq) mqHalf=mq.scrollWidth/2;
  }catch(e){}
}
geoMeasure();
addEventListener('load',function(){geoMeasure();setTimeout(geoMeasure,700);},{passive:true});
addEventListener('resize',geoMeasure,{passive:true});
function heroP(){
  var t=-(geo.hTop-(window.scrollY||0));
  return Math.min(1,Math.max(0,t/Math.max(1,geo.hH-innerHeight)));
}
function workP(){
  var t=-(geo.wTop-(window.scrollY||0));
  return Math.min(1,Math.max(0,t/Math.max(1,geo.wH-innerHeight)));
}
function uiLoop(){
  requestAnimationFrame(uiLoop);
  if(document.hidden) return;
  marquee();
  if(curOn){cx+=(mtx-cx)*.2;cy+=(mty-cy)*.2;cur.style.transform='translate('+cx+'px,'+cy+'px) translate(-50%,-50%)';}
  if(mobile) return;
  var wTop=geo.wTop-(window.scrollY||0);
  if(wTop>innerHeight||wTop+geo.wH<0) return;
  var wp=workP(), pct=wp*100;
  if(Math.abs(pct-lastPct)>0.4){ wbar.style.width=pct.toFixed(2)+'%'; lastPct=pct; }
  var i=Math.round(wp*(P.length-1)); if(i!==activeIdx) setActive(i);
}
requestAnimationFrame(uiLoop);
lastY=scrollY;

/* mobile snap strip counter */
(function(){
  var st=document.getElementById('wlist'), mc=document.getElementById('mcount');
  if(!st||!mc) return;
  st.addEventListener('scroll',function(){
    var w=(st.children[0]&&st.children[0].offsetWidth)||1;
    var n=Math.min(P.length,Math.round(Math.abs(st.scrollLeft)/(w+12))+1);
    mc.textContent=String(n).padStart(2,'0')+' / '+String(P.length).padStart(2,'0');
  },{passive:true});
})();

/* ---------- 3D: lazy loaded after first paint ---------- */
var started=false, dead=false, force=location.search.indexOf('force3d')>=0;
function boot(){ if(started||dead||rm) return; if(mobile&&!force){var g=document.getElementById('gl'); if(g) g.style.display='none'; return;} started=true;
  import('./vendor/three.module.min.js').then(function(T){ init(T); }).catch(function(){ dead=true; });
}
function bootLater(){ if(window.requestIdleCallback) window.requestIdleCallback(boot,{timeout:1800}); else setTimeout(boot,600); }
if(document.readyState==='complete') bootLater();
else addEventListener('load',bootLater);

function init(T){
  var cv=document.getElementById('gl');
  var renderer;
  try{
    renderer=new T.WebGLRenderer({canvas:cv,antialias:!mobile,alpha:true,powerPreference:'high-performance'});
  }catch(e){ dead=true; return; }
  var resHero=Math.min(devicePixelRatio||1,mobile?0.85:0.7), resCards=Math.min(devicePixelRatio||1,mobile?1:1.25), resNow=resCards;
  renderer.setPixelRatio(resNow);
  renderer.setClearAlpha(0);
  renderer.outputColorSpace=T.SRGBColorSpace;

  /* env map: procedural studio, no external file */
  function envTexture(){
    var c=document.createElement('canvas'); c.width=1024; c.height=512;
    var x=c.getContext('2d');
    var g=x.createLinearGradient(0,0,0,512);
    g.addColorStop(0,'#453726'); g.addColorStop(.42,'#7d6440'); g.addColorStop(.55,'#1c140c'); g.addColorStop(1,'#0a0705');
    x.fillStyle=g; x.fillRect(0,0,1024,512);
    function blob(px,py,r,col){
      var rg=x.createRadialGradient(px,py,0,px,py,r);
      rg.addColorStop(0,col); rg.addColorStop(1,'rgba(0,0,0,0)');
      x.fillStyle=rg; x.fillRect(px-r,py-r,r*2,r*2);
    }
    blob(760,110,190,'rgba(255,250,238,1)');
    blob(300,80,150,'rgba(255,244,214,1)');
    blob(980,300,200,'rgba(232,201,143,.85)');
    blob(120,360,140,'rgba(120,96,58,.55)');
    var bg=x.createLinearGradient(0,110,0,290);
    bg.addColorStop(0,'rgba(255,248,230,0)'); bg.addColorStop(.42,'rgba(255,250,238,.92)'); bg.addColorStop(.62,'rgba(255,236,198,.55)'); bg.addColorStop(1,'rgba(255,248,230,0)');
    x.fillStyle=bg; x.fillRect(0,90,1024,220);
    blob(512,215,330,'rgba(255,246,226,.35)');
    var t=new T.CanvasTexture(c);
    t.mapping=T.EquirectangularReflectionMapping;
    t.colorSpace=T.SRGBColorSpace;
    return t;
  }
  var pmrem=null, env=null;
  function buildEnv(){
    if(env) return env;
    pmrem=pmrem||new T.PMREMGenerator(renderer);
    env=pmrem.fromEquirectangular(envTexture()).texture;
    return env;
  }

  /* hero scene: liquid gold light field (fragment shader, no geometry) */
  var s1=new T.Scene();
  var cam1=new T.OrthographicCamera(-1,1,1,-1,0,1);
  var OCT=mobile?3:5;
  var uni={uT:{value:0},uM:{value:new T.Vector2(0,0)},uS:{value:0},uR:{value:new T.Vector2(1,1)},uP:{value:mobile?.95:1}};
  var smat=new T.ShaderMaterial({
    uniforms:uni,transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending,
    vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}',
    fragmentShader:[
      'precision highp float;',
      'varying vec2 vUv;',
      'uniform float uT,uS,uP;uniform vec2 uM,uR;',
      'float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
      'float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);',
      'float a=h21(i),b=h21(i+vec2(1.0,0.0)),c=h21(i+vec2(0.0,1.0)),d=h21(i+vec2(1.0,1.0));',
      'return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}',
      'float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<'+OCT+';i++){v+=a*nz(p);p*=2.03;a*=0.5;}return v;}',
      'void main(){',
      'vec2 p=(vUv-0.5)*vec2(uR.x/max(uR.y,1.0),1.0);',
      'float t=uT*0.036;',
      'p+=uM*0.18;',
      'p.y+=uS*0.55;',
      'float w=fbm(p*1.3+vec2(t*0.8,-t*0.55));',
      'float g=fbm(p*2.05+vec2(w*1.15,-t*1.1));',
      'float m=smoothstep(0.38,0.92,w*0.62+g*0.58);',
      'float m2=smoothstep(0.52,1.0,fbm(p*3.1-vec2(t*1.3,t*0.45)));',
      'vec3 gold=vec3(0.86,0.67,0.31);',
      'vec3 warm=vec3(0.96,0.88,0.70);',
      'vec3 col=mix(gold,warm,pow(g,1.7));',
      'float vig=smoothstep(1.18,0.10,length(p*vec2(0.82,1.0)));',
      'float a=(m*0.60+m2*0.16)*vig*uP;'
      ,'a=min(a,0.40);',
      'a*=1.0-uS*0.30;','a*=mix(0.28,1.0,smoothstep(0.0,0.62,vUv.y));',
      'gl_FragColor=vec4(col*a,clamp(a,0.0,1.0));',
      '}'
    ].join('\n')
  });
  var quad=new T.Mesh(new T.PlaneGeometry(2,2),smat);
  quad.frustumCulled=false; s1.add(quad);

  /* work scene: 3D coverflow, built only when the work section gets close */
  var CW=2.4, CH=1.5, R=3.4, STEP=0.52, LX=1, CY=0;
  var s2=null, cam2=null, cards=[], built=false;
  function buildCards(){
    if(built) return; built=true;
    s2=new T.Scene(); s2.environment=buildEnv();
    cam2=new T.PerspectiveCamera(38,1,.1,100); cam2.position.set(0,0,6); cam2.lookAt(0,0,0);
    var loader=new T.TextureLoader();
    cards=P.map(function(p,i){
      var g=new T.Group();
      var frame=new T.Mesh(new T.PlaneGeometry(CW+.05,CH+.05),
        new T.MeshStandardMaterial({color:0x0e0c0a,metalness:.95,roughness:.3,envMapIntensity:.9}));
      g.add(frame);
      var mat=new T.MeshBasicMaterial({color:0xffffff});
      var img=new T.Mesh(new T.PlaneGeometry(CW,CH),mat);
      img.position.z=.012; g.add(img);
      loader.load(p.img,function(t){t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;mat.map=t;mat.needsUpdate=true;});
      s2.add(g);
      return g;
    });
    size();
  }

  var vw=0,vh=0;
  function size(){
    if(mobile){ vw=cv.clientWidth||innerWidth; vh=cv.clientHeight||innerHeight; }
    else { vw=innerWidth; vh=innerHeight; }
    renderer.setPixelRatio(resNow);
    renderer.setSize(vw,vh,false);
    uni.uR.value.set(vw,vh);
    if(cam2){
      cam2.aspect=vw/vh; cam2.updateProjectionMatrix();
      var halfTan=Math.tan(cam2.fov*Math.PI/360);
      var fill=mobile?0.9:0.5;
      cam2.position.z=(CW/(fill*2))/(halfTan*cam2.aspect);
      cam2.position.z=Math.max(3.2,Math.min(14,cam2.position.z));
    }
    R=mobile?2.9:3.4; STEP=mobile?0.66:0.5; LX=mobile?0.42:1; CY=mobile?1.15:0;
  }
  size(); addEventListener('resize',size,{passive:true});

  var frames=0, t0=performance.now(), on=false, dead3d=false, lastIdx=-1, sx=0, sy=0, dN=0;
  function fail(){
    dead3d=true; dead=true;
    try{ renderer.dispose(); }catch(e){}
    cv.style.display='none';
        try{var _wu=document.querySelector('.wui');if(_wu)_wu.style.display='none';}catch(e){}
    document.body.classList.remove('has3d');
  }
  function draw(now){
    if(dead3d) return;
    requestAnimationFrame(draw);
    if(document.hidden) return;
    if(mobile && (dN++%2)) return;
    var t=now/1000, sy=window.scrollY||0, wTopV=geo.wTop-sy;
    var hp=mobile?0:heroP(), wp=mobile?0:workP();
    var heroIn=(geo.hTop+geo.hH-sy)>0;
    var workIn=(geo.wTop+geo.wH-sy)>0 && wTopV<vh;
    if(heroIn){
      sx+=(mxN-.5-sx)*.045; sy+=(myN-.5-sy)*.045;
      uni.uT.value=t;
      uni.uM.value.set(sx*1.25,sy*.9);
      uni.uS.value=Math.min(1,Math.max(0,(sy-geo.hTop)/Math.max(1,innerHeight)));
      if(resNow!==resHero){resNow=resHero;renderer.setPixelRatio(resNow);renderer.setSize(vw,vh,false);}
      renderer.render(s1,cam1);
      if(!on){on=true;cv.classList.add('on');document.body.classList.add('has3d');}
    } else if(workIn && !mobile){
      buildCards();
      var raw=wp*(P.length-1), ri=Math.round(raw), df=raw-ri;
      var idx=ri+Math.sign(df)*Math.pow(Math.abs(df),2.4);
      for(var i=0;i<cards.length;i++){
        var a=(i-idx)*STEP, g=cards[i];
        var vis=Math.abs(a)<1.9;
        g.visible=vis;
        if(!vis) continue;
        g.position.set(Math.sin(a)*R*LX, CY+Math.sin(a)*0.18, Math.cos(a)*R-R);
        g.rotation.y=-a*0.85;
        g.rotation.z=-a*0.045;
        var sc=1-Math.min(.22,Math.abs(a)*.14);
        g.scale.setScalar(sc);
      }
      cam2.position.y=mobile?-1.05:-.12; cam2.lookAt(0,0,0);
      if(resNow!==resCards){resNow=resCards;renderer.setPixelRatio(resNow);renderer.setSize(vw,vh,false);}
      renderer.render(s2,cam2);
      if(!on){on=true;cv.classList.add('on');document.body.classList.add('has3d');}
    } else if(on){
      on=false; cv.classList.remove('on');
    }
    frames++;
    if(frames===45){
      var fps=70000/(performance.now()-t0)*(mobile?2:1);
      if(!force && fps<(mobile?40:30)) fail();
    }
  }
  requestAnimationFrame(draw);

  /* click the active card on the canvas */
  cv.addEventListener('click',function(){
    if(mobile) return;
    var i=Math.round(workP()*(P.length-1)); var p=P[i];
    if(p && workWrap.getBoundingClientRect().top<=0) window.open(p.url,'_blank','noopener');
  });
}
