/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
var hero=document.querySelector('.hero3d'),cv=document.getElementById('knot');
var poster=location.hash==='#poster';
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var c=navigator.connection||{};
var slow=c.saveData||/(^|-)2g$/.test(c.effectiveType||'');
if(hero&&cv&&!slow&&(!rm||poster)){
 var go=function(){import('./three.module.min.js').then(run).catch(function(){})};
 if(poster)go();else if('requestIdleCallback' in window)requestIdleCallback(go,{timeout:2500});else setTimeout(go,1200);
}
function run(T){
 var low=(navigator.hardwareConcurrency||4)<=4||(navigator.deviceMemory&&navigator.deviceMemory<=3);
 var R;try{R=new T.WebGLRenderer({canvas:cv,antialias:!low,alpha:true,powerPreference:'low-power'})}catch(e){return}
 R.setPixelRatio(poster?2:Math.min(devicePixelRatio||1,low?1:1.5));R.setClearColor(0,0);R.toneMapping=T.ACESFilmicToneMapping;R.outputColorSpace=T.SRGBColorSpace;
 var sc=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.1,50);cam.position.set(0,0,7.2);
 var envS=new T.Scene();envS.add(new T.Mesh(new T.SphereGeometry(40,32,16),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;void main(){float y=normalize(p).y;gl_FragColor=vec4(mix(vec3(.02,.016,.012),vec3(.14,.10,.06),smoothstep(-.5,.9,y)),1.);}'})));
 var box=function(w,h,col,i,pos){var m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(col).multiplyScalar(i),side:T.DoubleSide}));m.position.set(pos[0],pos[1],pos[2]);m.lookAt(0,0,0);envS.add(m)};
 box(26,10,0xfff1d6,5,[0,22,10]);box(8,30,0xffd68a,3.5,[-26,2,6]);box(8,30,0xe6cd86,3,[26,0,-4]);box(30,5,0xb98a3a,2.5,[0,-18,12]);
 var pm=new T.PMREMGenerator(R);sc.environment=pm.fromScene(envS,.02).texture;pm.dispose();
 var mat=new T.MeshPhysicalMaterial({color:0xc9a64a,metalness:1,roughness:low?.3:.2,clearcoat:low?0:1,clearcoatRoughness:.08,envMapIntensity:1.3});
 var knot=new T.Mesh(new T.TorusKnotGeometry(1.1,.36,low?150:300,low?24:44,2,3),mat);sc.add(knot);
 function size(){var w=hero.clientWidth,h=hero.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}size();addEventListener('resize',size);
 var tx=0,ty=0,px=0,py=0,vis=true,last=0,sy=0;
 addEventListener('pointermove',function(e){tx=(e.clientX/innerWidth-.5)*2;ty=(e.clientY/innerHeight-.5)*2},{passive:true});
 new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis){last=0;requestAnimationFrame(loop)}}).observe(hero);
 function draw(t){px+=(tx-px)*.06;py+=(ty-py)*.06;sy+=(scrollY-sy)*.1;
  knot.rotation.set(poster?.55:t*.00008+py*.35+sy*.0012,poster?.9:t*.00022+px*.6+sy*.002,poster?.1:Math.sin(t*.00025)*.12);R.render(sc,cam)}
 function loop(t){if(!vis)return;draw(t);if(!poster)requestAnimationFrame(loop)}
 requestAnimationFrame(function(t){draw(t);hero.classList.add('on');if(!poster)requestAnimationFrame(loop);document.documentElement.setAttribute('data-knot','1')});
}
