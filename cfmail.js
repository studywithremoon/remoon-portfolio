/* نسخة الفورم على الإيميل — نسخة احتياطية صامتة: بتتبعت في الخلفية ومبتقولش للزائر حاجة */
(function () {
  var f = document.getElementById('cf');
  if (!f) return;
  var EP = 'https://remoon-contact.khedma-app.workers.dev/contact';
  function v(id) { var el = document.getElementById(id); return el ? String(el.value || '').trim() : ''; }
  f.addEventListener('submit', function () {
    var name = v('cf-name'), biz = v('cf-biz'), need = v('cf-need'), wa = v('cf-wa');
    if (name.length < 2 || !biz || need.length < 10 || wa.replace(/[^0-9]/g, '').length < 8) return;
    var body = { name: name, biz: biz, need: need, wa: wa, budget: v('cf-budget'), link: v('cf-link'), hp: '' };
    try {
      var c = new AbortController();
      var t = setTimeout(function () { c.abort(); }, 4000);
      fetch(EP, { method: 'POST', mode: 'cors', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body), signal: c.signal })
        .then(function (r) { clearTimeout(t); return r.ok ? r.json() : null; })
        .catch(function () {});
    } catch (e) {}
  }, false);
})();
