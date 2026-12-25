/* © 2026 Remoon Esam. All rights reserved. */
/* redirect stub helper: <script src="/go.js" data-to="/path/"></script> */
(function () {
  var s = document.currentScript;
  var to = s && s.getAttribute('data-to');
  if (to) location.replace(to + location.search + location.hash);
})();
