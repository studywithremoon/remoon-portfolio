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
# --- patches for the copy that runs on remoon.is-a.dev/tree/ ---
ajs = (OUT / 'app.js').read_text(encoding='utf-8')
_pv = re.sub(r"const PV=myKey\(id\)\?Promise\.resolve\(null\):fetch\('/api/v/'[^;]*;",
             "const PV=Promise.resolve(null);", ajs, count=1)
if _pv != ajs:
    ajs = _pv
    print('api/v cache call skipped (no such endpoint on this host)')
else:
    print('WARN api/v pattern not found')
(OUT / 'app.js').write_text(ajs, encoding='utf-8')

_vc = OUT / 'vc.js'
if _vc.exists():
    v = _vc.read_text(encoding='utf-8')
    old = "fetch('/api/stats',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(j){if(j&&typeof j.views==='number'&&j.views>0)n.textContent=ar(j.views)}).catch(function(){});"
    new = "try{n.parentNode&&(n.parentNode.style.display='none')}catch(_){}"
    if old in v:
        _vc.write_text(v.replace(old, new), encoding='utf-8')
        print('visit counter hidden (no stats endpoint on this host)')
    else:
        print('WARN stats block not found')

import subprocess as _sp
_sp.run(["python3", ".github/fontfix.py"], check=False)
