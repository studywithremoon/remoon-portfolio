/* © 2026 Remoon Esam. All rights reserved. */
import * as T from './three.module.min.js';
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const low=rm||(navigator.hardwareConcurrency||4)<=4||(navigator.deviceMemory&&navigator.deviceMemory<=3)||(navigator.connection&&navigator.connection.saveData);
/* cards: staggered reveal + 3D tilt */
const cards=[...document.querySelectorAll('.wg a')];
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=cards.indexOf(e.target)%2;e.target.style.animationDelay=(i*.12)+'s';e.target.classList.add('fxin');cio.unobserve(e.target)}}),{threshold:.1});
cards.forEach(c=>cio.observe(c));
if(!rm)cards.forEach(el=>{
 const mv=e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.classList.add('tilting');el.style.transform=`perspective(800px) rotateY(${x*-9}deg) rotateX(${y*9}deg) translateZ(6px)`};
 const rs=()=>{el.classList.remove('tilting');el.style.transform=''};
 el.addEventListener('pointermove',mv);el.addEventListener('pointerleave',rs);el.addEventListener('pointerup',rs);el.addEventListener('pointercancel',rs)});
/* 3D background */
const cv=document.getElementById('fxgl');let R=null;
try{R=new T.WebGLRenderer({canvas:cv,antialias:!low,alpha:true,powerPreference:'high-performance'})}catch(e){}
if(!R||rm){document.documentElement.classList.add('no-fx');if(R&&rm){/* reduced motion: single still frame below */}}
if(R){
const dpr=Math.min(devicePixelRatio||1,low?1:1.75);R.setPixelRatio(dpr);R.setClearColor(0x000000,0);R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.0;R.outputColorSpace=T.SRGBColorSpace;
const sc=new T.Scene(),cam=new T.PerspectiveCamera(50,1,.1,100);cam.position.set(0,0,8);
const envS=new T.Scene();
envS.add(new T.Mesh(new T.SphereGeometry(50,32,16),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;void main(){float y=normalize(p).y;gl_FragColor=vec4(mix(vec3(.02,.016,.012),vec3(.14,.10,.06),smoothstep(-.5,.9,y)),1.);}'})));
const box=(w,h,c,i,pos)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(...pos);m.lookAt(0,0,0);envS.add(m)};
box(26,10,0xfff1d6,5,[0,22,10]);box(8,30,0xffd68a,3.5,[-26,2,6]);box(8,30,0xe6cd86,3,[26,0,-4]);box(30,5,0xb98a3a,2.5,[0,-18,12]);box(14,14,0xffffff,2.5,[14,12,-24]);
const pm=new T.PMREMGenerator(R);sc.environment=pm.fromScene(envS,.02).texture;pm.dispose();
const key=new T.DirectionalLight(0xfff1d6,1.4);key.position.set(3,5,6);sc.add(key);
const mat=new T.MeshPhysicalMaterial({color:0xc9a64a,metalness:1,roughness:low?.28:.2,clearcoat:low?0:1,clearcoatRoughness:.06,envMapIntensity:1.3});
const knot=new T.Mesh(new T.TorusKnotGeometry(1.05,.34,low?180:380,low?28:56,2,3),mat);sc.add(knot);
const ringMat=new T.MeshPhysicalMaterial({color:0xe6cd86,metalness:1,roughness:.15,envMapIntensity:1.5});
const rings=[0,1].map(i=>{const g=new T.Group();g.add(new T.Mesh(new T.TorusGeometry(2.5+i*.55,.024,16,low?100:220),ringMat));g.rotation.set(Math.PI/2+i*.6,i*.8,i);g.userData={w:[.18,-.13][i],w2:[.05,.06][i]};sc.add(g);return g});
/* gold dust */
const N=low?260:900,g=new T.BufferGeometry(),pp=new Float32Array(N*3),ps=new Float32Array(N);
for(let i=0;i<N;i++){pp[i*3]=(Math.random()-.5)*26;pp[i*3+1]=(Math.random()-.5)*50;pp[i*3+2]=-Math.random()*18+2;ps[i]=Math.random()}
g.setAttribute('position',new T.BufferAttribute(pp,3));g.setAttribute('s',new T.BufferAttribute(ps,1));
const U={t:{value:0}};
const dust=new T.Points(g,new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`uniform float t;attribute float s;varying float a;void main(){vec3 p=position;p.y+=sin(t*.25+s*20.)*.5;p.x+=cos(t*.2+s*30.)*.4;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=(1.4+s*2.4)*${dpr.toFixed(2)}*(10./-mv.z);a=.2+s*.5;gl_Position=projectionMatrix*mv;}`,fragmentShader:`varying float a;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(.95,.8,.45,a*(1.-d*2.));}`}));sc.add(dust);
let tx=0,ty=0,px=0,py=0,sp=0,last=0,vis=true,lastY=scrollY,vel=0;
const resize=()=>{R.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};resize();addEventListener('resize',resize);
const onp=e=>{tx=(e.clientX/innerWidth-.5)*2;ty=(e.clientY/innerHeight-.5)*2};addEventListener('pointermove',onp);
addEventListener('deviceorientation',e=>{if(e.gamma==null)return;tx=Math.max(-1,Math.min(1,e.gamma/30));ty=Math.max(-1,Math.min(1,(e.beta-45)/30))});
document.addEventListener('visibilitychange',()=>{vis=!document.hidden;if(vis){last=performance.now();requestAnimationFrame(loop)}});
const draw=(now)=>{
 const dt=Math.min(.05,(now-last)/1000||.016);last=now;const t=now/1000;U.t.value=t;
 const y=scrollY,doc=Math.max(1,document.documentElement.scrollHeight-innerHeight);
 vel+=((y-lastY)-vel)*.12;lastY=y;sp+=(y/doc-sp)*Math.min(1,dt*5);
 px+=(tx-px)*Math.min(1,dt*3.5);py+=(ty-py)*Math.min(1,dt*3.5);
 const ph=innerWidth<700,fade=1-Math.min(.75,sp*2.2); // fades back as content takes over
 knot.position.set(ph?1.25:3.4,ph?2.75-sp*3.2:1.0-sp*2.5,0);knot.scale.setScalar((ph?.42:.8)*(1+Math.min(.12,Math.abs(vel)*.004)));
 knot.rotation.y=t*.2+px*.7+sp*5;knot.rotation.x=t*.08+py*.4+sp*2;knot.rotation.z=Math.sin(t*.25)*.15;
 rings.forEach(r=>{r.position.copy(knot.position);r.scale.setScalar(knot.scale.x);r.rotation.z+=dt*r.userData.w;r.rotation.x+=dt*r.userData.w2+vel*.0002;r.rotation.y+=dt*r.userData.w2*.6});
 mat.opacity=1;cv.style.opacity=(.18+.47*fade).toFixed(2);
 dust.position.y=sp*6+py*-.3;dust.rotation.y=t*.015+px*.08;
 key.position.set(3+px*2,5-py*1.5,6);cam.position.x=px*.25;cam.lookAt(0,0,0);
 R.render(sc,cam)};
function loop(now){if(!vis)return;draw(now);if(!rm)requestAnimationFrame(loop)}
requestAnimationFrame(t=>{last=t;loop(t)});
}
