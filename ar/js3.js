/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */

/* per-letter reveal for the hero name */
(function(){
  var n=document.querySelector('#name .ln'); if(!n) return;
  var txt=n.textContent.trim(); n.textContent=''; var k=0;
  var words=txt.split(/\s+/);
  words.forEach(function(word,wi){
    var w=document.createElement('span'); w.className='w';
    [].forEach.call(word,function(ch){
      var i=document.createElement('i'); i.textContent=ch; i.style.setProperty('--i',k++); w.appendChild(i);
    });
    n.appendChild(w);
    if(wi<words.length-1){ n.appendChild(document.createTextNode(' ')); k++; }
  });
})();
