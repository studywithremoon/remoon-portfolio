/* © 2026 Remoon Esam. All rights reserved. */
/* Fills the small "visits to this site so far" line from the site counter.
   The number is reused across pages for up to a minute, so every page in a visit
   shows the same figure and the counter is asked at most once a minute
   (that keeps the counter's database reads low). The last
   number seen is kept in localStorage so the line paints instantly, and the line
   only ever appears with a real number. */
(function () {
  var p = document.querySelector('p.visits');
  var n = document.getElementById('pvnum');
  if (!p || !n) return;
  var SKEY = 'rcv', LKEY = 'rcv-last', TTL = 60000;
  var URL = 'https://remoon-hits-api.khedma-app.workers.dev/stats?s=remoon.is-a.dev';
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
  /* the label must never sit there with an empty number: paint whatever the page
     baked in (data-fb) or the last value we saw, before the request goes out. */
  if (!String(n.textContent || '').trim()) {
    var _fb = +(n.getAttribute('data-fb') || 0) || last;
    if (_fb > 0) { n.textContent = fmt(_fb); p.removeAttribute('hidden'); }
  }
  /* first visit on this device: paint the number baked into the page instead of
     leaving the line empty, then the live call below replaces it. */
  if (!show(last)) { try { show(+(n.getAttribute('data-fb') || 0)); } catch (e) {} }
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
  /* one number, up to three tries: a slow first call must not leave the line empty */
  var tries = 0;
  function attempt() {
    tries++;
    fetch(URL, opts)
      .then(function (r) { return r.json(); })
      .then(function (o) {
        var t = +o.total;
        if (!(t >= 2000)) throw new Error('no number');
        remember(t);
        show(t);
      })
      .catch(function () {
        if (tries < 3 && !(last >= 2000)) setTimeout(attempt, 3000);
      })
      .then(done);
  }
  try { attempt(); } catch (e) { done(); }
})();

/* CV pages: tree and gift counts come from the wish tree's own stats, on the same
   call as the visits number. If a field is missing the printed number stays as it is.
   Lives in this file because the CV page policy blocks inline scripts. */
(function () {
  try {
    if (!document.getElementById('cvtrees') && !document.getElementById('cvgifts')) return;
    fetch('https://giftree.pages.dev/api/stats', { mode: 'cors', credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (o) {
        var v = +o.views;
        if (v >= 30000) { var ve = document.getElementById('cvvisits'); if (ve) ve.textContent = v.toLocaleString('en-US'); }
        var t = +o.trees, g = +o.gifts;
        if (t > 0) { var te = document.getElementById('cvtrees'); if (te) te.textContent = t.toLocaleString('en-US'); }
        if (g > 0) { var ge = document.getElementById('cvgifts'); if (ge) ge.textContent = g.toLocaleString('en-US'); }
      })
      .catch(function () {});
  } catch (e) {}
})();
