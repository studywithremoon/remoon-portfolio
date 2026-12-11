/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* الدولار للزوار اللي بيفتحوا الموقع من بره مصر.
   السعر الرسمي بالجنيه. الرقمين اللي تحت هما سعر الصرف وتاريخه بس.
   عدّلهم من هنا لما سعر الصرف يتغير. */
(function () {
  var EGP_PER_USD = 53.92;
  var RATE_DATE = '2026-12-06';
  var NOTE = 'السعر بالدولار تقريبي، والدفع النهائي بالجنيه. (1 دولار = ' + EGP_PER_USD + ' جنيه، سعر الصرف في ' + RATE_DATE + ')';

  function meta(name) {
    var m = document.querySelector('meta[name="' + name + '"]');
    var v = m && m.getAttribute('content');
    return v ? v.toUpperCase() : '';
  }

  function isEgypt() {
    var q = /[?&]fx=(eg|us)\b/.exec(location.search);
    if (q) return q[1] === 'eg';
    var c = window.__CF_COUNTRY || meta('cf-ipcountry') || meta('cf-country');
    if (c) return c === 'EG';
    var tz = '', lang = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    try { lang = navigator.language || ''; } catch (e) {}
    if (/^Africa\/Cairo$/i.test(tz)) return true;
    if (/^ar[-_]EG$/i.test(lang)) return true;
    if (tz) return false;
    return true;
  }

  function dollars(egp) {
    var v = egp / EGP_PER_USD;
    var s = v < 10 ? String(Math.round(v * 10) / 10) : String(Math.round(v));
    return '<bdi dir="ltr">$' + s + '</bdi>';
  }

  function run() {
    if (isEgypt()) return;
    var i, n;
    var prices = document.querySelectorAll('[data-egp]');
    for (i = 0; i < prices.length; i++) {
      n = prices[i];
      n.innerHTML = dollars(parseFloat(n.getAttribute('data-egp')));
    }
    var lines = document.querySelectorAll('[data-fx-line]');
    for (i = 0; i < lines.length; i++) {
      n = lines[i];
      n.innerHTML = ' <span style="color:#9aa8b8">(&#8776; ' + dollars(parseFloat(n.getAttribute('data-fx-line'))) + ')</span>';
    }
    var notes = document.querySelectorAll('[data-fx-note]');
    for (i = 0; i < notes.length; i++) {
      n = notes[i];
      n.textContent = NOTE;
      n.style.display = 'block';
    }
    document.documentElement.setAttribute('data-fx', 'usd');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
