/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
(function () {
  'use strict';
  var WA = window.__G.wa;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var mnav = $('#mnav');
  function closeMenu() { if (mnav) { mnav.classList.remove('on'); document.body.style.overflow = ''; } }
  $$('[data-mopen]').forEach(function (b) {
    b.addEventListener('click', function () {
      mnav.classList.add('on'); document.body.style.overflow = 'hidden';
      var f = mnav.querySelector('a.lk'); if (f) f.focus();
    });
  });
  $$('[data-mclose], #mnav a').forEach(function (b) { b.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  var rv = $$('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rv.forEach(function (el) { io.observe(el); });
  } else { rv.forEach(function (el) { el.classList.add('in'); }); }

  var form = $('#book');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = ($('#b-name').value || '').trim();
      var phone = ($('#b-phone').value || '').trim();
      var car = ($('#b-car').value || '').trim();
      var svc = $('#b-svc').value;
      var br = $('#b-branch').value;
      var err = $('#b-err');
      if (name.length < 2) { err.textContent = window.__G.errName; err.style.display = 'block'; $('#b-name').focus(); return; }
      if (phone.replace(/\D/g, '').length < 10) { err.textContent = window.__G.errPhone; err.style.display = 'block'; $('#b-phone').focus(); return; }
      err.style.display = 'none';
      var L = [window.__G.msgIntro, ''];
      L.push(window.__G.lblSvc + ': ' + svc);
      L.push(window.__G.lblBranch + ': ' + br);
      if (car) L.push(window.__G.lblCar + ': ' + car);
      L.push(window.__G.lblName + ': ' + name);
      L.push(window.__G.lblPhone + ': ' + phone);
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(L.join('\n')), '_blank', 'noopener');
      var ok = $('#b-ok');
      ok.textContent = window.__G.okMsg;
      ok.style.display = 'block';
    });
  }
})();
