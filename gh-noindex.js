/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* The same files are served on studywithremoon.github.io and on remoon.is-a.dev.
   Only the github.io copy is kept out of search engines; the real domain is untouched. */
(function(){
  var h=location.hostname;
  if(!/(^|\.)github\.io$/i.test(h))return;
  var head=document.head||document.documentElement;
  var m=document.createElement('meta');
  m.setAttribute('name','robots');m.setAttribute('content','noindex, nofollow');
  head.appendChild(m);
  if(!document.querySelector('link[rel="canonical"]')){
    var c=document.createElement('link');c.rel='canonical';
    c.href='https://remoon.is-a.dev'+location.pathname.replace(/index\.html$/,'');
    head.appendChild(c);
  }
})();
