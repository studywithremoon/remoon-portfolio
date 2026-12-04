(function(){
var wg=document.querySelector('.wg');if(!wg)return;
var bar=document.createElement('div');bar.className='a3bar';
bar.innerHTML='<button type="button" data-m="list" aria-pressed="true">قائمة كاملة</button><button type="button" data-m="compact" aria-pressed="false">نظرة سريعة</button>';
wg.parentNode.insertBefore(bar,wg);
var b=document.body;b.classList.add('m-list');
bar.addEventListener('click',function(e){var m=e.target.getAttribute('data-m');if(!m)return;
 b.classList.remove('m-list','m-compact');b.classList.add('m-'+m);
 [].forEach.call(bar.children,function(x){x.setAttribute('aria-pressed',x===e.target)})});
if(matchMedia('(prefers-reduced-motion:reduce)').matches||!window.IntersectionObserver)return;
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -6% 0px'});
[].forEach.call(wg.children,function(a){a.classList.add('rv');io.observe(a)});
})();
(function(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var wg=document.querySelector('.wg');if(!wg)return;
function tilt(a,e){var r=a.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 a.classList.add('tl');a.style.transform='perspective(800px) rotateX('+(-y*7).toFixed(2)+'deg) rotateY('+(x*9).toFixed(2)+'deg) scale(.985)'}
function reset(a){a.classList.remove('tl');a.style.transform=''}
[].forEach.call(wg.children,function(a){
 a.addEventListener('pointerdown',function(e){tilt(a,e)});
 a.addEventListener('pointermove',function(e){if(e.pointerType==='mouse'||e.buttons||a.classList.contains('tl'))tilt(a,e)});
 ['pointerup','pointercancel','pointerleave'].forEach(function(t){a.addEventListener(t,function(){reset(a)})})})})();
