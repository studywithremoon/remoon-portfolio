/* Remoon Esam - visitor counter (GoatCounter, free).
   Usage: <script src="https://remoon.is-a.dev/counter.js" data-site="rafeeq" defer></script>
   Never blocks the page: the counter loads after the page, every call is guarded.
   Shows the real number from GoatCounter inside [data-rc-visits], .rs-credit, .cr-credit or footer.
   If the number can't be read, nothing is shown; counting keeps working. */
(function () {
  try {
    var me = document.currentScript;
    if (!me) { var all = document.getElementsByTagName('script'); me = all[all.length - 1]; }
    var site = (me && me.getAttribute('data-site')) || '';
    if (!site) return;

    var store = null;
    try { store = window.localStorage; } catch (e) { store = null; }
    function get(k) { try { return store ? store.getItem(k) : null; } catch (e) { return null; } }
    function set(k, v) { try { if (store) store.setItem(k, v); } catch (e) {} }

    try {
      var q = new URLSearchParams(location.search);
      if (q.get('owner') === '1') { set('rc-owner', '1'); }
      if (q.get('owner') === '0') { try { if (store) store.removeItem('rc-owner'); } catch (e) {} }
    } catch (e) {}

    function d2(n) { return (n < 10 ? '0' : '') + n; }
    var now = new Date();
    var day = now.getFullYear() + '-' + d2(now.getMonth() + 1) + '-' + d2(now.getDate());

    function num(v) {
      var n = parseInt(String(v == null ? '' : v).replace(/[^\d]/g, ''), 10);
      return isFinite(n) ? n : 0;
    }

    function showVisits() {
      try {
        var host = 'https://studywithremoon.goatcounter.com/counter/' + encodeURIComponent('/' + site + '/') + '.json';
        fetch(host, { cache: 'no-store' })
          .then(function (r) { return r.json(); })
          .then(function (d) {
            var n = num(d && (d.count_unique || d.count));
            if (n < 1) return;
            var box = document.querySelector('[data-rc-visits]') ||
                      document.querySelector('.rs-credit') ||
                      document.querySelector('.cr-credit') ||
                      document.querySelector('footer');
            if (!box) return;
            var el = document.createElement('span');
            el.setAttribute('data-rc-visits', '');
            el.style.cssText = 'display:block;margin-top:6px;font-size:12.5px;opacity:.72;letter-spacing:0';
            var ar = (document.documentElement.lang || 'ar').toLowerCase().indexOf('ar') === 0;
            el.textContent = (ar ? 'زوار الموقع: ' : 'Visitors: ') + n.toLocaleString('en-US');
            box.appendChild(el);
          })
          .catch(function () {});
      } catch (e) {}
    }

    if (get('rc-owner') === '1') { return; }
    if (get('skipgc') === 't') { return; }
    if (navigator.doNotTrack === '1' || window.doNotTrack === '1') { return; }

    window.goatcounter = window.goatcounter || {};
    window.goatcounter.path = function () { return '/' + site + '/'; };
    window.goatcounter.allow_local = false;

    function boot() {
      try {
        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://gc.zgo.at/count.js';
        s.setAttribute('data-goatcounter', 'https://studywithremoon.goatcounter.com/count');
        s.onload = function () {
          try {
            var k = 'rc-d-' + site + '-' + day;
            if (!get(k) && window.goatcounter && window.goatcounter.count) {
              set(k, '1');
              window.goatcounter.count({ path: '/' + site + '/d/' + day, title: document.title, event: true });
            }
          } catch (e) {}
        };
        s.onerror = function () {};
        (document.head || document.documentElement).appendChild(s);
      } catch (e) {}
      showVisits();
    }
    if (document.readyState === 'complete') { boot(); }
    else { window.addEventListener('load', function () { boot(); }, { once: true }); }
  } catch (e) {}
})();
