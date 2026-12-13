/* كلمة — reader + audio + verse actions */
(function () {
'use strict';
var App = window.App, $ = App.$, esc = App.esc;

function flatOrder() {
  var out = [];
  App.data.books.forEach(function (b) { for (var i = 1; i <= b.ch; i++) out.push([b.id, i]); });
  return out;
}
function neighbours(b, c) {
  var order = flatOrder(), i = -1;
  for (var k = 0; k < order.length; k++) if (order[k][0] === b && order[k][1] === c) { i = k; break; }
  return { prev: order[i - 1] || null, next: order[i + 1] || null, i: i };
}

/* ---------- audio ---------- */
var audio = App.audio = { on: false, paused: false, idx: 0, book: null, ch: null, rate: 1 };
function arabicVoice() {
  var vs = window.speechSynthesis ? speechSynthesis.getVoices() : [];
  var ar = vs.filter(function (v) { return /^ar/i.test(v.lang); });
  if (!ar.length) return null;
  var pref = ar.filter(function (v) { return /ar-EG|ar_EG|Egypt/i.test(v.lang + v.name); });
  return pref[0] || ar[0];
}
function speakVerse(p) {
  if (!window.speechSynthesis) return;
  var txt = p.getAttribute('data-text') || p.textContent;
  var u = new SpeechSynthesisUtterance(txt);
  u.lang = 'ar-EG';
  var v = arabicVoice(); if (v) u.voice = v;
  u.rate = audio.rate;
  u.pitch = 1;
  u.onend = function () {
    if (!audio.on || audio.paused) return;
    var ps = App.$$('.reader-body p');
    var i = ps.indexOf(p);
    if (i >= 0 && i + 1 < ps.length) { audio.idx = i + 1; speakVerse(ps[i + 1]); }
    else { stopAudio(); App.toast('خلص الإصحاح'); }
  };
  u.onerror = function () { /* ignore aborts */ };
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
  highlight(p);
}
function highlight(p) {
  App.$$('.reader-body p.speaking').forEach(function (e) { e.classList.remove('speaking'); });
  if (!p) return;
  p.classList.add('speaking');
  var r = p.getBoundingClientRect();
  if (r.top < 90 || r.bottom > window.innerHeight - 120) {
    window.scrollTo({ top: window.scrollY + r.top - 140, behavior: 'smooth' });
  }
}
function stopAudio() {
  audio.on = false; audio.paused = false;
  if (window.speechSynthesis) speechSynthesis.cancel();
  App.$$('.reader-body p.speaking').forEach(function (e) { e.classList.remove('speaking'); });
  var bar = $('#audioBar'); if (bar) bar.classList.remove('show');
}
App.stopAudio = stopAudio;
App.actions.playAudio = function (el) {
  var start = el && el.getAttribute('data-from') ? +el.getAttribute('data-from') : audio.idx;
  var ps = App.$$('.reader-body p');
  if (!ps.length) return;
  if (!window.speechSynthesis) { App.toast('جهازك مش بيدعم القراية الصوتية'); return; }
  var voices = speechSynthesis.getVoices();
  if (voices.length && !arabicVoice()) {
    App.toast('مفيش صوت عربي متاح على الجهاز — جرّب تحمّل صوت عربي من إعدادات الجهاز');
  }
  audio.on = true; audio.paused = false; audio.idx = App.clamp(start, 0, ps.length - 1);
  App.state.stats.listens++; App.save();
  var bar = $('#audioBar');
  if (bar) { bar.classList.add('show'); $('#audioTitle').textContent = App.book(audio.book).short + ' ' + audio.ch; }
  speakVerse(ps[audio.idx]);
  updateAudioBtn();
};
App.actions.toggleAudio = function () {
  if (!audio.on) { App.actions.playAudio(); return; }
  if (audio.paused) { audio.paused = false; speechSynthesis.resume(); }
  else { audio.paused = true; speechSynthesis.pause(); }
  updateAudioBtn();
};
function updateAudioBtn() {
  var b = $('#audioToggle');
  if (b) b.innerHTML = audio.paused || !audio.on ? App.icon('play') : App.icon('pause');
}
App.actions.audioStop = function () { stopAudio(); };
App.actions.audioRate = function () {
  var rates = [0.85, 1, 1.15, 1.3];
  var i = rates.indexOf(audio.rate);
  audio.rate = rates[(i + 1) % rates.length];
  var b = $('#audioRate'); if (b) b.textContent = audio.rate + '×';
  if (audio.on && !audio.paused) { var ps = App.$$('.reader-body p'); if (ps[audio.idx]) speakVerse(ps[audio.idx]); }
};

/* ---------- reader ---------- */
App.route('read', function (args) {
  var b = args[0], c = +args[1];
  var book = App.book(b);
  if (!book) return { html: '<div class="empty" style="margin-top:40px">السفر مش موجود.</div>', top: '' };
  if (!book.chapters) {
    if (App.isNT(b)) App.loadNT().then(function (d) { if (d) App.render(); else App.toast('مش قادر أحمّل النص — اتأكد من النت'); });
    else App.loadOT().then(function (d) { if (d) App.render(); else App.toast('مش قادر أحمّل النص — اتأكد من النت'); });
  }
  var verses = App.chapterText(b, c);
  var q = (location.hash.split('?')[1] || '');
  var hitV = +((q.match(/v=(\d+)/) || [])[1] || 0);
  var nb = neighbours(b, c);
  var isRead = App.isRead(b, c);
  var bm = App.state.bookmarks.some(function (x) { return x.b === b && x.c === c; });
  var notes = App.state.notes.filter(function (n) { return n.b === b && n.c === c; });

  var top = '<div class="reader-head">' +
    '<button class="icon-btn" data-act="back" aria-label="رجوع">' + App.icon('back') + '</button>' +
    '<div class="reader-title"><b>' + esc(book.short) + ' ' + c + '</b><span>' + esc(book.name) + ' · إصحاح ' + c + ' من ' + book.ch + '</span></div>' +
    '<button class="icon-btn' + (bm ? ' on' : '') + '" data-act="toggleBookmark" data-b="' + b + '" data-c="' + c + '" aria-label="إشارة مرجعية">' + App.icon('bookmark') + '</button>' +
    '<button class="icon-btn" data-act="fontSheet" aria-label="حجم الخط">' + App.icon('text') + '</button>' +
    '</div>';

  var PROMPTS = [
    'اقرأ ببطء. إيه اللي لفت نظرك في الأصحاح ده؟',
    'مين اللي بيتكلم هنا، ولمين؟',
    'فين نفسك في الأصحاح ده؟',
    'إيه اللي ممكن تعمله النهاردة من الكلام ده؟',
    'إيه اللي صعب عليك في الأصحاح ده؟',
    'إيه اللي بيطمنك في الأصحاح ده؟'
  ];
  var reflect = '';
  if (!App.state.settings.reflectOff) {
    var pi = (b.length + c) % PROMPTS.length;
    reflect = '<div class="reflect">' +
      '<div class="r-head">' + App.icon('spark') + ' قبل ما تقرأ</div>' +
      '<div class="r-body">' + esc(PROMPTS[pi]) + '</div>' +
      '<button class="r-off" data-act="reflectOff">مش محتاجها</button></div>';
  }
  var body = '';
  if (!verses) {
    body = '<div class="empty" style="margin-top:40px">' + App.icon('book') + '<div>بنجهّز النص…</div></div>';
  } else {
    body = '<div class="reader-body" data-b="' + b + '" data-c="' + c + '">' + verses.map(function (t, i) {
      var n = i + 1;
      return '<p data-v="' + n + '" data-text="' + esc(t) + '" class="' + (n === hitV ? 'verse-hit' : '') + '">' +
        '<span class="vn">' + App.arNum(n) + '</span>' + wordSpans(t) + '</p>';
    }).join('') + '</div>';
  }

  var commentaryRow = '<div class="row" style="margin-top:12px" data-act="commentary">' +
    '<div class="num">' + App.icon('book') + '</div>' +
    '<div class="grow"><div class="t">تفسير الأصحاح</div><div class="s">على موقع الأنبا تكلا — موقع تاني، مش بتاعنا</div></div>' +
    '<span class="chip">يفتح برّه</span></div>';

  var nav = commentaryRow + '<div class="reader-nav">' +
    (nb.prev ? '<button class="btn btn-ghost btn-sm" data-act="go" data-href="/read/' + nb.prev[0] + '/' + nb.prev[1] + '">' + App.icon('chevron') + ' ' + App.book(nb.prev[0]).short + ' ' + nb.prev[1] + '</button>' : '<span></span>') +
    '<button class="btn ' + (isRead ? 'btn-soft' : 'btn-primary') + ' btn-sm" data-act="toggleChapterRead" data-b="' + b + '" data-c="' + c + '">' + App.icon('check') + (isRead ? ' مقروء' : ' علّم كمقروء') + '</button>' +
    (nb.next ? '<button class="btn btn-ghost btn-sm" data-act="go" data-href="/read/' + nb.next[0] + '/' + nb.next[1] + '">' + App.book(nb.next[0]).short + ' ' + nb.next[1] + ' ' + App.icon('chevronL') + '</button>' : '<span></span>') +
    '</div>';


  var noteList = notes.length ? '<div class="section"><div class="section-head"><h2>ملاحظاتي هنا</h2><button data-act="addNote" data-b="' + b + '" data-c="' + c + '">+ إضافة</button></div>' +
    notes.map(function (n) {
      return '<div class="row"><div class="grow"><div class="t" style="font-weight:400;font-size:14px;line-height:1.8">' + esc(n.text) + '</div>' +
        '<div class="s">' + (n.v ? 'آية ' + n.v + ' · ' : '') + App.fmtDate(n.ts.slice(0, 10)) + '</div></div>' +
        '<button class="icon-btn" data-act="delNote" data-id="' + n.id + '" aria-label="حذف">' + App.icon('trash') + '</button></div>';
    }).join('') + '</div>' : '';

  var html = reflect + body + nav + noteList +
    '<div class="card" style="margin-top:18px"><div class="hint">اضغط على أي كلمة تشوف كل مرة اتقالت فيها، أو على الآية عشان تنسخها أو تشاركها كصورة.</div>' +
    '<div style="display:flex;gap:10px;margin-top:12px">' +
      '<button class="btn btn-ghost btn-sm" style="flex:1" data-act="addNote" data-b="' + b + '" data-c="' + c + '">' + App.icon('note') + ' ملاحظة</button>' +
      '<button class="btn btn-ghost btn-sm" style="flex:1" data-act="playAudio" data-from="0">' + App.icon('play') + ' اسمع الإصحاح</button>' +
    '</div></div>';

  var bar = '<div class="audio-bar" id="audioBar">' +
    '<button class="icon-btn" id="audioToggle" data-act="toggleAudio" aria-label="تشغيل/إيقاف">' + App.icon('pause') + '</button>' +
    '<div class="grow"><div class="a-title" id="audioTitle">' + esc(book.short) + ' ' + c + '</div><div class="a-sub" id="audioSub">بيقرأ بصوت عالي…</div></div>' +
    '<button class="btn btn-ghost btn-sm" id="audioRate" data-act="audioRate" style="min-width:52px">' + audio.rate + '×</button>' +
    '<button class="icon-btn ghost" data-act="audioStop" aria-label="إغلاق">' + App.icon('close') + '</button>' +
    '</div>';

  return {
    html: html + bar, top: top, tab: 'bible',
    after: function () {
      if (!conc.nt && !concLoading.nt) setTimeout(prefetchConc, 1200);
      if (audio.on && (audio.book !== b || audio.ch !== c)) stopAudio();
      audio.book = b; audio.ch = c;
      var ps = App.$$('.reader-body p');
      ps.forEach(function (p) {
        p.addEventListener('click', function () { verseSheet(b, c, +p.getAttribute('data-v'), p); });
      });
      var rb = App.$('.reader-body');
      if (rb && !rb.__wordBound) {
        rb.__wordBound = 1;
        rb.addEventListener('click', function (e) {
          var w = e.target.closest ? e.target.closest('.w') : null;
          if (!w) return;
          e.stopPropagation();
          e.preventDefault();
          wordSheet(w.getAttribute('data-w'), w.textContent, App.isNT(rb.getAttribute('data-b')));
        }, true);
      }
      if (hitV && ps[hitV - 1]) {
        setTimeout(function () {
          var r = ps[hitV - 1].getBoundingClientRect();
          window.scrollTo({ top: window.scrollY + r.top - 150, behavior: 'smooth' });
        }, 120);
      }
    }
  };
});

/* ---------------- concordance: every occurrence of a tapped word ---------------- */
var conc = {}, concLoading = {};
function prefetchConc() {
  try {
    var c = navigator.connection || {};
    if (c.saveData) return;
    if (c.effectiveType && /2g|slow/i.test(c.effectiveType)) return;
  } catch (e) {}
  loadConc(true);
}

function loadConc(isNT) {
  var k = isNT ? 'nt' : 'ot';
  if (conc[k]) return Promise.resolve(conc[k]);
  if (concLoading[k]) return concLoading[k];
  concLoading[k] = fetch('./conc-' + k + '.json').then(function (r) { return r.json(); }).then(function (d) {
    conc[k] = d; return d;
  }).catch(function () { concLoading[k] = null; return null; });
  return concLoading[k];
}
function refAt(d, i) {
  var acc = 0;
  for (var bi = 0; bi < d.books.length; bi++) {
    var bk = d.books[bi];
    if (i < acc + bk.n) {
      var off = i - acc, book = App.book(bk.id);
      if (!book || !book.chapters) return null;
      var ch = 1;
      while (ch <= book.chapters.length && off >= book.chapters[ch - 1].length) { off -= book.chapters[ch - 1].length; ch++; }
      if (ch > book.chapters.length) return null;
      return { b: bk.id, c: ch, v: off + 1 };
    }
    acc += bk.n;
  }
  return null;
}
function wordSpans(t) {
  return String(t).split(/(\s+)/).map(function (part) {
    if (!part || /^\s+$/.test(part)) return part;
    var k = App.normWord(part);
    if (k.length < 2) return esc(part);
    return '<span class="w" data-w="' + k + '">' + esc(part) + '</span>';
  }).join('');
}
function snippet(text, key) {
  var words = String(text).split(' ');
  var at = -1;
  for (var i = 0; i < words.length; i++) { if (App.normWord(words[i]) === key) { at = i; break; } }
  var from = Math.max(0, at - 4), to = Math.min(words.length, from + 11);
  var out = words.slice(from, to).join(' ');
  return (from > 0 ? '…' : '') + out + (to < words.length ? ' …' : '');
}
function wordSheet(key, shown, isNT) {
  App.sheet('<h3>' + esc(shown) + '</h3><div class="hint">بندوّر على الكلمة في ' + (isNT ? 'العهد الجديد' : 'العهد القديم') + '…</div>');
  loadConc(isNT).then(function (d) {
    if (!d) { App.sheet('<h3>' + esc(shown) + '</h3><div class="hint">مش قادر أحمّل فهرس الكلمات — اتأكد من النت وجرّب تاني.</div>'); return; }
    var hits = d.t[key] || [];
    var rows = '', shownN = 0;
    for (var i = 0; i < hits.length && shownN < 40; i++) {
      var rf = refAt(d, hits[i]);
      if (!rf) continue;
      var txt = (App.chapterText(rf.b, rf.c) || [])[rf.v - 1] || '';
      shownN++;
      rows += '<button class="row conc-row" data-act="goConc" data-b="' + rf.b + '" data-c="' + rf.c + '" data-v="' + rf.v + '">' +
        '<div class="grow"><div class="t">' + esc(App.book(rf.b).short + ' ' + App.arNum(rf.c) + ':' + App.arNum(rf.v)) + '</div>' +
        '<div class="s conc-txt">' + esc(snippet(txt, key)) + '</div></div></button>';
    }
    var html = '<h3>' + esc(shown) + '</h3>' +
      '<div class="hint">' + (hits.length ? 'اتقالت في ' + App.arNum(hits.length) + ' آية' + (hits.length > shownN ? ' — بنعرض أول ' + App.arNum(shownN) : '') : 'مش لاقيها في النص') + '</div>' +
      '<div class="conc-list">' + rows + '</div>' +
      '<div class="hint" style="margin-top:12px">المعنى لسه مش مضاف — محتاجين معجم موثوق قبل ما نكتب أي تفسير.</div>';
    App.sheet(html);
  });
}
App.actions.goConc = function (el) {
  var b = el.getAttribute('data-b'), c = el.getAttribute('data-c'), v = el.getAttribute('data-v');
  App.closeSheet();
  location.hash = '#/read/' + b + '/' + c + '?v=' + v;
};
function verseSheet(b, c, v, p) {
  var t = App.chapterText(b, c)[v - 1];
  var ref = App.book(b).short + ' ' + c + ':' + v;
  var html = '<h3>الآية ' + v + '</h3><div class="sheet-verse">' + esc(t) + '</div>' +
    '<div class="sheet-actions">' +
      '<button class="row" data-act="copyVerse" data-t="' + esc(t) + '"><div class="num">' + App.icon('note') + '</div><div class="grow"><div class="t">انسخ الآية</div></div></button>' +
      '<button class="row" data-act="noteOnVerse" data-b="' + b + '" data-c="' + c + '" data-v="' + v + '"><div class="num">' + App.icon('note') + '</div><div class="grow"><div class="t">اكتب ملاحظة على الآية</div></div></button>' +
      '<button class="row" data-act="playFrom" data-v="' + v + '"><div class="num">' + App.icon('play') + '</div><div class="grow"><div class="t">اسمع من هنا</div></div></button>' +
    '</div>';
  App.sheet(html);
}
App.actions.copyVerse = function (el) {
  App.copy(el.getAttribute('data-t'));
  App.closeSheet();
};
App.actions.playFrom = function (el) {
  var v = +el.getAttribute('data-v');
  App.closeSheet();
  App.actions.playAudio({ getAttribute: function () { return String(v - 1); } });
};
App.actions.reflectOff = function () {
  App.state.settings.reflectOff = true; App.save(); App.render();
};
App.actions.commentary = function () {
  window.open('https://st-takla.org/pub_Bible-Interpretations/', '_blank', 'noopener');
};

App.actions.toggleChapterRead = function (el) {
  var b = el.getAttribute('data-b'), c = +el.getAttribute('data-c');
  var on = !App.isRead(b, c);
  App.markRead(App.chKey(b, c), on);
  App.toast(on ? 'اتسجل كمقروء' : 'اتشال من المقروء');
  App.render();
};
App.actions.toggleBookmark = function (el) {
  var b = el.getAttribute('data-b'), c = +el.getAttribute('data-c');
  var list = App.state.bookmarks, i = -1;
  list.forEach(function (x, k) { if (x.b === b && x.c === c) i = k; });
  if (i >= 0) { list.splice(i, 1); App.toast('اتشالت الإشارة'); }
  else { list.unshift({ b: b, c: c, ts: new Date().toISOString() }); App.toast('اتحفظت إشارة مرجعية'); }
  App.save(); App.checkBadges(); App.render();
};
App.actions.fontSheet = function () {
  var fs = App.state.settings.fs;
  App.sheet('<h3>حجم الخط</h3><p class="hint">ظبّط الحجم اللي يريحك للقراية.</p>' +
    '<div class="font-steps"><button data-act="fsMinus">−</button><div class="font-preview">فِي ٱلْبَدْءِ خَلَقَ ٱللهُ ٱلسَّمَاوَاتِ وَٱلْأَرْضَ</div><button data-act="fsPlus">+</button></div>' +
    '<div class="sheet-actions" style="margin-top:16px"><button class="row" data-act="fsReset"><div class="grow"><div class="t">الحجم الافتراضي</div></div></button></div>');
};
function setFs(v) {
  App.state.settings.fs = App.clamp(Math.round(v * 100) / 100, 0.85, 1.5);
  document.documentElement.style.setProperty('--fs', App.state.settings.fs);
  App.save();
  var pv = $('.font-preview'); if (pv) pv.style.fontSize = 'calc(1.05rem * ' + App.state.settings.fs + ')';
}
App.actions.fsPlus = function () { setFs(App.state.settings.fs + 0.1); };
App.actions.fsMinus = function () { setFs(App.state.settings.fs - 0.1); };
App.actions.fsReset = function () { setFs(1); };
App.actions.addNote = function (el) {
  var b = el.getAttribute('data-b'), c = +el.getAttribute('data-c'), v = el.getAttribute('data-v');
  App.closeSheet();
  App.sheet('<h3>ملاحظة</h3><p class="hint">' + esc(App.book(b).short + ' ' + c + (v ? ':' + v : '')) + '</p>' +
    '<textarea id="noteText" rows="4" style="width:100%;background:var(--surface-2);border:1px solid var(--line-soft);border-radius:14px;padding:12px;color:var(--ink);resize:vertical"></textarea>' +
    '<div class="sheet-actions" style="margin-top:12px"><button class="btn btn-primary btn-block" data-act="saveNote" data-b="' + b + '" data-c="' + c + '" data-v="' + (v || '') + '">حفظ</button></div>');
  setTimeout(function () { var t = $('#noteText'); if (t) t.focus(); }, 120);
};
App.actions.noteOnVerse = function (el) { App.actions.addNote(el); };
App.actions.saveNote = function (el) {
  var t = $('#noteText');
  var text = (t && t.value || '').trim();
  if (!text) { App.toast('اكتب حاجة الأول'); return; }
  App.state.notes.unshift({ id: 'n' + Date.now(), b: el.getAttribute('data-b'), c: +el.getAttribute('data-c'), v: +el.getAttribute('data-v') || 0, text: text, ts: new Date().toISOString() });
  App.save(); App.checkBadges(); App.closeSheet(); App.toast('اتحفظت الملاحظة'); App.render();
};
App.actions.delNote = function (el) {
  var id = el.getAttribute('data-id');
  App.state.notes = App.state.notes.filter(function (n) { return n.id !== id; });
  App.save(); App.render(); App.toast('اتشالت');
};
})();
