(function(){
var wg=document.querySelector('.wg');if(!wg)return;
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var items=[].slice.call(wg.children),n=items.length,step=360/n,R=Math.round(155/Math.tan(Math.PI/n))+60;
document.body.classList.add('m-wheel');
var st=document.createElement('div');st.className='st';
items.forEach(function(a,i){a.style.transform='rotateX('+(-i*step)+'deg) translateZ('+R+'px)';st.appendChild(a)});
wg.innerHTML='';wg.appendChild(st);
var ang=0,last=0,vis=true,hold=false,speed=7,moved=0;
function norm(a){a=a%360;if(a>180)a-=360;if(a<-180)a+=360;return a}
function draw(){st.style.transform='translateX(-50%) translateZ(-'+R+'px) rotateX('+ang+'deg)';
 for(var i=0;i<n;i++){var d=Math.abs(norm(-i*step+ang));st.children[i].style.opacity=d>75?0:Math.max(.25,1-d/90);st.children[i].style.pointerEvents=d<step*.6?'auto':'none'}}
function tick(t){if(vis&&!hold&&last){ang+=speed*Math.min(t-last,50)/1000}last=t;draw();requestAnimationFrame(tick)}
new IntersectionObserver(function(e){vis=e[0].isIntersecting;last=0}).observe(wg);
document.addEventListener('visibilitychange',function(){last=0});
wg.addEventListener('pointerdown',function(){hold=true});
['pointerup','pointercancel','pointerleave'].forEach(function(e){wg.addEventListener(e,function(){hold=false;last=0})});
requestAnimationFrame(tick);
})();
