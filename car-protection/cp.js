/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
(function () {
  'use strict';
  var WA = window.__G.wa;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* mobile menu */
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

  /* language switch keeps the section */
  $$('[data-lang]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var base = a.getAttribute('data-base');
      var h = window.location.hash;
      if (base) { a.setAttribute('href', base + h); }
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      if (h && base) { e.preventDefault(); window.location.href = base + h; }
    });
  });

  /* reveal */
  var rv = $$('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rv.forEach(function (el) { io.observe(el); });
  } else { rv.forEach(function (el) { el.classList.add('in'); }); }

  /* booking form -> whatsapp */
  var form = $('#book');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = ($('#b-name').value || '').trim();
      var phone = ($('#b-phone').value || '').trim();
      var car = ($('#b-car').value || '').trim();
      var pkg = $('#b-pkg').value;
      var err = $('#b-err');
      if (name.length < 2) { err.textContent = window.__G.errName; err.style.display = 'block'; $('#b-name').focus(); return; }
      if (phone.replace(/\D/g, '').length < 10) { err.textContent = window.__G.errPhone; err.style.display = 'block'; $('#b-phone').focus(); return; }
      err.style.display = 'none';
      var lines = [window.__G.msgIntro, ''];
      lines.push(window.__G.lblPkg + ': ' + pkg);
      if (car) lines.push(window.__G.lblCar + ': ' + car);
      lines.push(window.__G.lblName + ': ' + name);
      lines.push(window.__G.lblPhone + ': ' + phone);
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
      var ok = $('#b-ok');
      ok.textContent = window.__G.okMsg;
      ok.style.display = 'block';
    });
  }
  /* bottom bar: out of the way while reading, back when scrolling up */
  var bar = $('.sticky');
  if (bar) {
    var lastY = window.pageYOffset, tick = false;
    var covers = function () {
      /* where the bar will land, not where it is mid-animation */
      var h = bar.offsetHeight, vh = window.innerHeight, vw = window.innerWidth;
      var top = vh - 10 - h, bottom = vh - 10;
      var els = document.querySelectorAll('.pprice, .pcta .btn, .band .btn, .book .btn, .cmp'), i, b;
      for (i = 0; i < els.length; i++) {
        b = els[i].getBoundingClientRect();
        if (b.width && b.bottom > top && b.top < bottom && b.right > 12 && b.left < vw - 12) return true;
      }
      return false;
    };
    var upd = function () {
      var y = window.pageYOffset;
      if (y < 520 || y > lastY + 8) { bar.classList.add('hide'); }
      else if (y < lastY - 8) {
        bar.classList.remove('hide');
        if (covers()) bar.classList.add('hide');
      }
      lastY = y; tick = false;
    };
    bar.classList.add('hide');
    window.addEventListener('scroll', function () {
      if (!tick) { tick = true; window.requestAnimationFrame(upd); }
    }, { passive: true });
  }
})();
