(function(){
'use strict';
var K=window.__K,L=K.L,IT=K.items,WA=K.wa;
var AR=L.ar;
function ad(n){return AR?String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]}):String(n)}
function money(p){p=Math.round(p);
  if(AR){ if(p<100) return ad(p)+' قرش'; var g=Math.floor(p/100),r=p%100; return ad(g)+' جنيه'+(r?' و'+ad(r)+' قرش':''); }
  if(p<100) return p+' piasters'; var g2=Math.floor(p/100),r2=p%100; return g2+(r2?'.'+String(r2).padStart(2,'0'):'')+' EGP';
}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var cart={},step=1,lastOrder=null;
try{cart=JSON.parse(localStorage.getItem('kft_cart')||'{}')||{}}catch(e){cart={}}
function saveCart(){try{localStorage.setItem('kft_cart',JSON.stringify(cart))}catch(e){}}
function find(id){for(var i=0;i<IT.length;i++)if(IT[i].id===id)return IT[i];return null}
function count(){var n=0;for(var k in cart)n+=cart[k];return n}
function subtotal(){var s=0;for(var k in cart){var it=find(k);if(it)s+=it.p*cart[k]}return s}
function addTo(id){cart[id]=(cart[id]||0)+1;saveCart();paint();flash()}
function setQty(id,q){if(q<=0)delete cart[id];else cart[id]=q;saveCart();paint();if(step===1)renderCart()}
function flash(){var f=document.getElementById('fab');if(!f)return;f.style.transform='scale(1.06)';setTimeout(function(){f.style.transform=''},160)}

/* ---------- menu render ---------- */
var PLUS='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
function card(it,tag){
  var c=el('div','card');
  c.innerHTML=(tag?'<span class="tagn">'+esc(tag)+'</span>':'')+'<h3>'+esc(it.n)+'</h3><p>'+esc(it.d)+'</p>'+
   '<div class="foot"><span class="price">'+money(it.p)+'</span><button class="add" type="button" aria-label="'+esc(L.addAria+' '+it.n)+'">'+PLUS+'</button></div>';
  c.querySelector('.add').onclick=function(){addTo(it.id)};
  return c;
}
function build(){
  var bs=document.getElementById('bs');
  IT.filter(function(x){return x.best}).forEach(function(it){bs.appendChild(card(it,L.bestTag))});
  var menu=document.getElementById('menu-root')||document.getElementById('menu');
  L.secs.forEach(function(s){
    var blk=el('div','secblk');blk.id='sec-'+s.k;
    var head=el('div','sh');head.style.margin='34px 0 16px';
    head.innerHTML='<span class="k">'+esc(s.kick)+'</span><h2 style="font-size:clamp(22px,3.4vw,30px)">'+esc(s.t)+'</h2>'+(s.p?'<p>'+esc(s.p)+'</p>':'');
    blk.appendChild(head);
    var items=IT.filter(function(x){return x.sec===s.k});
    if(s.k==='drinks'){
      var g=el('div','dgrid');
      items.forEach(function(it){
        var d=el('div','dcard');
        var art=it.bottle?'<div class="bottle" style="--f1:'+it.c1+';--f2:'+it.c2+'"><span class="liq"></span></div>'
                         :'<div class="glass" style="--f1:'+it.c1+';--f2:'+it.c2+'"><span class="liq"></span></div>';
        d.innerHTML='<span class="glow" style="background:'+it.c1+'"></span><div class="dtop">'+art+
          '<div style="min-width:0"><h3>'+esc(it.n)+'</h3><div class="sub">'+esc(it.d)+'</div></div></div>'+
          '<div class="foot"><span class="price">'+money(it.p)+'</span><button class="add" type="button" aria-label="'+esc(L.addAria+' '+it.n)+'">'+PLUS+'</button></div>';
        d.querySelector('.add').onclick=function(){addTo(it.id)};
        g.appendChild(d);
      });
      blk.appendChild(g);
    }else{
      var mg=el('div','mgrid');
      items.forEach(function(it){
        var r=el('div','mrow');
        r.innerHTML='<div class="tx"><h4>'+esc(it.n)+'<span class="dot"></span></h4><p>'+esc(it.d)+'</p></div>'+
          '<span class="pr">'+money(it.p)+'</span><button class="add" type="button" aria-label="'+esc(L.addAria+' '+it.n)+'">'+PLUS+'</button>';
        r.querySelector('.add').onclick=function(){addTo(it.id)};
        mg.appendChild(r);
      });
      blk.appendChild(mg);
    }
    menu.appendChild(blk);
  });
  /* tabs */
  var tabs=document.getElementById('tabs');
  L.secs.forEach(function(s,i){
    var b=el('button','tab'+(i===0?' on':''),esc(s.t));b.type='button';
    b.onclick=function(){
      [].forEach.call(tabs.children,function(x){x.classList.remove('on')});b.classList.add('on');
      var t=document.getElementById('sec-'+s.k);if(t)t.scrollIntoView({behavior:'smooth',block:'start'});
    };
    tabs.appendChild(b);
  });
}
/* ---------- cart paint ---------- */
function paint(){
  var n=count(),f=document.getElementById('fab'),badge=document.getElementById('cbadge');
  if(badge){badge.textContent=ad(n);badge.style.display=n?'grid':'none'}
  if(f){f.querySelector('b').textContent=ad(n);f.style.display=n?'inline-flex':''}
}
/* ---------- sheet ---------- */
var sheet,body,foot,stepsEl,ttl;
function openSheet(){step=1;sheet.classList.add('open');document.body.style.overflow='hidden';renderStep()}
function closeSheet(){sheet.classList.remove('open');document.body.style.overflow=''}
function renderStep(){
  ttl.textContent=L.titles[step-1];
  [].forEach.call(stepsEl.children,function(d,i){d.classList.toggle('on',i<step)});
  if(step===1)renderCart();else if(step===2)renderForm();else if(step===3)renderReview();else renderDone();
}
function renderCart(){
  body.innerHTML='';
  var keys=Object.keys(cart);
  if(!keys.length){
    body.innerHTML='<div class="done"><p>'+esc(L.empty)+'</p></div>';
    foot.innerHTML='<button class="btn gh" type="button" id="browse">'+esc(L.browse)+'</button>';
    document.getElementById('browse').onclick=function(){closeSheet();document.getElementById('menu').scrollIntoView({behavior:'smooth'})};
    return;
  }
  keys.forEach(function(id){
    var it=find(id);if(!it)return;
    var row=el('div','li');
    row.innerHTML='<div class="tx"><h4>'+esc(it.n)+'</h4><div class="sm">'+money(it.p)+' × '+ad(cart[id])+' = <b style="color:var(--gold)">'+money(it.p*cart[id])+'</b></div></div>'+
      '<div class="qty"><button type="button" aria-label="'+esc(L.minus)+'">−</button><b>'+ad(cart[id])+'</b><button type="button" aria-label="'+esc(L.plus)+'">+</button></div>';
    var bs=row.querySelectorAll('.qty button');
    bs[0].onclick=function(){setQty(id,cart[id]-1)};
    bs[1].onclick=function(){setQty(id,cart[id]+1)};
    body.appendChild(row);
  });
  var s=subtotal();
  body.insertAdjacentHTML('beforeend','<div class="sum"><div><span>'+esc(L.subT)+'</span><b>'+money(s)+'</b></div>'+
    '<div class="tot"><span>'+esc(L.total)+'</span><span>'+money(s)+'</span></div></div>'+
    '<p style="font-size:12.5px;color:var(--ink3);margin-top:10px">'+esc(L.feeNote)+'</p>');
  foot.innerHTML='<button class="btn pri" type="button" id="nx">'+esc(L.next)+'</button>';
  document.getElementById('nx').onclick=function(){step=2;renderStep()};
}
function renderForm(){
  var s=subtotal(),sel=lastOrder?lastOrder.branch:'';
  var opts=K.branches.map(function(b){return '<option value="'+esc(b.id)+'"'+(sel===b.id?' selected':'')+'>'+esc(b.name)+'</option>'}).join('');
  body.innerHTML='<div class="steps" style="display:none"></div>'+
   '<label class="f">'+esc(L.name)+'</label><input class="f" id="f-name" placeholder="'+esc(L.namePh)+'" autocomplete="name">'+
   '<div class="err" id="e-name">'+esc(L.errName)+'</div>'+
   '<label class="f" style="margin-top:14px">'+esc(L.phone)+'</label><input class="f" id="f-phone" inputmode="tel" placeholder="01xxxxxxxxx" autocomplete="tel">'+
   '<div class="err" id="e-phone">'+esc(L.errPhone)+'</div>'+
   '<label class="f" style="margin-top:14px">'+esc(L.branch)+'</label><select class="f" id="f-branch">'+opts+'</select>'+
   '<label class="f" style="margin-top:14px">'+esc(L.mode)+'</label><div class="radios" id="f-mode">'+
     '<label class="radio on"><input type="radio" name="mode" value="pick" checked>'+esc(L.modePick)+'</label>'+
     '<label class="radio"><input type="radio" name="mode" value="del">'+esc(L.modeDel)+'</label></div>'+
   '<div id="addrwrap" style="display:none"><label class="f" style="margin-top:14px">'+esc(L.addr)+'</label><textarea class="f" id="f-addr" placeholder="'+esc(L.addrPh)+'"></textarea><div class="err" id="e-addr">'+esc(L.errAddr)+'</div></div>'+
   '<label class="f" style="margin-top:14px">'+esc(L.notes)+'</label><input class="f" id="f-notes" placeholder="'+esc(L.notesPh)+'">';
  var mode=body.querySelectorAll('#f-mode .radio');
  [].forEach.call(mode,function(r){
    r.querySelector('input').onchange=function(){
      [].forEach.call(mode,function(x){x.classList.remove('on')});r.classList.add('on');
      document.getElementById('addrwrap').style.display=r.querySelector('input').value==='del'?'block':'none';
    };
  });
  foot.innerHTML='<button class="btn pri" type="button" id="nx">'+esc(L.review)+'</button><button class="btn gh" type="button" id="bk">'+esc(L.back)+'</button>';
  document.getElementById('bk').onclick=function(){step=1;renderStep()};
  document.getElementById('nx').onclick=function(){
    var nm=document.getElementById('f-name').value.trim(),ph=document.getElementById('f-phone').value.replace(/\D/g,''),
        md=body.querySelector('input[name=mode]:checked').value,ad2=(document.getElementById('f-addr')||{}).value||'';
    var ok=true;
    function se(id,on){document.getElementById(id).style.display=on?'block':'none';if(on)ok=false}
    se('e-name',nm.length<3);
    se('e-phone',!/^01[0125]\d{8}$/.test(ph));
    se('e-addr',md==='del'&&ad2.trim().length<8);
    if(!ok)return;
    lastOrder={name:nm,phone:ph,branch:document.getElementById('f-branch').value,mode:md,addr:ad2.trim(),notes:document.getElementById('f-notes').value.trim(),items:Object.assign({},cart),total:s};
    step=3;renderStep();
  };
}
function bname(id){for(var i=0;i<K.branches.length;i++)if(K.branches[i].id===id)return K.branches[i].name;return ''}
function renderReview(){
  var o=lastOrder,s=o.total,h='';
  for(var id in o.items){var it=find(id);if(it)h+='<div class="li"><div class="tx"><h4>'+esc(it.n)+' × '+ad(o.items[id])+'</h4></div><b style="color:var(--gold);font-size:14px">'+money(it.p*o.items[id])+'</b></div>'}
  body.innerHTML=h+'<div class="sum"><div><span>'+esc(L.subT)+'</span><b>'+money(s)+'</b></div>'+
    '<div class="tot"><span>'+esc(L.total)+'</span><span>'+money(s)+'</span></div></div>'+
    '<div class="sum" style="margin-top:14px"><div><span>'+esc(L.name)+'</span><b>'+esc(o.name)+'</b></div>'+
    '<div><span>'+esc(L.phone)+'</span><b dir="ltr">'+esc(o.phone)+'</b></div>'+
    '<div><span>'+esc(L.branch)+'</span><b>'+esc(bname(o.branch))+'</b></div>'+
    '<div><span>'+esc(L.mode)+'</span><b>'+esc(o.mode==='del'?L.modeDel:L.modePick)+'</b></div>'+
    (o.mode==='del'?'<div><span>'+esc(L.addr)+'</span><b style="text-align:end;max-width:60%">'+esc(o.addr)+'</b></div>':'')+
    (o.notes?'<div><span>'+esc(L.notes)+'</span><b style="text-align:end;max-width:60%">'+esc(o.notes)+'</b></div>':'')+
    '</div><p style="font-size:12.5px;color:var(--ink3);margin-top:14px">'+esc(L.confirmNote)+'</p>';
  foot.innerHTML='<button class="btn wa" type="button" id="cf">'+esc(L.confirm)+'</button><button class="btn gh" type="button" id="bk">'+esc(L.back)+'</button>';
  document.getElementById('bk').onclick=function(){step=2;renderStep()};
  document.getElementById('cf').onclick=function(){place()};
}
function newNo(){var n=Math.random().toString(36).slice(2,7).toUpperCase();return 'KFT-'+n}
function waText(o,no){
  var lines=[L.waTitle,'',L.waNo+': '+no];
  for(var id in o.items){var it=find(id);if(it)lines.push('• '+it.n+' × '+o.items[id]+' = '+money(it.p*o.items[id]))}
  lines.push('',L.total+': '+money(o.total),'');
  lines.push(L.name+': '+o.name);
  lines.push(L.phone+': '+o.phone);
  lines.push(L.branch+': '+bname(o.branch));
  lines.push(L.mode+': '+(o.mode==='del'?L.modeDel:L.modePick));
  if(o.mode==='del')lines.push(L.addr+': '+o.addr);
  if(o.notes)lines.push(L.notes+': '+o.notes);
  return lines.join('\n');
}
function place(){
  var o=lastOrder,no=newNo();
  o.no=no;o.ts=Date.now();
  try{var h=JSON.parse(localStorage.getItem('kft_orders')||'[]');h.unshift(o);localStorage.setItem('kft_orders',JSON.stringify(h.slice(0,12)))}catch(e){}
  var url='https://wa.me/'+WA+'?text='+encodeURIComponent(waText(o,no));
  o.url=url;lastOrder=o;
  cart={};saveCart();paint();
  step=4;renderStep();
  try{window.open(url,'_blank','noopener')}catch(e){}
}
function renderDone(){
  var o=lastOrder;
  body.innerHTML='<div class="done"><div class="ok"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>'+
    '<h3 style="font-size:19px">'+esc(L.doneH)+'</h3><div class="num" dir="ltr">'+esc(o.no)+'</div><p>'+esc(L.doneP)+'</p></div>';
  foot.innerHTML='<a class="btn wa" href="'+o.url+'" target="_blank" rel="noopener">'+esc(L.resend)+'</a><button class="btn gh" type="button" id="cl">'+esc(L.close)+'</button>';
  document.getElementById('cl').onclick=closeSheet;
}
/* ---------- reservation ---------- */
function initRsv(){
  var f=document.getElementById('rsv');if(!f)return;
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var g=function(id){return (document.getElementById(id)||{}).value||''};
    var nm=g('r-name').trim(),ph=g('r-phone').replace(/\D/g,''),dt=g('r-date'),tm=g('r-time'),pp=g('r-ppl'),br=g('r-branch');
    var ok=true;
    function se(id,on){var x=document.getElementById(id);if(x){x.style.display=on?'block':'none'}if(on)ok=false}
    se('er-name',nm.length<3);se('er-phone',!/^01[0125]\d{8}$/.test(ph));se('er-date',!dt);
    if(!ok)return;
    var msg=[L.rsvTitle,'',L.name+': '+nm,L.phone+': '+ph,L.branch+': '+bname(br),L.date+': '+dt,L.time+': '+tm,L.ppl+': '+pp].join('\n');
    window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg),'_blank','noopener');
  });
}
/* ---------- orders history ---------- */
function initOrders(){
  var b=document.getElementById('myord');if(!b)return;
  b.onclick=function(){
    var h=[];try{h=JSON.parse(localStorage.getItem('kft_orders')||'[]')}catch(e){}
    openSheet();ttl.textContent=L.ordT;
    if(!h.length){body.innerHTML='<div class="done"><p>'+esc(L.noOrders)+'</p></div>';foot.innerHTML='<button class="btn gh" id="cl2">'+esc(L.close)+'</button>';document.getElementById('cl2').onclick=closeSheet;return}
    body.innerHTML='';
    h.forEach(function(o){
      var btn=el('button','ordb');
      btn.type='button';
      btn.innerHTML='<b dir="ltr">'+esc(o.no)+'</b><span>'+esc(new Date(o.ts).toLocaleDateString(AR?'ar-EG':'en-GB'))+' · '+ad(Object.keys(o.items).reduce(function(n,k){return n+o.items[k]},0))+' '+esc(L.itemsWord)+' · '+money(o.total)+'</span>';
      btn.onclick=function(){reorder(o)};
      body.appendChild(btn);
    });
    foot.innerHTML='<button class="btn gh" id="cl3">'+esc(L.close)+'</button>';
    document.getElementById('cl3').onclick=closeSheet;
  };
}
function reorder(o){
  cart=Object.assign({},o.items);saveCart();paint();
  var miss=0;for(var id in cart)if(!find(id)){delete cart[id];miss++}
  step=1;renderStep();
}
document.addEventListener('DOMContentLoaded',function(){
  sheet=document.getElementById('sheet');body=document.getElementById('shb');foot=document.getElementById('shf');
  stepsEl=document.getElementById('shs');ttl=document.getElementById('sht');
  build();paint();initRsv();initOrders();
  document.getElementById('bd').onclick=closeSheet;
  document.getElementById('shx').onclick=closeSheet;
  document.getElementById('cartbtn').onclick=openSheet;
  document.getElementById('fab').onclick=openSheet;
  var mb=document.getElementById('mbtn'),mn=document.getElementById('mnav');
  mb.onclick=function(){mn.classList.add('on')};
  document.getElementById('mclose').onclick=function(){mn.classList.remove('on')};
  [].forEach.call(mn.querySelectorAll('a'),function(a){a.onclick=function(){mn.classList.remove('on')}});
  [].forEach.call(document.querySelectorAll('[data-open]'),function(x){x.onclick=function(e){e.preventDefault();openSheet()}});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeSheet();mn.classList.remove('on')}});
});
})();
