/* © 2026 Remoon Esam. All rights reserved. */
/* Fills the "total visits" card on the portfolio from the two live counters.
   The number is read when the page opens (cached at most a minute per session),
   and the card stays hidden if either counter fails — it never shows a made-up figure. */
(function () {
  var card = document.getElementById('totalcard');
  var num = document.getElementById('totalnum');
  var split = document.getElementById('totalsplit');
  if (!card || !num) return;

  var A = 'https://remoon-hits-api.khedma-app.workers.dev/stats?s=remoon.is-a.dev';
  var B = 'https://giftree.pages.dev/api/stats';
  var TTL = 60000, K = 'rctotal';

  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  function paint(site, tree) {
    num.textContent = fmt(site + tree);
    if (split) split.textContent = fmt(site) + ' + ' + fmt(tree);
    card.hidden = false;
  }

  try {
    var raw = sessionStorage.getItem(K);
    if (raw) {
      var o = JSON.parse(raw);
      if (o && o.t && (Date.now() - o.t) < TTL && o.a >= 0 && o.b >= 0) { paint(o.a, o.b); return; }
    }
  } catch (e) {}

  function get(u) {
    return fetch(u, { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; });
  }

  Promise.all([get(A), get(B)]).then(function (res) {
    var a = res[0] && (res[0].total != null ? res[0].total : res[0].count);
    var b = res[1] && res[1].views;
    if (typeof a !== 'number' || typeof b !== 'number') return;
    paint(a, b);
    try { sessionStorage.setItem(K, JSON.stringify({ a: a, b: b, t: Date.now() })); } catch (e) {}
  }).catch(function () {});
})();
