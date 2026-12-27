/* Phones get a small variant of a below-the-fold image first; this swaps in the sharper one
   after the page has loaded, so the big file never competes with the hero. No-ops everywhere else. */
(function () {
  function up() {
    var i = document.querySelector('img[data-up]');
    if (!i) return;
    if (window.innerWidth > 760) return;
    // on a slow or data-saving connection the small file is the whole point: keep it
    var c = navigator.connection || {};
    // no Network Information API (Safari, older browsers): keep the small file, we cannot tell
    if (!c.effectiveType) return;
    if (c.saveData) return;
    if (/^(slow-)?[23]g$/.test(c.effectiveType)) return;
    i.srcset = i.getAttribute('data-up');
    i.sizes = i.getAttribute('data-sz');
    i.removeAttribute('data-up');
  }
  if (document.readyState === 'complete') up();
  else window.addEventListener('load', up);
})();
