/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* Remoon Esam - WhatsApp edit button (one component for every site).
   Usage: <script src="https://remoon.is-a.dev/contact-cta.js" data-site="اسم الموقع" defer></script>
   Change the number or the wording in the CONFIG line below, once, and every site follows. */
(function () {
  var CONFIG = {
    number: '201223352462',                                  // country code + number, no + and no 00
    label: 'تواصل معانا',
    message: 'حابب أتواصل معاكم في موقع {site}: ',
    labelEn: 'Message me on WhatsApp',
    messageEn: 'Hi, I would like to talk about the site {site}: '
  };

  var me = document.currentScript;
  var site = (me && me.getAttribute('data-name')) || (document.title || '').split(/[|·—]/)[0].trim() || (me && me.getAttribute('data-site')) || location.hostname;
  var number = (me && me.getAttribute('data-wa')) || CONFIG.number;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var label = (me && me.getAttribute('data-text')) || (en ? CONFIG.labelEn : CONFIG.label);
  if (!number) return;

  var msg = (en ? CONFIG.messageEn : CONFIG.message).replace('{site}', site).replace('{url}', location.origin + location.pathname);
  var href = 'https://wa.me/' + number + '?text=' + encodeURIComponent(msg);

  var css = ''
    + '.wa-cta{position:fixed;bottom:14px;right:14px;z-index:9998;display:inline-flex;align-items:center;gap:7px;'
    + 'max-width:min(260px,74vw);padding:8px 13px;border-radius:999px;background:#0f1a14;color:#eafaf0;'
    + 'border:1px solid rgba(37,211,102,.55);text-decoration:none;font:inherit;font-size:13px;line-height:1.45;'
    + 'box-shadow:0 6px 18px rgba(0,0,0,.35);direction:rtl;text-align:right}'
    + '.wa-cta svg{flex:0 0 auto;width:16px;height:16px;display:block}'
    + '.wa-cta span{display:block}'
    + '@media (max-width:600px){.wa-cta{bottom:12px;right:12px;max-width:calc(100vw - 96px);padding:7px 11px;font-size:12px}body{padding-bottom:96px!important}}'
    + '.wa-cta{transition:opacity .25s,transform .25s}.wa-cta.hid{opacity:0;transform:translateY(20px);pointer-events:none}'
    + '@media print{.wa-cta{display:none}}';
  var st = document.createElement('style'); st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  var a = document.createElement('a');
  a.className = 'wa-cta';
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener';
  a.setAttribute('aria-label', label);
  a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="#25d366"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.06c-.24.68-1.4 1.3-1.93 1.35-.53.05-1.02.24-3.45-.72-2.93-1.15-4.77-4.18-4.92-4.38-.14-.19-1.15-1.53-1.15-2.92 0-1.39.73-2.07 1-2.36.26-.29.58-.36.77-.36.19 0 .39 0 .55.01.18.01.42-.07.65.5.24.58.82 2 .89 2.14.07.15.12.32.02.51-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.14-.3.3-.13.59.17.29.75 1.23 1.6 1.99 1.1.98 2.02 1.28 2.31 1.43.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.09 1.68.79 1.97.94.29.14.48.22.55.34.07.13.07.75-.17 1.43z"/></svg>'
    + '<span></span>';
  a.querySelector('span').textContent = label;
  (document.body || document.documentElement).appendChild(a);
  document.addEventListener('remoon:lang', function (e) {
    var l = (e.detail && e.detail.lang) || ((document.documentElement.lang || '').toLowerCase().indexOf('en') === 0 ? 'en' : 'ar');
    var en2 = l === 'en';
    var lab = (me && me.getAttribute('data-text')) || (en2 ? CONFIG.labelEn : CONFIG.label);
    var m2 = (en2 ? CONFIG.messageEn : CONFIG.message).replace('{site}', site).replace('{url}', location.origin + location.pathname);
    a.setAttribute('aria-label', lab);
    var sp = a.querySelector('span'); if (sp) sp.textContent = lab;
    a.href = 'https://wa.me/' + number + '?text=' + encodeURIComponent(m2);
  });

  var tm;window.addEventListener('scroll',function(){a.classList.add('hid');clearTimeout(tm);tm=setTimeout(function(){a.classList.remove('hid')},700)},{passive:true});

  // keep the fixed button from sitting on top of the last line of the page
  try {
    var PAD = 92;
    var bcs = window.getComputedStyle(document.body);
    var curPad = parseFloat(bcs.paddingBottom) || 0;
    if (curPad < PAD) document.body.style.paddingBottom = PAD + 'px';
  } catch (ePad) {}
})();
