/* REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam. All rights reserved. · Original work: https://remoon.is-a.dev/ */
(function () {
  try {
    if (window.top !== window.self) return;
    if (location.hostname !== 'remoon.is-a.dev') return;
    if (/^\/tree(\/|$)/.test(location.pathname)) return;
    if (document.getElementById('igfoot')) return;
    if (document.querySelector('a[href*="instagram.com/remoon_esam"]')) return;

    var IG = 'https://www.instagram.com/remoon_esam';
    var SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" '
      + 'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
      + '<rect x="2.5" y="2.5" width="19" height="19" rx="5.5"></rect>'
      + '<circle cx="12" cy="12" r="4.2"></circle>'
      + '<circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"></circle></svg>';

    function css() {
      if (document.getElementById('igfootcss')) return;
      var st = document.createElement('style');
      st.id = 'igfootcss';
      st.textContent =
        '#igfoot{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;'
        + 'border-radius:999px;color:#e6cd86;background:rgba(230,205,134,.08);border:1px solid rgba(230,205,134,.38);'
        + 'text-decoration:none;transition:background .25s ease,border-color .25s ease}'
        + '#igfoot svg{width:17px;height:17px}'
        + '#igfoot:hover,#igfoot:focus-visible{background:rgba(230,205,134,.16);border-color:rgba(230,205,134,.7)}'
        + '@media (max-width:640px){#igfoot{width:44px;height:44px}#igfoot svg{width:21px;height:21px}}'
        + '@media (pointer:coarse){#igfoot{min-width:44px;min-height:44px}}';
      (document.head || document.documentElement).appendChild(st);
    }

    function build() {
      var a = document.createElement('a');
      a.id = 'igfoot';
      a.href = IG;
      a.target = '_blank';
      a.rel = 'noopener me';
      a.setAttribute('aria-label', 'Instagram: remoon_esam');
      a.setAttribute('title', 'Instagram');
      a.innerHTML = SVG;
      return a;
    }

    function place() {
      if (document.getElementById('igfoot')) return;
      css();
      var a = build();
      var host = document.querySelector('footer')
        || document.querySelector('.f')
        || document.querySelector('.foot')
        || document.querySelector('[class*="footer"]');
      if (!host) {
        var main = document.querySelector('main') || document.body;
        var wrap = document.createElement('div');
        wrap.style.cssText = 'max-width:1180px;margin:0 auto;padding:0 20px 26px;box-sizing:border-box';
        wrap.appendChild(a);
        main.appendChild(wrap);
        return;
      }
      var boxes = host.querySelectorAll('.wrap,.inner,.container');
      var box = boxes.length ? boxes[boxes.length - 1] : host;
      var al = 'flex-start';
      try { if ((getComputedStyle(box).textAlign || '').indexOf('center') === 0) al = 'center'; } catch (e) {}
      var row = document.createElement('div');
      row.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;justify-content:' + al + ';'
        + 'width:100%;max-width:100%;box-sizing:border-box;margin-top:18px;padding-bottom:6px;line-height:1';
      row.appendChild(a);
      box.appendChild(row);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', place);
    else place();
  } catch (e) {}
})();
