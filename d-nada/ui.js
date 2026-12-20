/* Nada Elmahalwy demo — sticky nav state, reveal on scroll, booking form to WhatsApp */
(function () {
  var h = document.documentElement;
  h.className += (h.className ? ' ' : '') + 'js';

  var form = document.querySelector('.form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = function (sel) {
        var el = form.querySelector(sel);
        return el && el.value ? String(el.value).trim() : '';
      };
      var lines = ['مرحبًا، عايزة أحجز موعد في Nada Elmahalwy Beauty Salon'];
      var name = val('#f-name'), svc = val('#f-svc'), day = val('#f-date'), note = val('#f-note');
      if (name) lines.push('الاسم: ' + name);
      if (svc) lines.push('الخدمة: ' + svc);
      if (day) lines.push('اليوم: ' + day);
      if (note) lines.push('ملاحظات: ' + note);
      var url = 'https://wa.me/201223352462?text=' + encodeURIComponent(lines.join('\n'));
      window.open(url, '_blank', 'noopener');
      var msg = form.querySelector('.form-note');
      if (msg) {
        msg.textContent = 'فتحنا واتساب برسالة فيها طلبك — ابعتيه وهنرد عليك.';
        msg.style.color = '#5E1B2E';
        msg.style.fontWeight = '600';
      }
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
