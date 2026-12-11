
/* no loader: the page opens instantly */
(function(){
  var pre=document.getElementById('pre');
  if(pre&&pre.parentNode) pre.parentNode.removeChild(pre);
  document.body.classList.add('ready');
})();
