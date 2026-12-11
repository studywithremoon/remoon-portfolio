/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* Mini Cash Furniture — page behaviour */
(function () {
  var L = window.__L, P = window.__P, B = window.__B, WA = window.__WA, TRAY = {}, STEP = 1, INFO = {};
  var AD = '٠١٢٣٤٥٦٧٨٩';
  function num(n) { return L.ar ? String(n).replace(/[0-9]/g, function (d) { return AD[+d] }) : String(n); }
  function fmt(n) { var s = String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); return num(s); }
  function money(n) { return fmt(n) + ' ' + L.cur; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] }) }
  try { var ov = JSON.parse(localStorage.getItem('mc_demo_products') || 'null'); if (ov && ov.length) { P = ov.filter(function (p) { return !p.hidden }); window.__edited = 1 } } catch (e) {}
  function imgSrc(o) { return /^data:/.test(o.img) ? o.img : '/mini-cash/img/' + o.img + '.webp' }
  function all() { return P.concat(B.map(function (b) { return { id: b.id, cat: 'bun', ar: b.ar, en: b.en, sa: b.ia.join(' · '), se: b.ie.join(' · '), price: b.price, img: b.img, was: b.was, bun: 1 } })) }
  function byId(id) { var a = all(), i; for (i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function nm(o) { return L.ar ? o.ar : o.en }
  function sp(o) { return L.ar ? o.sa : o.se }
  function ic(k) { return (window.__IC || {})[k] || '' }

  /* ---- product card ---- */
  function card(o, tag) {
    var on = TRAY[o.id] ? ' on' : '', lbl = TRAY[o.id] ? L.added : L.add;
    return '<article class="pc">' +
      '<div class="ph" data-view="' + o.id + '" role="button" tabindex="0">' + (tag ? '<span class="tag">' + esc(L.tag) + '</span>' : '') +
      '<img src="' + imgSrc(o) + '" width="600" height="750" loading="lazy" decoding="async" alt="' + esc(nm(o)) + '"></div>' +
      '<div class="pb"><h3 class="nm" data-view="' + o.id + '">' + esc(nm(o)) + '</h3><p class="sp">' + esc(sp(o)) + '</p>' +
      '<div class="row"><span class="pr">' + money(o.price) + (o.was ? ' <s class=\"was2\">' + money(o.was) + '</s>' : '') + '</span>' +
      '<button class="add' + on + '" type="button" data-add="' + o.id + '" aria-label="' + esc(L.add + ': ' + nm(o)) + '">' + esc(lbl) + '</button>' +
      '</div></div></article>';
  }

  /* ---- best sellers ---- */
  var hot = document.getElementById('hot-rail');
  if (hot) hot.innerHTML = P.filter(function (p) { return p.hot }).map(function (p) { return card(p, 1) }).join('');

  /* ---- shop ---- */
  var grid = document.getElementById('grid'), chips = document.getElementById('chips'), q = '', cur = '*';
  var CATS = window.__C;
  if (chips) {
    chips.innerHTML = '<button class="chip on" type="button" data-cat="*">' + esc(L.all) + '</button>' +
      CATS.map(function (c) { return '<button class="chip" type="button" data-cat="' + c.k + '">' + esc(L.ar ? c.ar : c.en) + '</button>' }).join('');
  }
  function norm(s) { s = String(s || '').toLowerCase().trim(); if (L.ar) s = s.replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي'); return s }
  function draw() {
    if (!grid) return;
    var out = P.filter(function (p) {
      if (cur !== '*' && p.cat !== cur) return false;
      if (!q) return true;
      return norm(nm(p)).indexOf(q) > -1 || norm(sp(p)).indexOf(q) > -1;
    });
    grid.innerHTML = out.length ? out.map(function (p) { return card(p, 0) }).join('') : '<p class="empty" style="grid-column:1/-1">' + esc(L.noRes) + '</p>';
  }
  draw();
  if (chips) chips.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cat]'); if (!b) return;
    cur = b.getAttribute('data-cat');
    [].forEach.call(chips.children, function (x) { x.classList.toggle('on', x === b) });
    draw();
  });
  if (window.__edited) { var nb = document.createElement('div'); nb.className = 'edbar'; nb.textContent = L.ar ? 'نسخة تجريبية: المنتجات معدّلة من لوحة التحكم على متصفحك فقط' : 'Demo: products edited from the admin panel, stored in this browser only'; document.body.insertBefore(nb, document.body.firstChild); }
  var si = document.getElementById('q');
  if (si) si.addEventListener('input', function (e) { q = norm(e.target.value); draw() });

  /* ---- demo storage: orders and views stay in this browser ---- */
  function store(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v } catch (e) { return d } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} }
  function logOrder(type, list, info) {
    var a = store('mc_demo_orders', []);
    a.unshift({ id: 'o' + Date.now() + Math.floor(Math.random() * 99), ts: Date.now(), type: type, name: (info && info.name) || '', phone: (info && info.phone) || '', done: 0,
      items: list.map(function (x) { return { id: x.o.id, ar: x.o.ar, en: x.o.en, q: x.q, p: x.o.price } }) });
    put('mc_demo_orders', a.slice(0, 200));
  }
  function addView(id) { var s = store('mc_demo_stats', { views: {} }); s.views = s.views || {}; s.views[id] = (s.views[id] || 0) + 1; put('mc_demo_stats', s); }
  var CATIMG = { bedroom: 1, living: 1, kitchen: 1, mattress: 1, dressing: 1, lighting: 1 };
  function album(o) {
    var a = (o.imgs && o.imgs.length) ? o.imgs.slice() : [o.img];
    if (!(o.imgs && o.imgs.length) && CATIMG[o.cat]) a.push('c/' + o.cat);
    return a;
  }
  function isrc(k) { return /^data:/.test(k) ? k : '/mini-cash/img/' + k + '.webp' }

  /* ---- product page (swipe album) ---- */
  var pv = document.createElement('div'); pv.className = 'pvbd'; pv.id = 'pv'; pv.innerHTML = '<div class="pvs" role="dialog" aria-modal="true"><button class="pvx" type="button" data-pvclose aria-label="' + (L.ar ? 'إغلاق' : 'Close') + '">×</button><div id="pv-in"></div></div>';
  document.body.appendChild(pv);
  function openProduct(id) {
    var o = byId(id); if (!o) return; addView(id);
    var al = album(o);
    var slides = al.map(function (k, i) { return '<img src="' + isrc(k) + '" alt="' + esc(nm(o)) + '" width="600" height="750"' + (i ? ' loading="lazy"' : '') + '>' }).join('');
    var dots = al.length > 1 ? '<div class="pvd">' + al.map(function (k, i) { return '<i data-dot="' + i + '" class="' + (i ? '' : 'on') + '"></i>' }).join('') + '</div>' : '';
    document.getElementById('pv-in').innerHTML = '<div class="pvg" id="pvg">' + slides + '</div>' + dots +
      '<div class="pvb"><h3>' + esc(nm(o)) + '</h3><p>' + esc(sp(o)) + '</p><div class="pvp"><b>' + money(o.price) + '</b>' + (o.was ? '<s>' + money(o.was) + '</s>' : '') + '</div>' +
      '<button class="btn" type="button" data-add="' + o.id + '">' + esc(TRAY[o.id] ? L.added : L.add) + '</button>' + '<a class="inq" href="https://wa.me/' + WA + '?text=' + encodeURIComponent(L.inq.replace('%s', nm(o))) + '" target="_blank" rel="noopener">' + esc(L.inqBtn) + '</a></div>';
    pv.classList.add('on'); document.documentElement.style.overflow = 'hidden'; paint();
    var g = document.getElementById('pvg');
    g.addEventListener('scroll', function () {
      var i = Math.round(Math.abs(g.scrollLeft) / g.clientWidth);
      [].forEach.call(pv.querySelectorAll('[data-dot]'), function (d, j) { d.classList.toggle('on', j === i) });
    });
  }
  function closeProduct() { pv.classList.remove('on'); document.documentElement.style.overflow = ''; }
  pv.addEventListener('click', function (e) {
    if (e.target.closest('[data-pvclose]') || e.target === pv) return closeProduct();
    var d = e.target.closest('[data-dot]');
    if (d) { var g = document.getElementById('pvg'); g.children[+d.getAttribute('data-dot')].scrollIntoView({ inline: 'start', block: 'nearest', behavior: 'smooth' }); }
  });
  document.addEventListener('click', function (e) {
    var v = e.target.closest('[data-view]'); if (v) openProduct(v.getAttribute('data-view'));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeProduct();
    if ((e.key === 'Enter' || e.key === ' ') && e.target.hasAttribute && e.target.hasAttribute('data-view')) { e.preventDefault(); openProduct(e.target.getAttribute('data-view')); }
  });

  /* ---- tray ---- */
  var tray = document.getElementById('tray'), tCount = document.getElementById('t-count'), tSum = document.getElementById('t-sum');
  function items() { var a = [], k; for (k in TRAY) if (TRAY[k] > 0) { var o = byId(k); if (o) a.push({ o: o, q: TRAY[k] }) } return a }
  function total() { return items().reduce(function (s, x) { return s + x.o.price * x.q }, 0) }
  function paint() {
    var a = items(), n = a.reduce(function (s, x) { return s + x.q }, 0);
    if (tray) {
      tray.classList.toggle('on', n > 0);
      document.body.classList.toggle('tray-open', n > 0);
      if (tCount) tCount.textContent = num(n) + ' ' + L.items;
      if (tSum) tSum.textContent = money(total());
    }
    [].forEach.call(document.querySelectorAll('[data-add]'), function (b) {
      var on = !!TRAY[b.getAttribute('data-add')];
      b.classList.toggle('on', on); b.textContent = on ? L.added : L.add;
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-add]'); if (!b) return;
    var id = b.getAttribute('data-add');
    if (TRAY[id]) delete TRAY[id]; else { TRAY[id] = 1; var po = byId(id); if (po) logOrder('select', [{ o: po, q: 1 }]); }
    paint();
  });
  paint();

  /* ---- sheet ---- */
  var sh = document.getElementById('sheet'), sBody = document.getElementById('s-body'), sFoot = document.getElementById('s-foot'),
    sTitle = document.getElementById('s-title'), sSteps = document.getElementById('s-steps');
  function openSheet() {
    STEP = 1; sh.classList.add('on'); document.documentElement.style.overflow = 'hidden'; renderSheet();
  }
  function closeSheet() { sh.classList.remove('on'); document.documentElement.style.overflow = ''; }
  function stepDots() {
    var h = ''; for (var i = 1; i <= 3; i++) h += '<i class="' + (i <= STEP ? 'on' : '') + '"></i>';
    sSteps.innerHTML = h;
  }
  function renderSheet() {
    stepDots();
    if (STEP === 1) {
      sTitle.textContent = L.shT + ' · ' + L.shS1;
      var a = items();
      if (!a.length) { sBody.innerHTML = '<p class="empty">' + esc(L.emptyTray) + '</p>'; sFoot.innerHTML = '<button class="btn ol" type="button" data-close>' + esc(L.close) + '</button>'; return }
      sBody.innerHTML = a.map(function (x) {
        return '<div class="line"><img src="' + imgSrc(x.o) + '" alt="" width="52" height="64" loading="lazy">' +
          '<div class="li"><b>' + esc(nm(x.o)) + '</b><small>' + money(x.o.price) + '</small></div>' +
          '<div class="qty"><button type="button" data-dec="' + x.o.id + '" aria-label="' + esc(L.remove) + '">−</button>' +
          '<span>' + num(x.q) + '</span><button type="button" data-inc="' + x.o.id + '" aria-label="+">+</button></div></div>';
      }).join('') + '<div class="sum"><span>' + esc(L.total) + '</span><span>' + money(total()) + '</span></div><p class="note">' + esc(L.note) + '</p>';
      sFoot.innerHTML = '<button class="btn ol" type="button" data-close>' + esc(L.close) + '</button><button class="btn" type="button" data-next>' + esc(L.next) + '</button>';
    } else if (STEP === 2) {
      sTitle.textContent = L.shT + ' · ' + L.shS2;
      sBody.innerHTML =
        '<div class="fld" id="f-name"><label for="i-name">' + esc(L.name) + '</label><input id="i-name" autocomplete="name" placeholder="' + esc(L.namePh) + '" value="' + esc(INFO.name || '') + '"><div class="err">' + esc(L.errName) + '</div></div>' +
        '<div class="fld" id="f-phone"><label for="i-phone">' + esc(L.phone) + '</label><input id="i-phone" inputmode="tel" autocomplete="tel" placeholder="01xxxxxxxxx" value="' + esc(INFO.phone || '') + '"><div class="err">' + esc(L.errPhone) + '</div></div>' +
        '<div class="fld"><label for="i-area">' + esc(L.area) + '</label><select id="i-area">' + L.areas.map(function (x, i) { return '<option' + ((INFO.area || 0) == i ? ' selected' : '') + '>' + esc(x) + '</option>' }).join('') + '</select></div>' +
        '<div class="fld"><label for="i-day">' + esc(L.day) + '</label><select id="i-day">' + L.days.map(function (x, i) { return '<option' + ((INFO.day || 0) == i ? ' selected' : '') + '>' + esc(x) + '</option>' }).join('') + '</select></div>' +
        '<div class="fld"><label for="i-notes">' + esc(L.notes) + '</label><textarea id="i-notes" placeholder="' + esc(L.notesPh) + '">' + esc(INFO.notes || '') + '</textarea></div>' +
        '<p class="note">' + esc(L.note) + '</p>';
      sFoot.innerHTML = '<button class="btn ol" type="button" data-back>' + esc(L.back) + '</button><button class="btn" type="button" data-send>' + esc(L.confirm) + '</button>';
    } else {
      sTitle.textContent = L.shS3;
      sBody.innerHTML = '<div class="done"><div class="ok">' + ic('check') + '</div><h3>' + esc(L.doneH) + '</h3><p>' + esc(L.doneP) + '</p>' +
        '<a class="btn" href="' + window.__lastWa + '" target="_blank" rel="noopener">' + esc(L.resend) + '</a></div>';
      sFoot.innerHTML = '<button class="btn ol" type="button" data-close>' + esc(L.close) + '</button>';
    }
  }
  sh.addEventListener('click', function (e) {
    if (e.target.closest('[data-close]') || e.target.classList.contains('bd')) return closeSheet();
    var inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]');
    if (inc) { TRAY[inc.getAttribute('data-inc')]++; paint(); renderSheet(); return }
    if (dec) {
      var id = dec.getAttribute('data-dec'); TRAY[id]--;
      if (TRAY[id] <= 0) delete TRAY[id];
      paint(); renderSheet(); return
    }
    if (e.target.closest('[data-next]')) {
      if (!items().length) return;
      STEP = 2; renderSheet(); return
    }
    if (e.target.closest('[data-back]')) { STEP = 1; renderSheet(); return }
    if (e.target.closest('[data-send]')) send();
  });
  function send() {
    var n = document.getElementById('i-name'), p = document.getElementById('i-phone');
    var name = (n.value || '').trim(), phone = (p.value || '').replace(/\s|-/g, '');
    var okName = name.length >= 3, okPhone = /^01[0125][0-9]{8}$/.test(phone);
    document.getElementById('f-name').classList.toggle('bad', !okName);
    document.getElementById('f-phone').classList.toggle('bad', !okPhone);
    if (!okName) { n.focus(); return }
    if (!okPhone) { p.focus(); return }
    INFO = { name: name, phone: phone, area: document.getElementById('i-area').selectedIndex, day: document.getElementById('i-day').selectedIndex, notes: (document.getElementById('i-notes').value || '').trim() };
    var a = items(), m = L.waHead + '\n';
    m += L.name + ': ' + name + '\n' + L.phone + ': ' + phone + '\n';
    m += L.area + ': ' + L.areas[INFO.area] + '\n' + L.day + ': ' + L.days[INFO.day] + '\n';
    m += '—\n' + L.waItems + ':\n';
    a.forEach(function (x) { m += '• ' + nm(x.o) + ' × ' + num(x.q) + ' = ' + money(x.o.price * x.q) + '\n' });
    m += '\n' + L.waTotal + ': ' + money(total());
    if (INFO.notes) m += '\n' + L.waNote + ': ' + INFO.notes;
    var url = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(m);
    window.__lastWa = url; logOrder('wa', a, INFO);
    try { window.open(url, '_blank', 'noopener') } catch (err) { location.href = url }
    STEP = 3; renderSheet();
  }
  var tBtn = document.getElementById('t-go');
  if (tBtn) tBtn.addEventListener('click', openSheet);

  /* ---- header menu ---- */
  var mb = document.getElementById('mbtn'), mn = document.getElementById('mnav');
  if (mb) mb.addEventListener('click', function () {
    var open = mn.classList.toggle('open');
    mb.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  if (mn) mn.addEventListener('click', function (e) { if (e.target.tagName === 'A') mn.classList.remove('open') });

  /* ---- reveal ---- */
  var rev = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && rev.length) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target) } });
    }, { rootMargin: '0px 0px -8% 0px' });
    [].forEach.call(rev, function (el) { io.observe(el) });
  } else { [].forEach.call(rev, function (el) { el.classList.add('in') }) }
  setTimeout(function () { [].forEach.call(document.querySelectorAll('.reveal'), function (el) { el.classList.add('in') }) }, 2600);
})();
