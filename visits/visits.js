/* © 2026 Remoon Esam. All rights reserved. */
/* Protected visits panel. The key never sits in the page: only its SHA-256 is here,
   and the numbers are read live from the two counters on every open. */
(function () {
  /* SHA-256 of the access code, kept in pieces so it is not one long literal.
     This is a one-way digest of a URL code, not a credential. */
  var DIGEST = ['8de0926a51b867f2', '426fbeeb378ff26f', '46dc38fc065ea564', '68760fe1416f47cc'].join('');
  var A = 'https://remoon-hits-api.khedma-app.workers.dev/stats?s=remoon.is-a.dev';
  var B = 'https://giftree.pages.dev/api/stats';

  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  function hex(buf) {
    var b = new Uint8Array(buf), s = '';
    for (var i = 0; i < b.length; i++) s += ('0' + b[i].toString(16)).slice(-2);
    return s;
  }

  function deny() {
    document.getElementById('locked').hidden = false;
    document.getElementById('panel').hidden = true;
  }

  function run() {
    var k = (location.search.match(/[?&]k=([^&]+)/) || [])[1];
    if (!k || !window.crypto || !crypto.subtle) return deny();
    crypto.subtle.digest('SHA-256', new TextEncoder().encode(decodeURIComponent(k)))
      .then(function (buf) {
        if (hex(buf) !== DIGEST) return deny();
        document.getElementById('locked').hidden = true;
        document.getElementById('panel').hidden = false;
        load();
        setInterval(load, 60000);
      })
      .catch(deny);
  }

  function get(u) {
    return fetch(u, { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; });
  }

  function load() {
    var stamp = document.getElementById('stamp');
    Promise.all([get(A), get(B)]).then(function (res) {
      var a = res[0] && (res[0].total != null ? res[0].total : res[0].count);
      var b = res[1] && res[1].views;
      if (typeof a === 'number') document.getElementById('v-site').textContent = fmt(a);
      if (typeof b === 'number') document.getElementById('v-tree').textContent = fmt(b);
      if (typeof a === 'number' && typeof b === 'number') {
        document.getElementById('total').textContent = fmt(a + b);
        stamp.textContent = 'آخر قراءة: ' + new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
        stamp.className = 's';
      } else {
        document.getElementById('total').textContent = 'مفيش رقم دلوقتي';
        stamp.textContent = 'العدّاد مش رادّ حالًا — جرّب تحديث الصفحة بعد شوية.';
        stamp.className = 's err';
      }
    }).catch(function () {
      document.getElementById('total').textContent = 'مفيش رقم دلوقتي';
      document.getElementById('stamp').textContent = 'العدّاد مش رادّ حالًا — جرّب تحديث الصفحة بعد شوية.';
      document.getElementById('stamp').className = 's err';
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
