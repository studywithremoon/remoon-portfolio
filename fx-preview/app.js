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
const dpr=Math.min(devicePixelRatio||1,low?1:1.75);R.setPixelRatio(dpr);R.setClearColor(0x04070c);
const sc=new T.Scene();sc.fog=new T.FogExp2(0x04070c,.045);
const cam=new T.PerspectiveCamera(55,1,.1,100);cam.position.set(0,0,7);
const U={t:{value:0},amp:{value:.35},mx:{value:0},my:{value:0},c1:{value:new T.Color(0x35e0b4)},c2:{value:new T.Color(0x4a7dff)},c3:{value:new T.Color(0xb45cff)},mixv:{value:0}};
const noise=`vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}vec4 perm(vec4 x){return mod289(((x*34.)+1.)*x);}
float sn(vec3 v){const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;i=mod289(i);vec4 p=perm(perm(perm(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);vec4 nm=1.79284291400159-.85373472095314*vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3));p0*=nm.x;p1*=nm.y;p2*=nm.z;p3*=nm.w;vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}`;
const blobMat=new T.ShaderMaterial({uniforms:U,vertexShader:`uniform float t,amp,mx;varying vec3 vN,vP,vO;
void main(){vec3 p=position;float w=sin(p.x*2.2+t*1.1)*sin(p.y*2.0+t*.8)*sin(p.z*2.4+t*.9);p+=normal*w*amp*.35;vO=p;vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(p,1.);vP=-mv.xyz;gl_Position=projectionMatrix*mv;}`,
fragmentShader:`uniform vec3 c1,c2,c3;uniform float t,mixv;varying vec3 vN,vP,vO;
vec3 pal(float x){return .5+.5*cos(6.28318*(x+vec3(0.,.33,.67)));}
void main(){vec3 n=normalize(vN),v=normalize(vP);float nv=max(dot(n,v),0.);float f=pow(1.-nv,2.2);
float film=nv*1.6+vO.y*.35+sin(vO.x*3.+t*.7)*.15+t*.05;vec3 irid=pal(film);
vec3 L=normalize(vec3(.5,.9,.6));float diff=max(dot(n,L),0.);float spec=pow(max(dot(reflect(-L,n),v),0.),48.);
float stripe=smoothstep(.45,.5,abs(sin(vO.y*5.+vO.x*3.-t*1.4)));
vec3 base=mix(vec3(.02,.04,.07),mix(c1,c2,.5),.25);
vec3 col=base+irid*(.25+.55*f)+mix(c1,c3,mixv)*f*.9+vec3(spec)*1.1+stripe*.08;
gl_FragColor=vec4(col,1.);}`});
const blob=new T.Mesh(new T.TorusKnotGeometry(1.05,.36,low?180:360,low?28:56,2,3),blobMat);sc.add(blob);
/* orbiting glass shards */
const shards=[];const sg=new T.OctahedronGeometry(.16,0);
for(let i=0;i<(low?10:22);i++){const m=new T.Mesh(sg,new T.MeshBasicMaterial({color:i%3?0x35e0b4:0xb45cff,wireframe:i%2==0,transparent:true,opacity:.75}));m.userData={r:2+Math.random()*1.6,a:Math.random()*6.28,sp:(.2+Math.random()*.5)*(i%2?1:-1),y:(Math.random()-.5)*2.4,s:.6+Math.random()*1.4};sc.add(m);shards.push(m)}
/* wire shell */
const wire=new T.Mesh(new T.IcosahedronGeometry(2.1,1),new T.MeshBasicMaterial({color:0x4a7dff,wireframe:true,transparent:true,opacity:.14}));sc.add(wire);
/* rings */
const rings=[];for(let i=0;i<(low?2:3);i++){const r=new T.Mesh(new T.TorusGeometry(2.7+i*.55,.012,8,low?90:200),new T.MeshBasicMaterial({color:i%2?0xb45cff:0x35e0b4,transparent:true,opacity:.55}));r.rotation.set(1+i*.6,i*.9,0);sc.add(r);rings.push(r)}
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
const place=[[0,0,0,1],[-1.6,.2,0,.8],[1.7,-.4,-1,.7],[-1.2,.1,0,.9],[0,0,1,1.05]]; // x,y,z,scale per section (RTL: text on right, object left)
function resize(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
resize();addEventListener('resize',resize);
const onp=e=>{const p=e.touches?e.touches[0]:e;tx=(p.clientX/innerWidth-.5)*2;ty=(p.clientY/innerHeight-.5)*2};
addEventListener('pointermove',onp);addEventListener('touchmove',onp,{passive:true});
let orient=false;addEventListener('deviceorientation',e=>{if(e.gamma==null)return;orient=true;tx=Math.max(-1,Math.min(1,e.gamma/30));ty=Math.max(-1,Math.min(1,(e.beta-45)/30))});
document.addEventListener('visibilitychange',()=>{vis=!document.hidden;if(vis){last=performance.now();requestAnimationFrame(loop)}});
const col=new T.Color(),lerpc=(u,hex,k)=>{col.set(hex);u.value.lerp(col,k)};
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
 blob.rotation.y=t*.3+px*1.1+sp*.9;blob.rotation.x=t*.12+py*.6;blob.rotation.z=Math.sin(t*.3)*.2+vel*.004;
 wire.position.copy(blob.position);wire.scale.copy(blob.scale);wire.rotation.y=-t*.1+px*.4;wire.rotation.x=t*.07;
 shards.forEach(m=>{const d=m.userData;d.a+=dt*d.sp*(1+Math.abs(vel)*.05);m.position.set(blob.position.x+Math.cos(d.a)*d.r*blob.scale.x,blob.position.y+d.y*blob.scale.x+Math.sin(t+d.a*3)*.15,blob.position.z+Math.sin(d.a)*d.r*blob.scale.x);m.rotation.x+=dt*d.s;m.rotation.y+=dt*d.s*.8;m.scale.setScalar(blob.scale.x)});
 rings.forEach((r,n)=>{r.position.copy(blob.position);r.scale.copy(blob.scale);r.rotation.z+=dt*(.25+n*.15)*(n%2?-1:1);r.rotation.x+=dt*.05+vel*.0005});
 U.amp.value=.5+Math.min(1,Math.abs(vel)*.02)+Math.abs(px)*.3;U.mx.value=px;U.my.value=py;
 const pa=pals[i];lerpc(U.c1,pa[0],.05);lerpc(U.c2,pa[1],.05);U.mixv.value+=(pa[2]-U.mixv.value)*.05;
 pts.rotation.y=t*.02+px*.12;pts.position.y=sp*3.2+py*-.3; // parallax: particles drift slower than scroll
 cam.position.x=px*.35;cam.position.y=-py*.25-sp*.15;cam.position.z=7-Math.min(1,Math.abs(vel)*.02)*.6;cam.lookAt(0,-sp*.1,0);
 R.render(sc,cam);
}
requestAnimationFrame(t=>{last=t;loop(t)});
} else {document.getElementById('mode').textContent='بدون 3D'}
