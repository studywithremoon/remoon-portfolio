/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */

/* pointer caustic on the hero glass (desktop only) */
(function(){var n=document.getElementById('name');if(!n||!matchMedia('(hover:hover)').matches)return;
var q=false,x=50,y=42;
addEventListener('pointermove',function(e){var r=n.getBoundingClientRect();
 x=(e.clientX-r.left)/r.width*100;y=(e.clientY-r.top)/r.height*100;
 if(!q){q=true;requestAnimationFrame(function(){q=false;n.style.setProperty('--mx',x.toFixed(1)+'%');n.style.setProperty('--my',y.toFixed(1)+'%')})}},{passive:true})})();
