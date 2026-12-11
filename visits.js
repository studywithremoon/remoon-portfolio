/* © 2026 Remoon Esam. All rights reserved. */
/* Fills the small "visits to this site so far" line from the site counter.
   The number is read once per browser session; the last number seen is kept in
   localStorage so it paints instantly on the next visit. If the counter cannot
   be reached the line still shows, with a dash when no number is known yet. */
(function () {
  var p = document.querySelector('p.visits');
  var n = document.getElementById('pvnum');
  if (!p || !n) return;
  var SKEY = 'rcv', LKEY = 'rcv-last';
  var URL = 'https://remoon-counter.pages.dev/stats?s=remoon.is-a.dev';
  function fmt(t) { try { return Number(t).toLocaleString('en-US'); } catch (e) { return String(t); } }
  function show(t) {
    if (!(t >= 2000)) return false;
    n.textContent = fmt(t);
    p.removeAttribute('hidden');
    return true;
  }
  function dash() {
    if (!n.textContent) n.textContent = '—';
    p.removeAttribute('hidden');
  }
  var sess = 0, last = 0;
  try { sess = +(sessionStorage.getItem(SKEY) || 0); } catch (e) {}
  try { last = +(localStorage.getItem(LKEY) || 0); } catch (e) {}
  if (sess >= 2000 && show(sess)) return;
  if (last >= 2000) show(last);
  function got(t) {
    if (!(t >= 2000)) return false;
    try { sessionStorage.setItem(SKEY, String(t)); } catch (e) {}
    try { localStorage.setItem(LKEY, String(t)); } catch (e) {}
    return show(t);
  }
  function go(tries) {
    try {
      fetch(URL, { credentials: 'omit' })
        .then(function (r) { return r.json(); })
        .then(function (o) { if (!got(+o.total)) { if (tries > 0) setTimeout(function () { go(tries - 1); }, 2500); else dash(); } })
        .catch(function () { if (tries > 0) setTimeout(function () { go(tries - 1); }, 2500); else dash(); });
    } catch (e) { dash(); }
  }
  go(1);
})();
