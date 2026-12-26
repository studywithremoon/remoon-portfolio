/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* Remoon Esam — shared form + clipboard guard.
   Usage: <script src="/guard.js" defer></script>
   1) Phone fields (input[type=tel]): digits only, optional leading +, 8-15 digits, clear message.
   2) Copy buttons: navigator.clipboard -> document.execCommand('copy') -> visible "copy by hand" prompt.
   Never blocks the page, never throws, no third-party code. */
(function () {
  try {
    if (window.__remGuard) return;
    window.__remGuard = 1;

    var EN = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
    var T = {
      short: EN ? 'Enter a valid number: at least 8 digits (e.g. 01012345678).' : 'اكتب رقم صحيح: ٨ أرقام على الأقل (مثال 01012345678).',
      long: EN ? 'That number is too long: 15 digits at most.' : 'الرقم طويل أوي: ١٥ رقم بالكتير.',
      empty: EN ? 'Please write your phone number.' : 'اكتب رقم الموبايل الأول.',
      manual: EN ? 'Copy it by hand:' : 'انسخ يدوي:',
      ok: EN ? 'Copied ✓' : 'اتنسخ ✓'
    };

    /* ---------- 1. clipboard: real API -> execCommand -> manual prompt ---------- */
    var nativeWrite = null;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        nativeWrite = navigator.clipboard.writeText.bind(navigator.clipboard);
      }
    } catch (e0) { nativeWrite = null; }

    function manual(text) {
      try {
        var old = document.getElementById('rem-copy-manual');
        if (old && old.parentNode) old.parentNode.removeChild(old);
        var box = document.createElement('div');
        box.id = 'rem-copy-manual';
        box.setAttribute('role', 'dialog');
        box.setAttribute('aria-label', T.manual);
        box.setAttribute('style', 'position:fixed;z-index:2147483647;left:50%;top:50%;transform:translate(-50%,-50%);' +
          'max-width:min(92vw,420px);width:max-content;background:#0d1512;color:#f4efe2;border:1px solid #2c3a33;' +
          'border-radius:16px;padding:16px 18px;box-shadow:0 18px 50px rgba(0,0,0,.55);direction:' + (EN ? 'ltr' : 'rtl') + ';' +
          'font:600 14px/1.6 system-ui,Tahoma,sans-serif');
        var lab = document.createElement('div');
        lab.textContent = T.manual;
        lab.setAttribute('style', 'margin-bottom:8px;opacity:.85');
        var ta = document.createElement('textarea');
        ta.value = String(text == null ? '' : text);
        ta.readOnly = true;
        ta.setAttribute('style', 'width:100%;box-sizing:border-box;min-height:64px;resize:none;background:#111b17;color:#f4efe2;' +
          'border:1px solid #35463d;border-radius:10px;padding:10px;font:600 13px/1.5 ui-monospace,monospace;direction:ltr;text-align:left');
        var row = document.createElement('div');
        row.setAttribute('style', 'display:flex;gap:8px;justify-content:flex-end;margin-top:10px');
        var close = document.createElement('button');
        close.type = 'button';
        close.textContent = EN ? 'Close' : 'تمام';
        close.setAttribute('style', 'background:#1f6f4f;color:#fff;border:0;border-radius:99px;padding:8px 18px;font:700 13px system-ui,Tahoma,sans-serif;cursor:pointer');
        close.onclick = function () { if (box.parentNode) box.parentNode.removeChild(box); };
        row.appendChild(close);
        box.appendChild(lab); box.appendChild(ta); box.appendChild(row);
        document.body.appendChild(box);
        try { ta.focus(); ta.select(); } catch (e1) {}
      } catch (e2) {}
    }

    function legacy(text) {
      var ok = false;
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.setAttribute('style', 'position:fixed;top:0;left:0;width:1px;height:1px;padding:0;border:0;opacity:0');
        document.body.appendChild(ta);
        ta.focus(); ta.select();
        try { ta.setSelectionRange(0, ta.value.length); } catch (e0) {}
        ok = document.execCommand('copy');
        if (ta.parentNode) ta.parentNode.removeChild(ta);
      } catch (e1) { ok = false; }
      if (!ok) manual(text);
      return ok;
    }

    function remCopy(text) {
      var t = String(text == null ? '' : text);
      return new Promise(function (resolve) {
        var fin = function (ok) { resolve(ok); };
        var fb = function () { fin(legacy(t)); };
        try {
          if (nativeWrite) nativeWrite(t).then(function () { fin(true); }, fb);
          else fb();
        } catch (e) { fb(); }
      });
    }
    window.remCopy = remCopy;

    /* Pages call navigator.clipboard.writeText directly: give them the fallback too. */
    try {
      if (!nativeWrite) {
        Object.defineProperty(navigator, 'clipboard', {
          configurable: true,
          value: {
            writeText: remCopy,
            readText: function () { return Promise.reject(new Error('unavailable')); }
          }
        });
      } else if (!navigator.clipboard.__remWrapped) {
        navigator.clipboard.writeText = function (t) { return remCopy(t); };
        try { navigator.clipboard.__remWrapped = 1; } catch (e) {}
      }
    } catch (e3) {}

    /* ---------- 2. phone fields ---------- */
    function isTel(el) {
      if (!el || el.nodeName !== 'INPUT') return false;
      var ty = (el.getAttribute('type') || '').toLowerCase();
      var im = (el.getAttribute('inputmode') || '').toLowerCase();
      return ty === 'tel' || (ty !== 'email' && ty !== 'number' && im === 'tel');
    }

    function digits(v) { var m = String(v || '').match(/\d/g); return m ? m.length : 0; }

    function clean(v) {
      var s = String(v || '');
      var plus = s.charAt(0) === '+';
      s = s.replace(/[^\d]/g, '');
      return (plus ? '+' : '') + s;
    }

    function errNode(inp) {
      var d = inp.getAttribute('aria-describedby');
      if (d) {
        var ids = d.split(/\s+/);
        for (var i = 0; i < ids.length; i++) {
          var e = document.getElementById(ids[i]);
          if (e) return e;
        }
      }
      var nx = inp.nextElementSibling;
      if (nx && /(^|\s)(err|e|error)(\s|$)/.test(nx.className || '')) return nx;
      if (nx && nx.classList && nx.classList.contains('rem-tel-err')) return nx;
      var box = document.createElement('div');
      box.className = 'rem-tel-err';
      box.setAttribute('role', 'alert');
      box.setAttribute('style', 'color:#ff6b5e;font:600 12.5px/1.55 system-ui,Tahoma,sans-serif;margin-top:6px;' +
        'direction:' + (EN ? 'ltr' : 'rtl') + ';text-align:start');
      if (inp.parentNode) inp.parentNode.insertBefore(box, inp.nextSibling);
      return box;
    }

    function check(inp, show) {
      var v = String(inp.value || '');
      var d = digits(v);
      var msg = '';
      if (d === 0) msg = (v.indexOf('+') === 0 || inp.required) ? T.empty : '';
      else if (d < 8) msg = T.short;
      else if (d > 15) msg = T.long;

      var n = errNode(inp);
      if (n) {
        var ours = n.getAttribute('data-rem-msg') === '1';
        if (msg) {
          if (show) { n.textContent = msg; n.setAttribute('data-rem-msg', '1'); }
        } else if (ours) {
          n.textContent = '';
          n.removeAttribute('data-rem-msg');
        }
      }
      try {
        if (msg) inp.setAttribute('aria-invalid', 'true');
        else inp.removeAttribute('aria-invalid');
      } catch (e0) {}
      return !msg;
    }

    document.addEventListener('input', function (e) {
      var t = e.target;
      if (!isTel(t)) return;
      var s = clean(t.value);
      if (s !== t.value) t.value = s;
      t.setAttribute('data-rem-touched', '1');
      if (t.getAttribute('data-rem-shown') === '1') check(t, true);
    }, true);

    document.addEventListener('blur', function (e) {
      var t = e.target;
      if (!isTel(t)) return;
      t.setAttribute('data-rem-shown', '1');
      check(t, true);
    }, true);

    document.addEventListener('submit', function (e) {
      var f = e.target;
      if (!f || f.nodeName !== 'FORM') return;
      var bad = null;
      var list = f.querySelectorAll('input[type=tel],input[inputmode=tel]');
      for (var i = 0; i < list.length; i++) {
        list[i].setAttribute('data-rem-shown', '1');
        if (!check(list[i], true) && !bad) bad = list[i];
      }
      if (bad) {
        e.preventDefault();
        e.stopImmediatePropagation();
        try { bad.focus(); } catch (e2) {}
      }
    }, true);

    /* Phone fields outside a form (demo booking widgets): stop the send button, not the field. */
    var SEND = /(ابعت|إبعت|احجز|تأكيد|أكد|اطلب|ادفع|كمّل|كمل|متابعة|واتساب|send|book|confirm|order|pay|continue|whatsapp)/i;
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('button,a,[role="button"]') : null;
      if (!a) return;
      if (a.closest('form')) return;
      var label = (a.textContent || '') + ' ' + (a.getAttribute('aria-label') || '') + ' ' + (a.getAttribute('href') || '');
      if (!SEND.test(label)) return;
      if (/(إغلاق|اقفل|close|×|✕)/i.test(label)) return;
      var box = a.parentNode;
      for (var up = 0; box && up < 6; up++) {
        var tel = box.querySelector ? box.querySelector('input[type=tel],input[inputmode=tel]') : null;
        if (tel) {
          if (tel.getAttribute('data-rem-touched') === '1' && !check(tel, true)) {
            e.preventDefault();
            e.stopImmediatePropagation();
            try { tel.focus(); } catch (e3) {}
          }
          return;
        }
        box = box.parentNode;
      }
    }, true);

    /* validate any phone field already holding a value (autofill / restored draft) */
    function scan() {
      var list = document.querySelectorAll('input[type=tel],input[inputmode=tel]');
      for (var i = 0; i < list.length; i++) {
        if (String(list[i].value || '') !== '') { list[i].setAttribute('data-rem-touched', '1'); }
      }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan);
    else scan();
  } catch (e) { /* never break the page */ }
})();
