/* نجمة الميلاد — web push (real notifications that arrive with the app closed) */
(function () {
'use strict';
var App = window.App;

var API = 'https://kalima-push.khedma-app.workers.dev';
var VAPID = 'BEEazouhK8KtnJYMOQU7j-DcDbbByzhD-8et1ET0vM0RTlIAqePVkkp_HvL-NIqdcpiItgbBvg_KD3MaGrFmBSA';

function b64uToBuf(s) {
  var pad = '='.repeat((4 - s.length % 4) % 4);
  var raw = atob((s + pad).replace(/-/g, '+').replace(/_/g, '/'));
  var out = new Uint8Array(raw.length);
  for (var i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}
function tz() {
  try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Africa/Cairo'; } catch (e) { return 'Africa/Cairo'; }
}
function post(path, body) {
  return fetch(API + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  }).then(function (r) { return r.json(); });
}

App.pushSupported = function () {
  return ('serviceWorker' in navigator) && ('PushManager' in window) && ('Notification' in window);
};
App.pushOn = function () { return !!App.state.settings.pushId; };

App.pushSubscribe = function () {
  var s = App.state.settings;
  if (!App.pushSupported()) return Promise.resolve({ error: 'unsupported' });
  return App.askNotify().then(function (ok) {
    if (!ok) return { error: 'permission' };
    return navigator.serviceWorker.ready;
  }).then(function (reg) {
    if (!reg || !reg.pushManager) return { error: 'unsupported' };
    return reg.pushManager.getSubscription().then(function (existing) {
      if (existing) return existing;
      return reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64uToBuf(VAPID) });
    });
  }).then(function (sub) {
    if (!sub || !sub.toJSON) return { error: 'nosub' };
    var j = sub.toJSON();
    return post('/sub', {
      subscription: { endpoint: j.endpoint, keys: j.keys },
      tz: tz(),
      reminderOn: true,
      reminderAt: s.reminderAt || '19:00',
      verseOn: s.verseOn !== false,
      verseAt: s.verseAt || '09:00',
      left: App.todayPortionLeft(),
      done: App.readCount()
    });
  }).then(function (d) {
    if (d && d.id) {
      s.pushId = d.id; s.reminderOn = true; s.pushPromptDone = true;
      App.save();
      return { ok: true, id: d.id };
    }
    return d || { error: 'server' };
  }).catch(function (e) { return { error: String((e && e.message) || e) }; });
};

App.pushSync = function () {
  var s = App.state.settings;
  if (!s.pushId) return;
  post('/prefs', {
    id: s.pushId,
    reminderOn: !!s.reminderOn,
    reminderAt: s.reminderAt || '19:00',
    verseOn: s.verseOn !== false,
    verseAt: s.verseAt || '09:00',
    left: App.todayPortionLeft(),
    done: App.readCount(),
    tz: tz()
  }).catch(function () {});
};

App.pushOff = function () {
  var s = App.state.settings;
  var id = s.pushId;
  s.pushId = ''; s.reminderOn = false; App.save();
  if (navigator.serviceWorker && navigator.serviceWorker.ready) {
    navigator.serviceWorker.ready.then(function (reg) {
      return reg.pushManager.getSubscription();
    }).then(function (sub) { if (sub) return sub.unsubscribe(); }).catch(function () {});
  }
  if (id) post('/unsub', { id: id }).catch(function () {});
  return Promise.resolve({ ok: true });
};

App.pushTest = function () {
  var s = App.state.settings;
  if (!s.pushId) return Promise.resolve({ error: 'off' });
  return post('/test', { id: s.pushId }).then(function (d) {
    return d && d.ok ? { ok: true, status: (d.result || {}).status } : { error: 'send', detail: d };
  }).catch(function (e) { return { error: String((e && e.message) || e) }; });
};

/* settings actions */
App.actions.togglePush = function () {
  var s = App.state.settings;
  if (App.pushOn()) {
    App.pushOff().then(function () { App.toast('الإشعارات اتقفلت'); App.render(); });
    return;
  }
  App.toast('بنجهّز الإشعارات…');
  App.pushSubscribe().then(function (r) {
    if (r && r.ok) { App.toast('الإشعارات شغالة — هتوصلك حتى والتطبيق مقفول'); App.render(); }
    else if (r && r.error === 'permission') { App.toast('لازم تسمح بالإشعارات من إعدادات المتصفح'); App.render(); }
    else { App.toast('مقدرناش نفعّل الإشعارات دلوقتي'); App.render(); }
  });
};
App.actions.pushSetupTest = function () {
  App.toast('بنطلب الإذن من المتصفح…');
  App.pushSubscribe().then(function (r) {
    if (r && r.ok) {
      App.render();
      return App.pushTest().then(function (t) {
        if (t && t.ok) App.toast('الإشعارات شغالة — بعتنا تجربة، اقفل التطبيق واستنى الإشعار');
        else App.toast('الإشعارات اتسجلت — بس التجربة مش راضية تتبعت دلوقتي');
      });
    }
    if (r && r.error === 'permission') App.toast('الإشعارات مقفولة — افتح إعدادات الموقع في المتصفح وفعّل الإشعارات');
    else App.toast('مقدرناش نفعّل الإشعارات على المتصفح ده');
  });
};
App.actions.pushTest = function () {
  App.pushTest().then(function (r) {
    if (r && r.ok) App.toast('اتبعت — استنى الإشعار');
    else App.toast('الإشعار مش راضي يتبعت دلوقتي');
  });
};
App.actions.pushLater = function () {
  App.state.settings.pushPromptDone = true; App.save(); App.render();
};
App.actions.toggleVerseNotif = function () {
  var s = App.state.settings;
  s.verseOn = !(s.verseOn !== false);
  App.save(); App.pushSync(); App.render();
};
App.actions.setVerseTime = function (el) {
  var v = el.value || '09:00';
  App.state.settings.verseAt = v; App.save(); App.pushSync(); App.render();
};
})();
