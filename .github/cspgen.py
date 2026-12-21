#!/usr/bin/env python3
"""Keep every page's CSP sha256 list in sync with the page's own inline scripts.

  python3 .github/cspgen.py check .   # exit 1 if any page's script-src misses a live inline script
  python3 .github/cspgen.py fix .     # replace only the stale hashes on pages that block a script

Only <script> elements the browser will actually execute are hashed: no src,
type module/text-javascript (or no type), not nonce'd, not empty, after the CSP
meta, and not inside an HTML comment. Everything else in the meta is left
byte-identical.
"""
import re, os, sys, glob, hashlib, base64

SCRIPT_TYPES = ('module', 'text/javascript', 'application/javascript')
DIRECTIVE_RE = re.compile(r'(?:^|;)\s*([A-Za-z-]+)([^;]*)')


def strip_comments(s):
    return re.sub(r'<!--.*?-->', lambda m: ' ' * len(m.group(0)), s, flags=re.S)


def inline_hashes(html, after=0):
    body = strip_comments(html)
    out = []
    for m in re.finditer(r'<script([^>]*)>(.*?)</script>', body, re.S | re.I):
        attrs = m.group(1) or ''
        if re.search(r'\bsrc\s*=', attrs, re.I):
            continue
        t = re.search(r'type\s*=\s*["\']?([^"\'>\s]+)', attrs, re.I)
        if t and t.group(1).lower() not in SCRIPT_TYPES:
            continue
        if re.search(r'\bnonce\s*=', attrs, re.I):
            continue
        txt = m.group(2)
        if not txt.strip() or m.start() < after:
            continue
        out.append(base64.b64encode(hashlib.sha256(txt.encode('utf-8')).digest()).decode())
    return out


def find_meta(html):
    m = re.search(r'<meta[^>]+http-equiv=["\']Content-Security-Policy["\'][^>]*>', html, re.I)
    if not m:
        return None
    tag = m.group(0)
    c = re.search(r'content\s*=\s*"([^"]*)"', tag, re.I) or re.search(r"content\s*=\s*'([^']*)'", tag, re.I)
    if not c:
        return None
    return m, tag, c


def script_span(csp):
    for mm in DIRECTIVE_RE.finditer(csp):
        if mm.group(1).lower() in ('script-src-elem', 'script-src'):
            return mm
    for mm in DIRECTIVE_RE.finditer(csp):
        if mm.group(1).lower() == 'default-src':
            return mm
    return None


def process(path, apply):
    s = open(path, encoding='utf-8', errors='replace').read()
    found = find_meta(s)
    if not found:
        return None
    meta, tag, content = found
    csp = content.group(1)
    span = script_span(csp)
    if span is None:
        return None
    toks = span.group(2).split()
    if "'unsafe-inline'" in toks or any(t.startswith("'nonce-") for t in toks):
        return None
    actual = inline_hashes(s, after=meta.start())
    declared = [t[8:-1] for t in toks if t.startswith("'sha256-")]
    missing = [h for h in actual if h not in declared]
    extra = [h for h in declared if h not in actual]
    if not missing:
        return (path, 0, len(extra), False)
    if apply:
        pool = list(missing)
        newdir = span.group(2)
        for tok in toks:
            if tok.startswith("'sha256-") and tok[8:-1] not in actual and pool:
                newdir = newdir.replace(tok, "'sha256-%s'" % pool.pop(0), 1)
        newcsp = csp[:span.start(2)] + newdir + csp[span.end(2):]
        newtag = tag[:content.start(1)] + newcsp + tag[content.end(1):]
        s = s[:meta.start()] + newtag + s[meta.end():]
        open(path, 'w', encoding='utf-8').write(s)
    return (path, len(missing), len(extra), True)


def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else 'check'
    root = sys.argv[2] if len(sys.argv) > 2 else '.'
    if mode not in ('check', 'fix'):
        print('usage: cspgen.py check|fix [root]')
        return 2
    changed, bad = [], 0
    for f in glob.glob(os.path.join(root, '**', '*.html'), recursive=True):
        if '/.git/' in f or '/node_modules/' in f:
            continue
        try:
            r = process(f, mode == 'fix')
        except Exception as e:
            print('ERROR', f, e)
            bad += 1
            continue
        if r and r[3]:
            changed.append(r)
            if mode == 'check':
                bad += 1
    for p, miss, extra, _ in changed:
        print('%-50s blocks %d  stale %d' % (os.path.relpath(p, root), miss, extra))
    print(('%d page(s) out of sync' if mode == 'check' else '%d page(s) rewritten') % len(changed))
    return 1 if (mode == 'check' and bad) else 0


if __name__ == '__main__':
    sys.exit(main())
