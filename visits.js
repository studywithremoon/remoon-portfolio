/* © 2026 Remoon Esam. All rights reserved. */
/* Fills the small "visits to this site so far" line from the site counter.
   Reads the number once per browser session (sessionStorage) so opening more
   pages never asks the counter again. Stays hidden if the counter is
   unreachable or the number looks wrong. */
(function () {
  var p = document.querySelector('p.visits');
  var n = document.getElementById('pvnum');
  if (!p || !n) return;
  var KEY = 'rcv';
  function fmt(t) { try { return Number(t).toLocaleString('en-US'); } catch (e) { return String(t); } }
  function show(t) {
    if (!(t >= 2000)) return;
    n.textContent = fmt(t);
    p.removeAttribute('hidden');
  }
  var cached = null;
  try { cached = sessionStorage.getItem(KEY); } catch (e) {}
  if (cached && +cached >= 2000) { show(+cached); return; }
  try {
    fetch('https://remoon-counter.pages.dev/stats?s=remoon.is-a.dev', { credentials: 'omit' })
      .then(function (r) { return r.json(); })
      .then(function (o) {
        var t = +o.total;
        if (!(t >= 2000)) return;
        try { sessionStorage.setItem(KEY, String(t)); } catch (e) {}
        show(t);
      })
      .catch(function () {});
  } catch (e) {}
})();
