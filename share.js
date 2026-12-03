/* Remoon Esam - share button + optional live numbers block.
   Usage: <script src="https://remoon.is-a.dev/share.js" defer></script>
          <script src="https://remoon.is-a.dev/share.js" data-nums="1" data-site="pf" defer></script>
   Adds a small share button (WhatsApp first + copy link). With data-nums="1" it also
   shows a small live visitor block using the public GoatCounter counter.
   Never blocks the page, never throws, no third-party libraries. */
(function () {
  try {
    if (window.__rsShare) return;
    window.__rsShare = 1;
    if (window.top !== window.self) return;

    var me = document.currentScript;
    if (!me) { var all = document.getElementsByTagName('script'); me = all[all.length - 1]; }
    var wantNums = me && me.getAttribute('data-nums') === '1';
    var siteAttr = me && me.getAttribute('data-site');

    var TITLE = document.title || 'الموقع';
    function cleanUrl() { try { return location.origin + location.pathname; } catch (e) { return location.href; } }
    var URL_ = cleanUrl();
    var TEXT = TITLE + '\n' + URL_;

    function el(tag, css, txt) {
      var e = document.createElement(tag);
      if (css) e.setAttribute('style', css);
      if (txt) e.textContent = txt;
      return e;
    }

    var BOTTOM = (me && me.getAttribute('data-bottom')) || 'calc(18px + env(safe-area-inset-bottom))';
    var BTN_CSS = 'position:fixed;z-index:2147483000;left:16px;bottom:' + BOTTOM + ';' +
      'width:52px;height:52px;border-radius:50%;border:0;cursor:pointer;display:flex;align-items:center;justify-content:center;' +
      'background:linear-gradient(135deg,#e8bd62,#3fd9ae);box-shadow:0 6px 20px rgba(0,0,0,.28);padding:0;' +
      'font:inherit;-webkit-tap-highlight-color:transparent';

    try {
      var _st = document.createElement('style');
      _st.textContent = '@media print{.rsn-share,.rsn-toast,.rsn-wrap{display:none!important}}';
      document.head.appendChild(_st);
    } catch (e0) {}
    var btn = el('button', BTN_CSS);
    btn.className = 'rsn-share';
    btn.setAttribute('aria-label', 'شارك الصفحة');
    btn.setAttribute('title', 'شارك الصفحة');
    btn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0b1511" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.6" y1="10.6" x2="15.4" y2="6.4"/><line x1="8.6" y1="13.4" x2="15.4" y2="17.6"/></svg>';

    var wrap = null;
    function close() { if (wrap && wrap.parentNode) wrap.parentNode.removeChild(wrap); wrap = null; }

    function toast(msg) {
      var t = el('div', 'position:fixed;z-index:2147483001;left:50%;transform:translateX(-50%);bottom:calc(70px + ' + (BOTTOM.indexOf('calc') === 0 ? '18px' : BOTTOM) + ');' +
        'background:#0b1511;color:#f1ecdf;padding:10px 18px;border-radius:99px;font:600 14px system-ui,Tahoma,sans-serif;' +
        'box-shadow:0 8px 24px rgba(0,0,0,.35);direction:rtl;opacity:0;transition:opacity .18s', msg);
      t.className = 'rsn-toast';
      document.body.appendChild(t);
      setTimeout(function () { t.style.opacity = '1'; }, 10);
      setTimeout(function () { t.style.opacity = '0'; setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 250); }, 1800);
    }

    function copyLink() {
      var done = function () { toast('تم نسخ اللينك ✓'); };
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(URL_).then(done, fallback);
        } else { fallback(); }
      } catch (e) { fallback(); }
      function fallback() {
        try {
          var ta = el('textarea', 'position:fixed;top:-1000px;left:0;opacity:0');
          ta.value = URL_;
          document.body.appendChild(ta);
          ta.select(); ta.setSelectionRange(0, URL_.length);
          var ok = document.execCommand('copy');
          document.body.removeChild(ta);
          toast(ok ? 'تم نسخ اللينك ✓' : 'انسخ اللينك من شريط العنوان');
        } catch (e2) { toast('انسخ اللينك من شريط العنوان'); }
      }
    }

    function open() {
      if (wrap) { close(); return; }
      wrap = el('div', 'position:fixed;inset:0;z-index:2147483001;background:rgba(4,10,8,.55);display:flex;align-items:flex-end;justify-content:center;direction:rtl');
      wrap.className = 'rsn-wrap';
      wrap.addEventListener('click', function (e) { if (e.target === wrap) close(); });
      var sheet = el('div', 'width:100%;max-width:480px;background:#101d18;color:#f1ecdf;border-radius:22px 22px 0 0;' +
        'padding:18px 16px calc(22px + env(safe-area-inset-bottom));box-shadow:0 -8px 40px rgba(0,0,0,.4);' +
        "font:16px/1.6 system-ui,'Segoe UI',Tahoma,sans-serif");
      var h = el('div', 'font-weight:800;font-size:16px;margin-bottom:4px;text-align:center', 'شارك الصفحة');
      var sub = el('div', 'font-size:12px;opacity:.65;text-align:center;margin-bottom:14px;direction:ltr;word-break:break-all', URL_.replace(/^https?:\/\//, ''));
      sheet.appendChild(h); sheet.appendChild(sub);

      var row = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:10px');
      var wa = el('a', 'display:flex;align-items:center;justify-content:center;gap:8px;text-decoration:none;' +
        'background:#25d366;color:#062b14;font-weight:800;padding:14px;border-radius:14px;font-size:15px', 'واتساب');
      wa.href = 'https://wa.me/?text=' + encodeURIComponent(TEXT);
      wa.target = '_blank'; wa.rel = 'noopener';
      wa.addEventListener('click', function () { setTimeout(close, 250); });

      var cp = el('button', 'display:flex;align-items:center;justify-content:center;gap:8px;border:1px solid #2b4239;' +
        'background:#16261f;color:#f1ecdf;font-weight:800;padding:14px;border-radius:14px;font-size:15px;cursor:pointer', 'نسخ اللينك');
      cp.type = 'button';
      cp.addEventListener('click', function () { copyLink(); close(); });

      row.appendChild(wa); row.appendChild(cp);
      sheet.appendChild(row);

      if (navigator.share) {
        var more = el('button', 'width:100%;margin-top:10px;border:0;background:transparent;color:#9db0a7;' +
          'font:600 13px system-ui,Tahoma,sans-serif;padding:12px;cursor:pointer', 'مشاركة في تطبيقات تانية');
        more.type = 'button';
        more.addEventListener('click', function () {
          try { navigator.share({ title: TITLE, url: URL_ }).then(close, function () { }); } catch (e) { }
        });
        sheet.appendChild(more);
      }

      var x = el('button', 'width:100%;margin-top:6px;border:0;background:transparent;color:#7d918a;' +
        'font:600 13px system-ui,Tahoma,sans-serif;padding:10px;cursor:pointer', 'إغلاق');
      x.type = 'button'; x.addEventListener('click', close);
      sheet.appendChild(x);

      wrap.appendChild(sheet);
      document.body.appendChild(wrap);
    }

    btn.addEventListener('click', open);

    function mount() {
      try { document.body.appendChild(btn); } catch (e) { }
      if (wantNums) mountNums();
    }

    function site() {
      if (siteAttr) return siteAttr;
      try {
        var s = document.querySelector('script[data-site]');
        if (s) return s.getAttribute('data-site');
      } catch (e) { }
      return '';
    }

    function num(host, path, cb) {
      var u = host + '/counter/' + encodeURI(path) + '.json?cb=' + Date.now() + Math.random().toString(36).slice(2, 6);
      try {
        fetch(u, { cache: 'no-store' }).then(function (r) { return r.json(); })
          .then(function (j) { cb(parseInt(String(j.count || 0).replace(/[^\d]/g, ""), 10) || 0); })
          .catch(function () { cb(null); });
      } catch (e) { cb(null); }
    }

    function mountNums() {
      var s = site();
      if (!s) return;
      var d = new Date();
      function p(n) { return (n < 10 ? '0' : '') + n; }
      var today = d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
      var box = el('div', 'max-width:760px;margin:18px auto 26px;padding:14px 16px;border-radius:18px;' +
        'border:1px solid rgba(128,128,128,.28);text-align:center;direction:rtl;' +
        "font:14px/1.7 system-ui,'Segoe UI',Tahoma,sans-serif;color:inherit");
      box.innerHTML = '<div style="font-size:12px;opacity:.7;margin-bottom:6px">أرقام الموقع</div>' +
        '<div style="display:flex;justify-content:center;gap:26px;flex-wrap:wrap">' +
        '<div><b id="rsn-t" style="display:block;font-size:22px"></b><span style="font-size:11.5px;opacity:.7">زيارات المواقع</span></div>' +
        '<div><b id="rsn-d" style="display:block;font-size:22px"></b><span style="font-size:11.5px;opacity:.7">زوار النهارده</span></div>' +
        '</div>';
      box.style.display = 'none';
      function reveal() { try { box.style.display = ''; } catch (e) { } }
      var anchor = document.querySelector('footer') || document.body;
      try { anchor.parentNode.insertBefore(box, anchor.nextSibling); } catch (e) { document.body.appendChild(box); }
      var failed = 0; if (1) return; /* numbers box disabled: no third-party counter */
      function drop() { try { if (box && box.parentNode) box.parentNode.removeChild(box); } catch (e) { } }
      num('https://studywithremoon.goatcounter.com', 'TOTAL', function (v) {
        if (v === null) { failed++; if (failed > 1) drop(); return; }
        var t = document.getElementById('rsn-t');
        if (t) { t.textContent = v; reveal(); }
      });
      num('https://studywithremoon.goatcounter.com', '/' + s + '/d/' + today, function (v) {
        if (v === null) { failed++; if (failed > 1) drop(); return; }
        var t = document.getElementById('rsn-d');
        if (!v) { if (t && t.parentNode) t.parentNode.style.display = 'none'; return; }
        if (t) { t.textContent = v; reveal(); }
      });
    }

    if (document.readyState === 'complete' || document.readyState === 'interactive') { mount(); }
    else { document.addEventListener('DOMContentLoaded', mount, { once: true }); }
  } catch (e) { }

    // "آخر تحديث" - reads the page's own Last-Modified header (no extra data source).
    function lastUpd() {
      try {
        if (!window.fetch) return;
        fetch(location.href.split('#')[0], { method: 'HEAD', cache: 'no-store' })
          .then(function (r) { return r.headers.get('Last-Modified'); })
          .then(function (lm) {
            if (!lm) return;
            var d = new Date(lm);
            if (isNaN(d.getTime())) return;
            var M = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
            var txt = 'آخر تحديث: ' + d.getDate() + ' ' + M[d.getMonth()] + ' ' + d.getFullYear();
            var n = document.createElement('div');
            n.setAttribute('style', 'max-width:760px;margin:0 auto 26px;padding:0 16px;text-align:center;' +
              "font:11.5px/1.7 system-ui,'Segoe UI',Tahoma,sans-serif;opacity:.6;direction:rtl");
            n.textContent = txt;
            n.className = 'rsn-upd';
            var cr = document.querySelector('.cr-credit');
            if (cr && cr.parentNode) cr.parentNode.insertBefore(n, cr.nextSibling);
            else document.body.appendChild(n);
          })
          .catch(function () {});
      } catch (e) {}
    }

    try { lastUpd(); } catch (e) {}
})();
