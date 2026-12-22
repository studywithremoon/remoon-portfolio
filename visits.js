/* © 2026 Remoon Esam. All rights reserved. */
/* Fills the small "visits / visitors" line from the site counter.
   Visits = pages recorded. Visitors = distinct people per day, counted by the
   counter from a hash that changes every day: no cookie, nothing kept between days.
   The pair is reused across pages for up to a minute, so every page in a visit
   shows the same figures and the counter is asked at most once a minute
   (that keeps the counter's database reads low). The last numbers seen are kept
   in localStorage so the line paints instantly, and the line only ever appears
   with a real number. */
(function () {
  var p = document.querySelector('p.visits');
  var n = document.getElementById('pvnum');
  var v = document.getElementById('pvvis');
  if (!p || !n) return;
  var SKEY = 'rcv', LKEY = 'rcv-last', VKEY = 'rcv-vis', TTL = 60000;
  var URL = 'https://remoon-hits-api.khedma-app.workers.dev/stats?s=remoon.is-a.dev';
  function fmt(t) { try { return Number(t).toLocaleString('en-US'); } catch (e) { return String(t); } }
  function show(t, u) {
    if (!(t >= 2000)) return false;
    n.textContent = fmt(t);
    if (v && u >= 0) v.textContent = fmt(u);
    p.removeAttribute('hidden');
    return true;
  }
  function remember(t, u) {
    try { sessionStorage.setItem(SKEY, JSON.stringify({ t: t, u: u, ts: Date.now() })); } catch (e) {}
    try { localStorage.setItem(LKEY, String(t)); } catch (e) {}
    if (u >= 0) { try { localStorage.setItem(VKEY, String(u)); } catch (e) {} }
  }
  var cached = null, last = 0, lastVis = -1;
  try { cached = JSON.parse(sessionStorage.getItem(SKEY) || 'null'); } catch (e) {}
  try { last = +(localStorage.getItem(LKEY) || 0); } catch (e) {}
  try { lastVis = +(localStorage.getItem(VKEY) || -1); } catch (e) {}
  if (cached && cached.t >= 2000 && (Date.now() - cached.ts) < TTL && show(cached.t, cached.u)) return;
  /* the label must never sit there with an empty number: paint whatever the page
     baked in (data-fb) or the last values we saw, before the request goes out. */
  if (!String(n.textContent || '').trim()) {
    var _fb = +(n.getAttribute('data-fb') || 0) || last;
    if (_fb > 0) { n.textContent = fmt(_fb); p.removeAttribute('hidden'); }
  }
  if (!show(last, lastVis)) { try { show(+(n.getAttribute('data-fb') || 0), lastVis); } catch (e) {} }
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
  /* one answer, up to three tries: a slow first call must not leave the line empty */
  var tries = 0;
  function attempt() {
    tries++;
    fetch(URL, opts)
      .then(function (r) { return r.json(); })
      .then(function (o) {
        var t = +o.total;
        if (!(t >= 2000)) throw new Error('no number');
        var u = (typeof o.visitors === 'number') ? o.visitors : -1;
        remember(t, u);
        show(t, u);
      })
      .catch(function () {
        if (tries < 3 && !(last >= 2000)) setTimeout(attempt, 3000);
      })
      .then(done);
  }
  try { attempt(); } catch (e) { done(); }
})();
