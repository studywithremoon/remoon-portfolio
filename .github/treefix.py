import re, sys, pathlib, datetime
OUT = pathlib.Path('tree')
idx = (OUT / 'index.html').read_text(encoding='utf-8')
if 'شجرة الأمنيات' not in idx: sys.exit('index.html does not look like the tree app')
if (OUT / 'app.js').stat().st_size < 50000: sys.exit('app.js too small')
# giftree publishes ver.txt and index.html as separate files, so a sync that lands
# mid-deploy sees two versions. re-pull the whole copy until they agree.
import urllib.request, time
BASE = 'https://giftree.pages.dev'
import urllib.error, urllib.parse
def _get(path):
    # giftree redirects /index.html to / and Cloudflare caches ver.txt, so ask for the
    # canonical path with a cache-busting query and follow the redirect ourselves.
    if path == '/index.html': path = '/'
    url = BASE + path + ('&' if '?' in path else '?') + 'sync=%d' % int(time.time()*1000)
    for _ in range(4):
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (compatible; remoon-tree-sync)'})
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code in (301, 302, 303, 307, 308) and e.headers.get('Location'):
                url = urllib.parse.urljoin(url, e.headers['Location'])
                if '?' not in url:
                    url += '?sync=%d' % int(time.time()*1000)
                continue
            raise
    raise RuntimeError('too many redirects: ' + path)
def _refetch():
    for f in ('index.html','app.js','i18n.js','sb.js','config.js','vc.js','2-hero.webp','2-hero-fb.png','fonts.css','hero-fallback.js','favicon.png','manifest.webmanifest','icon-192.png','icon-512.png','sw.js','ver.txt'):
        (OUT / f).write_bytes(_get('/' + f))
    d = OUT / 'f'; d.mkdir(parents=True, exist_ok=True)
    # take the font list from the page itself, so a new build that adds a face
    # can never leave the mirror pointing at a file it never copied.
    _fonts = sorted(set(re.findall(r'f/([0-9a-f]{12}\.woff2)', (OUT / 'index.html').read_text(encoding='utf-8'))))
    if not _fonts: _fonts = ['b2ed8126498d.woff2','f8c8bb314ff3.woff2']
    for f in _fonts:
        (d / f).write_bytes(_get('/f/' + f))
    d = OUT / 'music'; d.mkdir(exist_ok=True)
    for n in ('bgm.ogg', 'bgm.mp3'):
        try: (d / n).write_bytes(_get('/music/' + n))
        except Exception: pass
    d = OUT / 'o'; d.mkdir(exist_ok=True)
    for n in sorted(set(re.findall(r'/o/([a-z0-9_-]+\.webp)', (OUT / 'app.js').read_text(encoding='utf-8')))):
        try: (d / n).write_bytes(_get('/o/' + n))
        except Exception: pass

def _ver():
    _i = (OUT / 'index.html').read_text(encoding='utf-8')
    _m = re.search(r'v=(\d{8}[A-Za-z]{0,2})', _i)
    _v = (OUT / 'ver.txt').read_text(encoding='utf-8').strip() if (OUT / 'ver.txt').exists() else ''
    return (_m.group(1) if _m else ''), _v

# giftree can ship a new build without touching ver.txt (the app.js token is a
# content hash), so comparing the two local files misses a whole deploy. the real
# signal is the app.js token in the page giftree serves right now.
def _tok(h):
    m = re.search(r'app\.js\?v=([0-9A-Za-z]+)', h)
    return m.group(1) if m else ''
# --- always re-pull the core files through a cache-busted URL ------------------
# the workflow's curl loop asks for plain https://giftree.pages.dev/<file> and Pages
# serves assets as `cache-control: immutable`, so an edge node can hand the runner a
# copy that is hours old. that is how the mirror sat on an old build while every run
# went green: the copy it fetched was identical to what was already committed. _get()
# cache-busts, so pull the core set through it on every run.
_core = ('index.html','app.js','i18n.js','sb.js','config.js','vc.js','ver.txt','sw.js',
         'fonts.css','hero-fallback.js','2-hero.webp','2-hero-fb.png','favicon.png',
         'manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png')
_bad = []
for _f in _core:
    try:
        (OUT / _f).write_bytes(_get('/' + _f))
    except Exception as _e:
        _bad.append(_f)
if _bad:
    print('WARN could not refresh from giftree: ' + ', '.join(_bad))
else:
    print('treefix: core files re-pulled with a cache buster (%d)' % len(_core))

try:
    _ridx = _get('/').decode('utf-8', 'replace')
except Exception as _e:
    _ridx = ''
    print('treefix: could not read giftree index:', _e)
_lidx = (OUT / 'index.html').read_text(encoding='utf-8')
if _ridx and _tok(_ridx) and _tok(_ridx) != _tok(_lidx):
    print('treefix: giftree app.js %s -> %s, refetching' % (_tok(_lidx) or '?', _tok(_ridx)))
    try: _refetch()
    except Exception as _e: print('refetch failed:', _e)

# ver.txt on giftree is not a reliable build stamp (it lags the page by a build), so
# the sync is driven by the page's own app.js token above, not by comparing the two.
idx = (OUT / 'index.html').read_text(encoding='utf-8')
m = re.search(r'v=(\d{8}[A-Za-z]{0,2})', idx)
ver = m.group(1) if m else datetime.datetime.utcnow().strftime('%Y%m%d%H')
# the fetch pulls file by file, so a deploy landing mid-fetch leaves the copy with
# files from two different versions. refuse to commit a mixed snapshot.
_vf = OUT / 'ver.txt'
if _vf.exists():
    # the files are pulled one at a time, so a deploy landing mid-fetch would leave a
    # mix of two builds. giftree's ver.txt can lag its page by a build, so the page's
    # own app.js token is the identity we check: re-read it and make sure it held.
    _before = (re.search(r'app\.js\?v=([0-9A-Za-z]+)', idx) or [None, ''])[1] if re.search(r'app\.js\?v=([0-9A-Za-z]+)', idx) else ''
    try:
        _rnow = _get('/').decode('utf-8', 'replace')
        _after = (re.search(r'app\.js\?v=([0-9A-Za-z]+)', _rnow).group(1) if re.search(r'app\.js\?v=([0-9A-Za-z]+)', _rnow) else '')
    except Exception:
        _after = _before
    if _before and _after and _before != _after:
        sys.exit('snapshot moved during fetch: page token %s -> %s, skipping this sync' % (_before, _after))
# mirror rewrite: /o/ (ornament images) is a root path on giftree but lives at /tree/o/
# here. Without this, opening any tree on the mirror renders broken ornament images.
_ajs_p = OUT / 'app.js'
if _ajs_p.exists():
    _ajs = _ajs_p.read_text(encoding='utf-8')
    _ajs2 = re.sub(r"""(["'])/o/([a-z0-9_-]+\.(?:webp|avif))""", r"\1/tree/o/\2", _ajs)
    if _ajs2 != _ajs:
        _ajs_p.write_text(_ajs2, encoding='utf-8')
        print('treefix: rewrote /o/ -> /tree/o/ in app.js')
    _ajs3 = re.sub(r"""(["'])/music/(bgm\.(?:ogg|mp3))""", r"\1/tree/music/\2", _ajs2)
    if _ajs3 != _ajs2:
        _ajs_p.write_text(_ajs3, encoding='utf-8')
        print('treefix: rewrote /music/ -> /tree/music/ in app.js')

# the service worker ships as if it sat at the domain root. on the mirror it lives under
# /tree/, so its shell list, its offline fallback and its notification icons have to move
# with it — otherwise the offline page is the domain root and every shell fetch 404s.
_swp = OUT / 'sw.js'
if _swp.exists():
    _sw = _swp.read_text(encoding='utf-8')
    _sw2 = re.sub(r"const SHELL=\[[^\]]*\]",
                  "const SHELL=['/tree/','/tree/app.js','/tree/i18n.js','/tree/config.js','/tree/sb.js','/tree/favicon.ico']",
                  _sw, count=1)
    _sw2 = _sw2.replace("caches.match('/')", "caches.match('/tree/')")
    _sw2 = _sw2.replace("icon:'/icon-192.png'", "icon:'/tree/icon-192.png'")
    _sw2 = _sw2.replace("badge:'/icon-192.png'", "badge:'/tree/icon-192.png'")
    _sw2 = _sw2.replace("||'/'", "||'/tree/'")
    _sw2 = _sw2.replace("u.pathname==='/ver.txt'", "u.pathname==='/tree/ver.txt'")
    _sw2 = _sw2.replace("u.pathname==='/sw.js'", "u.pathname==='/tree/sw.js'")
    if _sw2 != _sw:
        _swp.write_text(_sw2, encoding='utf-8')
        print('treefix: sw.js rewritten for /tree/')
    if "'/tree/'" not in _sw2:
        print('WARN sw.js found but the shell list was not rewritten for /tree/')

idx = re.sub(r'(src|href|srcset)="/(app\.js|i18n\.js|sb\.js|config\.js|vc\.js|2-hero\.webp|2-hero-fb\.png|fonts\.css|hero-fallback\.js|favicon\.png|manifest\.webmanifest|icon-192\.png|icon-512\.png|f/)',
             r'\1="/tree/\2', idx)
# css url() references are not attributes, so the rewrite above never touched them. the
# page's inline styles still pointed at root assets (/2-hero-fb.png, /o/atlas-kz*.webp)
# which live under /tree/ on the mirror, so every one of them was a live 404 there.
idx = re.sub(r'url\(/(o/[a-z0-9_-]+\.webp|2-hero-fb\.png|2-hero\.webp)\)', r'url(/tree/\1)', idx)
# the boot list is a json data block, not an executable script, so rewriting its paths
# cannot invalidate the csp script hashes
idx = re.sub(r'"(/(?:config|sb|app)\.js)(\?[^"]*)?"', r'"/tree\1\2"', idx)
idx = idx.replace('https://giftree.pages.dev/', 'https://remoon.is-a.dev/tree/')
# the mirror hosts the app only; the content pages live on giftree, so their links
# must stay absolute instead of being rewritten to a /tree/ path that does not exist
for _p in ('ideas', 'how', 'faq', 'link'):
    idx = idx.replace('https://remoon.is-a.dev/tree/%s/' % _p, 'https://giftree.pages.dev/%s/' % _p)
    idx = idx.replace('href="/%s/"' % _p, 'href="https://giftree.pages.dev/%s/"' % _p)

# --- mirror fixes that must survive every sync ---------------------------------
# 1) the app calls the giftree API (nc, newtree, send, tskey, ev) on the giftree
#    origin, so that origin has to be allowed in connect-src. the rewrite above
#    turns the original origin into a /tree/ path, which CSP does not accept.
if 'connect-src' in idx and 'https://giftree.pages.dev' not in idx.split('connect-src', 1)[1].split(';')[0]:
    idx = idx.replace('connect-src ', 'connect-src https://giftree.pages.dev ', 1)
# 2) the version check must read the mirror's own copy, not the giftree origin
_app = OUT / 'app.js'
if _app.exists():
    _a = _app.read_text(encoding='utf-8')
    _b = _a.replace('https://giftree.pages.dev/ver.txt', '/tree/ver.txt')
    if _b != _a:
        _app.write_text(_b, encoding='utf-8')
        print('mirror fix: ver.txt now reads from /tree/ver.txt')
if 'media-src' in idx and "'self'" not in idx.split('media-src', 1)[1].split(';')[0]:
    idx = idx.replace('media-src ', "media-src 'self' ", 1)
    print("csp: media-src 'self' allowed")
# 4) the ornament sprite is a css url() on the giftree origin (the app builds it
#    absolute), so img-src has to allow that host or every ornament renders blank
if 'img-src' in idx and 'https://giftree.pages.dev' not in idx.split('img-src', 1)[1].split(';')[0]:
    idx = idx.replace('img-src ', 'img-src https://giftree.pages.dev ', 1)
    print('csp: giftree allowed in img-src')
idx = idx.replace('https://remoon.is-a.dev/tree/en/', 'https://giftree.pages.dev/en/')
# 4b) hreflang must name an alternate of the same page on the same host. the mirror
#     has no english copy of its own, so the source's en alternate (which points at
#     the giftree origin) is dropped. ar and x-default stay as they are.
idx = re.sub(r'<link[^>]+hreflang="en"[^>]*>', '', idx)
# 5) the link preview image must survive every sync. it used to be stripped here,
#    which left share cards on whatsapp/facebook with no picture at all. drop every
#    og:image spelling the source may ship, then put back exactly one pointing at
#    the mirror's own copy of share.jpg.
idx = re.sub(r'<meta\s+(?:property="og:image"\s+content="[^"]*"|content="[^"]*"\s+property="og:image")\s*/?>', '', idx)
idx = idx.replace('</head>', '<meta property="og:image" content="https://remoon.is-a.dev/tree/share.jpg">' + '</head>', 1)
idx = re.sub(r'<meta name="version" content="[^"]*">', '', idx)
badge = '<meta name="version" content="%s">' % ver
idx = idx.replace('</head>', badge + '</head>', 1)
# allow the visit counter to read the stats endpoint on giftree
if 'giftree.pages.dev' not in idx:
    idx = idx.replace("connect-src 'self'", "connect-src 'self' https://giftree.pages.dev", 1)
    print('csp: giftree stats allowed')
idx = re.sub(r'i18n\.js\?v=%s(-m1)*' % re.escape(ver), 'i18n.js?v=%s-m1' % ver, idx)
# the manifest ships root-absolute icon paths and a root start_url; on the mirror the app
# lives under /tree/, so every icon it names has to move with it. icon-maskable-512.png
# was not even copied before, which left the manifest naming a file that never existed.
_mp = OUT / 'manifest.webmanifest'
if _mp.exists():
    _m = _mp.read_text(encoding='utf-8')
    _m2 = re.sub(r'"src"\s*:\s*"/(?!tree/)', '"src": "/tree/', _m)
    _m2 = _m2.replace('"start_url": "/"', '"start_url": "/tree/"').replace('"scope": "/"', '"scope": "/tree/"')
    if _m2 != _m:
        _mp.write_text(_m2, encoding='utf-8')
        print('treefix: manifest icons + start_url -> /tree/')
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
# giftree's dictionary keys the home paragraph with western digits (2027) while the
# page text carries arabic-indic digits (٢٠٢٧), so the whole-paragraph entry never
# matches and the google sign-in sentence stays arabic in english mode.
_p = OUT / 'i18n.js'
_js = _p.read_text(encoding='utf-8')
_old = '\u062a\u064f\u0641\u062a\u062d \u0627\u0644\u0647\u062f\u0627\u064a\u0627 \u0641\u064a \u0661 \u064a\u0646\u0627\u064a\u0631 2027.'
_new = _old.replace('2027', '\u0662\u0660\u0662\u0667')
if _old in _js:
    _js = _js.replace(_old, _new)
    _p.write_text(_js, encoding='utf-8')
    print('i18n: date digits in the home paragraph key -> arabic-indic')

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
if 'remoon\\.is-a\\.dev' in ajs and 'location.hostname' in ajs:
    print('host guard ok (giftree already allows remoon.is-a.dev)')
elif '^(giftree\\.pages\\.dev|localhost' in ajs:
    ajs = ajs.replace('^(giftree\\.pages\\.dev|localhost', '^(remoon\\.is-a\\.dev|giftree\\.pages\\.dev|localhost', 1)
    (OUT / 'app.js').write_text(ajs, encoding='utf-8')
    print('host guard patched')
else:
    _m0 = re.search(r"/\^\(([^)]*)\)\$/", ajs)
    if _m0:
        print('WARN host guard regex has no remoon.is-a.dev and was not patched: ' + _m0.group(0)[:120])
    else:
        print('WARN host guard pattern not found')
# newer giftree builds use a full anchored regex instead of a plain prefix
m = re.search(r"/\^\((localhost[^)]*)\)\$/", ajs)
if m and 'remoon\\.is-a\\.dev' not in m.group(1):
    ajs = ajs.replace(m.group(0), '/^(remoon\\.is-a\\.dev|' + m.group(1) + ')$/', 1)
    (OUT / 'app.js').write_text(ajs, encoding='utf-8')
    print('host guard patched (regex form)')
# --- patches for the copy that runs on remoon.is-a.dev/tree/ ---
ajs = (OUT / 'app.js').read_text(encoding='utf-8')

def _cut_statement(src, key):
    """Replace the JS statement that starts at `key` with a resolved stub, by walking
    the source instead of matching a regex.

    2026-01-01: this used to be `re.sub(r"const PV=myKey\\(id\\)\\?[^;]*?/api/v/[^;]*;", ...)`,
    which stops at the FIRST semicolon. When a build put a try{...} inside that
    expression, the regex cut in the middle of it and left `try{` without a catch —
    a SyntaxError that stopped the whole app on the mirror (the buttons did nothing).
    Walking the text with a depth counter and quote tracking stops at the real end of
    the statement, whatever the build ships.
    """
    i = src.find(key)
    if i < 0:
        return src, 'not found'
    j = i + len(key)
    depth = 0
    quote = None
    k = j
    n = len(src)
    while k < n:
        ch = src[k]
        if quote:
            if ch == '\\':
                k += 2
                continue
            if ch == quote:
                quote = None
        elif ch in ('\'', '"', '`'):
            quote = ch
        elif ch in ('(', '[', '{'):
            depth += 1
        elif ch in (')', ']', '}'):
            depth -= 1
            if depth < 0:
                break
        elif ch == ';' and depth == 0:
            break
        k += 1
    if k >= n:
        return src, 'unterminated'
    # PV is read further down (pG=PV.then(...), await PV), so keep a resolved stub
    return src[:i] + 'const PV=Promise.resolve(null);' + src[k + 1:], 'ok'

if '/api/v/' in ajs:
    _pv, _st = _cut_statement(ajs, 'const PV=')
    if _st == 'ok' and _pv != ajs:
        ajs = _pv
        print('api/v cache call skipped (the endpoint answers 404 on this host)')
    else:
        print('WARN api/v call found but the statement could not be cut safely: ' + _st)
else:
    print('api/v: no such call in this build')
(OUT / 'app.js').write_text(ajs, encoding='utf-8')

import subprocess as _sp
_sp.run(["python3", ".github/fontfix.py"], check=False)

# the build now ships a second stylesheet whose @font-face urls are root paths
_fc = OUT / 'fonts.css'
if _fc.exists():
    _c = _fc.read_text(encoding='utf-8')
    _c2 = _c.replace('url(/f/', 'url(/tree/f/').replace("url('/f/", "url('/tree/f/").replace('url("/f/', 'url("/tree/f/')
    if _c2 != _c:
        _fc.write_text(_c2, encoding='utf-8')
        print('treefix: fonts.css /f/ -> /tree/f/')

# share links built on the mirror must point at the canonical host: /t/<id> returns 404
# from GitHub Pages (no server-side routing there) while giftree serves it with the og tags
# WhatsApp needs. Same for the version probe at the site root.
_ajs3 = (OUT / 'app.js').read_text(encoding='utf-8')
_a3 = _ajs3.replace("return location.origin+'/t/'+tree+'#!m='+payload",
                    "return (location.hostname==='giftree.pages.dev'?location.origin:'https://giftree.pages.dev')+'/t/'+tree+'#!m='+payload")
_a3 = _a3.replace('fetch("/ver.txt?"+Date.now()','fetch("https://giftree.pages.dev/ver.txt?"+Date.now()')
if _a3 != _ajs3:
    (OUT / 'app.js').write_text(_a3, encoding='utf-8')
    print('treefix: share links + ver.txt -> giftree')

# version check: this copy has no /ver.txt of its own
_ap = OUT / 'app.js'
_a = _ap.read_text(encoding='utf-8')
if 'fetch("/ver.txt' in _a:
    _a = _a.replace('fetch("/ver.txt', 'fetch("https://giftree.pages.dev/ver.txt', 1)
    _ap.write_text(_a, encoding='utf-8')
    print('app: ver.txt -> giftree')

# the sync overwrites tree/index.html, so put the site-wide hardening back on it
_sp.run(["python3", ".github/treeharden.py"], check=False)

# the page's own inline build guard still probes the giftree root path. on the mirror
# that path does not exist, so every load logged a 404 and the guard never ran. point it
# at the mirror's own copy (this edits an inline script, so the csp hashes must be
# regenerated afterwards: .github/cspgen.py fix).
_i0 = OUT / 'index.html'
_h0 = _i0.read_text(encoding='utf-8')
_h1 = (_h0.replace("fetch('/ver.txt?g='", "fetch('/tree/ver.txt?g='")
          .replace('fetch("/ver.txt?g="', 'fetch("/tree/ver.txt?g="'))
if _h1 != _h0:
    _i0.write_text(_h1, encoding='utf-8')
    print('treefix: inline ver.txt probe -> /tree/ver.txt')

# the build guard must not stay inline: its text changes with every build, so its csp
# hash goes stale on each deploy and the browser blocks it. keep it in /tree/vercheck.js.
_vi = OUT / 'index.html'
_hv = _vi.read_text(encoding='utf-8')
_vm = re.search(r'<script>\(function\(\)\{try\{var done=function\(\)\{.*?\}\)\(\);</script>', _hv, re.S)
if _vm and 'xt_bg' in _vm.group(0):
    _vc = OUT / 'vercheck.js'
    if not _vc.exists():
        print('WARN tree/vercheck.js missing - leaving the inline guard in place')
    else:
        _vi.write_text(_hv.replace(_vm.group(0), '<script src="/tree/vercheck.js?v=1" defer></script>'), encoding='utf-8')
        print('treefix: build guard -> /tree/vercheck.js')

# giftree ships ver.txt and the app's own build stamp separately and they drift apart, so
# the guard saw a mismatch on every fresh visit and reloaded the page once for nothing.
# stamp the app with the version this mirror actually serves.
_vf2 = OUT / 'ver.txt'
if _vf2.exists():
    _vfs = _vf2.read_text(encoding='utf-8').strip()
    _ap2 = OUT / 'app.js'
    if _vfs and _ap2.exists():
        _a4 = _ap2.read_text(encoding='utf-8')
        _a5 = re.sub(r"__XT_BUILD\s*=\s*'[^']*'", "__XT_BUILD='%s'" % _vfs, _a4, count=1)
        if _a5 != _a4:
            _ap2.write_text(_a5, encoding='utf-8')
            print('treefix: __XT_BUILD -> %s' % _vfs)

# --- reviews widget on the mirror (giftree itself is untouched) ---
_idx = OUT / 'index.html'
_h = _idx.read_text(encoding='utf-8')
_changed = False
# 1) let the widget talk to the reviews backend
if 'jwxgewsmiltfhysbtpvn.supabase.co' not in _h:
    _h2 = _h.replace("connect-src 'self'", "connect-src 'self' https://jwxgewsmiltfhysbtpvn.supabase.co", 1)
    if _h2 != _h:
        _h = _h2; _changed = True; print('csp: reviews backend allowed')
    else:
        print('WARN connect-src not found for reviews')
# 2) the widget itself, once
if 'data-reviews' not in _h:
    _block = ('<section class="sec" style="max-width:820px;margin:0 auto;padding:0 16px 40px">'
              '<div data-reviews></div></section>\n'
              '<script src="/reviews.js?v=20261211f" data-site="giftree.pages.dev" defer></script>\n')
    if '</body>' in _h:
        _h = _h.replace('</body>', _block + '</body>', 1); _changed = True
        print('reviews widget injected')
    else:
        print('WARN no </body> to inject the reviews widget')
if _changed:
    _idx.write_text(_h, encoding='utf-8')


# --- mirror privacy pages + the tree's own protect.css (added 2026-12-27) ------
# the tree's privacy pages live on giftree at /privacy/ and /en/privacy/, but the
# mirror's footer pointed at the portfolio's /privacy/, so a tree visitor landed on
# a different site's policy. pull the real pages in under /tree/ and point the
# footer at them. protect.css also comes from the tree, not from the domain root.
def _privacy_pass():
    p = pathlib.Path('tree')
    def _layer(t):
        """Add the site's protection layer and credit line to a copied page.

        protect-guard refuses any push where a page lacks them, and a sync commit
        carries [skip ci], so a bare page only fails the next real push. This is
        the same layer treeharden.py puts on tree/index.html.
        """
        if 'name="copyright"' not in t:
            m = re.search(r'</head\s*>', t, re.I)
            if m:
                t = (t[:m.start()]
                     + '<meta name="author" content="Remoon Esam">'
                     + '<meta name="copyright" content="\u00a9 2026 Remoon Esam">'
                     + t[m.start():])
        if '/protect.css' not in t:
            t = t.replace('</head>', '<link rel="stylesheet" href="/protect.css?v=3">\n</head>', 1)
        if '/protect.js' not in t:
            t = t.replace('</body>', '<script src="/protect.js?v=1" defer></script>\n</body>', 1)
        if 'rx-credit' not in t:
            rtl = ('dir="rtl"' in t[:2000]) or ('lang="ar"' in t[:2000])
            cr = ('<p class="rx-credit" dir="rtl">\u062a\u0635\u0645\u064a\u0645 \u0648\u062a\u0637\u0648\u064a\u0631: '
                  '<a href="https://remoon.is-a.dev/remoon-esam/" target="_blank" rel="noopener">'
                  '\u0631\u064a\u0645\u0648\u0646 \u0639\u0635\u0627\u0645</a></p>') if rtl else (
                  '<p class="rx-credit" dir="ltr">Designed &amp; built by '
                  '<a href="https://remoon.is-a.dev/remoon-esam/" target="_blank" rel="noopener">Remoon Esam</a></p>')
            i = t.rfind('</footer>')
            if i > 0:
                t = t[:i] + cr + '\n' + t[i:]
            elif '</body>' in t:
                i = t.rfind('</body>')
                t = t[:i] + cr + '\n' + t[i:]
        return t
    (p / 'protect.css').write_bytes(_get('/protect.css'))
    (p / 'yr.js').write_bytes(_get('/yr.js'))
    for src, dst in (('/privacy/', p / 'privacy' / 'index.html'),
                     ('/en/privacy/', p / 'en' / 'privacy' / 'index.html')):
        dst.parent.mkdir(parents=True, exist_ok=True)
        h = _get(src).decode('utf-8', 'replace')
        if 'privacy' not in h.lower():
            print('WARN privacy page looks wrong: ' + src)
            continue
        h = h.replace('src="/yr.js"', 'src="/tree/yr.js"')
        h = h.replace('href="/en/#/delete"', 'href="https://giftree.pages.dev/en/#/delete"')
        h = h.replace('href="/#/delete"', 'href="/tree/#/delete"')
        h = h.replace('href="/favicon.png"', 'href="/tree/favicon.png"')
        # the source links its own breadcrumb and language switch by absolute
        # giftree URL, so a mirror visitor was sent off the mirror. rewrite the
        # anchors only: <link rel=canonical> must keep naming the original.
        h = re.sub(r'(<a\b[^>]*?href=")https://giftree\.pages\.dev/((?:en/)?privacy)/"', r'\1/tree/\2/"', h)
        h = h.replace('href="/en/privacy/"', 'href="/tree/en/privacy/"')
        h = h.replace('href="/privacy/"', 'href="/tree/privacy/"')
        for _p in ('faq', 'how', 'ideas', 'link'):
            h = h.replace('href="/%s/"' % _p, 'href="https://giftree.pages.dev/%s/"' % _p)
            h = h.replace('href="/en/%s/"' % _p, 'href="https://giftree.pages.dev/en/%s/"' % _p)
        h = h.replace('href="/en/"', 'href="https://giftree.pages.dev/en/"')
        h = h.replace('href="/"', 'href="/tree/"')
        h = _layer(h)
        _lack = [m for m in ('/protect.js', '/protect.css', 'rx-credit', 'name="copyright"') if m not in h]
        if _lack:
            print('REFUSING to write %s - protection layer missing: %s' % (dst, ', '.join(_lack)))
            continue
        dst.write_text(h, encoding='utf-8')
        print('treefix: privacy page -> ' + str(dst))
    i = p / 'index.html'
    s = i.read_text(encoding='utf-8')
    s2 = (s.replace('href="/en/privacy/"', 'href="/tree/en/privacy/"')
           .replace('href="/privacy/"', 'href="/tree/privacy/"')
           .replace('href="/protect.css', 'href="/tree/protect.css'))
    if s2 != s:
        i.write_text(s2, encoding='utf-8')
        print('treefix: footer privacy + protect.css -> /tree/')

try:
    _privacy_pass()
except Exception as _e:
    print('WARN privacy pass failed: %r' % (_e,))

# --- mirror terms pages (added 2026-12-29) ------------------------------------
# the tree's terms live on giftree at /terms/ and /en/terms/, but the mirror's
# footer pointed at the portfolio's /terms/, so a tree visitor read the personal
# site's terms instead of the tree's. pull the real pages in under /tree/terms/
# and /tree/en/terms/, and point the mirror footer at them.
def _protection_layer(t):
    """Same protection layer _privacy_pass puts on a copied page."""
    if 'name="copyright"' not in t:
        m = re.search(r'</head\s*>', t, re.I)
        if m:
            t = (t[:m.start()]
                 + '<meta name="author" content="Remoon Esam">'
                 + '<meta name="copyright" content="\u00a9 2026 Remoon Esam">'
                 + t[m.start():])
    if '/protect.css' not in t:
        t = t.replace('</head>', '<link rel="stylesheet" href="/protect.css?v=3">\n</head>', 1)
    if '/protect.js' not in t:
        t = t.replace('</body>', '<script src="/protect.js?v=1" defer></script>\n</body>', 1)
    if 'rx-credit' not in t:
        rtl = ('dir="rtl"' in t[:2000]) or ('lang="ar"' in t[:2000])
        cr = ('<p class="rx-credit" dir="rtl">\u062a\u0635\u0645\u064a\u0645 \u0648\u062a\u0637\u0648\u064a\u0631: '
              '<a href="https://remoon.is-a.dev/remoon-esam/" target="_blank" rel="noopener">'
              '\u0631\u064a\u0645\u0648\u0646 \u0639\u0635\u0627\u0645</a></p>') if rtl else (
              '<p class="rx-credit" dir="ltr">Designed &amp; built by '
              '<a href="https://remoon.is-a.dev/remoon-esam/" target="_blank" rel="noopener">Remoon Esam</a></p>')
        i = t.rfind('</footer>')
        if i > 0:
            t = t[:i] + cr + '\n' + t[i:]
        elif '</body>' in t:
            i = t.rfind('</body>')
            t = t[:i] + cr + '\n' + t[i:]
    return t


def _terms_pass():
    p = pathlib.Path('tree')
    for src, dst in (('/terms/', p / 'terms' / 'index.html'),
                     ('/en/terms/', p / 'en' / 'terms' / 'index.html')):
        dst.parent.mkdir(parents=True, exist_ok=True)
        h = _get(src).decode('utf-8', 'replace')
        if ('terms' not in h.lower()) or not ('\u0634\u0631\u0648\u0637' in h or 'Terms' in h):
            print('WARN terms page looks wrong: ' + src)
            continue
        h = h.replace('src="/yr.js"', 'src="/tree/yr.js"')
        h = h.replace('href="/favicon.png"', 'href="/tree/favicon.png"')
        h = h.replace('href="/#/delete"', 'href="/tree/#/delete"')
        h = h.replace('href="/en/#/delete"', 'href="https://giftree.pages.dev/en/#/delete"')
        h = re.sub(r'(<a\b[^>]*?href=")https://giftree\.pages\.dev/((?:en/)?terms)/"', r'\1/tree/\2/"', h)
        h = h.replace('href="/en/terms/"', 'href="/tree/en/terms/"')
        h = h.replace('href="/terms/"', 'href="/tree/terms/"')
        h = h.replace('href="/en/privacy/"', 'href="/tree/en/privacy/"')
        h = h.replace('href="/privacy/"', 'href="/tree/privacy/"')
        for _p in ('faq', 'how', 'ideas', 'link'):
            h = h.replace('href="/%s/"' % _p, 'href="https://giftree.pages.dev/%s/"' % _p)
            h = h.replace('href="/en/%s/"' % _p, 'href="https://giftree.pages.dev/en/%s/"' % _p)
        h = h.replace('href="/en/"', 'href="https://giftree.pages.dev/en/"')
        h = h.replace('href="/"', 'href="/tree/"')
        h = _protection_layer(h)
        _lack = [m for m in ('/protect.js', '/protect.css', 'rx-credit', 'name="copyright"') if m not in h]
        if _lack:
            print('REFUSING to write %s - protection layer missing: %s' % (dst, ', '.join(_lack)))
            continue
        dst.write_text(h, encoding='utf-8')
        print('treefix: terms page -> ' + str(dst))
    i = p / 'index.html'
    s = i.read_text(encoding='utf-8')
    s2 = (s.replace('href="/en/terms/"', 'href="/tree/en/terms/"')
           .replace('href="/terms/"', 'href="/tree/terms/"'))
    if s2 != s:
        i.write_text(s2, encoding='utf-8')
        print('treefix: footer terms -> /tree/terms/')

try:
    _terms_pass()
except Exception as _e:
    print('WARN terms pass failed: %r' % (_e,))

# --- final gate: a broken script must never reach the mirror -------------------
# The commit step in tree-sync.yml runs straight after this script, so any syntax
# error introduced by a rewrite above would be published as-is. That happened on
# 2026-01-01: the /api/v/ neutraliser cut a try{...} in half, /tree/ served an
# app.js that did not parse, and every button on the page stopped working. Node is
# on the runner, so check every mirrored script before the commit gets a chance.
import shutil as _shutil
_node = _shutil.which('node')
if _node:
    _broken = []
    for _f in ('app.js', 'i18n.js', 'config.js', 'sb.js', 'vc.js', 'vercheck.js'):
        _pf = OUT / _f
        if not _pf.exists():
            continue
        _r = _sp.run([_node, '--check', str(_pf)], capture_output=True, text=True)
        if _r.returncode != 0:
            _broken.append(_f)
            _tail = (_r.stderr or '').strip().splitlines()
            print('  %s: %s' % (_f, _tail[-1] if _tail else 'syntax error'))
    if _broken:
        print('MIRROR_JS_BROKEN ' + ', '.join(_broken))
        print('::error::mirror rewrite produced a script that does not parse; restoring the committed tree/ and refusing this round')
        _sp.run(['git', 'checkout', '--', 'tree'], check=False)
        sys.exit(1)
    print('syntax gate: every mirrored script parses')
else:
    print('WARN node not found on this machine; the mirror syntax gate did not run')
