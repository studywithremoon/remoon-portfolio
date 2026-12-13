/* © 2026 Remoon Esam. All rights reserved. */
/* Move your progress to another device with a link. No account, no server:
   the link carries only completed lessons and passed exams, encoded in the URL fragment. */
(function () {
  var KEY = 'remoon-academy-v1', PASS = 'skl-pass', CERT = 'skl-certs';
  function g(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function sv(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function ar(s) { return String(s).replace(/[0-9]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'[+c]; }); }
  function enc(s) {
    var b = btoa(unescape(encodeURIComponent(s)));
    return b.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function dec(s) {
    s = String(s).replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    return decodeURIComponent(escape(atob(s)));
  }
  function pack() {
    return enc(JSON.stringify({ v: 1, p: g(KEY, {}), x: g(PASS, {}), c: g(CERT, {}) }));
  }
  function counts() {
    var p = g(KEY, {}), n = 0;
    for (var k in p) { if (!p.hasOwnProperty(k)) continue; for (var i in p[k]) { if (p[k][i]) n++; } }
    return n;
  }
  function merge(obj) {
    var added = 0;
    var p = g(KEY, {});
    for (var k in obj.p || {}) {
      if (!obj.p.hasOwnProperty(k)) continue;
      if (!p[k]) p[k] = {};
      for (var i in obj.p[k]) {
        if (!obj.p[k].hasOwnProperty(i)) continue;
        if (obj.p[k][i] && !p[k][i]) { p[k][i] = true; added++; }
      }
    }
    sv(KEY, p);
    var x = g(PASS, {}), xa = 0;
    for (var c in obj.x || {}) {
      if (obj.x.hasOwnProperty(c) && obj.x[c] && !x[c]) { x[c] = obj.x[c]; xa++; }
    }
    sv(PASS, x);
    var cert = g(CERT, {}), ca = 0;
    for (var d in obj.c || {}) {
      if (obj.c.hasOwnProperty(d) && obj.c[d] && !cert[d]) { cert[d] = obj.c[d]; ca++; }
    }
    sv(CERT, cert);
    return { lessons: added, exams: xa, certs: ca };
  }
  function link() {
    return location.origin + '/ra-k7f3q9/#/sync/' + pack();
  }
  function style() {
    if (document.getElementById('ps-css')) return;
    var st = document.createElement('style');
    st.id = 'ps-css';
    st.textContent = '.ps{border:1px solid rgba(201,169,97,.35);background:rgba(201,169,97,.07);border-radius:12px;padding:12px 14px;margin:16px 0}' +
      '.ps h3{margin:0 0 6px;font-size:17px}' +
      '.ps p{margin:0 0 10px;font-size:14px;line-height:1.7;opacity:.9}' +
      '.ps .row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
      '.ps button{font:inherit;font-size:14px;padding:9px 14px;border-radius:10px;border:1px solid rgba(201,169,97,.5);background:rgba(201,169,97,.16);color:inherit;cursor:pointer}' +
      '.ps button.alt{background:transparent;border-color:rgba(255,255,255,.2)}' +
      '.ps input{flex:1 1 220px;min-width:0;font:inherit;font-size:13.5px;padding:9px 11px;border-radius:10px;border:1px solid rgba(255,255,255,.2);background:rgba(0,0,0,.25);color:inherit}' +
      '.ps .msg{font-size:13.5px;margin:8px 0 0;opacity:.85}' +
      '@media(max-width:380px){.ps button{width:100%}.ps input{flex-basis:100%}}';
    document.head.appendChild(st);
  }
  function ui(app) {
    style();
    var n = counts();
    var box = document.createElement('div');
    box.className = 'ps';
    box.innerHTML = '<h3>انقل تقدمك لجهاز تاني</h3>' +
      '<p>تقدمك محفوظ على الجهاز ده بس. لو فتحت المنصة من لابتوب تاني، انسخ الرابط ده وافتحه هناك وهتلاقي دروسك زي ما هي. الرابط فيه عدد الدروس اللي خلصتها والامتحانات اللي نجحت فيها بس — مفيش اسم ولا إيميل ولا أي بيانات شخصية.</p>' +
      '<div class="row"><button type="button" id="pscopy">انسخ رابط تقدمي (' + ar(n) + ' درس)</button>' +
      '<input id="psin" placeholder="أو الصق رابط من جهاز تاني هنا" aria-label="رابط التقدم">' +
      '<button type="button" class="alt" id="psimp">استورد</button></div>' +
      '<p class="msg" id="psmsg"></p>';
    app.appendChild(box);
    var msg = box.querySelector('#psmsg');
    box.querySelector('#pscopy').onclick = function () {
      var u = link();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(u).then(function () { msg.textContent = 'اتنسخ ✓ افتحه على الجهاز التاني.'; },
          function () { msg.textContent = u; });
      } else { msg.textContent = u; }
    };
    box.querySelector('#psimp').onclick = function () {
      var v = box.querySelector('#psin').value.trim();
      if (!v) { msg.textContent = 'الصق الرابط الأول.'; return; }
      var i = v.indexOf('#/sync/');
      var payload = i >= 0 ? v.slice(i + 7) : v;
      try {
        var obj = JSON.parse(dec(payload));
        if (!obj || !obj.v) throw new Error('bad');
        var r = merge(obj);
        msg.textContent = 'تم ✓ اتضاف ' + ar(r.lessons) + ' درس و' + ar(r.exams) + ' امتحان لتقدمك.';
        setTimeout(function () { location.hash = '#/progress'; }, 900);
      } catch (e) { msg.textContent = 'الرابط مش سليم. تأكد إنك نسخته كامل.'; }
    };
  }
  function banner(app, r) {
    style();
    var d = document.createElement('div');
    d.className = 'ps';
    d.innerHTML = '<h3>تم استيراد تقدمك ✓</h3><p>اتضاف ' + ar(r.lessons) + ' درس و' + ar(r.exams) + ' امتحان و' + ar(r.certs) + ' شهادة. تقدر تكمل من هنا.</p>';
    app.insertBefore(d, app.firstChild);
  }
  function run() {
    var app = document.getElementById('app');
    if (!app) return;
    var h = location.hash || '';
    if (h.indexOf('#/sync/') === 0) {
      var payload = h.slice(7);
      try {
        var obj = JSON.parse(dec(payload));
        if (!obj || !obj.v) throw new Error('bad');
        var r = merge(obj);
        try { sessionStorage.setItem('ps-import', JSON.stringify(r)); } catch (e) {}
        location.hash = '#/progress';
      } catch (e) {
        history.replaceState(null, '', '#/progress');
      }
      return;
    }
    if (h === '#/progress') {
      setTimeout(function () {
        var a2 = document.getElementById('app');
        if (!a2) return;
        var pend = null;
        try { pend = sessionStorage.getItem('ps-import'); } catch (e) {}
        if (pend && !a2.querySelector('.ps')) {
          try { sessionStorage.removeItem('ps-import'); } catch (e) {}
          try { banner(a2, JSON.parse(pend)); } catch (e) {}
        }
        if (a2.querySelector('.ps')) return;
        ui(a2);
      }, 450);
    }
  }
  window.addEventListener('hashchange', function () { setTimeout(run, 120); });
  window.addEventListener('DOMContentLoaded', function () { setTimeout(run, 300); });
  setTimeout(run, 400);
})();
