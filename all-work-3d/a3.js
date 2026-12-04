(function(){
var wg=document.querySelector('.wg');if(!wg)return;
var items=[].slice.call(wg.querySelectorAll(':scope>a'));
var orig=items.map(function(a){return a.cloneNode(true)});
var bar=document.createElement('div');bar.className='a3bar';
bar.innerHTML='<button type="button" data-m="flip" aria-pressed="true">قلب الكروت</button><button type="button" data-m="wheel" aria-pressed="false">عجلة دوّارة</button><button type="button" data-m="plain" aria-pressed="false">عادي</button>';
wg.parentNode.insertBefore(bar,wg);
var root=document.body,ang=0,step=360/orig.length,R=0,stack;
function clear(){wg.innerHTML='';root.classList.remove('m-flip','m-wheel');var c=document.querySelector('.cnt');if(c)c.remove()}
function plain(){clear();orig.forEach(function(a){wg.appendChild(a.cloneNode(true))})}
function flip(){clear();root.classList.add('m-flip');
 orig.forEach(function(a){var c=document.createElement('div');c.className='fc';c.style.setProperty('--c',a.style.getPropertyValue('--c'));
 var im=a.querySelector('.im').outerHTML,t=a.querySelector('h3').textContent,p=a.querySelector('p').textContent,h=a.href;
 c.innerHTML='<div class="fi"><div class="fs">'+im+'<div class="b"><h3>'+t+'</h3><div class="hint">اضغط عشان تقلب الكارت</div></div></div><div class="fs bk"><h3>'+t+'</h3><p>'+p+'</p><a class="go" href="'+h+'" target="_blank" rel="noopener">افتح الموقع ↗</a></div></div>';
 c.addEventListener('click',function(e){if(e.target.closest('.go'))return;c.classList.toggle('on')});wg.appendChild(c)});}
function wheel(){clear();root.classList.add('m-wheel');
 stack=document.createElement('div');stack.className='st';wg.appendChild(stack);
 orig.forEach(function(a){stack.appendChild(a.cloneNode(true))});
 R=Math.round(135/Math.tan(Math.PI/orig.length))+20;
 var cards=[].slice.call(stack.children);cards.forEach(function(a,i){a.style.transform='rotateY('+(i*step)+'deg) translateZ('+R+'px)';a.addEventListener('click',function(e){if(moved||Math.abs(norm(i*step+ang))>step/2){e.preventDefault();if(!moved)goto(i)}})});
 var cnt=document.createElement('div');cnt.className='cnt';cnt.textContent='اسحب يمين وشمال';wg.parentNode.insertBefore(cnt,wg.nextSibling);
 apply();}
function norm(a){a=a%360;if(a>180)a-=360;if(a<-180)a+=360;return a}
function apply(){stack.style.transform='translateZ(-'+R+'px) rotateY('+ang+'deg)';
 [].forEach.call(stack.children,function(a,i){var d=Math.abs(norm(i*step+ang));a.style.opacity=d>70?0:1-d/110;a.style.pointerEvents=d<step/2?'auto':'none'})}
function goto(i){ang=-i*step;apply()}
var sx=0,sa=0,moved=false,down=false;
wg.addEventListener('pointerdown',function(e){if(!stack)return;down=true;moved=false;sx=e.clientX;sa=ang;stack.classList.add('drag')});
window.addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-sx;if(Math.abs(dx)>6)moved=true;ang=sa+dx*0.45;apply()});
window.addEventListener('pointerup',function(){if(!down)return;down=false;stack.classList.remove('drag');ang=Math.round(ang/step)*step;apply();setTimeout(function(){moved=false},50)});
bar.addEventListener('click',function(e){var m=e.target.dataset.m;if(!m)return;[].forEach.call(bar.children,function(b){b.setAttribute('aria-pressed',b===e.target)});({flip:flip,wheel:wheel,plain:plain})[m]()});
flip();
})();
