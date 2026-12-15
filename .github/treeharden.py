#!/usr/bin/env python3
"""Re-apply the site hardening to tree/index.html after the sync overwrites it.

The sync copies the tree app from giftree.pages.dev, which has none of the
site-wide tags, so every run would drop them. This runs after treefix.py and
only adds what is missing, so it is safe to run repeatedly.

The frame-buster is inline and the page's CSP lists its sha256, because the
tree CSP has no 'unsafe-inline': an inline script without the hash never runs.
"""
import base64
import hashlib
import pathlib
import re

PAGE = pathlib.Path("tree/index.html")
CODE = ("if(window.top!==window.self){try{window.top.location=window.self.location}"
        "catch(e){document.documentElement.style.display='none'}}")
SCRIPT = "<script>%s</script>" % CODE
HASH = "'sha256-%s'" % base64.b64encode(hashlib.sha256(CODE.encode()).digest()).decode()
META = ('<meta name="author" content="Remoon Esam">'
        '<meta name="copyright" content="\u00a9 2026 Remoon Esam">')
CANONICAL = '<link rel="canonical" href="https://remoon.is-a.dev/tree/">'
# GitHub Pages cannot send response headers, so Referrer-Policy has to go in as a meta tag.
REFERRER = '<meta name="referrer" content="strict-origin-when-cross-origin">'


def main() -> int:
    if not PAGE.exists():
        print("tree/index.html not found, nothing to do")
        return 0
    html = PAGE.read_text(encoding="utf-8")
    original = html

    html = html.replace('<script src="/fb.js"></script>', "")

    csp = re.search(r'(<meta http-equiv="Content-Security-Policy" content="[^"]*?script-src )([^;"]*)', html)
    if csp and HASH not in html:
        html = html[:csp.end(2)] + " " + HASH + html[csp.end(2):]

    if SCRIPT not in html:
        body = re.search(r"<body[^>]*>", html, re.I)
        if body:
            html = html[:body.end()] + SCRIPT + html[body.end():]

    extra = ""
    if 'name="author"' not in html:
        extra += META
    if 'rel="canonical"' not in html:
        extra += CANONICAL
    if 'name="referrer"' not in html:
        extra += REFERRER
    if extra:
        head_end = re.search(r"</head\s*>", html, re.I)
        if head_end:
            html = html[:head_end.start()] + extra + html[head_end.start():]
        else:
            anchor = re.search(r"<html[^>]*>", html, re.I)
            if anchor:
                html = html[:anchor.end()] + extra + html[anchor.end():]

    # the hero image ships with no intrinsic size, so the page shifts while it
    # loads (CLS). Set the box the layout actually uses; skip tags that have it.
    def _hero_size(m):
        tag = m.group(0)
        if "2-hero.webp" not in tag or "width=" in tag:
            return tag
        return tag[:4] + ' width="340" height="453"' + tag[4:]

    # the site-wide content protection layer (protect.js / protect.css and the
    # footer credit) must survive every sync, since the sync overwrites the page.
    # the tree page is a full-height app, so printing needs the layout released
    # and the footer recoloured, otherwise the credit is clipped or white.
    if 'id="rxprint"' not in html:
        html = html.replace("</head>", '<style id="rxprint">@media print{html,body{height:auto!important;overflow:visible!important;background:#fff!important}.app{height:auto!important;min-height:0!important;overflow:visible!important}.ft{color:#333!important;opacity:1!important}.rx-credit{color:#333!important;opacity:1!important}}</style>' + "</head>", 1)

    if "/protect.css" not in html:
        html = html.replace("</head>", '<link rel="stylesheet" href="/protect.css?v=3">\n</head>', 1)
    if "/protect.js" not in html:
        html = html.replace("</body>", '<script src="/protect.js?v=1" defer></script>\n</body>', 1)
    if "rx-credit" not in html:
        credit = ('<p class="rx-credit" dir="rtl">\u062a\u0635\u0645\u064a\u0645 \u0648\u062a\u0637\u0648\u064a\u0631: '
                  '<a href="https://remoon.is-a.dev/remoon-esam/" target="_blank" rel="noopener">\u0631\u064a\u0645\u0648\u0646 \u0639\u0635\u0627\u0645</a></p>')
        i = html.rfind("</footer>")
        if i > 0:
            html = html[:i] + credit + "\n" + html[i:]
        elif "</body>" in html:
            i = html.rfind("</body>")
            html = html[:i] + credit + "\n" + html[i:]

    html = re.sub(r"<img\b[^>]*>", _hero_size, html, flags=re.I)

    if html == original:
        print("tree/index.html already hardened")
    else:
        PAGE.write_text(html, encoding="utf-8")
        print("tree/index.html hardened")
    # the version check must read the mirror's own ver.txt: the app calls the
    # giftree origin for it, and the mirror keeps a copy of the same file.
    app = pathlib.Path("tree/app.js")
    if app.exists():
        a = app.read_text(encoding="utf-8")
        b = a.replace("https://giftree.pages.dev/ver.txt", "/tree/ver.txt")
        if b != a:
            app.write_text(b, encoding="utf-8")
            print("tree/app.js: version check reads /tree/ver.txt")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
