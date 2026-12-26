/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* Remoon Esam - reviews block (shared backend on Supabase).
   Usage: <div data-reviews></div>
          <script src="https://remoon.is-a.dev/reviews.js" data-site="studywithremoon.github.io" defer></script>
   Reads only approved reviews; every submission waits for Remoon's approval. */
(function () {
  var me = document.currentScript;
  var KEY = 'sb_publishable_VvYkTE4e2-zXEDTmPqI8GA_aUSysAxz';
  var API = 'https://jwxgewsmiltfhysbtpvn.supabase.co/rest/v1/rpc/';
  var site = (me && me.getAttribute('data-site')) || location.hostname.replace(/^www\./, '');
  var root = document.querySelector('[data-reviews]');
  var EN = !!((me && me.getAttribute('data-lang') === 'en') || (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0);
  function arNum(n) { if (EN) return String(n); try { return Number(n).toLocaleString('en-US'); } catch (e) { return String(n); } }
  function t(ar, en) { return EN ? en : ar; }
  if (!root) return;

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function rpc(fn, body) {
    var ctl = null, timer = null;
    try { ctl = new AbortController(); timer = setTimeout(function () { try { ctl.abort(); } catch (e) {} }, 15000); } catch (e) {}
    return fetch(API + fn, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: KEY, Authorization: 'Bearer ' + KEY },
      body: JSON.stringify(body),
      signal: ctl ? ctl.signal : undefined
    }).then(function (r) { if (timer) clearTimeout(timer); return r.json(); }, function (e) { if (timer) clearTimeout(timer); throw e; });
  }
  function stars(n) { var s = ''; for (var i = 1; i <= 5; i++) { s += i <= n ? '★' : '☆'; } return s; }
  function when(iso) {
    try { var d = new Date(iso); return d.getFullYear() + '/' + (d.getMonth() + 1) + '/' + d.getDate(); } catch (e) { return ''; }
  }

  var css = ''
    + '[data-reviews]{direction:' + (EN ? 'ltr' : 'rtl') + ';margin:34px auto 0;max-width:760px;padding:0 16px 10px;font-family:inherit;color:inherit}'
    + '[data-reviews] .rv-head{display:flex;align-items:baseline;justify-content:space-between;gap:10px;border-top:1px solid rgba(180,160,90,.28);padding-top:20px}'
    + '[data-reviews] h2{margin:0;font-size:19px;font-weight:800;text-decoration:none;border:0;padding:0;line-height:1.5}'
    + '[data-reviews] .rv-sub{margin:6px 0 0;font-size:13.5px;opacity:.72;line-height:1.8}'
    + '[data-reviews] .rv-avg{font-size:14px;opacity:.85}'
    + '[data-reviews] .rv-avg b{color:#d4af37;font-weight:800}'
    + '[data-reviews] .rv-list{display:grid;gap:10px;margin:14px 0 0}'
    + '[data-reviews] .rv-card{background:rgba(255,255,255,.05);border:1px solid rgba(212,175,55,.22);border-radius:14px;padding:13px 15px}'
    + '[data-reviews] .rv-card .rv-top{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:13px;opacity:.9}'
    + '[data-reviews] .rv-card .rv-name{font-weight:800}'
    + '[data-reviews] .rv-card .rv-star{color:#d4af37;letter-spacing:2px;font-size:13px}'
    + '[data-reviews] .rv-card p{margin:7px 0 0;font-size:14.5px;line-height:1.85;opacity:.95}'
    + '[data-reviews] .rv-empty{font-size:14px;opacity:.7;margin:12px 0 0}'
    + '[data-reviews] .rv-open{margin:16px 0 0;background:transparent;border:1px solid rgba(212,175,55,.55);color:inherit;font:inherit;font-weight:800;font-size:14px;padding:10px 20px;border-radius:12px;cursor:pointer}'
    + '[data-reviews] .rv-form{display:none;margin:14px 0 0;background:rgba(255,255,255,.045);border:1px solid rgba(212,175,55,.22);border-radius:16px;padding:16px}'
    + '[data-reviews] .rv-form.on{display:block}'
    + '[data-reviews] .rv-form label{display:block;font-size:13px;opacity:.8;margin:0 0 6px}'
    + '[data-reviews] .rv-form input,[data-reviews] .rv-form textarea{width:100%;box-sizing:border-box;background:rgba(0,0,0,.28);border:1px solid rgba(255,255,255,.16);border-radius:11px;color:inherit;font:inherit;font-size:14px;padding:10px 12px;margin:0 0 12px}'
    + '[data-reviews] .rv-form textarea{min-height:96px;resize:vertical}'
    + '[data-reviews] .rv-pick{display:flex;gap:6px;margin:0 0 12px;direction:ltr;justify-content:flex-end}'
    + '[data-reviews] .rv-pick button{background:none;border:0;font-size:26px;line-height:1;color:rgba(255,255,255,.32);cursor:pointer;padding:0 2px}'
    + '[data-reviews] .rv-pick button.on{color:#d4af37}'
    + '[data-reviews] .rv-hp{position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap;opacity:0}'
    + '[data-reviews] .rv-cap{display:flex;align-items:center;gap:10px;margin:0 0 12px;font-size:14px}'
    + '[data-reviews] .rv-cap input{width:78px;margin:0}'
    + '[data-reviews] .rv-send{background:#d4af37;border:0;color:#1a1405;font:inherit;font-weight:800;font-size:14.5px;padding:11px 26px;border-radius:12px;cursor:pointer}'
    + '[data-reviews] .rv-msg{font-size:13.5px;margin:10px 0 0;min-height:18px;opacity:.9}'
    + '[data-reviews] .rv-msg.ok{color:#7ee2a8}'
    + '[data-reviews] .rv-msg.bad{color:#f2a3a3}';
  // if the page already links reviews.css in its head, the block is styled from the first paint and nothing shifts
  if (!document.querySelector('link[href*="reviews.css"]')) { var st = el('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st); }

  // if the page already ships the visible shell in its HTML, reuse it: the block then has its
  // final height from the first paint instead of growing under the footer when this script runs
  var head = root.querySelector('.rv-head');
  var sub, list, openBtn, h2, avg;
  if (head && root.querySelector('.rv-list') && root.querySelector('.rv-open')) {
    h2 = head.querySelector('h2');
    avg = head.querySelector('.rv-avg');
    if (!avg) { avg = el('div', 'rv-avg'); head.appendChild(avg); }
    sub = root.querySelector('.rv-sub');
    list = root.querySelector('.rv-list');
    openBtn = root.querySelector('.rv-open');
  } else {
    root.innerHTML = '';
    head = el('div', 'rv-head');
    h2 = el('h2', null, t('رأيك في الموقع','Your review'));
    avg = el('div', 'rv-avg');
    head.appendChild(h2); head.appendChild(avg);
    sub = el('p', 'rv-sub', t('قولنا رأيك في الموقع: إيه اللي عجبك وإيه اللي محتاج تعديل.','Tell me what you think: what works, and what needs fixing.'));
    list = el('div', 'rv-list');
    openBtn = el('button', 'rv-open', t('اكتب رأيك','Write a review'));
    openBtn.type = 'button';
  }

  var form = el('div', 'rv-form');
  var fName = el('input'); fName.type = 'text'; fName.maxLength = 60; fName.placeholder = t('اسمك','Your name'); fName.id = 'rvName';
  var lbName = el('label', null, t('الاسم','Name')); lbName.setAttribute('for', 'rvName');
  var lbRate = el('label', null, t('تقييمك للموقع','Your rating'));
  var pick = el('div', 'rv-pick'); pick.setAttribute('role', 'group'); pick.setAttribute('aria-label', t('تقييمك للموقع من 5','Your rating out of 5'));
  var rating = 0;
  var starBtns = [];
  for (var i = 1; i <= 5; i++) {
    (function (v) {
      var b = el('button', null, '★'); b.type = 'button'; b.setAttribute('aria-label', v + t(' من 5',' out of 5'));
      b.addEventListener('click', function () {
        rating = v;
        for (var k = 0; k < starBtns.length; k++) { starBtns[k].classList.toggle('on', k < v); }
      });
      starBtns.push(b); pick.appendChild(b);
    })(i);
  }
  var lbText = el('label', null, t('رأيك في الموقع','Your review')); lbText.setAttribute('for', 'rvBody');
  var fText = el('textarea'); fText.id = 'rvBody'; fText.maxLength = 600; fText.placeholder = t('إيه اللي عجبك وإيه اللي محتاج تعديل','What works and what needs fixing');
  var lbMore = el('label', null, t('إيه اللي ناقص أو يتعدل؟ (اختياري)','Anything missing or to improve? (optional)'));
  var fMore = el('input'); fMore.type = 'text'; fMore.maxLength = 160; fMore.placeholder = t('مثال: عايز صفحة أسعار أو صور أوضح','e.g. a pricing page, or clearer photos'); fMore.setAttribute('aria-label', t('اقتراحك (اختياري)','Your suggestion (optional)'));
  var hp = el('input', 'rv-hp'); hp.type = 'text'; hp.tabIndex = -1; hp.autocomplete = 'off'; hp.setAttribute('aria-hidden', 'true');
  var a = 2 + Math.floor(Math.random() * 7), b2 = 2 + Math.floor(Math.random() * 7);
  var cap = el('div', 'rv-cap');
  var capQ = el('span', null, t('كلمة التحقق: ','Verification: ') + a + ' + ' + b2 + ' =');
  var capIn = el('input'); capIn.type = 'number'; capIn.inputMode = 'numeric'; capIn.setAttribute('aria-label', t('ناتج الجمع','Sum'));
  cap.appendChild(capQ); cap.appendChild(capIn);
  var send = el('button', 'rv-send', t('إرسال الرأي','Send review')); send.type = 'button';
  var msg = el('p', 'rv-msg');

  form.appendChild(lbName); form.appendChild(fName);
  form.appendChild(lbRate); form.appendChild(pick);
  form.appendChild(lbText); form.appendChild(fText);
  form.appendChild(lbMore); form.appendChild(fMore);
  form.appendChild(hp);
  form.appendChild(cap);
  form.appendChild(send);
  form.appendChild(msg);

  root.appendChild(head); root.appendChild(sub); root.appendChild(list); root.appendChild(openBtn); root.appendChild(form);

  openBtn.addEventListener('click', function () {
    form.classList.toggle('on');
    if (form.classList.contains('on')) { openBtn.textContent = t('إغلاق','Close'); fName.focus(); }
    else { openBtn.textContent = t('اكتب رأيك','Write a review'); }
  });

  function say(t, ok) { msg.textContent = t; msg.className = 'rv-msg ' + (ok ? 'ok' : 'bad'); }

  function paint(d) {
      var items = (d && d.items) || [];
      /* مفيش ولا رأي موافق عليه: الصفحة تفضل زي ما هي، بدون أي بلوك فاضي */
      if (!items.length) { try { root.style.display = 'none'; } catch (e) {} return; }
      try { root.style.display = ''; } catch (e) {}
      var total = (d && d.total) || items.length;
      var av = d && d.avg ? Number(d.avg) : 0;
      if (total > 0) {
        avg.innerHTML = '';
        var s = el('span'); s.textContent = stars(Math.round(av)) + ' ';
        var bb = el('b'); bb.textContent = arNum(Math.round(av * 10) / 10);
        var rest = el('span'); rest.textContent = t(' من ٥ · ',' out of 5 · ') + arNum(total) + t(' آراء',' reviews');
        avg.appendChild(s); avg.appendChild(bb); avg.appendChild(rest);
      } else { avg.textContent = ''; }
      var box = document.createElement('div');
      var keep = list.innerHTML;
      if (!items.length) { /* مفيش آراء موافق عليها: مانعرضش أي بلوك فاضي */ }
      else {
      for (var i2 = 0; i2 < items.length; i2++) {
        var it = items[i2] || {};
        var card = el('div', 'rv-card');
        var top = el('div', 'rv-top');
        top.appendChild(el('span', 'rv-name', it.name || t('زائر','Visitor')));
        var right = el('span', 'rv-star', stars(it.rating || 0));
        top.appendChild(right);
        card.appendChild(top);
        var arRe = /[\u0600-\u06FF]/;
        var bodyP = el('p', null, it.body || '');
        if (arRe.test(it.body || '')) {
          bodyP.setAttribute('lang', 'ar');
          bodyP.setAttribute('dir', 'rtl');
          bodyP.style.textAlign = 'right';
        }
        card.appendChild(bodyP);
        if (EN && arRe.test(it.body || '')) {
          var arTag = el('span', 'rv-lang', t('مكتوب بالعربي', 'written in Arabic'));
          arTag.style.cssText = 'display:inline-block;margin-top:6px;font-size:11.5px;opacity:.62;border:1px solid currentColor;border-radius:999px;padding:1px 9px';
          card.appendChild(arTag);
        }
        var meta = el('div', 'rv-top');
        meta.style.opacity = '.55'; meta.style.fontSize = '12px'; meta.style.marginTop = '6px';
        meta.appendChild(el('span', null, when(it.created_at)));
        card.appendChild(meta);
        box.appendChild(card);
      }
      }
      // swap in one go, and never let the block collapse: a shorter paint would pull the page up
      if (box.innerHTML === keep) { return; }
      var oldH = list.getBoundingClientRect().height;
      list.innerHTML = box.innerHTML;
      var newH = list.getBoundingClientRect().height;
      if (oldH > newH + 1) { list.style.minHeight = Math.round(oldH) + 'px'; }
      else if (list.style.minHeight) { list.style.minHeight = ''; }
  }

  function load() {
    var ck = 'rv2:' + site;
    try { var raw = localStorage.getItem(ck); if (raw) { paint(JSON.parse(raw)); } } catch (e) {}
    rpc('rv_public', { p_limit: 60, p_site: site }).then(function (d) {
      try { if (d && typeof d === 'object') { localStorage.setItem(ck, JSON.stringify(d)); } } catch (e) {}
      paint(d);
    }).catch(function () {
      /* فشل التحميل: مانعرضش بلوك فاضي ولا رسالة خطأ للزائر */
      try { if (!list.children.length) root.style.display = 'none'; } catch (e) {}
    });
  }

  send.addEventListener('click', function () {
    var name = fName.value.trim();
    var body = fText.value.trim();
    var more = fMore.value.trim();
    if (!name) { fName.focus(); say(t('اكتب اسمك الأول.','Please write your name first.'), false); return; }
    if (!rating) { say(t('اختار تقييم من النجوم.','Pick a star rating.'), false); return; }
    if (body.length < 8) { fText.focus(); say(t('اكتب رأيك في سطرين على الأقل.','Write at least two lines.'), false); return; }
    if (parseInt(capIn.value, 10) !== a + b2) { say(t('كلمة التحقق غلط، جرب تاني.','The check is wrong, try again.'), false); return; }
    send.disabled = true; send.textContent = t('بيبعت...','Sending...');
    rpc('rv_submit', { p_name: name, p_body: more ? (body + t(' — ناقص أو يتعدل: ',' — missing or to improve: ') + more) : body, p_rating: rating, p_hp: hp.value, p_site: site })
      .then(function (d) {
        if (d && d.ok) {
          say(t('شكرًا! رأيك وصل وهينشر بعد المراجعة.','Thank you. Your review is in and will show after review.'), true);
          fName.value = ''; fText.value = ''; fMore.value = ''; capIn.value = ''; rating = 0;
          for (var k = 0; k < starBtns.length; k++) { starBtns[k].classList.remove('on'); }
        } else {
          say((d && d.err === 'rate') ? t('وصلتنا آراء كتير من نفس الجهاز. جرب بعد شوية.','Too many reviews from this device. Try again later.') : t('مقدرناش نستقبل رأيك دلوقتي. جرب تاني.','We could not take your review now. Try again.'), false);
        }
      })
      .catch(function () { say(t('مقدرناش نستقبل رأيك دلوقتي. جرب تاني.','We could not take your review now. Try again.'), false); })
      .then(function () { send.disabled = false; send.textContent = t('إرسال الرأي','Send review'); });
  });

  load();
})();
