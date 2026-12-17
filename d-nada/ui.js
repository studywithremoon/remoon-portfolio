/* Nada Elmahalwy demo — sticky nav state, reveal on scroll, demo form notice */
(function () {
  var h = document.documentElement;
  h.className += (h.className ? ' ' : '') + 'js';

  var form = document.querySelector('.form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var note = form.querySelector('.form-note');
      if (!note) return;
      var f = form.querySelector('#f-name');
      var name = f && f.value ? f.value.trim() : '';
      note.textContent = 'ده نموذج للعرض بس، ' + (name ? name + '، ' : '') + 'مفيش بيانات اتبعتت ولا اتحفظت في أي مكان.';
      note.style.color = '#5E1B2E';
      note.style.fontWeight = '600';
    });
  }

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
    for (var k = 0; k < entries.length; k++) {
      if (entries[k].isIntersecting) {
        entries[k].target.classList.add('in');
        io.unobserve(entries[k].target);
      }
    }
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
  for (var j = 0; j < els.length; j++) io.observe(els[j]);
})();
