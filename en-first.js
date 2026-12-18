/* © 2026 Remoon Esam. All rights reserved. */
/* /portfolio/ opens in English for everyone. A manual Arabic pick (the pill, or ?lang=ar)
   always wins, and crawlers still get the Arabic page so nothing is hidden from search. */
(function () {
  try {
    var q = location.search || '';
    var manual = null;
    var m = q.match(/[?&]lang=(ar|en)/i);
    if (m) manual = m[1].toLowerCase();
    if (!manual) { try { manual = localStorage.getItem('remoon_lang'); } catch (e) {} }
    if (manual === 'ar') return;
    var ua = navigator.userAgent || '';
    if (/bot|crawl|spider|slurp|bingpreview|google-inspectiontool|lighthouse|headless|facebookexternalhit|whatsapp|telegrambot/i.test(ua)) return;
    var p = location.pathname;
    if (p === '/portfolio/' || p === '/portfolio/index.html') {
      try { sessionStorage.setItem('enfirst-phase', document.body ? 'body-parsed' : 'head-before-body'); } catch (e) {}
      location.replace('/en/portfolio/' + q + (location.hash || ''));
    }
  } catch (e) {}
})();
