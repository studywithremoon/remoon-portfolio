/* Live numbers for the work cards. Reads remoon-counter.pages.dev at load.
   Nothing is hard-coded: if a fetch fails or a site has no rows, its numbers stay hidden. */
(function () {
  var B = 'https://remoon-counter.pages.dev';
  var nodes = [].slice.call(document.querySelectorAll('[data-stats]'));
  if (!nodes.length || !window.fetch) return;
  var fmt = function (n) { return n.toLocaleString('en-US'); };

  function fill(key, text) {
    nodes.forEach(function (el) {
      if (el.getAttribute('data-stats') === key) {
        el.textContent = text;
        el.hidden = false;
      }
    });
  }

  Promise.all([
    fetch(B + '/all', { cache: 'no-store' }).then(function (r) { return r.json(); }),
    fetch(B + '/paths?s=remoon.is-a.dev', { cache: 'no-store' }).then(function (r) { return r.json(); }),
    fetch(B + '/paths?s=giftree.pages.dev', { cache: 'no-store' }).then(function (r) { return r.json(); })
  ]).then(function (res) {
    var all = res[0] || {}, rp = (res[1] && res[1].paths) || [], gp = (res[2] && res[2].paths) || [];
    var sites = all.sites || [], total = 0;
    sites.forEach(function (s) {
      if (s.site === 'remoon.is-a.dev' || s.site === 'giftree.pages.dev') total += (s.total || 0);
    });
    if (total) fill('total', fmt(total));

    nodes.forEach(function (el) {
      var key = el.getAttribute('data-stats');
      if (key === 'total') return;
      if (key.indexOf('path:') === 0) {
        var p = key.slice(5), n = 0;
        rp.forEach(function (x) { if (x.path === p || x.path.indexOf(p) === 0) n += (x.total || 0); });
        if (n) fill(key, fmt(n) + ' زيارة');
      }
      if (key === 'giftree') {
        var g = 0, trees = 0;
        sites.forEach(function (s) { if (s.site === 'giftree.pages.dev') g = s.total || 0; });
        gp.forEach(function (x) { if (x.path.indexOf('/t/') === 0) trees++; });
        if (g) fill(key, fmt(g) + ' زيارة' + (trees ? ' · ' + fmt(trees) + ' شجرة' : ''));
      }
    });
  }).catch(function () {});
})();
