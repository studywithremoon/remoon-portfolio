
document.addEventListener('DOMContentLoaded', function () {
  if (!window.siteContent) return;
  window.siteContent.ready.then(function (c) {
    var home = (c && c.home) || {};
    if (home.title) { var n = document.querySelector('.name .ln'); if (n && n.textContent.trim() !== home.title) n.textContent = home.title; }
    if (home.description) { var m = document.querySelector('meta[name="description"]'); if (m) m.setAttribute('content', home.description); }
  }).catch(function () {});
});
