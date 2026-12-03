/* Remoon Esam - portfolio loader: visitor counter + share button.
   The portfolio page loads this one file; it pulls the shared scripts from the site root,
   so the big page itself does not need to be edited. */
(function () {
  try {
    function add(src, attrs) {
      try {
        var s = document.createElement('script');
        s.src = src;
        for (var k in attrs) { if (attrs.hasOwnProperty(k)) s.setAttribute(k, attrs[k]); }
        (document.head || document.documentElement).appendChild(s);
      } catch (e) {}
    }
    var base = 'https://studywithremoon.github.io/';
    add(base + 'counter.js', { 'data-site': 'pf' });
    add(base + 'share.js', { 'data-nums': '1', 'data-site': 'pf' });
  } catch (e) {}
})();
