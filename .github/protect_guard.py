#!/usr/bin/env python3
"""Keep the content-protection layer on every page and the six headers on every deploy.

Two modes:
  check DIR   verify only; exit 1 listing what is missing (used by CI on every push)
  inject DIR  add whatever is missing, then verify; exit 1 if a page still lacks it

The layer is: /protect.js, /protect.css, the credit line in the footer, and the
author/copyright meta tags. A deploy without them is refused.
"""
import sys
import pathlib
import re
import shutil

REQUIRED_HEADERS = [
    'strict-transport-security',
    'content-security-policy',
    'x-frame-options',
    'permissions-policy',
    'referrer-policy',
    'x-content-type-options',
]

# Files that are not visitor pages and must not carry the layer.
SKIP = {
    'googleea67f51fa790f5cd.html',  # Google Search Console verification stub
}

CREDIT_AR = ('<p class="rx-credit" dir="rtl">\u062a\u0635\u0645\u064a\u0645 \u0648\u062a\u0637\u0648\u064a\u0631: '
             '<a href="https://remoon.is-a.dev/remoon-esam/" target="_blank" rel="noopener">'
             '\u0631\u064a\u0645\u0648\u0646 \u0639\u0635\u0627\u0645</a></p>')
CREDIT_EN = ('<p class="rx-credit" dir="ltr">Designed &amp; built by '
             '<a href="https://remoon.is-a.dev/remoon-esam/" target="_blank" rel="noopener">Remoon Esam</a></p>')

CSS_TAG = '<link rel="stylesheet" href="/protect.css?v=3">'
JS_TAG = '<script src="/protect.js?v=1" defer></script>'


def pages_of(root):
    return [p for p in root.rglob('*.html')
            if '.git' not in p.parts and p.name not in SKIP]


# Pages where the owner decided the extra credit line goes: the single English copyright
# line is the ownership mark there (23 Dec 2026, /offer/ + /cv/ in both languages).
NO_CREDIT = {
    'offer/index.html',
    'en/offer/index.html',
    'cv/index.html',
    'en/cv/index.html',
}


def missing_on(page):
    text = page.read_text(encoding='utf-8', errors='surrogateescape')
    lack = []
    if '/protect.js' not in text:
        lack.append('protect.js')
    if '/protect.css' not in text:
        lack.append('protect.css')
    rel = page.as_posix()
    rel = rel.split('/repo5/', 1)[1] if '/repo5/' in rel else rel
    if 'rx-credit' not in text and rel not in NO_CREDIT:
        lack.append('credit line')
    if rel in NO_CREDIT and '© 2026 Remoon Esam. All rights reserved.' not in text:
        lack.append('copyright line')
    if 'name="copyright"' not in text:
        lack.append('copyright meta')
    return lack


def headers_problems(root):
    h = root / '_headers'
    if not h.exists():
        return ['_headers file is missing']
    text = h.read_text(encoding='utf-8', errors='ignore').lower()
    return ['_headers is missing %s' % name for name in REQUIRED_HEADERS if name not in text]


def inject(root, assets):
    for name in ('protect.js', 'protect.css'):
        if not (root / name).exists():
            src = assets / name
            if not src.exists():
                return ['cannot find %s to copy' % name]
            shutil.copy2(src, root / name)
    for page in pages_of(root):
        text = page.read_text(encoding='utf-8', errors='surrogateescape')
        original = text
        if '/protect.css' not in text and '</head>' in text:
            text = text.replace('</head>', CSS_TAG + '\n</head>', 1)
        if '/protect.js' not in text and '</body>' in text:
            text = text.replace('</body>', JS_TAG + '\n</body>', 1)
        if 'rx-credit' not in text:
            head = text[:2000]
            line = CREDIT_AR if ('dir="rtl"' in head or 'lang="ar"' in head) else CREDIT_EN
            if '</footer>' in text:
                i = text.rfind('</footer>')
            elif '</body>' in text:
                i = text.rfind('</body>')
            else:
                i = -1
            if i > 0:
                text = text[:i] + line + '\n' + text[i:]
        if 'name="copyright"' not in text:
            m = re.search(r'<head[^>]*>', text)
            if m:
                ins = '' if 'name="author"' in text else '<meta name="author" content="Remoon Esam">'
                ins += '<meta name="copyright" content="\u00a9 2026 Remoon Esam. All rights reserved.">'
                text = text[:m.end()] + ins + text[m.end():]
        if text != original:
            page.write_text(text, encoding='utf-8', errors='surrogateescape')
    return []


def live_check(url):
    """Check the headers the server really sends, not the file we wrote."""
    import urllib.request, urllib.error
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (compat; header-check)'})
        with urllib.request.urlopen(req, timeout=20) as r:
            got = {k.lower(): v for k, v in r.headers.items()}
    except Exception as e:
        print('LIVE HEADER CHECK FAILED: %s' % e)
        return 1
    missing = [n for n in REQUIRED_HEADERS if n not in got]
    meta = 'server header absent'
    try:
        body = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'}), timeout=20).read(200000).decode('utf-8', 'ignore')
        meta = 'meta CSP present' if 'http-equiv="Content-Security-Policy"' in body else 'no meta CSP'
    except Exception:
        pass
    print('live headers for %s: %d/%d present%s' % (url, len(REQUIRED_HEADERS) - len(missing), len(REQUIRED_HEADERS), '' if not missing else ' - missing ' + ', '.join(missing)))
    print('fallback in page: %s' % meta)
    return 0 if not missing else 2


def main(argv):
    mode = argv[1] if len(argv) > 1 else 'check'
    root = pathlib.Path(argv[2] if len(argv) > 2 else '.')
    assets = pathlib.Path(argv[3]) if len(argv) > 3 else pathlib.Path(__file__).resolve().parent.parent
    problems = []
    if mode == 'live':
        return live_check(argv[2] if len(argv) > 2 else root.as_uri() if isinstance(root, pathlib.Path) else str(root))
    if mode == 'inject':
        problems += inject(root, assets)
    problems += headers_problems(root)
    for page in pages_of(root):
        lack = missing_on(page)
        if lack:
            problems.append('%s lacks %s' % (page, ', '.join(lack)))
    if problems:
        print('PROTECTION CHECK FAILED')
        for p in problems[:20]:
            print('  -', p)
        return 1
    print('protection ok: %d pages, _headers file complete (FILE ONLY - a host that ignores _headers, such as GitHub Pages, still sends none of them; run "live <url>" to check what the server really sends)' % len(pages_of(root)))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv))
