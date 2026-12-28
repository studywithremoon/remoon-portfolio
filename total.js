/* © 2026 Remoon Esam. All rights reserved. */
/* Fills the "total visits" card on the portfolio from the two live counters.
   Each counter is read on its own and the last good pair is kept, so a slow or
   failing source never blanks the card and never invents a figure. */
(function () {
  var card = document.getElementById('totalcard');
  var num = document.getElementById('totalnum');
  var split = document.getElementById('totalsplit');
  if (!card || !num) return;

  var A = 'https://remoon-hits-api.khedma-app.workers.dev/stats?s=remoon.is-a.dev';
  var B = 'https://giftree.pages.dev/api/stats';
  var TTL = 60000, K = 'rctotal2';
  var lang = (document.documentElement.lang || 'ar').toLowerCase().slice(0, 2) === 'en' ? 'en' : 'ar';

  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  function paint(site, tree) {
    num.textContent = fmt(site + tree);
    if (split) {
      var extra = split.nextElementSibling;
      if (extra && extra.tagName === 'SPAN') extra.style.display = 'none';
      split.innerHTML = '';
      var pairs = lang === 'en' ? [['Site', site], ['Tree', tree]] : [['الموقع', site], ['الشجرة', tree]];
      for (var i = 0; i < pairs.length; i++) {
        if (i) {
          var d = document.createElement('span');
          d.className = 'tc-d';
          d.textContent = '·';
          split.appendChild(d);
        }
        var s = document.createElement('span');
        s.className = 'tc-p';
        s.textContent = pairs[i][0] + ' ' + fmt(pairs[i][1]);
        split.appendChild(s);
      }
    }
    card.hidden = false;
  }

  var cached = null;
  try { cached = JSON.parse(localStorage.getItem(K) || 'null'); } catch (e) {}
  var fresh = cached && cached.t && (Date.now() - cached.t) < TTL;
  if (fresh && typeof cached.a === 'number' && typeof cached.b === 'number') paint(cached.a, cached.b);

  function readNum(u) {
    var ctl = null, timer = null;
    try { if (typeof AbortController !== 'undefined') { ctl = new AbortController(); timer = setTimeout(function () { try { ctl.abort(); } catch (e) {} }, 6000); } } catch (e) {}
    return fetch(u, { cache: 'no-store', signal: ctl ? ctl.signal : undefined })
      .then(function (r) { if (timer) clearTimeout(timer); return r.ok ? r.json() : null; })
      .then(function (o) {
        if (!o) return null;
        if (typeof o.total === 'number') return o.total;
        if (typeof o.views === 'number') return o.views;
        return null;
      })
      .catch(function () { if (timer) clearTimeout(timer); return null; });
  }

  Promise.all([readNum(A), readNum(B)]).then(function (v) {
    var a = v[0] != null ? v[0] : (cached && typeof cached.a === 'number' ? cached.a : null);
    var b = v[1] != null ? v[1] : (cached && typeof cached.b === 'number' ? cached.b : null);
    if (a == null || b == null) return;
    paint(a, b);
    try { localStorage.setItem(K, JSON.stringify({ a: a, b: b, t: Date.now() })); } catch (e) {}
  });
})();
