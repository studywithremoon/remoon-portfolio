/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* Course progress: a bar with "done X of Y" on each course page, and the same count
   on the home cards. Reads the local record the lessons already write
   (localStorage key remoon-academy-v1). Nothing leaves the device, no server needed. */
(function () {
  var KEY = 'remoon-academy-v1';
  function g(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function ar(s) { return String(s).replace(/[0-9]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'[+c]; }); }
  function isAr() { return (document.documentElement.lang || 'ar').toLowerCase().indexOf('ar') === 0; }
  function n(s) { return isAr() ? ar(s) : String(s); }
  function counts(k) {
    var s = g(KEY, {}), ls = (window.COURSES && COURSES[k] && COURSES[k].lessons) || [], d = 0;
    for (var i = 0; i < ls.length; i++) { if (s[k] && s[k][i]) d++; }
    return { d: d, t: ls.length };
  }
  function label(d, t) {
    if (d >= t && t) return isAr() ? 'خلصت الكورس كله ✓' : 'Course complete ✓';
    return isAr() ? 'خلصت ' + ar(d) + ' من ' + ar(t) + ' درس' : d + ' of ' + t + ' lessons done';
  }
  function style() {
    if (document.getElementById('pgb-css')) return;
    var st = document.createElement('style');
    st.id = 'pgb-css';
    st.textContent = '.pgb{max-width:100%;box-sizing:border-box;padding:11px 13px;margin:14px 0;border:1px solid rgba(201,169,97,.35);border-radius:12px;background:rgba(201,169,97,.07);font:inherit}' +
      '.pgb-t{display:flex;flex-wrap:wrap;gap:6px;justify-content:space-between;align-items:center;font-size:13.5px;line-height:1.6;margin-bottom:7px}' +
      '.pgb-t b{font-weight:700}' +
      '.pgb-r{height:8px;border-radius:99px;background:rgba(255,255,255,.12);overflow:hidden}' +
      '.pgb-r i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#c9a961,#e6c987);transition:width .35s ease}' +
      '.pgb.done{border-color:rgba(52,211,153,.5);background:rgba(52,211,153,.08)}' +
      '.pgb.done .pgb-r i{background:linear-gradient(90deg,#34d399,#6ee7b7)}' +
      '@media(max-width:360px){.pgb{padding:9px 10px}.pgb-t{font-size:12.5px}}';
    document.head.appendChild(st);
  }
  function barFor(d, t) {
    var p = t ? Math.round(d / t * 100) : 0;
    var w = document.createElement('div');
    w.className = 'pgb' + (t && d >= t ? ' done' : '');
    w.innerHTML = '<div class="pgb-t"><span>' + label(d, t) + '</span><b>' + n(p) + '%</b></div>' +
      '<div class="pgb-r"><i style="width:' + p + '%"></i></div>';
    return w;
  }
  function run() {
    style();
    var app = document.getElementById('app');
    if (!app || !window.COURSES) return;
    var p = location.hash.replace(/^#\/?/, '').split('/');
    if (p[0] === 'course' && COURSES[p[1]]) {
      var ls = app.querySelector('.lessons');
      if (!ls) return;
      if (ls.parentNode.querySelector('.pgb')) return;
      var c = counts(p[1]);
      if (!c.t) return;
      ls.parentNode.insertBefore(barFor(c.d, c.t), ls);
    } else if (!p[0] || p[0] === 'home') {
      var cards = app.querySelectorAll('.card');
      for (var i = 0; i < cards.length; i++) {
        var card = cards[i], m = (card.getAttribute('href') || '').match(/#\/course\/([a-z0-9_-]+)/i);
        if (!m) continue;
        var k = m[1], c2 = counts(k);
        if (!c2.t) continue;
        var pct = card.querySelector('.pct');
        if (pct && pct.firstElementChild) pct.firstElementChild.textContent = label(c2.d, c2.t);
        if (c2.d >= c2.t && !card.querySelector('.pgbdone')) {
          var tag = document.createElement('span');
          tag.className = 'pgbdone';
          tag.textContent = isAr() ? ' ✓' : ' ✓';
          pct.appendChild(tag);
        }
      }
    }
  }
  window.addEventListener('hashchange', function () { setTimeout(run, 80); });
  window.addEventListener('DOMContentLoaded', function () { setTimeout(run, 220); });
  setTimeout(run, 280);
})();
