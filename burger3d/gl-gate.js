/* WebGL gate for the 3D burger builder.
   Browsers with a working WebGL context load ./app.js exactly as before.
   Browsers without one get a short message and two ways out instead of a blank
   page (the same idea as the fallback on the expo hall walkthrough).
   Nothing here touches the working path: the module is only appended after the
   WebGL check passes, so a capable browser sees no difference at all. */
(function () {
  'use strict';
  var WA = '201223352462';
  var AR = {
    title: 'العرض ثلاثي الأبعاد مش شغال على المتصفح ده',
    body: 'المتصفح مش قادر يشغّل العرض ثلاثي الأبعاد (WebGL). جرّب تحديث المتصفح أو تفتح الصفحة من كروم أو سفاري، أو كلّمنا على واتساب ونبعتلك المنيو والأسعار.',
    home: 'رجوع للرئيسية',
    wa: 'كلّمنا على واتساب',
    site: 'برجر لاب — ديمو تفاعلي'
  };
  var EN = {
    title: 'The 3D view cannot run in this browser',
    body: 'This browser cannot start WebGL. Try updating it or opening the page in Chrome or Safari, or message us on WhatsApp and we will send you the menu and prices.',
    home: 'Back to home',
    wa: 'Message us on WhatsApp',
    site: 'Burger Lab — interactive demo'
  };
  var shown = false;

  function glOK() {
    try {
      var c = document.createElement('canvas');
      var g = c.getContext('webgl2') || c.getContext('webgl') || c.getContext('experimental-webgl');
      return !!g;
    } catch (e) { return false; }
  }

  function texts() {
    var l = (document.documentElement.getAttribute('lang') || 'ar').toLowerCase();
    return l.indexOf('en') === 0 ? EN : AR;
  }

  function build() {
    var t = texts();
    var wrap = document.createElement('div');
    wrap.id = 'glfallback';
    wrap.setAttribute('role', 'alert');
    wrap.style.cssText = 'position:fixed;inset:0;z-index:40;display:flex;align-items:center;justify-content:center;' +
      'padding:20px;background:radial-gradient(900px 520px at 50% 0%,rgba(255,194,75,.12),transparent 62%),#140f0b';
    var card = document.createElement('div');
    card.style.cssText = 'max-width:420px;width:100%;background:rgba(28,21,16,.94);border:1px solid rgba(255,194,75,.28);' +
      'border-radius:16px;padding:22px 20px;text-align:center;color:#FFF7EE;' +
      'font:15px/1.75 system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif';
    var eyebrow = document.createElement('div');
    eyebrow.textContent = t.site;
    eyebrow.style.cssText = 'margin:0 0 10px;font-size:12px;letter-spacing:.04em;color:#FFC24B;font-weight:700';
    var h = document.createElement('h2');
    h.textContent = t.title;
    h.style.cssText = 'margin:0 0 8px;font-size:18px;font-weight:800';
    var p = document.createElement('p');
    p.textContent = t.body;
    p.style.cssText = 'margin:0 0 18px;font-size:13.5px;color:#C6B4A6';
    var row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;justify-content:center';
    var home = document.createElement('a');
    home.href = '/';
    home.textContent = t.home;
    home.style.cssText = 'display:inline-block;padding:11px 16px;border-radius:10px;border:1px solid rgba(255,247,238,.22);' +
      'color:#FFF7EE;text-decoration:none;font-weight:700;font-size:13.5px';
    var wa = document.createElement('a');
    wa.href = 'https://wa.me/' + WA;
    wa.target = '_blank';
    wa.rel = 'noopener';
    wa.textContent = t.wa;
    wa.style.cssText = 'display:inline-block;padding:11px 16px;border-radius:10px;background:linear-gradient(135deg,#FFC24B,#FF7A1A);' +
      'color:#241505;text-decoration:none;font-weight:800;font-size:13.5px';
    row.appendChild(home);
    row.appendChild(wa);
    card.appendChild(eyebrow);
    card.appendChild(h);
    card.appendChild(p);
    card.appendChild(row);
    wrap.appendChild(card);
    return wrap;
  }

  function show() {
    if (shown || document.getElementById('glfallback')) return;
    shown = true;
    ['stage', 'sheet'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.style.display = 'none';
    });
    document.body.appendChild(build());
  }

  /* the renderer can fail even when the probe passes (blocked GPU, lost context):
     app.js calls this and the card appears at once instead of a blank page */
  window.__glFallback = show;
  window.addEventListener('error', function (e) {
    if (!shown && e && /webgl|three|context/i.test(String((e.message || '') + ' ' + (e.filename || '')))) show();
  }, true);

  function loadApp() {
    var s = document.createElement('script');
    s.type = 'module';
    s.src = './app.js';
    document.body.appendChild(s);
    // a capable browser that still never builds the menu (module blocked, three.js
    // missing) must not stay blank either
    setTimeout(function () {
      var grid = document.getElementById('grid');
      if (!grid || !grid.children.length) show();
    }, 3500);
  }

  function start() {
    if (!glOK()) { show(); return; }
    loadApp();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
