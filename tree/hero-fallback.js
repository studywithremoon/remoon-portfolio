/* Hero image safety net: some mobile browsers fail to decode the webp.
   Try once with a cache-buster, then fall back to the PNG copy. */
(function () {
  'use strict';
  var box = document.getElementById('tb');
  if (!box) return;
  var img = box.querySelector('img');
  if (!img) return;
  var src = box.querySelector('source');
  var tries = 0;

  function usePng() {
    try {
      if (src && src.parentNode) src.parentNode.removeChild(src);
      img.style.display = 'none';
      img.setAttribute('aria-hidden', 'true');
      box.classList.add('img-fallback');
    } catch (e) {}
  }

  function retry() {
    try {
      if (src) { src.setAttribute('srcset', '/2-hero.webp?r=' + Date.now()); }
      else { img.src = '/2-hero.webp?r=' + Date.now(); }
    } catch (e) { usePng(); }
  }

  function onErr() {
    if (tries === 0) { tries = 1; retry(); return; }
    usePng();
  }

  img.addEventListener('error', onErr);
  img.addEventListener('load', function () { if (!img.naturalWidth) onErr(); });
  if (img.complete && img.naturalWidth === 0) onErr();
})();

/* Load webfonts after first paint (CSP-safe: no inline handler). */
(function () {
  'use strict';
  function flip() {
    try {
      var l = document.getElementById('fontsCss');
      if (l) l.media = 'all';
    } catch (e) {}
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', flip);
  } else { flip(); }
})();
