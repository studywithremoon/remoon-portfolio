import re, sys, pathlib, datetime
OUT = pathlib.Path('tree')
idx = (OUT / 'index.html').read_text(encoding='utf-8')
if 'شجرة الأمنيات' not in idx: sys.exit('index.html does not look like the tree app')
if (OUT / 'app.js').stat().st_size < 50000: sys.exit('app.js too small')
m = re.search(r'v=(\d{8}[A-Za-z]?)', idx)
ver = m.group(1) if m else datetime.datetime.utcnow().strftime('%Y%m%d%H')
idx = re.sub(r'(src|href)="/(app\.js|i18n\.js|sb\.js|config\.js|vc\.js|2-hero\.webp|favicon\.png|f/)',
             r'\1="/tree/\2', idx)
idx = idx.replace('https://giftree.pages.dev/', 'https://remoon.is-a.dev/tree/')
idx = re.sub(r'<meta property="og:image" content="[^"]*">', '', idx)
badge = ('<meta name="tree-version" content="%s">'
         '<style>#tvb{position:fixed;left:10px;bottom:10px;z-index:9;font:500 10.5px/1 system-ui,Tahoma,sans-serif;'
         'color:#9c8f74;background:rgba(14,14,16,.55);border:1px solid rgba(230,195,122,.18);'
         'border-radius:999px;padding:5px 9px;pointer-events:none;opacity:.75}</style>'
         '<div id="tvb" dir="ltr">remoon.is-a.dev · %s</div>') % (ver, ver)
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
