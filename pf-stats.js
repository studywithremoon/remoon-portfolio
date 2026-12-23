/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* Live numbers for the work cards. Every figure comes from a live endpoint at load time:
   the site's own counter for page numbers, and the Wishing Tree's stats API for the tree.
   Nothing is hard-coded: if a fetch fails or a site has no rows, its numbers stay hidden. */
(function () {
  var B = 'https://remoon-counter.pages.dev';
  var TREE = 'https://giftree.pages.dev/api/stats';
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

  function num(u) {
    return fetch(u, { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });
  }

  Promise.all([
    num(B + '/all'),
    num(B + '/paths?s=remoon.is-a.dev'),
    num(B + '/paths?s=giftree.pages.dev'),
    num(TREE)
  ]).then(function (res) {
    var all = res[0] || {}, rp = (res[1] && res[1].paths) || [], gp = (res[2] && res[2].paths) || [];
    var tree = res[3] || {};
    var sites = all.sites || [];
    var siteTotal = 0, treeViews = 0, treeCount = 0;

    sites.forEach(function (s) {
      if (s.site === 'remoon.is-a.dev') siteTotal += (s.total || 0);
    });
    if (typeof tree.views === 'number') treeViews = tree.views;
    if (typeof tree.trees === 'number') treeCount = tree.trees;

    /* The combined figure only exists when both live sources answered. */
    if (siteTotal > 0 && treeViews > 0) fill('total', fmt(siteTotal + treeViews));

    nodes.forEach(function (el) {
      var key = el.getAttribute('data-stats');
      if (key === 'total') return;
      if (key.indexOf('path:') === 0) {
        var p = key.slice(5), n = 0;
        rp.forEach(function (x) { if (x.path === p || x.path.indexOf(p) === 0) n += (x.total || 0); });
        if (n >= 2000) fill(key, fmt(n) + ' زيارة');
      }
      if (key === 'giftree') {
        if (treeViews < 2000) return;
        var txt = fmt(treeViews) + ' زيارة';
        if (treeCount > 0) txt += ' · ' + treeCount.toLocaleString('ar-EG') + ' شجرة';
        fill(key, txt);
      }
      if (key === 'giftree-paths' && gp.length) {
        var g = 0;
        gp.forEach(function (x) { g += (x.total || 0); });
        if (g >= 2000) fill(key, fmt(g) + ' زيارة');
      }
    });
  }).catch(function () {});
})();
