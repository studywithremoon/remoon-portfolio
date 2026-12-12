/* © 2026 Remoon Esam. All rights reserved. */
/* Fills the small "visits to this site so far" line from the site counter.
   The number is reused across pages for up to half an hour, so every page in a visit
   shows the same figure and the counter is asked at most once every 30 minutes
   (that keeps the counter's database reads low). The last
   number seen is kept in localStorage so the line paints instantly, and the line
   only ever appears with a real number. */
(function () {
  var p = document.querySelector('p.visits');
  var n = document.getElementById('pvnum');
  if (!p || !n) return;
  var SKEY = 'rcv', LKEY = 'rcv-last', TTL = 1800000;
  var URL = 'https://remoon-counter.pages.dev/stats?s=remoon.is-a.dev';
  function fmt(t) { try { return Number(t).toLocaleString('en-US'); } catch (e) { return String(t); } }
  function show(t) {
    if (!(t >= 2000)) return false;
    n.textContent = fmt(t);
    p.removeAttribute('hidden');
    return true;
  }
  function remember(t) {
    try { sessionStorage.setItem(SKEY, JSON.stringify({ t: t, ts: Date.now() })); } catch (e) {}
    try { localStorage.setItem(LKEY, String(t)); } catch (e) {}
  }
  var cached = null, last = 0;
  try { cached = JSON.parse(sessionStorage.getItem(SKEY) || 'null'); } catch (e) {}
  try { last = +(localStorage.getItem(LKEY) || 0); } catch (e) {}
  if (cached && cached.t >= 2000 && (Date.now() - cached.ts) < TTL && show(cached.t)) return;
  show(last);
  var ctrl = null, timer = null;
  try {
    if (typeof AbortController !== 'undefined') {
      ctrl = new AbortController();
      timer = setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, 2000);
    }
  } catch (e) {}
  var opts = { credentials: 'omit' };
  if (ctrl) opts.signal = ctrl.signal;
  function done() { if (timer) { clearTimeout(timer); timer = null; } }
  try {
    fetch(URL, opts)
      .then(function (r) { return r.json(); })
      .then(function (o) {
        var t = +o.total;
        if (!(t >= 2000)) return;
        remember(t);
        show(t);
      })
      .catch(function () {})
      .then(done);
  } catch (e) { done(); }
})();
