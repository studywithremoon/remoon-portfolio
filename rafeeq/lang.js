/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* رفيق — طبقة اللغة: عربي/إنجليزي، اكتشاف بلد الزائر، وتبديل اتجاه الصفحة. */
(function () {
  'use strict';

  var KEY = 'rafeeq.lang';
  var CKEY = 'rafeeq.country';
  var API = 'https://remoon-geo.pages.dev/geo';
  var AR = /[\u0600-\u06FF]/;

  /* الدول اللي بتتكلم عربي — الزائر منها بيفتح عربي */
  var AR_COUNTRIES = ('EG SA AE KW QA BH OM JO LB SY IQ PS YE SD LY TN DZ MA MR DJ SO KM').split(' ');
  var AR_TZ = /^(Africa\/(Cairo|Alexandria|Khartoum|Tripoli|Tunis|Algiers|Casablanca|El_Aaiun|Juba|Mogadishu|Djibouti|Nouakchott|Bamako|Ndjamena)|Asia\/(Riyadh|Dubai|Muscat|Qatar|Bahrain|Kuwait|Baghdad|Amman|Beirut|Damascus|Aden|Gaza|Hebron|Nicosia))/i;

  var P = (window.RAFEEQ_EN && window.RAFEEQ_EN.phrases) || {};
  var R = (window.RAFEEQ_EN && window.RAFEEQ_EN.rules) || [];

  var I = {
    lang: 'ar',
    manual: false,
    t: function (ar, en) { return this.lang === 'en' ? (en == null ? ar : en) : ar; },
    pick: function (ar, en) { return this.lang === 'en' ? en : ar; },
    num: function (n) { return Number(n || 0).toLocaleString(this.lang === 'en' ? 'en-US' : 'ar-EG'); },
    locale: function () { return this.lang === 'en' ? 'en-US' : 'ar-EG'; },
    dir: function () { return this.lang === 'en' ? 'ltr' : 'rtl'; },
    isArabic: function (s) { return (String(s || '').match(/[\u0600-\u06FF]/g) || []).length > (String(s || '').match(/[A-Za-z]/g) || []).length; }
  };

  function param(name) {
    try { return new URLSearchParams(location.search).get(name); } catch (e) { return null; }
  }

  /* ---------- اختيار اللغة ---------- */
  function stored() {
    try { var v = localStorage.getItem(KEY); return v === 'ar' || v === 'en' ? v : null; } catch (e) { return null; }
  }
  function guess() {
    var tz = '';
    try { tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || ''); } catch (e) {}
    if (tz && AR_TZ.test(tz)) return 'ar';
    var loc = '';
    try { loc = (navigator.languages && navigator.languages[0]) || navigator.language || ''; } catch (e) {}
    if (/^ar\b/i.test(loc)) return 'ar';
    if (tz) return 'en';
    if (loc) return /^ar\b/i.test(loc) ? 'ar' : 'en';
    return 'ar';
  }
  function countryLang(cc) {
    if (!cc) return null;
    return AR_COUNTRIES.indexOf(String(cc).toUpperCase()) >= 0 ? 'ar' : 'en';
  }

  var qp = param('lang');
  var saved = stored();
  I.manual = !!saved;
  I.lang = (qp === 'ar' || qp === 'en') ? qp : (saved || guess());
  if (qp === 'ar' || qp === 'en') I.manual = true; /* لينك تجريبي: بيطبق على التحميل ده بس ومبيتحفظش */

  /* ---------- تطبيق اللغة على الصفحة ---------- */
  function applyHead() {
    var h = document.documentElement;
    h.setAttribute('lang', I.lang === 'en' ? 'en' : 'ar');
    h.setAttribute('dir', I.dir());
    h.setAttribute('data-lang', I.lang);
    if (I.lang === 'en') {
      var d = document.querySelector('meta[name="description"]');
      if (d) d.setAttribute('content', 'Free study app: add your material or upload a PDF and Rafeeq builds a summary, review cards, quizzes and a study plan on your phone.');
      var t = document.querySelector('meta[name="theme-color"]');
      if (t) t.setAttribute('content', '#4c1d95');
      document.title = 'Rafeeq — a free study app by Remoon Esam';
    } else {
      document.title = 'رفيق — تطبيق مذاكرة مجاني من ريمون عصام';
    }
  }

  /* ---------- الترجمة ---------- */
  var AR_DIGITS = /[\u0660-\u0669\u06F0-\u06F9]/;
  function toLatinDigits(s) {
    return String(s).replace(/[\u0660-\u0669]/g, function (c) { return String(c.charCodeAt(0) - 0x0660); })
                    .replace(/[\u06F0-\u06F9]/g, function (c) { return String(c.charCodeAt(0) - 0x06F0); })
                    .replace(/\u066C/g, ',').replace(/\u066B/g, '.');
  }

  function tr(text) {
    var s = String(text);
    var t = s.trim();
    if (t && AR_DIGITS.test(t) && !/[\u0600-\u06FF]/.test(t.replace(/[\u0660-\u0669\u06F0-\u06F9\u066B\u066C]/g, ''))) {
      return s.replace(t, toLatinDigits(t));
    }
    if (!t || !AR.test(t)) return s;
    var p = P[t];
    if (p != null) return s.replace(t, toLatinDigits(p));
    for (var i = 0; i < R.length; i++) {
      if (!R[i] || !R[i][0]) continue;
      if (R[i][0].test(t)) { R[i][0].lastIndex = 0; return s.replace(t, toLatinDigits(t.replace(R[i][0], R[i][1]))); }
    }
    return s;
  }

  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, CODE: 1 };

  /* "1 مادة" تبقى "1 subject" بدل "1 subjects" */
  function singular(node) {
    var t = String(node.nodeValue || '').trim();
    if (t !== 'مادة' && t !== 'كارت') return null;
    var p = node.parentNode; if (!p) return null;
    var b = p.previousElementSibling;
    if (!b && p.parentNode) b = p.parentNode.querySelector('b');
    if (!b) return null;
    var n = parseInt(String(b.textContent || '').replace(/[^0-9]/g, ''), 10);
    if (n !== 1) return null;
    return t === 'مادة' ? 'subject' : 'card';
  }

  function walk(node) {
    if (!node) return;
    if (node.nodeType === 3) {
      var v = node.nodeValue;
      if (v && AR.test(v)) {
        var sg = singular(node);
        if (sg) { node.nodeValue = sg; return; }
        var nv = tr(v); if (nv !== v) node.nodeValue = nv;
      }
      return;
    }
    if (node.nodeType !== 1) return;
    var tag = node.tagName;
    if (node.isContentEditable) return;
    /* عناصر معاها ترجمة جاهزة في data-en: استخدمها بدل ما تفضل عربي */
    if (I.lang === 'en' && node.getAttribute) {
      var de = node.getAttribute('data-en');
      if (de && !node.children.length && node.textContent !== de) node.textContent = de;
    }
    for (var a = 0; a < ATTRS.length; a++) {
      var av = node.getAttribute && node.getAttribute(ATTRS[a]);
      if (av && AR.test(av)) { var nv2 = tr(av); if (nv2 !== av) node.setAttribute(ATTRS[a], nv2); }
    }
    if (SKIP[tag] === 1) return;
    var kids = node.childNodes;
    for (var i = 0; i < kids.length; i++) walk(kids[i]);
  }

  var pending = false;
  function schedule() {
    if (pending) return;
    pending = true;
    (window.requestAnimationFrame || function (f) { setTimeout(f, 16); })(function () {
      pending = false;
      chip();
      if (I.lang !== 'en') return;
      walk(document.body);
    });
  }

  /* ---------- زرار تبديل اللغة ---------- */
  function chip() {
    if (!document.body) return;
    var row = document.querySelector('.hero .row');
    var el = document.getElementById('langchip');
    if (!row) { if (el) el.remove(); return; }
    if (!el) {
      el = document.createElement('button');
      el.id = 'langchip';
      el.className = 'langchip';
      el.type = 'button';
      el.addEventListener('click', function () { I.setLang(I.lang === 'en' ? 'ar' : 'en'); });
      row.appendChild(el);
    }
    var label = I.lang === 'en' ? 'عربي' : 'English';
    if (el.textContent !== label) el.textContent = label;
    var al = I.lang === 'en' ? 'Switch to Arabic' : 'Switch to English';
    if (el.getAttribute('aria-label') !== al) { el.setAttribute('aria-label', al); el.setAttribute('title', al); }
  }

  I.setLang = function (l, manual) {
    if (l !== 'ar' && l !== 'en') return;
    I.lang = l;
    if (manual !== false) {
      I.manual = true;
      try { localStorage.setItem(KEY, l); } catch (e) {}
    }
    applyHead();
    try { if (window.RAF && window.RAF.route) window.RAF.route(); } catch (e) {}
    schedule();
  };

  /* ---------- اكتشاف بلد الزائر ---------- */
  function refine() {
    if (I.manual) return;
    var cached = null;
    try {
      var raw = localStorage.getItem(CKEY);
      if (raw) { var o = JSON.parse(raw); if (o && o.c && (Date.now() - (o.t || 0)) < 7 * 864e5) cached = o.c; }
    } catch (e) {}
    var cc = null;
    if (param('country')) cc = String(param('country')).toUpperCase();
    if (!cc && cached) cc = cached;
    if (cc) {
      var l = countryLang(cc);
      if (l && l !== I.lang) I.setLang(l, false);
      return;
    }
    if (!window.fetch) return;
    fetch(API, { mode: 'cors', credentials: 'omit' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      var c = j && (j.country || j.cc || j.country_code);
      if (!c) return;
      try { localStorage.setItem(CKEY, JSON.stringify({ c: c, t: Date.now() })); } catch (e) {}
      if (I.manual) return;
      var l = countryLang(c);
      if (l && l !== I.lang) I.setLang(l, false);
    }).catch(function () {});
  }

  applyHead();
  if (document.body) { if (I.lang === 'en') walk(document.body); chip(); }
  window.addEventListener('DOMContentLoaded', function () {
    if (I.lang === 'en') walk(document.body);
    chip();
    try {
      new MutationObserver(function () { schedule(); }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    } catch (e) {}
    setTimeout(refine, 60);
  });

  window.RAFEEQ_I18N = I;
})();
