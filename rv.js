/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam. All rights reserved. */
(function(){
  var els=[].slice.call(document.querySelectorAll('.split,.wrow'));
  if(!els.length||!('IntersectionObserver' in window))return;
  var vh=window.innerHeight||800;
  els.forEach(function(el){
    var r=el.getBoundingClientRect();
    if(r.top>vh*0.92) el.classList.add('hid');
  });
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting){e.target.classList.add('on');e.target.classList.remove('hid');io.unobserve(e.target);}
    });
  },{threshold:0.12,rootMargin:'0px 0px -4% 0px'});
  els.forEach(function(el){if(el.classList.contains('hid'))io.observe(el);});
})();
