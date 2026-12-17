/* Zeki landing — reveal on scroll + demo form notice */
(function () {
  var h = document.documentElement;
  h.className += (h.className ? ' ' : '') + 'js';

  var form = document.querySelector('.field');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var note = document.getElementById('note');
      if (!note) return;
      var mail = document.getElementById('f-mail');
      var v = mail && mail.value ? mail.value.trim() : '';
      note.textContent = v
        ? 'شكرًا ' + v + ' — ده نموذج للعرض بس، مفيش إيميل اتبعت ولا اتحفظ في أي مكان.'
        : 'ده نموذج للعرض بس، مفيش بيانات اتبعتت ولا اتحفظت في أي مكان.';
      note.className = 'form-note ok';
    });
  }

  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    for (var i = 0; i < els.length; i++) els[i].classList.add('in');
    return;
  }
  var io = new IntersectionObserver(function (en) {
    for (var k = 0; k < en.length; k++) {
      if (en[k].isIntersecting) { en[k].target.classList.add('in'); io.unobserve(en[k].target); }
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  for (var j = 0; j < els.length; j++) io.observe(els[j]);
})();
