/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam — Egypt. All rights reserved. · Original work: https://remoon.is-a.dev/ */
/* حماية من الـclickjacking: لو الصفحة اتحطت جوه iframe، بنطلع بره أو بنخفي المحتوى.
   ملف خارجي (مش inline) عشان الـCSP بتاعت رفيق مسموح فيها 'self' بس. */
(function () {
  'use strict';
  var framed = false;
  try { framed = window.top !== window.self; } catch (e) { framed = true; }
  if (!framed) return;
  try { window.top.location.href = window.self.location.href; } catch (e) {}
  try {
    var s = document.createElement('style');
    s.textContent = 'html{display:none!important}';
    (document.head || document.documentElement).appendChild(s);
  } catch (e) {
    try { document.documentElement.style.display = 'none'; } catch (e2) {}
  }
  try { if (window.stop) window.stop(); } catch (e) {}
})();
