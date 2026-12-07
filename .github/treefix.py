import re, sys, pathlib, datetime
OUT = pathlib.Path('tree')
idx = (OUT / 'index.html').read_text(encoding='utf-8')
if 'شجرة الأمنيات' not in idx: sys.exit('index.html does not look like the tree app')
if (OUT / 'app.js').stat().st_size < 50000: sys.exit('app.js too small')
m = re.search(r'v=(\d{8}[A-Za-z]{0,2})', idx)
ver = m.group(1) if m else datetime.datetime.utcnow().strftime('%Y%m%d%H')
# the fetch pulls file by file, so a deploy landing mid-fetch leaves the copy with
# files from two different versions. refuse to commit a mixed snapshot.
_vf = OUT / 'ver.txt'
if _vf.exists():
    _fetched = _vf.read_text(encoding='utf-8').strip()
    if _fetched != ver:
        sys.exit('version mismatch: index.html says %s, ver.txt says %s - the files came from two different deploys, skipping this sync' % (ver, _fetched))
idx = re.sub(r'(src|href)="/(app\.js|i18n\.js|sb\.js|config\.js|vc\.js|2-hero\.webp|favicon\.png|f/)',
             r'\1="/tree/\2', idx)
idx = idx.replace('https://giftree.pages.dev/', 'https://remoon.is-a.dev/tree/')
idx = re.sub(r'<meta property="og:image" content="[^"]*">', '', idx)
idx = re.sub(r'<meta name="version" content="[^"]*">', '', idx)
badge = '<meta name="version" content="%s">' % ver
idx = idx.replace('</head>', badge + '</head>', 1)
# allow the visit counter to read the stats endpoint on giftree
if 'giftree.pages.dev' not in idx:
    idx = idx.replace("connect-src 'self'", "connect-src 'self' https://giftree.pages.dev", 1)
    print('csp: giftree stats allowed')
(OUT / 'index.html').write_text(idx, encoding='utf-8')
# --- absolute endpoints: this copy is served by GitHub Pages, which has no /api ---
for name in ('config.js', 'i18n.js'):
    p = OUT / name
    js = p.read_text(encoding='utf-8')
    if "'/api/country'" in js or '"/api/country"' in js:
        js = js.replace("'/api/country'", "'https://remoon-geo.pages.dev/geo'")
        js = js.replace('"/api/country"', '"https://remoon-geo.pages.dev/geo"')
        p.write_text(js, encoding='utf-8')
        print('csp: country lookup -> remoon-geo')
_vc = OUT / 'vc.js'
_v = _vc.read_text(encoding='utf-8')
if "get('/api/stats')" in _v:
    _v = _v.replace("get('/api/stats')", "get('https://giftree.pages.dev/api/stats')", 1)
    _vc.write_text(_v, encoding='utf-8')
    print('vc: stats -> giftree')
_idx = (OUT / 'index.html').read_text(encoding='utf-8')
if 'remoon-geo.pages.dev' not in _idx:
    _idx = _idx.replace("connect-src 'self'", "connect-src 'self' https://remoon-geo.pages.dev", 1)
    (OUT / 'index.html').write_text(_idx, encoding='utf-8')
    print('csp: remoon-geo allowed')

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

import subprocess as _sp
_sp.run(["python3", ".github/fontfix.py"], check=False)

# version check: this copy has no /ver.txt of its own
_ap = OUT / 'app.js'
_a = _ap.read_text(encoding='utf-8')
if 'fetch("/ver.txt' in _a:
    _a = _a.replace('fetch("/ver.txt', 'fetch("https://giftree.pages.dev/ver.txt', 1)
    _ap.write_text(_a, encoding='utf-8')
    print('app: ver.txt -> giftree')
