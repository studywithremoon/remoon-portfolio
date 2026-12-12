/* آلة حاسبة علمية — © 2026 Remoon Esam — Egypt. All rights reserved. */
(function () {
  'use strict';

  /* وضع التضمين جوه رفيق: يخفي هيدر الموقع وفوتره */
  if (/[?&]embed=1/.test(location.search)) document.documentElement.classList.add('embed');

  /* في وضع التضمين: بنبلّغ رفيق بطول المحتوى عشان الصفحة تتظبط من غير سكرول جوه سكرول */
  if (document.documentElement.classList.contains('embed')) {
    var postH = function () {
      try {
        parent.postMessage({ t: 'rafeeq-calc', h: Math.ceil(document.documentElement.scrollHeight) }, location.origin);
      } catch (e) {}
    };
    window.addEventListener('load', postH);
    setTimeout(postH, 60);
    setTimeout(postH, 500);
    document.addEventListener('click', function () { setTimeout(postH, 90); }, true);
    if (window.ResizeObserver) {
      try { new ResizeObserver(postH).observe(document.body); } catch (e) {}
    }
  }

  var exprEl = document.getElementById('expr');
  var resEl = document.getElementById('res');
  var histList = document.getElementById('histList');
  var histPanel = document.getElementById('histPanel');
  var histEmpty = document.getElementById('histEmpty');
  var histBtn = document.getElementById('histBtn');
  var degBtn = document.getElementById('degBtn');
  var radBtn = document.getElementById('radBtn');

  var K_HIST = 'calc.hist.v1';
  var K_DEG = 'calc.deg.v1';
  var K_MEM = 'calc.mem.v1';
  var OPS = '+−×÷^';
  var state = { expr: '', deg: true, hist: [], done: false, last: '', mem: 0 };

  /* ---------- تخزين محلي بس (مفيش أي إرسال) ---------- */
  function load() {
    try {
      var h = JSON.parse(localStorage.getItem(K_HIST) || '[]');
      if (Array.isArray(h)) {
        state.hist = h.filter(function (x) { return x && typeof x.e === 'string' && typeof x.r === 'string'; }).slice(0, 30);
      }
    } catch (e) {}
    try { if (localStorage.getItem(K_DEG) === '0') state.deg = false; } catch (e) {}
    try { var m = parseFloat(localStorage.getItem(K_MEM) || '0'); if (isFinite(m)) state.mem = m; } catch (e) {}
  }
  function saveHist() { try { localStorage.setItem(K_HIST, JSON.stringify(state.hist)); } catch (e) {} }

  /* ---------- التحليل والحساب ---------- */
  function tokenize(src) {
    var out = [], i = 0, fns = ['sin', 'cos', 'tan', 'log'];
    while (i < src.length) {
      var c = src.charAt(i);
      if (c === ' ') { i++; continue; }
      if (c >= '0' && c <= '9' || c === '.') {
        var num = '';
        while (i < src.length && (/[0-9.]/.test(src.charAt(i)))) { num += src.charAt(i); i++; }
        if (num === '.' || num.split('.').length > 2) throw new Error('num');
        out.push(num); continue;
      }
      var hit = false;
      for (var k = 0; k < fns.length; k++) {
        if (src.substr(i, 3) === fns[k]) { out.push(fns[k]); i += 3; hit = true; break; }
      }
      if (hit) continue;
      if (c === '-') { out.push('−'); i++; continue; }
      if ('+−×÷^()%√π'.indexOf(c) >= 0) { out.push(c); i++; continue; }
      throw new Error('tok');
    }
    return out;
  }

  function evaluate(src, deg) {
    var t = tokenize(src), p = 0;
    function peek() { return t[p]; }
    function take() { return t[p++]; }

    function expr() {
      var v = term();
      while (peek() === '+' || peek() === '−') {
        var op = take(), r = term();
        v = op === '+' ? v + r : v - r;
      }
      return v;
    }
    function term() {
      var v = unary();
      while (peek() === '×' || peek() === '÷') {
        var op = take(), r = unary();
        if (op === '÷') { if (r === 0) throw new Error('div0'); v = v / r; }
        else v = v * r;
      }
      return v;
    }
    function unary() {
      if (peek() === '−') { take(); return -unary(); }
      if (peek() === '+') { take(); return unary(); }
      return power();
    }
    function power() {
      var b = postfix();
      if (peek() === '^') { take(); return Math.pow(b, unary()); }
      return b;
    }
    function postfix() {
      var v = primary();
      while (peek() === '%') { take(); v = v / 100; }
      return v;
    }
    function primary() {
      var tok = take();
      if (tok === undefined) throw new Error('empty');
      if (tok === '(') { var v = expr(); if (take() !== ')') throw new Error('paren'); return v; }
      if (tok === '√') return Math.sqrt(unary());
      if (tok === 'π') return Math.PI;
      if (/^[0-9.]+$/.test(tok)) return parseFloat(tok);
      if (tok === 'sin' || tok === 'cos' || tok === 'tan' || tok === 'log') {
        var arg;
        if (peek() === '(') { take(); arg = expr(); if (take() !== ')') throw new Error('paren'); }
        else arg = unary();
        if (tok === 'log') return Math.log10(arg);
        var a = deg ? arg * Math.PI / 180 : arg;
        if (tok === 'sin') return Math.sin(a);
        if (tok === 'cos') return Math.cos(a);
        return Math.tan(a);
      }
      throw new Error('bad');
    }

    var val = expr();
    if (p < t.length) throw new Error('trail');
    if (!isFinite(val) || isNaN(val)) throw new Error('nan');
    return val;
  }

  function fmt(n) {
    var a = Math.abs(n);
    if (a !== 0 && (a >= 1e12 || a < 1e-9)) {
      return n.toExponential(6).replace(/\.?0+e/, 'e');
    }
    return String(parseFloat(n.toPrecision(12)));
  }
  function group(s) {
    if (!/^-?[0-9]/.test(s)) return s;
    var neg = s.charAt(0) === '-';
    if (neg) s = s.slice(1);
    var parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=([0-9]{3})+(?![0-9]))/g, ',');
    return (neg ? '-' : '') + parts.join('.');
  }

  /* ---------- العرض ---------- */
  function renderExpr() { exprEl.textContent = state.expr || '0'; }
  function preview() {
    if (!state.expr) { resEl.textContent = '0'; resEl.className = 'res'; return; }
    try {
      var v = evaluate(state.expr, state.deg);
      resEl.textContent = group(fmt(v));
      resEl.className = 'res';
    } catch (e) { /* سيب آخر نتيجة معروضة */ }
  }
  function memFlag() {
    var f = document.getElementById('mflag');
    if (f) f.hidden = !state.mem;
  }
  function setMem(v) {
    state.mem = v;
    try { localStorage.setItem(K_MEM, String(v)); } catch (e) {}
    memFlag();
  }
  function currentValue() {
    if (state.expr) {
      try { return evaluate(state.expr, state.deg); } catch (e) {}
    }
    return state.last ? parseFloat(state.last) : 0;
  }
  function copyResult() {
    var txt = resEl.textContent.replace(/,/g, '');
    if (!txt || txt === '0' || resEl.className.indexOf('err') >= 0) txt = state.last || '0';
    var btn = document.getElementById('copyBtn');
    var done = function () {
      if (!btn) return;
      var old = btn.textContent;
      btn.textContent = 'اتنسخ';
      btn.className = 'copybtn done';
      setTimeout(function () { btn.textContent = old; btn.className = 'copybtn'; }, 1400);
    };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(done, function () { fallback(txt, done); });
        return;
      }
    } catch (e) {}
    fallback(txt, done);
  }
  function fallback(txt, done) {
    try {
      var ta = document.createElement('textarea');
      ta.value = txt;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      done();
    } catch (e) {}
  }
  function render() { renderExpr(); preview(); }

  function renderHist() {
    while (histList.firstChild) histList.removeChild(histList.firstChild);
    state.hist.forEach(function (h) {
      var li = document.createElement('li');
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'hi';
      b.setAttribute('aria-label', 'استخدم الناتج ' + h.r);
      var he = document.createElement('span');
      he.className = 'he'; he.dir = 'ltr'; he.textContent = h.e;
      var hr = document.createElement('span');
      hr.className = 'hr'; hr.dir = 'ltr'; hr.textContent = '= ' + group(h.r);
      b.appendChild(he); b.appendChild(hr);
      b.addEventListener('click', function () {
        state.expr = h.r; state.done = false; state.last = h.r;
        render();
        histPanel.hidden = true; histBtn.setAttribute('aria-expanded', 'false');
      });
      li.appendChild(b); histList.appendChild(li);
    });
    histEmpty.hidden = state.hist.length > 0;
  }

  /* ---------- الإدخال ---------- */
  function startsValue(tok) {
    return /^[0-9.(π√]/.test(tok) || /^(sin|cos|tan|log)\($/.test(tok);
  }
  function startsGroup(tok) {
    return /^[π√(]/.test(tok) || /^(sin|cos|tan|log)\($/.test(tok);
  }
  function startsDigit(tok) { return /^[0-9.]$/.test(tok); }
  function lastNumber() {
    var seg = state.expr.split(/[+−×÷^()]/);
    return seg[seg.length - 1] || '';
  }
  function insert(tok) {
    if (state.done) {
      if (startsValue(tok) && tok !== '(') state.expr = '';
      else state.expr = state.last || '';
      state.done = false;
    }
    var e = state.expr, last = e.slice(-1);
    if (OPS.indexOf(tok) >= 0 && !e) {
      if (tok !== '−') return;
    }
    if (tok === '.') {
      if (lastNumber().indexOf('.') >= 0) return;
      if (!/[0-9]/.test(last)) e += '0';
    }
    if (startsGroup(tok) && /[0-9)π%]/.test(last)) e += '×';
    else if (startsDigit(tok) && last === ')') e += '×';
    if (OPS.indexOf(tok) >= 0 && OPS.indexOf(last) >= 0) e = e.slice(0, -1);
    if (tok === ')') {
      var open = (e.match(/\(/g) || []).length, close = (e.match(/\)/g) || []).length;
      if (open <= close || !/[0-9)π%]$/.test(last)) return;
    }
    state.expr = e + tok;
    render();
  }
  function back() {
    if (state.done) { state.done = false; state.expr = ''; state.last = ''; render(); return; }
    var e = state.expr;
    var m = e.match(/(sin\(|cos\(|tan\(|log\(|√)$/);
    e = m ? e.slice(0, e.length - m[0].length) : e.slice(0, -1);
    state.expr = e;
    render();
  }
  function clearAll() {
    /* C بيمسح اللي مكتوب بس — آخر ناتج بيفضل عشان زرار Ans */
    state.expr = ''; state.done = false;
    render();
    resEl.className = 'res';
  }
  function equals() {
    if (!state.expr) return;
    try {
      var v = evaluate(state.expr, state.deg);
      var out = fmt(v);
      state.last = out;
      resEl.textContent = group(out);
      resEl.className = 'res';
      state.hist.unshift({ e: state.expr, r: out });
      state.hist = state.hist.slice(0, 30);
      saveHist();
      renderHist();
      state.done = true;
    } catch (err) {
      resEl.textContent = (err && err.message === 'div0') ? 'مش ممكن القسمة على صفر' : 'مش فاهم العملية';
      resEl.className = 'res err';
      state.done = false;
    }
    renderExpr();
  }
  function setDeg(on) {
    state.deg = on;
    degBtn.className = on ? 'mode on' : 'mode';
    radBtn.className = on ? 'mode' : 'mode on';
    degBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    radBtn.setAttribute('aria-pressed', on ? 'false' : 'true');
    try { localStorage.setItem(K_DEG, on ? '1' : '0'); } catch (e) {}
    preview();
  }

  /* ---------- الأحداث ---------- */
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('button[data-ins],button[data-act]') : null;
    if (!b) return;
    var ins = b.getAttribute('data-ins');
    if (ins) { insert(ins); return; }
    var act = b.getAttribute('data-act');
    if (act === 'clear') clearAll();
    else if (act === 'back') back();
    else if (act === 'eq') equals();
    else if (act === 'mplus') { setMem(state.mem + currentValue()); equals(); }
    else if (act === 'mminus') { setMem(state.mem - currentValue()); equals(); }
    else if (act === 'mr') { insert(fmt(state.mem)); }
    else if (act === 'ans') { insert(state.last || '0'); }
  });

  document.getElementById('copyBtn').addEventListener('click', copyResult);
  degBtn.addEventListener('click', function () { setDeg(true); });
  radBtn.addEventListener('click', function () { setDeg(false); });
  histBtn.addEventListener('click', function () {
    var open = histPanel.hidden;
    histPanel.hidden = !open;
    histBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) histPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
  document.getElementById('clearHist').addEventListener('click', function () {
    state.hist = [];
    saveHist();
    renderHist();
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    var k = ev.key;
    if (/^[0-9]$/.test(k)) { insert(k); ev.preventDefault(); return; }
    if (k === '.' || k === ',') { insert('.'); ev.preventDefault(); return; }
    if (k === '+') { insert('+'); ev.preventDefault(); return; }
    if (k === '-') { insert('−'); ev.preventDefault(); return; }
    if (k === '*') { insert('×'); ev.preventDefault(); return; }
    if (k === '/') { insert('÷'); ev.preventDefault(); return; }
    if (k === '^') { insert('^'); ev.preventDefault(); return; }
    if (k === '(' || k === ')' || k === '%') { insert(k); ev.preventDefault(); return; }
    if (k === 'Enter' || k === '=') { equals(); ev.preventDefault(); return; }
    if (k === 'Backspace') { back(); ev.preventDefault(); return; }
    if (k === 'Escape' || k === 'Delete') { clearAll(); ev.preventDefault(); }
  });

  /* ---------- أوفلاين: كاش محلي للصفحة بس ---------- */
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/calc/sw.js', { scope: '/calc/' }).catch(function () {});
    });
  }

  load();
  setDeg(state.deg);
  memFlag();
  render();
  renderHist();
})();
