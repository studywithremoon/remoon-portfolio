/* © 2026 Remoon Esam. All rights reserved. — fills the visitor number the app renders as "—" */
(function () {
  var tries = 0;
  function paint(t) { var b = document.getElementById('pvnum'); if (b && t >= 2000) b.textContent = Number(t).toLocaleString('en-US'); }
  function fill() {
    var b = document.getElementById('pvnum');
    if (!b) { if (tries++ < 40) return setTimeout(fill, 400); return; }
    try { paint(+(localStorage.getItem('rcv-last') || 0)); } catch (e) {}
    try {
      fetch('https://remoon-hits-api.khedma-app.workers.dev/stats?s=remoon.is-a.dev', { credentials: 'omit' })
        .then(function (r) { return r.json(); })
        .then(function (o) { var t = +o.total; paint(t); try { localStorage.setItem('rcv-last', String(t)); } catch (e) {} })
        .catch(function () {});
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill); else fill();
})();
