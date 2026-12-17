/* Nada Elmahalwy demo — sticky nav state + reveal on scroll */
(function () {
  var h = document.documentElement;
  h.className += (h.className ? ' ' : '') + 'js';
  var bar = document.querySelector('.bar');
  function nav() {
    if (!bar) return;
    if (window.scrollY > 40) bar.classList.add('scrolled');
    else bar.classList.remove('scrolled');
  }
  window.addEventListener('scroll', nav, { passive: true });
  nav();
  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    for (var i = 0; i < els.length; i++) els[i].classList.add('in');
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].isIntersecting) {
        entries[i].target.classList.add('in');
        io.unobserve(entries[i].target);
      }
    }
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
  for (var j = 0; j < els.length; j++) io.observe(els[j]);
})();
