import re, sys, pathlib, datetime
OUT = pathlib.Path('tree')
idx = (OUT / 'index.html').read_text(encoding='utf-8')
if 'شجرة الأمنيات' not in idx: sys.exit('index.html does not look like the tree app')
if (OUT / 'app.js').stat().st_size < 50000: sys.exit('app.js too small')
m = re.search(r'v=(\d{8}[A-Za-z]?)', idx)
ver = m.group(1) if m else datetime.datetime.utcnow().strftime('%Y%m%d%H')
idx = re.sub(r'(src|href)="/(app\.js|i18n\.js|sb\.js|config\.js|vc\.js|2-hero\.webp|favicon\.png|f/|o/)',
             r'\1="/tree/\2', idx)
idx = idx.replace('https://giftree.pages.dev/', 'https://remoon.is-a.dev/tree/')
idx = re.sub(r'<meta property="og:image" content="[^"]*">', '', idx)
badge = '<meta name="version" content="%s">' % ver
idx = idx.replace('</head>', badge + '</head>', 1)
(OUT / 'index.html').write_text(idx, encoding='utf-8')
# let the copy run on our own domain: the app refuses to start anywhere but giftree
ajs = (OUT / 'app.js').read_text(encoding='utf-8')
old = '^(giftree\\.pages\\.dev|localhost'
if old in ajs:
    ajs = ajs.replace(old, '^(remoon\\.is-a\\.dev|giftree\\.pages\\.dev|localhost', 1)
    (OUT / 'app.js').write_text(ajs, encoding='utf-8')
    print('host guard patched')
else:
    print('WARN host guard pattern not found')
# assets live at the site root upstream; under /tree/ they must stay inside the tree folder
before = ajs
ajs = ajs.replace('"/o/', '"/tree/o/').replace("'/o/", "'/tree/o/")
ajs = ajs.replace("'/2-hero.webp'", "'/tree/2-hero.webp'")
ajs = ajs.replace('"/2-hero.webp"', '"/tree/2-hero.webp"')
if ajs != before:
    (OUT / 'app.js').write_text(ajs, encoding='utf-8')
    print('asset paths prefixed with /tree/')
else:
    print('WARN asset path rewrite found nothing')

import subprocess as _sp
_sp.run(["python3", ".github/fontfix.py"], check=False)
