/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* ============================================================
   لوحة تحكم العميل
   ملف واحد، من غير أي مكتبات خارجية.
   ============================================================ */
(function () {
  'use strict';

  var CFG = window.CMS_CONFIG || {};
  var app = document.getElementById('app');
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  var MARK =
    '<svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true">' +
    '<rect width="32" height="32" fill="#0b1220"></rect>' +
    '<path d="M11 24.5V7.5h6.3c3.1 0 5 1.8 5 4.6 0 2.3-1.4 4-3.6 4.4l3.8 8h-3.4l-3.4-7.4h-1.4v7.4H11z" fill="#fff"></path>' +
    '</svg>';

  var ICON = {
    stats: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    content: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>',
    account: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>',
    out: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    chev: '<svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>'
  };

  var S = {
    session: null,
    tab: 'stats',
    days: 7,
    stats: null,
    content: {},
    defaults: { pages: {}, items: {} },
    dirty: {},
    open: {},
    q: '',
    me: null,
    siteName: CFG.name || ''
  };

  /* ---------------------------------------------------------- أدوات */

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function num(n) {
    return new Intl.NumberFormat('en-US').format(Number(n) || 0);
  }

  function when(iso) {
    if (!iso) return '—';
    try {
      return new Intl.DateTimeFormat('ar-EG', {
        day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
      }).format(new Date(iso));
    } catch (e) { return '—'; }
  }

  function toast(msg, bad) {
    toastEl.textContent = msg;
    toastEl.className = 'toast show' + (bad ? ' bad' : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.className = 'toast'; }, 2600);
  }

  function store(k, v) {
    try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }
  function read(k) {
    try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; }
  }

  var SESSION_KEY = 'cms.session.' + (CFG.site || 'site');
  var ADMIN_KEY = 'cms-admin.' + (CFG.site || 'site');

  function errText(e) {
    var m = (e && e.message) || '';
    if (/Failed to fetch|NetworkError|Load failed/i.test(m)) return 'مفيش اتصال بالسيرفر. اتأكد من النت وجرب تاني.';
    if (/not allowed|42501|permission/i.test(m)) return 'الحساب ده مش مسموح له بالتعديل هنا.';
    return m || 'حصلت مشكلة، جرب تاني.';
  }

  /* ---------------------------------------------------------- الاتصال */

  function setSession(d) {
    S.session = {
      access_token: d.access_token,
      refresh_token: d.refresh_token,
      expires_at: Date.now() + (Number(d.expires_in || 3600) - 30) * 1000,
      email: (d.user && d.user.email) || (S.session && S.session.email) || '',
      user_id: (d.user && d.user.id) || (S.session && S.session.user_id) || ''
    };
    store(SESSION_KEY, S.session);
  }

  function dropSession() {
    S.session = null;
    store(SESSION_KEY, null);
    store(ADMIN_KEY, null);
  }

  async function refreshToken() {
    if (!S.session || !S.session.refresh_token) throw new Error('NO_SESSION');
    var r = await fetch(CFG.url + '/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      headers: { apikey: CFG.key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: S.session.refresh_token })
    });
    if (!r.ok) throw new Error('NO_SESSION');
    setSession(await r.json());
  }

  async function api(path, opt) {
    opt = opt || {};
    if (!S.session) throw new Error('NO_SESSION');
    if (Date.now() > S.session.expires_at) {
      try { await refreshToken(); } catch (e) { dropSession(); throw new Error('انتهت الجلسة. سجّل دخول تاني.'); }
    }
    var headers = { apikey: CFG.key };
    if (opt.auth !== false) headers.Authorization = 'Bearer ' + S.session.access_token;
    var body;
    if (opt.raw !== undefined) { body = opt.raw; }
    else if (opt.body !== undefined) { body = JSON.stringify(opt.body); headers['Content-Type'] = 'application/json'; }
    if (opt.headers) Object.keys(opt.headers).forEach(function (k) { headers[k] = opt.headers[k]; });

    var res = await fetch(CFG.url + path, { method: opt.method || 'GET', headers: headers, body: body });

    if (res.status === 401) {
      dropSession();
      renderLogin('انتهت الجلسة. سجّل دخول تاني.');
      throw new Error('انتهت الجلسة. سجّل دخول تاني.');
    }
    if (!res.ok) {
      var t = '';
      try { t = await res.text(); } catch (e) {}
      var msg = t;
      try { var j = JSON.parse(t); msg = j.message || j.msg || j.error_description || j.error || t; } catch (e) {}
      throw new Error(msg || ('خطأ ' + res.status));
    }
    var ct = res.headers.get('content-type') || '';
    if (ct.indexOf('json') === -1) return res;
    var txt = await res.text();
    return txt ? JSON.parse(txt) : null;
  }

  /* ---------------------------------------------------------- الدخول */

  function renderLogin(msg, ok) {
    app.innerHTML =
      '<div class="login">' +
        '<div class="mark">' + MARK + '</div>' +
        '<h1>لوحة التحكم</h1>' +
        (S.siteName ? '<div class="site">' + esc(S.siteName) + '</div>' : '') +
        '<form class="card" id="loginForm" novalidate>' +
          '<div class="msg' + (msg ? ' show' + (ok ? ' ok' : '') : '') + '" id="loginMsg">' + esc(msg || '') + '</div>' +
          '<label class="field"><span>الإيميل</span>' +
            '<input class="input" type="email" id="email" inputmode="email" autocomplete="username" dir="ltr" required>' +
          '</label>' +
          '<label class="field"><span>كلمة السر</span>' +
            '<div class="pw-wrap">' +
              '<input class="input" type="password" id="pw" autocomplete="current-password" required>' +
              '<button type="button" class="pw-toggle" data-action="toggle-pw">إظهار</button>' +
            '</div>' +
          '</label>' +
          '<button class="btn wide" type="submit" id="loginBtn">دخول</button>' +
        '</form>' +
        '<div class="foot">لو نسيت كلمة السر، كلّم اللي عمل لك الموقع.<br><b>Website by Remoon Esam</b></div>' +
      '</div>';

    document.getElementById('loginForm').addEventListener('submit', function (ev) {
      ev.preventDefault();
      doLogin();
    });
  }

  async function doLogin() {
    var email = (document.getElementById('email').value || '').trim();
    var pw = document.getElementById('pw').value || '';
    var btn = document.getElementById('loginBtn');
    var msg = document.getElementById('loginMsg');

    function bad(t) { msg.textContent = t; msg.className = 'msg show'; }

    if (!email || !pw) return bad('اكتب الإيميل وكلمة السر.');
    btn.disabled = true; btn.textContent = 'بيدخل…';
    try {
      var r = await fetch(CFG.url + '/auth/v1/token?grant_type=password', {
        method: 'POST',
        headers: { apikey: CFG.key, 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email, password: pw })
      });
      if (!r.ok) {
        var e = {};
        try { e = await r.json(); } catch (x) {}
        btn.disabled = false; btn.textContent = 'دخول';
        if (/invalid_credentials|invalid_grant/i.test((e.error_code || '') + (e.error || ''))) {
          return bad('الإيميل أو كلمة السر غلط.');
        }
        if (/email_not_confirmed/i.test(e.error_code || '')) return bad('الإيميل لسه مش مفعّل.');
        return bad(e.msg || e.error_description || 'مش قادر أدخل. جرب تاني.');
      }
      setSession(await r.json());
      store(ADMIN_KEY, 1);
      await boot(true);
    } catch (e) {
      btn.disabled = false; btn.textContent = 'دخول';
      bad(errText(e));
    }
  }

  async function logout() {
    try {
      if (S.session) {
        await fetch(CFG.url + '/auth/v1/logout', {
          method: 'POST',
          headers: { apikey: CFG.key, Authorization: 'Bearer ' + S.session.access_token }
        });
      }
    } catch (e) {}
    dropSession();
    S.content = {}; S.dirty = {}; S.stats = null;
    renderLogin('خرجت من اللوحة.', true);
  }

  /* ---------------------------------------------------------- الهيكل */

  function renderShell() {
    app.innerHTML =
      '<header class="topbar"><div class="topbar-in">' +
        '<div class="mark">' + MARK + '</div>' +
        '<div class="who"><b id="siteName">' + esc(S.siteName || 'لوحة التحكم') + '</b>' +
          '<span>' + esc(S.session ? S.session.email : '') + '</span></div>' +
        '<button class="icon-btn" data-action="logout" title="خروج" aria-label="خروج">' + ICON.out + '</button>' +
      '</div></header>' +
      '<main id="main"></main>' +
      '<nav class="tabs"><div class="tabs-in">' +
        tabBtn('stats', 'الزوار') + tabBtn('content', 'المحتوى') + tabBtn('account', 'الحساب') +
      '</div></nav>';

    renderTab();
  }

  function tabBtn(id, label) {
    return '<button class="tab' + (S.tab === id ? ' on' : '') + '" data-tab="' + id + '">' +
      ICON[id] + '<span>' + label + '</span>' +
      (id === 'content' ? '<i class="dot' + (Object.keys(S.dirty).length ? ' show' : '') + '"></i>' : '') +
      '</button>';
  }

  function renderTab() {
    var main = document.getElementById('main');
    if (!main) return;
    if (S.tab === 'stats') main.innerHTML = viewStats();
    else if (S.tab === 'content') main.innerHTML = viewContent();
    else main.innerHTML = viewAccount();
    document.querySelectorAll('.tab').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-tab') === S.tab);
    });
    updateSavebar();
  }

  /* ---------------------------------------------------------- الزوار */

  function viewStats() {
    if (!S.stats) {
      return '<div class="panel"><div class="spinner"></div><div class="empty">بنجيب الأرقام…</div></div>';
    }
    var d = S.stats;
    var daily = d.daily || [];
    var max = 1;
    daily.forEach(function (x) { if (x.c > max) max = x.c; });

    var bars = daily.map(function (x, i) {
      var h = Math.round((x.c / max) * 100);
      var isToday = i === daily.length - 1;
      var lbl = '';
      try {
        lbl = new Intl.DateTimeFormat('ar-EG', { weekday: 'short' }).format(new Date(x.d + 'T12:00:00'));
      } catch (e) { lbl = ''; }
      return '<div class="col">' +
        '<span class="val">' + (x.c ? num(x.c) : '') + '</span>' +
        '<div class="bar-wrap"><div class="bar' + (x.c ? '' : ' zero') + (isToday ? ' today' : '') +
          '" style="height:' + (x.c ? Math.max(h, 6) : 3) + '%"></div></div>' +
        '<span class="lbl">' + esc(lbl) + '</span>' +
      '</div>';
    }).join('');

    var pages = (d.pages || []).filter(function (p) { return p.c > 0; });
    var pmax = 1;
    pages.forEach(function (p) { if (p.c > pmax) pmax = p.c; });
    var plist = pages.length
      ? '<div class="plist">' + pages.map(function (p) {
          return '<div class="prow"><div style="flex:1;min-width:0">' +
            '<div class="pth">' + esc(p.path) + '</div>' +
            '<div class="pbar"><i style="width:' + Math.round((p.c / pmax) * 100) + '%"></i></div>' +
          '</div><span class="pc">' + num(p.c) + '</span></div>';
        }).join('') + '</div>'
      : '<div class="empty">لسه مفيش صفحات متسجلة.</div>';

    var empty = !d.total
      ? '<div class="panel"><div class="empty"><b>لسه مفيش زيارات</b>أول ما حد يفتح الموقع، العدد هيظهر هنا لوحده.<br>إنت مش متحسب في العدد.</div></div>'
      : '';

    return '<div class="grid3">' +
        '<div class="stat"><div class="k">إجمالي الزيارات</div><div class="v">' + num(d.total) + '</div></div>' +
        '<div class="stat"><div class="k">آخر ' + (d.days === 30 ? '٣٠ يوم' : '٧ أيام') + '</div><div class="v">' + num(d.range) + '</div></div>' +
        '<div class="stat"><div class="k">النهاردة</div><div class="v">' + num(d.today) + '</div></div>' +
      '</div>' +
      empty +
      '<div class="panel">' +
        '<div class="panel-head"><div><h2>الزيارات يوم بيوم</h2>' +
          '<div class="sub">آخر ظهور: ' + when(d.last) + '</div></div>' +
          '<div class="seg">' +
            '<button data-days="7" class="' + (S.days === 7 ? 'on' : '') + '">٧ أيام</button>' +
            '<button data-days="30" class="' + (S.days === 30 ? 'on' : '') + '">٣٠ يوم</button>' +
          '</div>' +
        '</div>' +
        '<div class="chart">' + bars + '</div>' +
      '</div>' +
      '<div class="panel"><div class="panel-head"><div><h2>أكتر الصفحات</h2>' +
        '<div class="sub">العدد الكلي لكل صفحة</div></div>' +
        '<button class="btn ghost sm" data-action="reload-stats">تحديث</button></div>' +
        plist +
      '</div>';
  }

  async function loadStats() {
    try {
      S.stats = await api('/rest/v1/rpc/site_stats', {
        method: 'POST', body: { p_site: CFG.site, p_days: S.days }
      });
      if (S.tab === 'stats') renderTab();
    } catch (e) {
      S.stats = { total: 0, range: 0, today: 0, days: S.days, daily: [], pages: [], last: null };
      if (S.tab === 'stats') {
        renderTab();
        toast(errText(e), true);
      }
    }
  }

  /* ---------------------------------------------------------- المحتوى */

  function items() {
    var out = [];
    var keys = Object.keys(S.defaults.items || {});
    Object.keys(S.content).forEach(function (k) { if (keys.indexOf(k) === -1) keys.push(k); });
    keys.forEach(function (k) {
      var def = (S.defaults.items || {})[k] || { kind: 'text', value: '', label: 'نص' };
      var cur = S.content[k];
      var dirty = S.dirty[k];
      var kind = (dirty && dirty.kind) || (cur && cur.kind) || def.kind || 'text';
      out.push({
        key: k,
        page: k.split('.')[0] || 'index',
        kind: kind,
        def: def.value == null ? '' : def.value,
        value: dirty ? dirty.value : (cur ? cur.value : (def.value == null ? '' : def.value)),
        edited: !!cur,
        label: def.label || 'نص',
        tag: def.tag || ''
      });
    });
    return out;
  }

  function pageName(p) {
    var pg = (S.defaults.pages || {})[p];
    if (pg && pg.title) return pg.title;
    if (p === 'site') return 'إعدادات الموقع';
    return p === 'index' ? 'الصفحة الرئيسية' : p;
  }

  function pageFile(p) {
    var pg = (S.defaults.pages || {})[p];
    if (pg && pg.file) return pg.file;
    return p === 'site' ? 'بيتطبق على كل الصفحات' : p + '.html';
  }

  function viewContent() {
    var all = items();
    if (!all.length) {
      return '<div class="panel"><div class="empty"><b>مفيش نصوص متسجلة</b>' +
        'شغّل أداة التركيب على مجلد الموقع عشان تجهّز النصوص والصور.</div></div>';
    }

    var q = S.q.trim().toLowerCase();
    var filtered = all.filter(function (it) {
      if (!q) return true;
      return (it.value + ' ' + it.key + ' ' + it.label).toLowerCase().indexOf(q) !== -1;
    });

    var groups = {};
    filtered.forEach(function (it) { (groups[it.page] = groups[it.page] || []).push(it); });

    var html = '<div class="search">' + ICON.search +
      '<input class="input" id="q" type="search" placeholder="دوّر على نص أو كلمة…" value="' + esc(S.q) + '"></div>';

    var pages = Object.keys(groups);
    if (!pages.length) {
      html += '<div class="panel"><div class="empty">مفيش نتائج للكلمة دي.</div></div>';
    }

    pages.forEach(function (p, i) {
      var list = groups[p];
      var isOpen = q ? true : (S.open[p] !== undefined ? S.open[p] : i === 0);
      var dirtyCount = list.filter(function (it) { return S.dirty[it.key]; }).length;
      html += '<section class="sec' + (isOpen ? ' open' : '') + '" data-page="' + esc(p) + '">' +
        '<button class="sec-head" data-action="toggle-sec" data-page="' + esc(p) + '">' +
          '<span class="t"><b>' + esc(pageName(p)) + '</b><span>' + esc(pageFile(p)) + '</span></span>' +
          (dirtyCount ? '<span class="n">' + dirtyCount + ' معدّل</span>' : '') +
          ICON.chev +
        '</button>' +
        '<div class="sec-body">' + list.map(itemHTML).join('') + '</div>' +
      '</section>';
    });

    html += '<div class="savebar' + (Object.keys(S.dirty).length ? ' show' : '') + '" id="savebar">' +
      '<div class="inner"><span class="txt" id="saveTxt"></span>' +
      '<button class="btn ghost" data-action="discard">تراجع</button>' +
      '<button class="btn" data-action="save">حفظ</button></div></div>';

    return html;
  }

  function itemHTML(it) {
    var isDirty = !!S.dirty[it.key];
    var head = '<div class="lbl"><span class="tag">' + esc(it.label) + '</span>' +
      '<button class="reset" data-action="reset" data-key="' + esc(it.key) + '">رجّع الأصلي</button>' +
      '</div>';

    if (it.kind === 'image') {
      var src = it.value || '';
      return '<div class="item img-item' + (isDirty ? ' dirty' : '') + (it.edited ? ' edited' : '') + '" data-item="' + esc(it.key) + '">' +
        '<div class="thumb">' + (src
          ? '<img src="' + esc(resolve(src, it.page)) + '" alt="" loading="lazy">'
          : '<span class="ph">مفيش صورة</span>') + '</div>' +
        '<div class="side">' +
          '<div class="lbl"><span class="tag">' + esc(it.label) + '</span>' +
          '<button class="reset" data-action="reset" data-key="' + esc(it.key) + '">رجّع الأصلية</button>' +
          '</div>' +
          '<div class="name">' + esc(shortName(src)) + '</div>' +
          '<div class="acts">' +
            '<button class="btn ghost sm" data-action="pick" data-key="' + esc(it.key) + '">تغيير الصورة</button>' +
          '</div>' +
          '<input class="file-input" type="file" accept="image/*" data-file="' + esc(it.key) + '">' +
        '</div>' +
      '</div>';
    }

    if (it.kind === 'html') {
      return '<div class="item' + (isDirty ? ' dirty' : '') + (it.edited ? ' edited' : '') + '" data-item="' + esc(it.key) + '">' + head +
        '<div class="rich" contenteditable="true" dir="auto" data-key="' + esc(it.key) + '" data-kind="html">' +
          safeHTML(it.value) + '</div>' +
        '<div class="hint">تقدر تعلّم كلمة وتخليها غامقة أو ملوّنة.</div>' +
      '</div>';
    }

    var v = String(it.value);
    if (v.length <= 70 && v.indexOf('\n') === -1) {
      return '<div class="item' + (isDirty ? ' dirty' : '') + (it.edited ? ' edited' : '') + '" data-item="' + esc(it.key) + '">' + head +
        '<input class="input" data-key="' + esc(it.key) + '" data-kind="text" dir="auto" value="' + esc(v) + '">' +
      '</div>';
    }
    return '<div class="item' + (isDirty ? ' dirty' : '') + (it.edited ? ' edited' : '') + '" data-item="' + esc(it.key) + '">' + head +
      '<textarea data-key="' + esc(it.key) + '" data-kind="text" rows="' + (v.length > 180 ? 5 : 3) + '" dir="auto">' +
        esc(v) + '</textarea>' +
    '</div>';
  }

  function shortName(src) {
    if (!src) return 'مفيش صورة';
    try { return decodeURIComponent(src.split('/').pop().split('?')[0]); } catch (e) { return 'صورة'; }
  }

  function resolve(src, page) {
    if (!src) return '';
    if (/^(https?:|data:|blob:|\/)/i.test(src)) return src;
    var base = CFG.base || '/';
    if (base.slice(-1) !== '/') base += '/';
    var pg = (S.defaults.pages || {})[page];
    var dir = (pg && pg.dir) ? pg.dir : '';
    return base + dir + src;
  }

  var OK_TAGS = { B: 1, STRONG: 1, I: 1, EM: 1, U: 1, BR: 1, SPAN: 1, SMALL: 1 };

  function safeHTML(html) {
    var box = document.createElement('div');
    box.innerHTML = String(html || '');
    (function walk(node) {
      var kids = Array.prototype.slice.call(node.childNodes);
      kids.forEach(function (n) {
        if (n.nodeType === 1) {
          if (!OK_TAGS[n.tagName]) {
            while (n.firstChild) node.insertBefore(n.firstChild, n);
            node.removeChild(n);
            return;
          }
          Array.prototype.slice.call(n.attributes).forEach(function (a) { n.removeAttribute(a.name); });
          walk(n);
        } else if (n.nodeType !== 3) {
          node.removeChild(n);
        }
      });
    })(box);
    return box.innerHTML;
  }

  function markDirty(key, kind, value) {
    S.dirty[key] = { key: key, kind: kind, value: value };
    var el = document.querySelector('[data-item="' + cssEsc(key) + '"]');
    if (el) el.classList.add('dirty');
    var dot = document.querySelector('.tab[data-tab="content"] .dot');
    if (dot) dot.classList.add('show');
    updateSavebar();
  }

  function cssEsc(s) { return String(s).replace(/["\\]/g, '\\$&'); }

  function updateSavebar() {
    var bar = document.getElementById('savebar');
    var n = Object.keys(S.dirty).length;
    if (!bar) return;
    bar.classList.toggle('show', n > 0);
    var t = document.getElementById('saveTxt');
    if (t) t.textContent = n === 1 ? 'فيه تعديل واحد مش متحفظ' : 'فيه ' + n + ' تعديلات مش متحفظة';
  }

  /* بيمسح الصورة القديمة من التخزين بعد ما تتبدّل (من غير ما يقطع أي حاجة لو فشل) */
  async function dropOldImage(oldUrl, key) {
    try {
      var marker = '/storage/v1/object/public/site-images/' + CFG.site + '/';
      var i = String(oldUrl || '').indexOf(marker);
      if (i < 0) return;
      var path = CFG.site + '/' + String(oldUrl).slice(i + marker.length).split('?')[0];
      if (path.indexOf('..') > -1) return;
      var still = Object.keys(S.content).some(function (k) {
        return k !== key && S.content[k] && S.content[k].value === oldUrl;
      });
      if (still) return;
      await api('/storage/v1/object/site-images/' + path, { method: 'DELETE' });
    } catch (e) {}
  }

  async function saveAll() {
    var list = Object.keys(S.dirty).map(function (k) { return S.dirty[k]; });
    if (!list.length) return;
    var btn = document.querySelector('[data-action="save"]');
    if (btn) { btn.disabled = true; btn.textContent = 'بيحفظ…'; }
    try {
      await api('/rest/v1/rpc/site_content_save', {
        method: 'POST', body: { p_site: CFG.site, p_items: list }
      });
      list.forEach(function (it) {
        S.content[it.key] = { key: it.key, kind: it.kind, value: it.value };
        delete S.dirty[it.key];
        var el = document.querySelector('[data-item="' + cssEsc(it.key) + '"]');
        if (el) el.classList.remove('dirty');
      });
      toast('اتحفظ');
      var dot = document.querySelector('.tab[data-tab="content"] .dot');
      if (dot) dot.classList.remove('show');
      updateSavebar();
      document.querySelectorAll('.sec-head .n').forEach(function (n) { n.remove(); });
    } catch (e) {
      toast(errText(e), true);
    }
    if (btn) { btn.disabled = false; btn.textContent = 'حفظ'; }
  }

  async function resetField(key) {
    try {
      await api('/rest/v1/site_content?site_id=eq.' + encodeURIComponent(CFG.site) +
        '&key=eq.' + encodeURIComponent(key), { method: 'DELETE' });
      var oldVal = S.content[key] && S.content[key].value;
      delete S.content[key];
      delete S.dirty[key];
      if (oldVal) dropOldImage(oldVal, key);
      var def = (S.defaults.items || {})[key] || { value: '', kind: 'text' };
      var item = document.querySelector('[data-item="' + cssEsc(key) + '"]');
      if (item) {
        item.classList.remove('dirty');
        var ctl = item.querySelector('textarea, .rich');
        if (ctl) {
          if (ctl.tagName === 'TEXTAREA') ctl.value = def.value;
          else ctl.innerHTML = safeHTML(def.value);
        }
        var img = item.querySelector('.thumb img');
        if (img) img.src = resolve(def.value, key.split('.')[0]);
        var r = item.querySelector('.reset');
        if (r) r.remove();
      }
      toast('رجّعنا النص الأصلي');
      updateSavebar();
    } catch (e) {
      toast(errText(e), true);
    }
  }

  /* ---------------------------------------------------------- الصور */

  function pickFile(key) {
    var input = document.querySelector('[data-file="' + cssEsc(key) + '"]');
    if (input) input.click();
  }

  async function uploadFile(key, file) {
    if (!file) return;
    toast('بنجهّز الصورة…');
    try {
      var blob = await shrink(file);
      var ext = blob.type === 'image/png' ? 'png'
        : blob.type === 'image/webp' ? 'webp'
        : blob.type === 'image/avif' ? 'avif' : 'jpg';
      var path = CFG.site + '/' + Date.now().toString(36) + '-' +
        Math.random().toString(36).slice(2, 7) + '.' + ext;

      await api('/storage/v1/object/site-images/' + path, {
        method: 'POST',
        raw: blob,
        headers: {
          'Content-Type': blob.type || 'image/jpeg',
          'cache-control': '31536000',
          'x-upsert': 'false'
        }
      });

      var url = CFG.url + '/storage/v1/object/public/site-images/' + path;
      var oldImg = S.content[key] && S.content[key].value;
      S.dirty[key] = { key: key, kind: 'image', value: url };
      await saveAll();
      if (!S.dirty[key] && oldImg && oldImg !== url) dropOldImage(oldImg, key);

      var item = document.querySelector('[data-item="' + cssEsc(key) + '"]');
      if (item) {
        var thumb = item.querySelector('.thumb');
        if (thumb) thumb.innerHTML = '<img src="' + esc(url) + '" alt="">';
        var nm = item.querySelector('.name');
        if (nm) nm.textContent = shortName(url);
      }
      toast('الصورة اتغيّرت');
    } catch (e) {
      toast(errText(e), true);
    }
  }

  function shrink(file) {
    return new Promise(function (resolve_) {
      if (!/^image\//.test(file.type) || /svg/.test(file.type)) return resolve_(file);
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        var max = 1600, w = img.width, h = img.height;
        if (Math.max(w, h) > max) {
          var k = max / Math.max(w, h);
          w = Math.round(w * k); h = Math.round(h * k);
        }
        var c = document.createElement('canvas');
        c.width = w; c.height = h;
        var ctx = c.getContext('2d');
        ctx.fillStyle = '#fff';
        if (file.type === 'image/jpeg') ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        URL.revokeObjectURL(url);
        function done(b) { resolve_(b && b.size && b.size < file.size ? b : file); }
        if (c.toBlob) {
          c.toBlob(function (b) {
            if (b) return done(b);
            c.toBlob(done, 'image/jpeg', 0.85);
          }, 'image/webp', 0.85);
        } else {
          resolve_(file);
        }
      };
      img.onerror = function () { URL.revokeObjectURL(url); resolve_(file); };
      img.src = url;
    });
  }

  /* ---------------------------------------------------------- الحساب */

  function viewAccount() {
    return '<div class="panel acct">' +
        '<h2>الحساب</h2>' +
        '<div class="sub">بيانات الدخول بتاعتك على اللوحة</div>' +
        '<div class="row"><span class="k">الإيميل</span><span class="v">' + esc(S.session.email) + '</span></div>' +
        '<div class="row"><span class="k">الموقع</span><span class="v">' + esc(S.siteName || CFG.site) + '</span></div>' +
        '<div class="row"><span class="k">الموقع على النت</span>' +
          '<a class="btn ghost sm" href="' + esc((CFG.base || '/')) + '" target="_blank" rel="noopener">افتح الموقع</a></div>' +
      '</div>' +
      '<div class="panel">' +
        '<h2>تغيير كلمة السر</h2>' +
        '<div class="sub">اختار كلمة سر جديدة، ٦ حروف على الأقل</div>' +
        '<div class="msg" id="pwMsg"></div>' +
        '<label class="field"><span>كلمة السر الحالية</span>' +
          '<input class="input" type="password" id="pwOld" autocomplete="current-password"></label>' +
        '<label class="field"><span>كلمة السر الجديدة</span>' +
          '<input class="input" type="password" id="pwNew" autocomplete="new-password"></label>' +
        '<label class="field"><span>تأكيد كلمة السر الجديدة</span>' +
          '<input class="input" type="password" id="pwNew2" autocomplete="new-password"></label>' +
        '<button class="btn" data-action="change-pw">حفظ كلمة السر</button>' +
      '</div>' +
      '<div class="panel">' +
        '<button class="btn danger" data-action="logout">خروج من اللوحة</button>' +
        '<div class="note">الخروج بيلغي الجلسة على الجهاز ده بس.</div>' +
      '</div>';
  }

  async function changePassword() {
    var oldp = document.getElementById('pwOld').value;
    var n1 = document.getElementById('pwNew').value;
    var n2 = document.getElementById('pwNew2').value;
    var msg = document.getElementById('pwMsg');
    function bad(t) { msg.textContent = t; msg.className = 'msg show'; }
    function good(t) { msg.textContent = t; msg.className = 'msg show ok'; }

    if (!oldp || !n1) return bad('اكتب كلمة السر الحالية والجديدة.');
    if (n1.length < 6) return bad('كلمة السر الجديدة قصيرة، ٦ حروف على الأقل.');
    if (n1 !== n2) return bad('كلمة السر الجديدة والتأكيد مش زي بعض.');

    try {
      var r = await fetch(CFG.url + '/auth/v1/token?grant_type=password', {
        method: 'POST',
        headers: { apikey: CFG.key, 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: S.session.email, password: oldp })
      });
      if (!r.ok) return bad('كلمة السر الحالية غلط.');
      setSession(await r.json());

      var r2 = await fetch(CFG.url + '/auth/v1/user', {
        method: 'PUT',
        headers: {
          apikey: CFG.key,
          Authorization: 'Bearer ' + S.session.access_token,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ password: n1 })
      });
      if (!r2.ok) {
        var e = {};
        try { e = await r2.json(); } catch (x) {}
        return bad(e.msg || e.message || 'مش قادر أغيّر كلمة السر.');
      }
      document.getElementById('pwOld').value = '';
      document.getElementById('pwNew').value = '';
      document.getElementById('pwNew2').value = '';
      good('اتغيّرت كلمة السر.');
    } catch (e) {
      bad(errText(e));
    }
  }

  /* ---------------------------------------------------------- الأحداث */

  document.addEventListener('click', function (ev) {
    var t = ev.target.closest('[data-action],[data-tab],[data-days]');
    if (!t) return;

    if (t.hasAttribute('data-tab')) {
      S.tab = t.getAttribute('data-tab');
      renderTab();
      if (S.tab === 'stats') loadStats();
      return;
    }

    if (t.hasAttribute('data-days')) {
      S.days = Number(t.getAttribute('data-days'));
      S.stats = null;
      renderTab();
      loadStats();
      return;
    }

    var a = t.getAttribute('data-action');
    if (a === 'toggle-pw') {
      var pw = document.getElementById('pw');
      if (pw) {
        var show = pw.type === 'password';
        pw.type = show ? 'text' : 'password';
        t.textContent = show ? 'إخفاء' : 'إظهار';
      }
    } else if (a === 'logout') {
      logout();
    } else if (a === 'toggle-sec') {
      var p = t.getAttribute('data-page');
      var sec = document.querySelector('.sec[data-page="' + cssEsc(p) + '"]');
      if (sec) {
        var open = sec.classList.toggle('open');
        S.open[p] = open;
      }
    } else if (a === 'save') {
      saveAll();
    } else if (a === 'discard') {
      S.dirty = {};
      renderTab();
      toast('تراجعنا عن التعديلات');
    } else if (a === 'reset') {
      resetField(t.getAttribute('data-key'));
    } else if (a === 'pick') {
      pickFile(t.getAttribute('data-key'));
    } else if (a === 'change-pw') {
      changePassword();
    } else if (a === 'reload-stats') {
      S.stats = null;
      renderTab();
      loadStats();
    }
  });

  document.addEventListener('input', function (ev) {
    var el = ev.target;

    if (el.id === 'q') {
      S.q = el.value;
      var focused = document.activeElement === el;
      var pos = el.selectionStart;
      renderTab();
      if (focused) {
        var q2 = document.getElementById('q');
        if (q2) { q2.focus(); try { q2.setSelectionRange(pos, pos); } catch (e) {} }
      }
      return;
    }

    var key = el.getAttribute && el.getAttribute('data-key');
    if (key) {
      var kind = el.getAttribute('data-kind') || 'text';
      var val = kind === 'html' ? safeHTML(el.innerHTML) : el.value;
      markDirty(key, kind, val);
    }
  });

  document.addEventListener('change', function (ev) {
    var f = ev.target;
    if (f.hasAttribute && f.hasAttribute('data-file')) {
      var key = f.getAttribute('data-file');
      var file = f.files && f.files[0];
      f.value = '';
      if (file) uploadFile(key, file);
    }
  });

  window.addEventListener('beforeunload', function (ev) {
    if (Object.keys(S.dirty).length) {
      ev.preventDefault();
      ev.returnValue = '';
    }
  });

  /* ---------------------------------------------------------- التشغيل */

  async function loadDefaults() {
    try {
      var r = await fetch('defaults.json', { cache: 'no-cache' });
      if (r.ok) {
        var d = await r.json();
        S.defaults = { pages: d.pages || {}, items: d.items || {} };
        if (d.site_name) S.siteName = d.site_name;
      }
    } catch (e) {}
  }

  async function loadContent() {
    var rows = await api('/rest/v1/site_content?site_id=eq.' + encodeURIComponent(CFG.site) +
      '&select=key,kind,value');
    S.content = {};
    (rows || []).forEach(function (r) { S.content[r.key] = r; });
  }

  async function checkAccess() {
    try {
      var rows = await api('/rest/v1/client_sites?site_id=eq.' + encodeURIComponent(CFG.site) + '&select=name');
      if (rows && rows.length && rows[0].name) {
        S.siteName = rows[0].name;
        var el = document.getElementById('siteName');
        if (el) el.textContent = S.siteName;
      }
    } catch (e) {}
  }

  async function boot(fromLogin) {
    if (!CFG.url || !CFG.key || !CFG.site) {
      app.innerHTML = '<div class="splash"><div><b>الإعدادات ناقصة</b><br>' +
        'افتح ملف panel/config.js واملأ العنوان والمفتاح واسم الموقع.</div></div>';
      return;
    }
    app.innerHTML = '<div class="splash"><div class="spinner"></div>بنجهّز اللوحة…</div>';

    await loadDefaults();
    await checkAccess();

    try {
      await loadContent();
    } catch (e) {
      if (/NO_SESSION|انتهت/.test(e.message || '')) {
        dropSession();
        return renderLogin('سجّل دخول تاني.');
      }
      return renderLogin(errText(e));
    }

    renderShell();
    if (fromLogin) toast('أهلاً بيك');
    loadStats();
  }

  var saved = read(SESSION_KEY);
  if (saved && saved.access_token) {
    S.session = saved;
    boot(false);
  } else {
    renderLogin();
  }
})();
