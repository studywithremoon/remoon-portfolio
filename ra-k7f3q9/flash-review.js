/* © 2026 Remoon Esam. All rights reserved. */
/* Spaced review for the lesson flashcards. Everything stays on the device (localStorage),
   no server and no account. Cards you have not seen count as due; a card you miss comes
   back tomorrow, a card you know waits longer each time. */
(function () {
  var SRS = 'skl-srs', DAY = 86400000, MAX = 20;
  var STEPS = [1, 3, 7, 16, 35];
  function g(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  /* A brand-new visitor has no progress, and every card would count as "due", which
     reads as a 600-card backlog before they have even started. The review card only
     makes sense once someone has opened a lesson or answered a card. */
  function raw(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function hasProgress() {
    try {
      if (Object.keys(g(SRS, {}) || {}).length) return true;
      /* skl-days and skl-wk are written on the first page view (visit streak, weekly
         goal), so they are not progress: only a lesson opened or a card answered is. */
      var keys = ['skl-last', 'skl-know', 'skl-bm', 'skl-exam', 'skl-pr', 'skl-pass', 'skl-certs'];
      for (var i = 0; i < keys.length; i++) {
        var v = raw(keys[i]);
        if (v && v !== 'null' && v !== '{}' && v !== '[]' && v !== '0') return true;
      }
    } catch (e) {}
    return false;
  }
  function hasReviews() { try { return Object.keys(g(SRS, {}) || {}).length > 0; } catch (e) { return false; } }
  function sv(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function ar(s) { return String(s).replace(/[0-9]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'[+c]; }); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function addDays(n) { var d = new Date(Date.now() + n * DAY); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function cards() {
    var out = [], C = window.COURSES || {}, order = window.ORDER || [];
    order.forEach(function (k) {
      var c = C[k];
      if (!c || !c.lessons) return;
      c.lessons.forEach(function (l, i) {
        var idx = 0;
        if (l.html) {
          var d = document.createElement('div');
          d.innerHTML = l.html;
          [].forEach.call(d.querySelectorAll('table tr'), function (tr) {
            var td = tr.querySelectorAll('td');
            if (td.length < 2) return;
            var f = td[0].textContent.trim();
            var b = [].slice.call(td, 1).map(function (x) { return x.textContent.trim(); }).filter(Boolean).join(' · ');
            if (f.length >= 2 && f.length < 60 && b && !/^[\d\s.]+$/.test(f) && !/^[A-Z]$/.test(f)) {
              out.push({ id: k + ':' + i + ':' + (idx++), k: k, i: i, f: f, b: b });
            }
          });
        }
        if (l.quiz && l.quiz.q && l.quiz.o && l.quiz.o[l.quiz.a]) {
          out.push({ id: k + ':' + i + ':' + (idx++), k: k, i: i, f: l.quiz.q, b: l.quiz.o[l.quiz.a] });
        }
      });
    });
    return out;
  }
  function due(all) {
    var st = g(SRS, {}), t = today(), list = [];
    all.forEach(function (c) {
      var s = st[c.id];
      if (!s) list.push({ c: c, s: null, rank: 1 });
      else if (!s.d || s.d <= t) list.push({ c: c, s: s, rank: 0 });
    });
    list.sort(function (a, b) {
      if (a.rank !== b.rank) return a.rank - b.rank;
      if (a.s && b.s && a.s.d !== b.s.d) return a.s.d < b.s.d ? -1 : 1;
      return 0;
    });
    return list;
  }
  function style() {
    if (document.getElementById('fr-css')) return;
    var st = document.createElement('style');
    st.id = 'fr-css';
    st.textContent = '.fr{max-width:100%;box-sizing:border-box;border:1px solid rgba(201,169,97,.35);background:rgba(201,169,97,.07);border-radius:14px;padding:14px;margin:14px 0}' +
      '.fr h2{margin:0 0 6px;font-size:20px;border:0;padding:0}' +
      '.fr p{margin:0 0 10px;font-size:14.5px;line-height:1.75;opacity:.9}' +
      '.fr .row{display:flex;flex-wrap:wrap;gap:8px}' +
      '.fr a.btn,.fr button{font:inherit;font-size:14.5px;padding:10px 16px;border-radius:11px;border:1px solid rgba(201,169,97,.5);background:rgba(201,169,97,.16);color:inherit;cursor:pointer;text-decoration:none;display:inline-block}' +
      '.fr .card2{border:1px solid rgba(255,255,255,.16);border-radius:14px;padding:18px 16px;margin:14px 0;background:rgba(0,0,0,.22);min-height:120px}' +
      '.fr .front{font-size:18px;font-weight:700;line-height:1.6}' +
      '.fr .back{font-size:16px;line-height:1.8;margin-top:12px;padding-top:12px;border-top:1px solid rgba(255,255,255,.14)}' +
      '.fr .meta{font-size:12.5px;opacity:.7;margin-bottom:8px}' +
      '.fr .prog{height:7px;border-radius:99px;background:rgba(255,255,255,.12);overflow:hidden;margin:6px 0 14px}' +
      '.fr .prog i{display:block;height:100%;background:linear-gradient(90deg,#c9a961,#e6c987)}' +
      '@media(max-width:380px){.fr{padding:11px}.fr .front{font-size:16px}.fr .back{font-size:14.5px}.fr a.btn,.fr button{width:100%;text-align:center}}';
    document.head.appendChild(st);
  }
  function homeBanner(app, n, reviewed) {
    style();
    if (app.querySelector('.fr-banner')) return;
    var d = document.createElement('div');
    d.className = 'fr fr-banner';
    /* before the first real review the due count is every card that exists, which is a
       scary number for someone who has only opened one lesson: invite them instead. */
    d.innerHTML = '<h2>مراجعة النهاردة</h2><p>' +
      (!reviewed ? 'بطاقات جديدة جاهزة للمراجعة. ابدأ بأول بطاقة، والمراجعة المتباعدة بترجّعها قبل ما تنساها، مش بعد.' :
        n ? 'عندك <b>' + ar(n) + '</b> بطاقة مستحقة للمراجعة. المراجعة المتباعدة بترجّع البطاقة قبل ما تنساها، مش بعد.' :
        'مفيش بطاقات مستحقة النهاردة. لو عايز تبدأ، افتح المراجعة وهتلاقي بطاقات جديدة.') +
      '</p><div class="row"><a class="btn" href="#/review">' + (reviewed && n ? 'ابدأ المراجعة (' + ar(Math.min(n, MAX)) + ')' : 'افتح المراجعة') + '</a></div>';
    var grid = app.querySelector('.grid') || app.querySelector('section');
    if (grid && grid.parentNode) grid.parentNode.insertBefore(d, grid);
    else app.appendChild(d);
  }
  function reviewView(app, all) {
    style();
    var list = due(all).slice(0, MAX), pos = 0, right = 0, again = 0, st = g(SRS, {});
    function shell(inner) {
      app.innerHTML = '<div class="fr"><div class="meta">مراجعة متباعدة · بطاقة ' + ar(Math.min(pos + 1, list.length)) + ' من ' + ar(list.length) + '</div>' +
        '<div class="prog"><i style="width:' + (list.length ? Math.round(pos / list.length * 100) : 0) + '%"></i></div>' + inner + '</div>';
    }
    function end() {
      app.innerHTML = '<div class="fr"><h2>خلصت مراجعة النهاردة ✓</h2><p>راجعت <b>' + ar(list.length) + '</b> بطاقة: <b>' + ar(right) + '</b> عرفتهم و<b>' + ar(again) + '</b> محتاجين مراجعة بكرة.</p>' +
        '<div class="row"><a class="btn" href="#/">رجوع للرئيسية</a><a class="btn" href="#/review">مراجعة تانية</a></div></div>';
      window.scrollTo(0, 0);
    }
    function draw() {
      if (pos >= list.length) { end(); return; }
      var it = list[pos], c = it.c;
      shell('<div class="card2"><div class="front">' + esc(c.f) + '</div><div id="fb" hidden class="back">' + esc(c.b) + '</div></div>' +
        '<div class="row" id="fbtns"><button type="button" id="show">اقلب البطاقة</button></div>');
      document.getElementById('show').onclick = function () {
        document.getElementById('fb').hidden = false;
        document.getElementById('fbtns').innerHTML =
          '<button type="button" id="know">أعرفها ✓</button><button type="button" id="dunno">مش متأكد</button>';
        document.getElementById('know').onclick = function () { mark(true); };
        document.getElementById('dunno').onclick = function () { mark(false); };
      };
    }
    function mark(ok) {
      var it = list[pos], id = it.c.id, prev = g(SRS, {})[id];
      var n = ok ? Math.min((prev ? prev.n : 0) + 1, STEPS.length) : 0;
      var wait = ok ? STEPS[Math.min(n - 1, STEPS.length - 1)] : 1;
      var s = g(SRS, {});
      s[id] = { n: n, d: addDays(wait), seen: today() };
      sv(SRS, s);
      if (ok) right++; else again++;
      pos++; draw();
    }
    if (!list.length) { end(); return; }
    draw();
    window.scrollTo(0, 0);
  }
  function run() {
    var app = document.getElementById('app');
    if (!app || !window.COURSES) return;
    var h = location.hash || '';
    if (h === '#/review') {
      setTimeout(function () {
        var a2 = document.getElementById('app');
        if (a2) reviewView(a2, cards());
      }, 320);
      return;
    }
    if (!h || h === '#/' || h === '#/home') {
      setTimeout(function () {
        var a2 = document.getElementById('app');
        if (!a2 || a2.querySelector('.fr-banner')) return;
        if (!hasProgress()) return;
        var n = due(cards()).length;
        homeBanner(a2, n, hasReviews());
      }, 700);
    }
  }
  window.addEventListener('hashchange', function () { setTimeout(run, 140); });
  window.addEventListener('DOMContentLoaded', function () { setTimeout(run, 420); });
  setTimeout(run, 500);
})();
