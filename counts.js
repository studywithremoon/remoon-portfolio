/* © 2026 Remoon Esam. All rights reserved. */
/* المصدر الوحيد لأرقام المشاريع. لو رقم اتغيّر، بيتغيّر هنا وبس وكل الصفحات بتقراه. */
(function () {
  var C = { apps: 8, sites: 24, demos: 13 };
  C.projects = C.apps + C.sites + C.demos;
  function paint() {
    var els = document.querySelectorAll('[data-count]');
    for (var i = 0; i < els.length; i++) {
      var k = els[i].getAttribute('data-count');
      if (C[k] != null) els[i].textContent = C[k];
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', paint);
  else paint();
  window.REM_COUNTS = C;
})();
