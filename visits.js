/* © 2026 Remoon Esam. All rights reserved. */
/* Fills the small "visits to this site so far" line from the site counter.
   Stays hidden if the counter is unreachable or the number looks wrong. */
(function () {
  var p = document.querySelector('p.visits');
  var n = document.getElementById('pvnum');
  if (!p || !n) return;
  function fmt(t) { try { return Number(t).toLocaleString('en-US'); } catch (e) { return String(t); } }
  try {
    fetch('https://remoon-counter.pages.dev/stats?s=remoon.is-a.dev', { cache: 'no-store', credentials: 'omit' })
      .then(function (r) { return r.json(); })
      .then(function (o) {
        var t = +o.total;
        if (!(t >= 2000)) return;
        n.textContent = fmt(t);
        p.removeAttribute('hidden');
      })
      .catch(function () {});
  } catch (e) {}
})();
