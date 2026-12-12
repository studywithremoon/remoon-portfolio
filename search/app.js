/* بحث الموقع — © 2026 Remoon Esam. بدون أي مكتبة خارجية. */
(function () {
  'use strict';
  var q = document.getElementById('q');
  var list = document.getElementById('list');
  var empty = document.getElementById('empty');
  var hint = document.getElementById('hint');
  var clr = document.getElementById('clr');
  var sel = document.getElementById('site');
  var curSite = '';
  var DATA = [];
  var MAX = 30;

  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[\u064B-\u0652\u0670]/g, '')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/[ؤئ]/g, 'ء')
      .replace(/[ـ\u200f\u200e]/g, '')
      .replace(/[^\w\u0600-\u06FF]+/g, ' ')
      .trim();
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c];
    });
  }
  function label(u) {
    var p = u.replace('https://remoon.is-a.dev', '');
    return p || '/';
  }
  function hi(text, words) {
    var out = esc(text);
    words.forEach(function (w) {
      if (!w || w.length < 2) return;
      var re = new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
      out = out.replace(re, '<u>$1</u>');
    });
    return out;
  }
  function siteLabel(s) {
    return s === 'remoon.is-a.dev' ? 'الموقع' : s;
  }
  function render(words) {
    var raw = q.value.trim();
    while (list.firstChild) list.removeChild(list.firstChild);
    if (!raw) {
      empty.hidden = true;
      hint.hidden = false;
      return;
    }
    hint.hidden = true;
    var res = [];
    DATA.forEach(function (it) {
      if (curSite && it.s !== curSite) return;
      var hay = it._h;
      var score = 0;
      for (var i = 0; i < words.length; i++) {
        var w = words[i];
        if (!w) continue;
        var at = hay.indexOf(w);
        if (at < 0) { score = -1; break; }
        score += (it._t.indexOf(w) >= 0 ? 6 : 0) + (at === 0 ? 3 : 1);
      }
      if (score > 0) res.push({ it: it, s: score });
    });
    res.sort(function (a, b) { return b.s - a.s; });
    res.slice(0, MAX).forEach(function (r) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.className = 'res';
      a.href = r.it.u;
      var b = document.createElement('b');
      b.innerHTML = hi(r.it.t || label(r.it.u), words);
      if (!curSite && r.it.s !== 'remoon.is-a.dev') {
        var tag = document.createElement('i');
        tag.className = 'site-tag';
        tag.textContent = r.it.s;
        b.appendChild(tag);
      }
      a.appendChild(b);
      var sp = document.createElement('span');
      sp.innerHTML = hi(r.it.d || label(r.it.u), words);
      a.appendChild(sp);
      li.appendChild(a);
      list.appendChild(li);
    });
    empty.hidden = res.length > 0;
  }
  function run() {
    var raw = q.value.trim();
    clr.hidden = !raw;
    var words = norm(raw).split(' ').filter(Boolean);
    render(words);
  }
  q.addEventListener('input', run);
  q.addEventListener('search', run);
  clr.addEventListener('click', function () { q.value = ''; run(); q.focus(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { q.value = ''; run(); q.focus(); }
  });
  fetch('/search/index.json', { credentials: 'omit' })
    .then(function (r) { return r.json(); })
    .then(function (rows) {
      DATA = rows.map(function (r) {
        var t = norm(r.t), d = norm(r.d), l = norm(label(r.u));
        return { u: r.u, t: r.t, d: r.d, s: r.s || 'remoon.is-a.dev', _t: t, _h: t + ' ' + d + ' ' + l };
      });
      var sites = [];
      DATA.forEach(function (r) { if (sites.indexOf(r.s) < 0) sites.push(r.s); });
      if (sel) {
        sites.sort().forEach(function (s) {
          var o = document.createElement('option');
          o.value = s; o.textContent = siteLabel(s);
          sel.appendChild(o);
        });
        sel.addEventListener('change', function () { curSite = sel.value; run(); });
      }
      var h = document.getElementById('hint');
      if (h) h.textContent = 'بتظهر النتايج وأنت بتكتب. الفهرس فيه ' + DATA.length + ' صفحة من ' + sites.length + ' مواقع.';
      if (q.value.trim()) run();
    })
    .catch(function () {
      if (hint) hint.textContent = 'البحث مش قادر يحمّل الفهرس دلوقتي — جرّب تحديث الصفحة.';
    });
})();
