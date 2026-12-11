/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */

(function(){
  var root=document.querySelector('.quiz'); if(!root) return;
  var qs=[].slice.call(root.querySelectorAll('.q'));
  function clear(){ qs.forEach(function(q){ [].forEach.call(q.querySelectorAll('label'),function(l){l.classList.remove('ok','bad');}); q.querySelector('.why').classList.remove('show'); }); var el=document.getElementById('quizscore'); el.textContent=''; el.classList.remove('big'); }
  document.getElementById('quizcheck').addEventListener('click',function(){
    var right=0, answered=0;
    qs.forEach(function(q){
      var correct=parseInt(q.getAttribute('data-correct'),10);
      var picked=q.querySelector('input:checked');
      [].forEach.call(q.querySelectorAll('label'),function(l,i){ l.classList.remove('ok','bad'); if(i===correct) l.classList.add('ok'); });
      if(picked){ answered++; var idx=[].slice.call(q.querySelectorAll('input')).indexOf(picked); if(idx===correct){ right++; } else { picked.parentNode.classList.add('bad'); } }
      q.querySelector('.why').classList.add('show');
    });
    var el=document.getElementById('quizscore');
    el.textContent=right+' out of 10 correct. '+(answered<10? 'You answered '+answered+' of 10, so the rest count as missed.' : (right===10? 'Everything right. Go on to the projects in lesson 8.' : 'Open the explanation for each one you missed; that is where the learning is.'));
    if(right>=8) el.classList.add('big');
  });
  document.getElementById('quizreset').addEventListener('click',function(){ [].forEach.call(root.querySelectorAll('input'),function(i){i.checked=false;}); clear(); });
})();
