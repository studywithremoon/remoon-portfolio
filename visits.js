/* © 2026 Remoon Esam. All rights reserved. */
/* Fills the small "visits to this site so far" line from the site counter.
   The number is read once per browser session, and the last number seen is kept
   in localStorage so it paints instantly on later visits. The line only ever
   appears with a real number: if the counter does not answer within two seconds
   and nothing is known yet, the line stays hidden. */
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
  var sess = 0, last = 0;
  try { sess = +(sessionStorage.getItem(SKEY) || 0); } catch (e) {}
  try { last = +(localStorage.getItem(LKEY) || 0); } catch (e) {}
  if (sess >= 2000 && show(sess)) return;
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
        try { sessionStorage.setItem(SKEY, String(t)); } catch (e) {}
        try { localStorage.setItem(LKEY, String(t)); } catch (e) {}
        show(t);
      })
      .catch(function () {})
      .then(done);
  } catch (e) { done(); }
})();
