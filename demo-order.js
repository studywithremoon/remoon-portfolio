/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* Demo pages: never send a visitor's order/booking to a real WhatsApp number.
   The numbers and the flow are placeholders until the business confirms its own number.
   Agency CTA ("عايز موقع زي ده؟") keeps working. */
(function () {
  if (window.__demoOrderGuard) return;
  var EN = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  window.__demoOrderGuard = 1;

  function dec(s) { try { return decodeURIComponent(String(s)); } catch (e) { return String(s); } }
  function isAgency(el) {
    var t = (el.textContent || '') + ' ' + (el.getAttribute && (el.getAttribute('aria-label') || '') || '');
    return /زي\s*ده|زي\s*كده|كلمنا|موقع\s*لشغلك|عايز\s*موقع/.test(t);
  }
  function isReview(u) {
    return /%D8%B1%D8%A3%D9%8A|رأي على الموقع|رأي/.test(u);
  }

  var css = document.createElement('style');
  css.textContent = '.dmg{position:fixed;inset:0;background:rgba(0,0,0,.62);display:flex;align-items:center;justify-content:center;padding:18px;z-index:99999}'
    + '.dmg .b{background:#12100c;color:#f3eee2;border:1px solid #3a3122;border-radius:16px;max-width:420px;width:100%;padding:20px 18px;font:15px/1.9 system-ui,Tahoma,sans-serif;text-align:center;direction:rtl}'
    + '.dmg h4{margin:0 0 8px;font-size:17px;color:#e8b64c}'
    + '.dmg p{margin:0 0 12px;font-size:13.5px;opacity:.9}'
    + '.dmg .o{background:#0a0906;border:1px solid #2a2418;border-radius:10px;padding:10px;font-size:12.5px;text-align:right;white-space:pre-wrap;max-height:150px;overflow:auto;margin-bottom:12px;color:#cfc6b3}'
    + '.dmg button{background:#e8b64c;color:#141005;border:0;border-radius:99px;padding:10px 22px;font:700 14px system-ui;cursor:pointer}'
    + '.dmg a{display:inline-block;margin-top:10px;color:#e8b64c;font-size:12.5px}';
  (document.head || document.documentElement).appendChild(css);

  function show(orderText) {
    var w = document.createElement('div'); w.className = 'dmg';
    w.innerHTML = '<div class="b"><h4>' + (EN ? 'Order preview' : 'تجربة طلب') + '</h4>'
      + '<p>' + (EN ? 'This is a demo site - the order is not sent anywhere, and no real number is connected to the business.' : 'ده موقع تجريبي — الطلب مش بيتبعت لأي مكان، ومفيش رقم حقيقي متوصل لصاحب النشاط.') + '</p>'
      + (orderText ? '<div class="o"></div>' : '')
      + '<button type="button">' + (EN ? 'Got it' : 'تمام') + '</button>'
      + '<br><a href="https://wa.me/201223352462?text=' + encodeURIComponent(EN ? 'I saw one of your demo sites and I want a site like it for my business.' : 'شفت موقع من الديمو بتاعك وعايز موقع زي ده لشغلي.') + '" target="_blank" rel="noopener">' + (EN ? 'Want a site like this for your business? Message me on WhatsApp' : 'عايز موقع زي ده لشغلك؟ كلمنا واتساب') + '</a></div>';
    if (EN) { var bx = w.querySelector('.b'); bx.style.direction = 'ltr'; bx.style.textAlign = 'left'; }
    if (orderText) w.querySelector('.o').textContent = orderText;
    w.querySelector('button').onclick = function () { w.remove(); };
    w.addEventListener('click', function (e) { if (e.target === w) w.remove(); });
    document.body.appendChild(w);
  }
  window.demoOrderBlocked = show;

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (h.indexOf('wa.me/') < 0 && h.indexOf('api.whatsapp.com') < 0) return;
    if (isAgency(a)) return;
    e.preventDefault(); e.stopPropagation();
    show('');
  }, true);

  var _open = window.open;
  window.open = function (u) {
    if (typeof u === 'string' && (u.indexOf('wa.me/') >= 0 || u.indexOf('api.whatsapp.com') >= 0)) {
      if (isReview(u)) return _open.apply(window, arguments);
      show(''); return null;
    }
    return _open.apply(window, arguments);
  };
})();
