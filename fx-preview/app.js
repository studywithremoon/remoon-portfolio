/* © 2026 Remoon Esam. All rights reserved. */
import * as T from './three.module.min.js';
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const low=rm||(navigator.hardwareConcurrency||4)<=4||(navigator.deviceMemory&&navigator.deviceMemory<=3)||(navigator.connection&&navigator.connection.saveData);
document.getElementById('mode').textContent=low?'نسخة خفيفة':'نسخة كاملة';
/* headline: split by words (Arabic letters must stay joined) */
const h=document.getElementById('h');
(function(n){[...n.childNodes].forEach(c=>{if(c.nodeType==3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t.trim()){f.appendChild(document.createTextNode(t));return}const s=document.createElement('span');s.className='w';s.textContent=t;f.appendChild(s)});c.replaceWith(f)}else if(c.tagName=='EM'){const t=c.textContent;c.textContent='';const s=document.createElement('span');s.className='w';s.textContent=t;c.appendChild(s)}})})(h);
h.querySelectorAll('.w').forEach((w,i)=>w.style.transitionDelay=i*.13+'s');
requestAnimationFrame(()=>requestAnimationFrame(()=>h.classList.add('go')));
/* reveal + counters */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');e.target.querySelectorAll&&e.target.querySelectorAll('[data-n]').forEach(b=>{const n=+b.dataset.n,s=performance.now();(function u(t){const p=Math.min(1,(t-s)/1400);b.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(u)})(s)});io.unobserve(e.target)}),{threshold:.25});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
/* card tilt */
const tilt=(el,x,y)=>{el.style.transform=`rotateY(${x*14}deg) rotateX(${-y*14}deg) translateZ(10px)`};
document.querySelectorAll('[data-t]').forEach(el=>{
 const mv=e=>{const r=el.getBoundingClientRect(),p=e.touches?e.touches[0]:e;tilt(el,(p.clientX-r.left)/r.width-.5,(p.clientY-r.top)/r.height-.5)};
 const rs=()=>{el.style.transform=''};
 el.addEventListener('pointermove',mv);el.addEventListener('pointerleave',rs);el.addEventListener('pointerup',rs);el.addEventListener('pointercancel',rs)});
/* ---------- WebGL ---------- */
const cv=document.getElementById('gl');
let R;try{R=new T.WebGLRenderer({canvas:cv,antialias:!low,alpha:false,powerPreference:'high-performance'})}catch(e){R=null}
if(R){
const dpr=Math.min(devicePixelRatio||1,low?1:1.75);R.setPixelRatio(dpr);R.setClearColor(0x04070c);R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.outputColorSpace=T.SRGBColorSpace;
const sc=new T.Scene();sc.fog=new T.FogExp2(0x04070c,.045);
const cam=new T.PerspectiveCamera(55,1,.1,100);cam.position.set(0,0,7);
const U={t:{value:0}};
/* procedural studio environment (no image files): gradient dome + softboxes -> PMREM for real reflections */
const envS=new T.Scene();
const dome=new T.Mesh(new T.SphereGeometry(50,32,16),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;void main(){float y=normalize(p).y;vec3 c=mix(vec3(.01,.015,.03),vec3(.05,.09,.16),smoothstep(-.6,.9,y));gl_FragColor=vec4(c,1.);}'}));envS.add(dome);
const box=(w,h,col,i,pos)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(col).multiplyScalar(i),side:T.DoubleSide}));m.position.set(...pos);m.lookAt(0,0,0);envS.add(m)};
box(26,10,0xffffff,5,[0,22,10]);box(8,30,0x35e0b4,4,[-26,2,6]);box(8,30,0x7a5cff,4,[26,0,-4]);box(30,5,0x4a7dff,3,[0,-18,12]);box(14,14,0xffd9b0,2.5,[14,12,-24]);
const pm0=new T.PMREMGenerator(R);const envTex=pm0.fromScene(envS,.02).texture;sc.environment=envTex;pm0.dispose();
sc.environmentIntensity=1.0;
const key=new T.DirectionalLight(0xffffff,1.6);key.position.set(3,5,6);sc.add(key);
const rim1=new T.PointLight(0x35e0b4,60,18);rim1.position.set(-5,1,3);sc.add(rim1);
const rim2=new T.PointLight(0x8a5cff,60,18);rim2.position.set(5,-2,2);sc.add(rim2);
const blobMat=new T.MeshPhysicalMaterial({color:0x10151c,metalness:1,roughness:.16,clearcoat:1,clearcoatRoughness:.04,iridescence:1,iridescenceIOR:1.7,iridescenceThicknessRange:[250,800],envMapIntensity:1.35});
const blob=new T.Mesh(new T.TorusKnotGeometry(1.05,.34,low?200:420,low?32:64,2,3),blobMat);sc.add(blob);
/* smooth metal rings on gimbals + polished beads */
const ringMat=new T.MeshPhysicalMaterial({color:0x1a2028,metalness:1,roughness:.12,clearcoat:1,envMapIntensity:1.5});
const rings=[];for(let i=0;i<3;i++){const g=new T.Group();const m=new T.Mesh(new T.TorusGeometry(2.55+i*.5,.028+i*.006,24,low?120:260),ringMat);g.add(m);g.rotation.set(Math.PI/2+i*.5,i*.7,i*1.1);g.userData={w:[.22,-.17,.12][i],w2:[.05,.07,-.04][i]};sc.add(g);rings.push(g)}
const beadMat=new T.MeshPhysicalMaterial({color:0xffffff,metalness:1,roughness:.06,clearcoat:1,envMapIntensity:1.8});
const shards=[];for(let i=0;i<(low?5:9);i++){const m=new T.Mesh(new T.SphereGeometry(.07+Math.random()*.07,low?16:32,low?12:24),beadMat);m.userData={r:2.3+Math.random()*1.4,a:Math.random()*6.283,sp:(.12+Math.random()*.18)*(i%2?1:-1),tilt:(Math.random()-.5)*1.2,ph:Math.random()*6};sc.add(m);shards.push(m)}
const wire={position:new T.Vector3(),scale:new T.Vector3(1,1,1),rotation:{}};
/* particles with depth parallax */
const N=low?700:2600,pg=new T.BufferGeometry(),pp=new Float32Array(N*3),ps=new Float32Array(N);
for(let i=0;i<N;i++){const r=4+Math.random()*26,a=Math.random()*6.283,y=(Math.random()-.5)*60;pp[i*3]=Math.cos(a)*r;pp[i*3+1]=y;pp[i*3+2]=Math.sin(a)*r-8;ps[i]=Math.random()}
pg.setAttribute('position',new T.BufferAttribute(pp,3));pg.setAttribute('s',new T.BufferAttribute(ps,1));
const pm=new T.ShaderMaterial({uniforms:{t:U.t,k:{value:dpr}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`uniform float t,k;attribute float s;varying float a;void main(){vec3 p=position;p.y+=sin(t*.3+s*20.)*.4;p.x+=cos(t*.2+s*30.)*.4;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=(1.2+s*2.6)*k*(14./-mv.z);a=.25+s*.6;gl_Position=projectionMatrix*mv;}`,fragmentShader:`varying float a;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(.55,.9,1.,a*(1.-d*2.));}`});
const pts=new T.Points(pg,pm);sc.add(pts);
/* state */
const pals=[[0x35e0b4,0x4a7dff,0],[0x4a7dff,0xb45cff,.5],[0xb45cff,0xff5ca8,.2],[0x35e0b4,0xffb84a,.1],[0x4a7dff,0x35e0b4,0]];
const secs=[...document.querySelectorAll('[data-s]')];
let tx=0,ty=0,px=0,py=0,sp=0,sTarget=0,last=0,vis=true;
const place=[[0,0,0,1],[-1.6,.2,0,.8],[1.7,-.4,-1,.7],[0,0,1,1.05]]; // x,y,z,scale per section (RTL: text on right, object left)
function resize(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
resize();addEventListener('resize',resize);
const onp=e=>{const p=e.touches?e.touches[0]:e;tx=(p.clientX/innerWidth-.5)*2;ty=(p.clientY/innerHeight-.5)*2};
addEventListener('pointermove',onp);addEventListener('touchmove',onp,{passive:true});
let orient=false;addEventListener('deviceorientation',e=>{if(e.gamma==null)return;orient=true;tx=Math.max(-1,Math.min(1,e.gamma/30));ty=Math.max(-1,Math.min(1,(e.beta-45)/30))});
document.addEventListener('visibilitychange',()=>{vis=!document.hidden;if(vis){last=performance.now();requestAnimationFrame(loop)}});
const col=new T.Color(),lerpc=(c,hex,k)=>{col.set(hex);c.lerp(col,k)};
let lastY=scrollY,vel=0;
function loop(now){
 if(!vis)return;requestAnimationFrame(loop);
 const dt=Math.min(.05,(now-last)/1000||.016);last=now;
 const t=now/1000;U.t.value=t;
 const y=scrollY,maxY=Math.max(1,document.documentElement.scrollHeight-innerHeight);
 vel+=((y-lastY)-vel)*.15;lastY=y;
 sTarget=y/innerHeight;sp+=(sTarget-sp)*Math.min(1,dt*6);
 const i=Math.max(0,Math.min(secs.length-1,Math.floor(sp+.5))),f=Math.max(0,Math.min(1,sp-Math.floor(sp)));
 const a=place[Math.min(place.length-1,Math.floor(sp))]||place[0],b=place[Math.min(place.length-1,Math.floor(sp)+1)]||a;
 const k=f*f*(3-2*f);
 const X=a[0]+(b[0]-a[0])*k,Y=a[1]+(b[1]-a[1])*k,Z=a[2]+(b[2]-a[2])*k,S=a[3]+(b[3]-a[3])*k;
 px+=(tx-px)*Math.min(1,dt*4);py+=(ty-py)*Math.min(1,dt*4);
 const ph=innerWidth<600;blob.position.set(ph?X*.25:X,ph?2.05+Y*.2:Y,Z);blob.scale.setScalar(S*(ph?.55:1));
 blob.rotation.y=t*.22+px*.8+sp*.7;blob.rotation.x=t*.09+py*.45;blob.rotation.z=Math.sin(t*.25)*.18;
 const wob=1+Math.sin(t*.7)*.015;
 shards.forEach(m=>{const d=m.userData;d.a+=dt*d.sp*(1+Math.min(2,Math.abs(vel)*.04));const r=d.r*blob.scale.x;m.position.set(blob.position.x+Math.cos(d.a)*r,blob.position.y+Math.sin(d.a)*r*d.tilt+Math.sin(t*.6+d.ph)*.08,blob.position.z+Math.sin(d.a)*r*.8)});
 rings.forEach((g,n)=>{g.position.copy(blob.position);g.scale.setScalar(blob.scale.x*wob);g.rotation.z+=dt*g.userData.w;g.rotation.x+=dt*g.userData.w2+vel*.00025*dt*60;g.rotation.y+=dt*g.userData.w2*.6});
 const pa=pals[i];lerpc(rim1.color,pa[0],.04);lerpc(rim2.color,pa[1],.04);
 key.position.set(3+px*2,5-py*1.5,6);
 pts.rotation.y=t*.02+px*.12;pts.position.y=sp*3.2+py*-.3; // parallax: particles drift slower than scroll
 cam.position.x=px*.35;cam.position.y=-py*.25-sp*.15;cam.position.z=7-Math.min(1,Math.abs(vel)*.02)*.6;cam.lookAt(0,-sp*.1,0);
 R.render(sc,cam);
}
requestAnimationFrame(t=>{last=t;loop(t)});
} else {document.getElementById('mode').textContent='بدون 3D'}
