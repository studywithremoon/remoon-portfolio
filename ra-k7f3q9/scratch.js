/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
// Today Skill scratch-to-reveal reward cards
window.Scratch=(function(){
function g(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"']/g,function(m){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]})}
var T=['🌟','🎉','🏆','✨','💪','🔥'];
function foil(ctx,w,h){var g2=ctx.createLinearGradient(0,0,w,h);g2.addColorStop(0,'#aebad9');g2.addColorStop(.5,'#7c8db4');g2.addColorStop(1,'#aebad9');ctx.fillStyle=g2;ctx.fillRect(0,0,w,h);ctx.fillStyle='rgba(255,255,255,.14)';for(var x=-h;x<w;x+=14)ctx.fillRect(x,0,4,h*2);ctx.fillStyle='#22304f';ctx.font='700 15px Cairo,sans-serif';ctx.textAlign='center';ctx.fillText('🪙 اخدش هنا علشان تشوف جايزتك',w/2,h/2+5)}
function sparkles(box){for(var i=0;i<16;i++){var s=document.createElement('i');s.className='spk';s.style.left=(Math.random()*100)+'%';s.style.top=(Math.random()*100)+'%';s.style.animationDelay=(Math.random()*.5)+'s';box.appendChild(s);setTimeout(function(n){return function(){n.remove()}}(s),1400)}}
function add(box,course,idx,title){
 if(!box||box.querySelector('.scard'))return;
 var st=g('skl-scr',{}),key=course+'-'+idx;
 var card=document.createElement('div');card.className='scard';
 card.innerHTML='<div class="sbody"><b>'+T[(idx+course.length)%T.length]+' أحسنت!</b><span>خلّصت تمرين «'+esc(title)+'». بطاقة تقدير اتفتحت ليك — كمّل، كل تمارينك متسجلة في تقدمك.</span></div>';
 box.appendChild(card);
 var rw=card.querySelector('.sbody');
 card.addEventListener('pointermove',function(ev){var r=card.getBoundingClientRect(),px=(ev.clientX-r.left)/r.width-.5,py=(ev.clientY-r.top)/r.height-.5;card.style.transform='perspective(600px) rotateX('+(-py*7)+'deg) rotateY('+(px*9)+'deg)'});
 card.addEventListener('pointerleave',function(){card.style.transform=''});
 if(st[key]){rw.classList.add('show');return}
 rw.classList.add('hidden');
 var foilEl=document.createElement('canvas');foilEl.className='sfoil';foilEl.style.touchAction='none';card.appendChild(foilEl);
 requestAnimationFrame(function(){var r=card.getBoundingClientRect();foilEl.width=Math.max(1,r.width);foilEl.height=Math.max(1,r.height);
  var ctx=foilEl.getContext('2d');foil(ctx,foilEl.width,foilEl.height);
  var down=false,last=null;
  function pt(e){var r2=foilEl.getBoundingClientRect();return[e.clientX-r2.left,e.clientY-r2.top]}
  function frac(){var d=ctx.getImageData(0,0,foilEl.width,foilEl.height).data,n=0,i;for(i=3;i<d.length;i+=16)if(d[i]<32)n++;return n/(d.length/16)}
  function line(e){var p=pt(e);ctx.globalCompositeOperation='destination-out';ctx.lineWidth=44;ctx.lineCap='round';if(last){ctx.beginPath();ctx.moveTo(last[0],last[1]);ctx.lineTo(p[0],p[1]);ctx.stroke()}else{ctx.beginPath();ctx.arc(p[0],p[1],22,0,7);ctx.fill()}last=p}
  function end(){down=false;last=null;if(!foilEl.parentNode)return;if(frac()>.5){foilEl.style.opacity='0';foilEl.style.pointerEvents='none';rw.classList.remove('hidden');rw.classList.add('show');sparkles(card);st[key]=1;sv('skl-scr',st);setTimeout(function(){foilEl.remove()},700)}}
  foilEl.addEventListener('pointerdown',function(e){e.preventDefault();down=true;line(e)});
  foilEl.addEventListener('pointermove',function(e){if(down){e.preventDefault();line(e)}});
  foilEl.addEventListener('pointerup',end);
  foilEl.addEventListener('pointercancel',end)});
 card.scrollIntoView({block:'nearest',behavior:'smooth'});
}
return{add:add};
})();
