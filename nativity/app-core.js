/* كلمة — core: state, dates, plan, data, router */
(function () {
'use strict';
var App = window.App = {};

/* ---------------- utils ---------------- */
var $ = App.$ = function (s, r) { return (r || document).querySelector(s); };
var $$ = App.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
App.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); };
App.pad = function (n) { return (n < 10 ? '0' : '') + n; };
App.clamp = function (n, a, b) { return Math.max(a, Math.min(b, n)); };

var AR_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
var AR_DAYS = ['الأحد', 'الاتنين', 'التلاتا', 'الأربعا', 'الخميس', 'الجمعة', 'السبت'];
App.AR_MONTHS = AR_MONTHS; App.AR_DAYS = AR_DAYS;

/* ---------------- dates (local, no UTC drift) ---------------- */
function dkey(d) { return d.getFullYear() + '-' + App.pad(d.getMonth() + 1) + '-' + App.pad(d.getDate()); }
function parseKey(k) { var p = k.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
function addDays(d, n) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() + n); return x; }
function diffDays(a, b) { return Math.round((new Date(b.getFullYear(), b.getMonth(), b.getDate()) - new Date(a.getFullYear(), a.getMonth(), a.getDate())) / 86400000); }
App.today = function () { return new Date(); };
App.todayKey = function () { return dkey(new Date()); };
App.dkey = dkey; App.parseKey = parseKey; App.addDays = addDays; App.diffDays = diffDays;
App.fmtDate = function (k, withDay) {
  var d = typeof k === 'string' ? parseKey(k) : k;
  return (withDay ? AR_DAYS[d.getDay()] + ' ' : '') + d.getDate() + ' ' + AR_MONTHS[d.getMonth()];
};
App.fmtShort = function (k) { var d = parseKey(k); return d.getDate() + ' ' + AR_MONTHS[d.getMonth()].slice(0, 3); };

/* ---------------- state ---------------- */
var KEY = 'kalima.v1';
var DEFAULTS = {
  v: 1,
  plan: { start: null, days: 43, mode: 'fast', sched: null, base: null, auto: false },
  read: {},
  bookmarks: [],
  notes: [],
  settings: { theme: 'dark', fs: 1, rate: 1, reminderOn: false, reminderAt: '20:00', lastNotif: '', installDismissed: false, lastChapter: null },
  badges: {},
  summaries: {},
  stats: { listens: 0, catchups: 0, shares: 0 }
};
App.state = null;
function clone(o) { return JSON.parse(JSON.stringify(o)); }
App.save = function () {
  try { localStorage.setItem(KEY, JSON.stringify(App.state)); } catch (e) { App.toast('المساحة على الجهاز مليانة — اعمل تصدير للنسخة الاحتياطية'); }
  App.mirrorToSW();
};
App.load = function () {
  var raw = null;
  try { raw = localStorage.getItem(KEY); } catch (e) { raw = null; }
  var s = raw ? JSON.parse(raw) : null;
  if (!s || typeof s !== 'object') s = clone(DEFAULTS);
  s.settings = Object.assign({}, DEFAULTS.settings, s.settings || {});
  s.plan = Object.assign({}, DEFAULTS.plan, s.plan || {});
  s.stats = Object.assign({}, DEFAULTS.stats, s.stats || {});
  s.read = s.read || {}; s.bookmarks = s.bookmarks || []; s.notes = s.notes || []; s.badges = s.badges || {}; s.summaries = s.summaries || {};
  App.state = s;
  return s;
};
App.resetAll = function () { App.state = clone(DEFAULTS); App.save(); };

/* mirror a tiny snapshot for the service worker's reminder check */
App.mirrorToSW = function () {
  var s = App.state; if (!s) return;
  var t = App.todayKey();
  var snap = {
    today: t,
    reminderOn: !!s.settings.reminderOn,
    reminderAt: s.settings.reminderAt,
    lastNotif: s.settings.lastNotif || '',
    left: App.todayPortionLeft(),
    readToday: App.readOn(t),
    streak: App.streak(),
    total: App.readCount()
  };
  try {
    var req = indexedDB.open('kalima', 1);
    req.onupgradeneeded = function () { req.result.createObjectStore('kv'); };
    req.onsuccess = function () {
      var db = req.result;
      try { db.transaction('kv', 'readwrite').objectStore('kv').put(snap, 'snap'); } catch (e) {}
    };
  } catch (e) {}
};

/* ---------------- bible data ---------------- */
App.data = { meta: null, books: [], byId: {}, nt: null, ot: null, ready: false, otLoading: null };
var chapCache = {};

function fetchJSON(url) {
  return fetch(url, { cache: 'default' }).then(function (r) {
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r.json();
  });
}
App.loadMeta = function () {
  if (App.data.ready) return Promise.resolve(App.data);
  return fetchJSON('books.json').then(function (d) {
    App.data.meta = d.meta;
    App.data.books = d.ot.concat(d.nt);
    App.data.byId = {};
    App.data.books.forEach(function (b) { App.data.byId[b.id] = b; });
    App.data.ntMeta = d.nt; App.data.otMeta = d.ot;
    App.data.ready = true;
    return App.data;
  });
};
App.loadNT = function () {
  if (App.data.nt) return Promise.resolve(App.data.nt);
  if (App.data.ntLoading) return App.data.ntLoading;
  App.data.ntLoading = fetchJSON('bible-nt.json').then(function (nt) {
    App.data.nt = nt;
    nt.books.forEach(function (b) { if (App.data.byId[b.id]) App.data.byId[b.id].chapters = b.ch; });
    return nt;
  }).catch(function () { App.data.ntLoading = null; return null; });
  return App.data.ntLoading;
};
App.loadCore = function () { return App.loadMeta().then(function () { return App.loadNT(); }); };
App.loadOT = function () {
  if (App.data.ot) return Promise.resolve(App.data.ot);
  if (App.data.otLoading) return App.data.otLoading;
  App.data.otLoading = fetchJSON('bible-ot.json').then(function (ot) {
    App.data.ot = ot;
    ot.books.forEach(function (b) { App.data.byId[b.id].chapters = b.ch; });
    return ot;
  }).catch(function () { App.data.otLoading = null; return null; });
  return App.data.otLoading;
};
App.book = function (id) { return App.data.byId[id]; };
App.chapterText = function (id, ch) {
  var b = App.data.byId[id];
  if (!b || !b.chapters) return null;
  var c = b.chapters[ch - 1];
  return c || null;
};
App.NT_IDS = ['MAT', 'MRK', 'LUK', 'JHN', 'ACT', 'ROM', '1CO', '2CO', 'GAL', 'EPH', 'PHP', 'COL', '1TH', '2TH', '1TI', '2TI', 'TIT', 'PHM', 'HEB', 'JAS', '1PE', '2PE', '1JN', '2JN', '3JN', 'JUD', 'REV'];
App.isNT = function (id) { return App.NT_IDS.indexOf(id) >= 0; };
App.ntBooks = function () { return App.data.books.filter(function (b) { return App.isNT(b.id); }); };
App.otBooks = function () { return App.data.books.filter(function (b) { return !App.isNT(b.id); }); };
App.normWord = function (w) {
  if (!w) return '';
  w = String(w).replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u0653-\u0655]/g, '');
  w = w.replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627').replace(/\u0649/g, '\u064A').replace(/\u0624/g, '\u0648').replace(/\u0626/g, '\u064A');
  return w.replace(/[^\u0621-\u064A]/g, '');
};
App.chKey = function (b, c) { return b + ':' + c; };
App.parseCh = function (k) { var p = k.split(':'); return { b: p[0], c: +p[1] }; };
App.chLabel = function (k) { var p = App.parseCh(k); return (App.book(p.b) || { short: p.b }).short + ' ' + p.c; };

/* ---------------- plan ---------------- */
App.PLAN_DAYS = 43;
App.fastEnd = function (startKey) {
  var d = parseKey(startKey);
  var y = d.getMonth() >= 10 ? d.getFullYear() + 1 : d.getFullYear();
  return new Date(y, 0, 6);
};
App.fastStart = function (now) {
  now = now || new Date();
  var y = now.getFullYear();
  var s1 = new Date(y - 1, 10, 25), e1 = new Date(y, 0, 6);
  if (now >= s1 && now <= e1) return s1;
  return new Date(y, 10, 25);
};
function ntOrder() {
  var out = [];
  App.ntBooks().forEach(function (b) { for (var i = 1; i <= b.ch; i++) out.push(App.chKey(b.id, i)); });
  return out;
}
App.ntOrder = ntOrder;

function distribute(order, days) {
  var n = order.length, base = Math.floor(n / days), rem = n % days;
  var sched = [], p = 0, start = App.state.plan.start;
  for (var i = 0; i < days; i++) {
    var cnt = base + (i >= days - rem ? 1 : 0);
    sched.push({ date: dkey(addDays(parseKey(start), i)), chapters: order.slice(p, p + cnt) });
    p += cnt;
  }
  return sched;
}
App.createPlan = function (startKey, mode) {
  var st = App.state.plan;
  st.start = startKey; st.mode = mode || 'custom';
  st.joined = App.todayKey();
  var end = App.fastEnd(startKey);
  var days = diffDays(parseKey(startKey), end) + 1;
  if (days < 10 || days > 60) days = App.PLAN_DAYS;
  st.days = days;
  var order = ntOrder();
  st.base = distribute(order, days);
  st.sched = clone(st.base);
  App.save();
  return st;
};
App.ensurePlan = function () {
  var st = App.state.plan;
  var ok = st.start && st.sched && st.sched.length && st.sched.some(function (d) { return d.chapters && d.chapters.length; });
  if (!ok) {
    if (!App.data.ready) return;
    var s = App.fastStart();
    App.createPlan(dkey(s), 'fast');
  }
};
App.planKeys = function () {
  var out = [];
  (App.state.plan.sched || []).forEach(function (d) { out = out.concat(d.chapters); });
  return out;
};
App.dayIndex = function (key) {
  var sched = App.state.plan.sched || [];
  for (var i = 0; i < sched.length; i++) if (sched[i].date === key) return i;
  return -1;
};
App.todayDay = function () { return (App.state.plan.sched || [])[App.dayIndex(App.todayKey())] || null; };
App.planProgress = function () {
  var keys = App.planKeys(), read = App.state.read, done = 0;
  keys.forEach(function (k) { if (read[k]) done++; });
  return { done: done, total: keys.length, pct: keys.length ? done / keys.length : 0 };
};
App.baseExpected = function () {
  var t = App.todayKey(), base = App.state.plan.base || [], n = 0;
  base.forEach(function (d) { if (d.date < t) n += d.chapters.length; });
  return n;
};
App.planDelta = function () {
  var keys = App.planKeys(), read = App.state.read, n = 0;
  keys.forEach(function (k) { if (read[k]) n++; });
  return n - App.baseExpected();
};
App.todayPortion = function () {
  var d = App.todayDay();
  if (d) return d.chapters;
  var sched = App.state.plan.sched || [];
  if (!sched.length) return [];
  return App.todayKey() > sched[sched.length - 1].date ? [] : sched[0].chapters;
};
App.todayPortionLeft = function () {
  var read = App.state.read;
  return App.todayPortion().filter(function (k) { return !read[k]; }).length;
};
App.rebalance = function (silent) {
  var st = App.state.plan, sched = st.sched || [];
  if (!sched.length) return false;
  var t = App.todayKey();
  var idx = -1;
  for (var i = 0; i < sched.length; i++) if (sched[i].date >= t) { idx = i; break; }
  if (idx < 0) return false;
  var read = App.state.read;
  var all = App.planKeys();
  var unread = all.filter(function (k) { return !read[k]; });
  var daysLeft = sched.length - idx;
  var base = Math.floor(unread.length / daysLeft), rem = unread.length % daysLeft;
  var p = 0, changed = false;
  for (var j = 0; j < daysLeft; j++) {
    var cnt = base + (j < rem ? 1 : 0);
    var next = unread.slice(p, p + cnt); p += cnt;
    if (sched[idx + j].chapters.join(',') !== next.join(',')) changed = true;
    sched[idx + j].chapters = next;
  }
  if (changed) { App.save(); if (!silent) App.toast('ظبّطنا الجدول: اللي فاتك اتوزّع على الأيام الجاية'); }
  return changed;
};
App.arNum = function (n) {
  return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
};
App.rangeLabel = function (chapters) {
  if (!chapters || !chapters.length) return 'مفيش قراءة';
  var out = [], i = 0;
  while (i < chapters.length) {
    var p = App.parseCh(chapters[i]), j = i;
    while (j + 1 < chapters.length) {
      var q = App.parseCh(chapters[j + 1]);
      if (q.b === p.b && q.c === App.parseCh(chapters[j]).c + 1) j++; else break;
    }
    var endc = App.parseCh(chapters[j]).c;
    out.push((App.book(p.b) || { short: p.b }).short + ' ' + p.c + (endc > p.c ? '–' + endc : ''));
    i = j + 1;
  }
  return out.join('، ');
};

/* ---------------- progress ---------------- */
App.readOn = function (k) {
  var n = 0, read = App.state.read;
  for (var key in read) if (read[key] && read[key].slice(0, 10) === k) n++;
  return n;
};
App.readCount = function () { return Object.keys(App.state.read).length; };
App.isRead = function (b, c) { return !!App.state.read[App.chKey(b, c)]; };
App.markRead = function (keys, on) {
  var read = App.state.read, now = new Date().toISOString(), changed = 0;
  (Array.isArray(keys) ? keys : [keys]).forEach(function (k) {
    if (on === false) { if (read[k]) { delete read[k]; changed++; } }
    else if (!read[k]) { read[k] = now; changed++; }
  });
  if (changed) { App.save(); App.checkBadges(); }
  return changed;
};
App.streak = function () {
  var read = App.state.read, days = {};
  for (var k in read) if (read[k]) days[read[k].slice(0, 10)] = 1;
  var t = new Date(), n = 0;
  if (!days[dkey(t)]) {
    t = addDays(t, -1);
    if (!days[dkey(t)]) return 0;
  }
  while (days[dkey(t)]) { n++; t = addDays(t, -1); }
  return n;
};
App.bestStreak = function () {
  var read = App.state.read, days = {};
  for (var k in read) if (read[k]) days[read[k].slice(0, 10)] = 1;
  var list = Object.keys(days).sort(), best = 0, run = 0, prev = null;
  list.forEach(function (d) {
    if (prev && diffDays(parseKey(prev), parseKey(d)) === 1) run++; else run = 1;
    prev = d; if (run > best) best = run;
  });
  return best;
};
App.booksDone = function () {
  var read = App.state.read, n = 0, doneList = [];
  App.data.books.forEach(function (b) {
    if (!b.ch) return;
    var all = true;
    for (var i = 1; i <= b.ch; i++) if (!read[App.chKey(b.id, i)]) { all = false; break; }
    if (all) { n++; doneList.push(b.id); }
  });
  App.doneBooks = doneList;
  return n;
};
App.history = function () {
  var read = App.state.read, map = {};
  for (var k in read) {
    var d = read[k] ? read[k].slice(0, 10) : null;
    if (!d) continue;
    (map[d] = map[d] || []).push(k);
  }
  return map;
};
App.position = function () {
  var read = App.state.read, best = null;
  for (var k in read) if (!best || read[k] > read[best]) best = k;
  return best;
};
App.nextChapter = function () {
  var order = App.ntOrder(), read = App.state.read;
  for (var i = 0; i < order.length; i++) if (!read[order[i]]) return order[i];
  return null;
};
App.daysRead = function () { return Object.keys(App.history()).length; };

/* ---------------- badges ---------------- */
App.BADGES = [
  { id: 'first', name: 'البداية', sub: 'أول إصحاح', icon: 'spark', test: function (s) { return App.readCount() >= 1; } },
  { id: 'ten', name: '١٠ إصحاحات', sub: 'كمّل', icon: 'book', test: function () { return App.readCount() >= 10; } },
  { id: 'fifty', name: '٥٠ إصحاح', sub: 'نص الطريق', icon: 'book', test: function () { return App.readCount() >= 50; } },
  { id: 'hundred', name: '١٠٠ إصحاح', sub: 'إنجاز كبير', icon: 'star', test: function () { return App.readCount() >= 100; } },
  { id: 'half', name: 'نص العهد', sub: '١٣٠ إصحاح', icon: 'star', test: function () { return App.readCount() >= 130; } },
  { id: 'allnt', name: 'العهد كامل', sub: '٢٦٠ إصحاح', icon: 'crown', test: function () { return App.readCount() >= 260; } },
  { id: 'gospel', name: 'إنجيل كامل', sub: 'إنجيل واحد للآخر', icon: 'book', test: function () { return ['MAT', 'MRK', 'LUK', 'JHN'].some(function (b) { return (App.doneBooks || []).indexOf(b) >= 0; }); } },
  { id: 'week', name: '٧ أيام ورا بعض', sub: 'سلسلة أسبوع', icon: 'fire', test: function () { return App.bestStreak() >= 7; } },
  { id: 'three', name: '٢١ يوم', sub: 'عادة اتكوّنت', icon: 'fire', test: function () { return App.bestStreak() >= 21; } },
  { id: 'fast', name: 'الصوم كله', sub: '٤٣ يوم متواصل', icon: 'crown', test: function () { return App.bestStreak() >= 43; } },
  { id: 'ontime', name: 'مظبوط', sub: '٧ أيام من غير تأخير', icon: 'check', test: function () { return App.planDelta() >= 0 && App.daysRead() >= 7; } },
  { id: 'catchup', name: 'لحّقت نفسي', sub: 'رجعت للخطة', icon: 'refresh', test: function (s) { return (s.stats.catchups || 0) >= 1; } },
  { id: 'note', name: 'كاتب', sub: 'أول ملاحظة', icon: 'note', test: function (s) { return (s.notes || []).length >= 1; } },
  { id: 'mark', name: 'علامة', sub: 'أول إشارة مرجعية', icon: 'bookmark', test: function (s) { return (s.bookmarks || []).length >= 1; } },
  { id: 'listen', name: 'سمّاع', sub: 'سمعت إصحاح', icon: 'play', test: function (s) { return (s.stats.listens || 0) >= 1; } }
];
App.checkBadges = function () {
  var s = App.state, fresh = [];
  App.booksDone();
  App.BADGES.forEach(function (b) {
    if (!s.badges[b.id] && b.test(s)) { s.badges[b.id] = new Date().toISOString(); fresh.push(b); }
  });
  if (fresh.length) { App.save(); fresh.forEach(function (b, i) { setTimeout(function () { App.toast('شارة جديدة: ' + b.name, 'gold'); }, 400 + i * 900); }); }
  return fresh;
};
App.badgeCount = function () { return Object.keys(App.state.badges || {}).length; };
})();

/* =============== shell: icons, toast, sheet, router =============== */
(function () {
'use strict';
var App = window.App, $ = App.$, $$ = App.$$;

var P = {
  home: '<path d="M3 10.2 12 3l9 7.2V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z"/>',
  plan: '<rect x="3" y="4.5" width="18" height="16.5" rx="3"/><path d="M8 3v3M16 3v3M3 9.5h18M8.5 14h2M13.5 14h2M8.5 17.5h2"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5Z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5A2.5 2.5 0 0 1 4 20.5Z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
  stats: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1Z"/>',
  star: '<path d="m12 2.6 2.6 6.1 6.6.6-5 4.3 1.5 6.5L12 16.8 6.3 20l1.5-6.5-5-4.3 6.6-.6Z"/>',
  crown: '<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5Z"/>',
  fire: '<path d="M12 22c4 0 7-2.7 7-6.4 0-3-1.9-5.3-3.6-7C13.7 6.8 12 4.6 12 2c-3 2-6 5.5-6 9.3C6 18.6 8.6 22 12 22Z"/><path d="M12 18.5c1.7 0 3-1.2 3-2.9 0-1.6-1.4-2.7-3-4.6-1.6 1.9-3 3-3 4.6 0 1.7 1.3 2.9 3 2.9Z"/>',
  check: '<path d="m4.5 12.5 5 5 10-11"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2.3 6.4"/><path d="M20 5v6h-6"/>',
  note: '<path d="M5 3.5h9l5 5V21H5Z"/><path d="M14 3.5v5h5M8.5 13h7M8.5 16.5h4"/>',
  bookmark: '<path d="M6 3.5h12v18l-6-4.4-6 4.4Z"/>',
  play: '<path d="M7 4.5v15l12-7.5Z"/>',
  pause: '<path d="M8 4.5v15M16 4.5v15"/>',
  share: '<path d="M12 16V4"/><path d="m7.5 8.5 4.5-4.5 4.5 4.5"/><path d="M5 14v5.5h14V14"/>',
  download: '<path d="M12 4v12"/><path d="m7.5 11.5 4.5 4.5 4.5-4.5"/><path d="M5 20h14"/>',
  upload: '<path d="M12 20V8"/><path d="m7.5 12.5 4.5-4.5 4.5 4.5"/><path d="M5 4h14"/>',
  install: '<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M11 18.5h2"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  chevron: '<path d="m14 6-6 6 6 6"/>',
  chevronL: '<path d="m10 6 6 6-6 6"/>',
  back: '<path d="M20 12H4"/><path d="m10 6-6 6 6 6"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',
  trash: '<path d="M4 7h16M9 7V4.5h6V7M6 7l1 13h10l1-13"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  bell: '<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2.5H4.5Z"/><path d="M10 19.5a2 2 0 0 0 4 0"/>',
  text: '<path d="M5 6.5h14M5 12h9M5 17.5h12"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>'
};
App.icon = function (n, cls) {
  return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[n] || '') + '</svg>';
};
App.iconFill = function (n, cls) {
  return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true">' + (P[n] || '') + '</svg>';
};

/* ---- toast ---- */
var toastT = null;
App.toast = function (msg, kind) {
  var t = $('#toast'); if (!t) return;
  t.textContent = String(msg).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
  t.className = 'toast show' + (kind ? ' ' + kind : '');
  clearTimeout(toastT);
  toastT = setTimeout(function () { t.className = 'toast'; }, 3200);
};

/* ---- sheet ---- */
App.sheet = function (html) {
  var w = $('#sheet'), b = $('#sheet-body');
  b.innerHTML = '<div class="sheet-grip"></div>' + html;
  App.localizeDigits(b);
  w.hidden = false;
  document.body.style.overflow = 'hidden';
  return b;
};
App.closeSheet = function () {
  var w = $('#sheet');
  if (w) { w.hidden = true; $('#sheet-body').innerHTML = ''; }
  document.body.style.overflow = '';
};
document.addEventListener('click', function (e) {
  if (e.target.closest('[data-close]')) App.closeSheet();
});

/* ---- share / files ---- */
App.download = function (name, blob) {
  var url = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = url; a.download = name; document.body.appendChild(a); a.click();
  setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1500);
};
App.shareCanvas = function (canvas, filename, text) {
  return new Promise(function (resolve) {
    if (!canvas.toBlob) { resolve(false); return; }
    canvas.toBlob(function (blob) {
      if (!blob) { resolve(false); return; }
      var file = null;
      try { file = new File([blob], filename, { type: 'image/png' }); } catch (e) {}
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], text: text || '' }).then(function () { resolve(true); })
          .catch(function () { App.download(filename, blob); resolve(true); });
      } else {
        App.download(filename, blob); resolve(true);
      }
    }, 'image/png');
  });
};
App.copy = function (text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).then(function () { App.toast('اتنسخ'); }).catch(function () { App.toast('مش قادر أنسخ — حدد النص وانسخه'); });
  }
  App.toast('مش قادر أنسخ — حدد النص وانسخه');
};

/* ---- chrome ---- */

/* one choke point: no Latin digit ever reaches the screen */
App.localizeDigits = function (root) {
  if (!root) return;
  var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n;
  while ((n = w.nextNode())) {
    if (n.nodeValue && /[0-9]/.test(n.nodeValue)) {
      var p = n.parentNode;
      if (p && (p.nodeName === 'SCRIPT' || p.nodeName === 'STYLE' || p.nodeName === 'INPUT' || p.nodeName === 'TEXTAREA')) continue;
      n.nodeValue = n.nodeValue.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
    }
  }
};
App.setTop = function (html) { var t = $('#topbar'); if (t) { t.innerHTML = html; App.localizeDigits(t); } };
App.setTab = function (route) {
  var tabs = [
    { r: 'home', href: '#/', label: 'الرئيسية', icon: 'star' },
    { r: 'plan', href: '#/plan', label: 'الخطة', icon: 'plan' },
    { r: 'bible', href: '#/bible', label: 'الكتاب', icon: 'book' },
    { r: 'search', href: '#/search', label: 'بحث', icon: 'search' },
    { r: 'stats', href: '#/stats', label: 'إحصائيات', icon: 'stats' }
  ];
  var el = $('#tabbar');
  el.innerHTML = tabs.map(function (t) {
    var cur = (t.r === route) ? ' aria-current="page"' : '';
    return '<a href="' + t.href + '"' + cur + '>' + App.icon(t.icon) + '<span>' + t.label + '</span></a>';
  }).join('');
};

/* ---- router ---- */
var ROUTES = {};
App.route = function (name, fn) { ROUTES[name] = fn; };
App.routes = ROUTES;
function parseHash() {
  var h = (location.hash || '#/').replace(/^#/, '');
  h = h.split('?')[0];
  var parts = h.split('/').filter(Boolean);
  return parts;
}
App.go = function (hash, replace) {
  if (replace) location.replace('#' + hash); else location.hash = hash;
};
var rendering = false;
function render() {
  var p = parseHash();
  var name = p[0] || 'home';
  var view = ROUTES[name] || ROUTES.home;
  var main = $('#view');
  if (rendering) return;
  rendering = true;
  try {
    var out = view(p.slice(1)) || {};
    main.innerHTML = out.html || '';
    App.localizeDigits(main);
    main.classList.remove('view-enter');
    void main.offsetWidth;
    main.classList.add('view-enter');
    if (out.after) out.after();
    App.setTab(name === 'read' || name === 'settings' || name === 'about' || name === 'notes' ? (out.tab || '') : name);
    if (out.top !== undefined) App.setTop(out.top);
    window.scrollTo(0, 0);
  } catch (err) {
    main.innerHTML = '<div class="empty" style="margin-top:40px">' + App.icon('close') + '<div>حصلت مشكلة في تحميل الصفحة.</div><button class="btn btn-soft btn-sm" style="margin-top:12px" data-act="reload">جرّب تاني</button></div>';
    if (window.console) console.error(err);
  }
  rendering = false;
}
App.render = render;
window.addEventListener('hashchange', render);

/* ---- delegated actions ---- */
App.actions = App.actions || {};
document.addEventListener('click', function (e) {
  var t = e.target.closest('[data-act]');
  if (!t) return;
  var name = t.getAttribute('data-act');
  var fn = App.actions[name];
  if (fn) { e.preventDefault(); fn(t, e); }
  else if (name === 'reload') location.reload();
});
App.actions.go = function (el) { App.go(el.getAttribute('data-href')); };
App.actions.back = function () { if (history.length > 1) history.back(); else App.go('/'); };
})();
