/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */

/* no loader: the page opens instantly */
(function(){
  var pre=document.getElementById('pre');
  if(pre&&pre.parentNode) pre.parentNode.removeChild(pre);
  document.body.classList.add('ready');
})();
