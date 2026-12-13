/* كلمة — search */
(function () {
'use strict';
var App = window.App, esc = App.esc, $ = App.$;

var idx = null;          // {nt:[], ot:[]}
var scope = 'all';
var lastQ = '';

function norm(s) {
  return String(s)
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u08D3-\u08FF]/g, '')
    .replace(/\u0640/g, '')
    .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
    .replace(/\u0649/g, '\u064A')
    .replace(/\u0629/g, '\u0647')
    .replace(/\u0624/g, '\u0648')
    .replace(/\u0626/g, '\u064A')
    .replace(/[^\u0600-\u06FF0-9A-Za-z\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
App.normArabic = norm;

function buildIndex(which) {
  if (idx && idx[which]) return idx[which];
  idx = idx || {};
  var src = which === 'nt' ? App.data.nt : App.data.ot;
  if (!src) return null;
  var out = [];
  src.books.forEach(function (b) {
    b.ch.forEach(function (verses, ci) {
      verses.forEach(function (t, vi) {
        out.push({ b: b.id, c: ci + 1, v: vi + 1, t: t, n: norm(t) });
      });
    });
  });
  idx[which] = out;
  return out;
}

function runSearch(q) {
  var words = norm(q).split(' ').filter(function (w) { return w.length > 1 || /[0-9]/.test(w); });
  if (!words.length) return [];
  var pool = [];
  if (scope !== 'ot') { var a = buildIndex('nt'); if (a) pool = pool.concat(a); }
  if (scope !== 'nt') { var b = buildIndex('ot'); if (b) pool = pool.concat(b); }
  var res = [];
  for (var i = 0; i < pool.length && res.length < 80; i++) {
    var item = pool[i], ok = true;
    for (var w = 0; w < words.length; w++) if (item.n.indexOf(words[w]) < 0) { ok = false; break; }
    if (ok) res.push(item);
  }
  return res;
}

function markText(t, q) {
  var words = norm(q).split(' ').filter(Boolean);
  var safe = esc(t);
  words.forEach(function (w) {
    if (w.length < 2) return;
    var re = new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'g');
    safe = safe.replace(re, '<mark>$1</mark>');
  });
  return safe;
}

App.route('search', function () {
  var top = '<div class="brand">' +
    '<span class="brand-mark">' + App.iconFill('search') + '</span>' +
    '<div><div class="page-title">بحث</div><div class="page-sub">في الكتاب المقدس كله</div></div>' +
    '</div>';

  var html = '<div class="search-box">' + App.icon('search') +
    '<input id="q" type="search" inputmode="search" placeholder="دوّر على كلمة أو جملة…" value="' + esc(lastQ) + '" autocomplete="off" aria-label="بحث">' +
    (lastQ ? '<button class="icon-btn" style="width:30px;height:30px" data-act="clearSearch" aria-label="مسح">' + App.icon('close') + '</button>' : '') +
    '</div>';

  html += '<div class="chip-row" style="margin-top:12px">' +
    ['all', 'nt', 'ot'].map(function (s) {
      var label = s === 'all' ? 'الكل' : s === 'nt' ? 'العهد الجديد' : 'العهد القديم';
      return '<button class="chip' + (scope === s ? ' gold' : '') + '" data-act="scope" data-s="' + s + '">' + label + '</button>';
    }).join('') + '</div>';

  var res = lastQ ? runSearch(lastQ) : null;
  if (res === null) {
    html += '<div class="section"><div class="section-head"><h2>جرّب كلمة</h2></div><div class="chip-row">' +
      ['محبة', 'إيمان', 'سلام', 'نور', 'رجاء', 'صلاة', 'خوف', 'فرح', 'رحمة', 'حكمة'].map(function (w) {
        return '<button class="chip" data-act="suggest" data-w="' + w + '">' + w + '</button>';
      }).join('') + '</div>' +
      '<p class="hint" style="margin-top:14px">البحث بيشتغل على النص كله، من غير نت بعد أول تحميل. بيتجاهل التشكيل والهمزات، فـ «صلاه» بتلاقي «صلاة».</p></div>';
  } else if (!res.length) {
    html += '<div class="empty" style="margin-top:22px">' + App.icon('search') +
      '<div>مفيش نتايج لـ «' + esc(lastQ) + '»</div>' +
      '<div style="margin-top:6px">جرّب كلمة أقصر أو شيل التشكيل.</div></div>';
  } else {
    var loadingOT = scope !== 'nt' && !App.data.ot;
    html += '<div class="res-count">' + (res.length >= 80 ? 'أكتر من <b>٨٠</b> نتيجة' : 'لقينا <b>' + res.length + '</b> نتيجة') + (loadingOT ? ' · بنحمّل العهد القديم…' : '') + '</div>';
    html += '<div class="res">' + res.map(function (r) {
      var ref = (App.book(r.b) || { short: r.b }).short + ' ' + r.c + ':' + r.v;
      var txt = r.t.length > 230 ? r.t.slice(0, 230) + '…' : r.t;
      return '<button class="res-item" data-act="go" data-href="/read/' + r.b + '/' + r.c + '?v=' + r.v + '">' +
        '<div class="res-ref">' + esc(ref) + '</div><div class="res-text">' + markText(txt, lastQ) + '</div></button>';
    }).join('') + '</div>';
    if (loadingOT) App.loadOT().then(function (d) { if (d) App.render(); });
  }

  return {
    html: html, top: top, tab: 'search',
    after: function () {
      var q = $('#q');
      if (!q) return;
      var t = null;
      q.addEventListener('input', function () {
        clearTimeout(t);
        t = setTimeout(function () {
          var v = q.value.trim();
          if (v === lastQ) return;
          lastQ = v;
          var pos = q.selectionStart;
          App.render();
          var nq = $('#q'); if (nq) { nq.focus(); try { nq.setSelectionRange(pos, pos); } catch (e) {} }
        }, 320);
      });
      q.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); q.blur(); } });
      if (!lastQ) setTimeout(function () { q.focus(); }, 250);
    }
  };
});

App.actions.scope = function (el) { scope = el.getAttribute('data-s'); App.render(); };
App.actions.suggest = function (el) { lastQ = el.getAttribute('data-w'); App.render(); };
App.actions.clearSearch = function () { lastQ = ''; App.render(); };
})();
