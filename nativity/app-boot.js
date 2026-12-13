/* كلمة — boot */
(function () {
'use strict';
var App = window.App, $ = App.$, esc = App.esc;

App.applyTheme = function () {
  var t = App.state.settings.theme;
  if (t === 'auto') t = (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', t);
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', t === 'light' ? '#f6f2e9' : '#080c18');
  document.documentElement.style.setProperty('--fs', App.state.settings.fs || 1);
};

/* install prompt */
var deferred = null;
window.addEventListener('beforeinstallprompt', function (e) {
  e.preventDefault(); deferred = e; App.canInstall = true;
});
window.addEventListener('appinstalled', function () {
  App.state.settings.installDismissed = true; App.save(); App.render(); App.toast('اتثبّت — دوّر على أيقونة «نجمة الميلاد»');
});
App.actions.install = function () {
  if (deferred) {
    deferred.prompt();
    deferred.userChoice.then(function (c) {
      if (c && c.outcome === 'accepted') { App.state.settings.installDismissed = true; App.save(); }
      deferred = null; App.render();
    });
    return;
  }
  var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  App.sheet('<h3>ثبّت «نجمة الميلاد» على الشاشة</h3><p class="hint">' +
    (isIOS
      ? 'من سفاري: دوس زرار المشاركة (المربع اللي فوقه سهم) → «إضافة إلى الشاشة الرئيسية» → إضافة.'
      : 'من كروم: دوس النقط التلاتة (⋮) فوق → «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».') +
    '</p><div class="sheet-actions"><button class="btn btn-primary btn-block" data-close="1">تمام</button></div>' +
    '<p class="hint" style="margin-top:12px">بعد التثبيت بيفتح من غير شريط المتصفح، وبيشتغل من غير نت.</p>');
};

/* welcome / first run */
function welcome() {
  var s = App.fastStart();
  var end = App.fastEnd(App.dkey(s));
  var daysLeft = App.diffDays(new Date(), end) + 1;
  App.sheet('<h3>أهلاً بيك في «نجمة الميلاد»</h3>' +
    '<p class="hint">خطة صوم الميلاد: العهد الجديد كله، ٢٦٠ إصحاح. الصوم بدأ ' + App.fmtDate(App.dkey(s)) + ' وخلص ' + App.fmtDate(App.dkey(end)) + '. تحب تبدأ إزاي؟</p>' +
    '<div class="sheet-actions">' +
    '<button class="row" data-act="startNow"><div class="num">' + App.icon('play') + '</div><div class="grow"><div class="t">ابدأ من دلوقتي</div><div class="s">وامشي على وقتك — الخطة بتوزّع نفسها على الأيام الباقية</div></div></button>' +
    '<button class="row" data-act="startFast"><div class="num">' + App.icon('plan') + '</div><div class="grow"><div class="t">من أول الصوم (' + App.fmtDate(App.dkey(s)) + ')</div><div class="s">الخطة الأصلية ٤٣ يوم — هتشوف إنت فين وتلحق نفسك</div></div></button>' +
    '<button class="row" data-act="customStart"><div class="num">' + App.icon('plan') + '</div><div class="grow"><div class="t">تاريخ تاني</div><div class="s">اختار اليوم اللي تحب تبدأ منه</div></div></button>' +
    '</div>' +
    '<p class="hint" style="margin-top:12px">كل حاجة بتتحفظ على جهازك، ومفيش حساب ولا نت مطلوب بعد أول فتح.</p>');
}
App.actions.startNow = function () {
  App.createPlan(App.todayKey(), 'custom');
  App.closeSheet(); App.toast('يلا نبدأ'); App.render();
};
App.actions.startFast = function () {
  App.createPlan(App.dkey(App.fastStart()), 'fast');
  App.closeSheet(); App.toast('الخطة من أول الصوم — إنت في اليوم ' + (App.dayIndex(App.todayKey()) + 1)); App.render();
};

/* service worker */
function registerSW() {
  if (!('serviceWorker' in navigator)) return;
  navigator.serviceWorker.register('./sw.js').then(function (reg) {
    if (reg.periodicSync && 'periodicSync' in reg) {
      reg.periodicSync.register('kalima-daily', { minInterval: 60 * 60 * 1000 }).catch(function () {});
    }
  }).catch(function () {});
}

/* boot */
var firstRun = false;
try { firstRun = !localStorage.getItem('kalima.v1'); } catch (e) { firstRun = true; }

App.load();
App.applyTheme();
App.ensurePlan();
if (!App.state.plan.joined) { App.state.plan.joined = App.todayKey(); App.save(); }

var bootEl = $('#boot');
function hideBoot() {
  if (!bootEl) return;
  bootEl.classList.add('gone');
  setTimeout(function () { if (bootEl.parentNode) bootEl.parentNode.removeChild(bootEl); }, 450);
}

App.loadMeta().then(function () {
  App.ensurePlan();
  App.render();
  hideBoot();
  App.scheduleReminder();
  registerSW();
  /* the scripture text is big: fetch it after the first paint */
  App.loadNT().then(function () {
    App.checkBadges();
    var h = location.hash;
    if (!h || h === '#/' || h.indexOf('#/read') === 0 || h.indexOf('#/search') === 0) App.render();
  });
  var idle = window.requestIdleCallback || function (fn) { return setTimeout(fn, 4000); };
  idle(function () { App.loadOT().then(function () { var h2 = location.hash; if (!h2 || h2 === '#/' || h2.indexOf('/bible') === 0 || h2.indexOf('/search') === 0 || h2.indexOf('/read') === 0) App.render(); }); });
}).catch(function (err) {
  hideBoot();
  $('#view').innerHTML = '<div class="empty" style="margin-top:50px">' + App.icon('close') +
    '<div>مش قادر أحمّل نص الكتاب المقدس.</div>' +
    '<div style="margin-top:4px">اتأكد من الاتصال وجرّب تاني — بعد أول تحميل هيفضل شغال من غير نت.</div>' +
    '<button class="btn btn-primary btn-sm" style="margin-top:16px" data-act="reload">جرّب تاني</button></div>';
  if (window.console) console.error(err);
});

/* re-render on returning to the app / day change */
var lastDay = App.todayKey();
document.addEventListener('visibilitychange', function () {
  if (document.visibilityState !== 'visible') return;
  if (App.todayKey() !== lastDay) { lastDay = App.todayKey(); App.render(); }
  App.scheduleReminder();
});
window.addEventListener('focus', function () {
  if (App.todayKey() !== lastDay) { lastDay = App.todayKey(); App.render(); }
});
if (window.matchMedia) {
  var mq = window.matchMedia('(prefers-color-scheme: light)');
  if (mq.addEventListener) mq.addEventListener('change', function () { if (App.state.settings.theme === 'auto') App.applyTheme(); });
}
})();

/* count real visits on his own domain only (the preview build stays silent) */
if (/(^|\.)remoon\.is-a\.dev$/.test(location.hostname)) {
  var rc = document.createElement('script');
  rc.src = '/counter.js?v=5';
  rc.defer = true;
  document.head.appendChild(rc);
  var vs = document.createElement('script');
  vs.src = '/visits.js?v=9';
  vs.defer = true;
  document.head.appendChild(vs);
}

/* keep content clear of the real tab bar on a real device (dynamic chrome, system nav bar) */
(function () {
  var root = document.documentElement;
  function syncTabBar() {
    var t = document.getElementById('tabbar');
    if (!t) return;
    var h = Math.round(t.getBoundingClientRect().height);
    if (h > 0) root.style.setProperty('--tab-total', h + 'px');
  }
  window.addEventListener('resize', syncTabBar);
  window.addEventListener('orientationchange', function () { setTimeout(syncTabBar, 120); });
  if (window.visualViewport) window.visualViewport.addEventListener('resize', syncTabBar);
  document.addEventListener('visibilitychange', syncTabBar);
  if (window.ResizeObserver) {
    var t = document.getElementById('tabbar');
    if (t) new ResizeObserver(syncTabBar).observe(t);
  }
  setTimeout(syncTabBar, 60);
  setTimeout(syncTabBar, 600);
})();

/* the visitor number appears only when a real figure arrives, whichever filler runs */
(function () {
  function watch() {
    var n = document.getElementById('pvnum');
    if (!n) return;
    var p = n.closest('p.visits');
    if (!p) return;
    function sync() {
      var t = (n.textContent || '').trim();
      if (/\d/.test(t)) p.removeAttribute('hidden'); else p.setAttribute('hidden', '');
    }
    sync();
    if (window.MutationObserver) new MutationObserver(sync).observe(n, { childList: true, characterData: true, subtree: true });
    var tries = 0;
    var t = setInterval(function () { sync(); if (/\d/.test(n.textContent || '') || ++tries > 20) clearInterval(t); }, 500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); else watch();
  setTimeout(watch, 1500);
})();
