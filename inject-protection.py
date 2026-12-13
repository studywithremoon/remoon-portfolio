#!/usr/bin/env python3
"""Inject the ownership + copy-protection layer into every HTML page of a site.

Adds (idempotently, all positions computed on the original text):
  * <link rel="stylesheet" href="/protect.css?v=1">  before </head>
  * meta author + copyright right after <head>
  * ownership HTML comment right after <!doctype>
  * <script src="/protect.js?v=1" defer></script>    before </body>
  * credit line  «تصميم وتطوير: ريمون عصام» (Arabic pages) /
                 "Designed & built by Remoon Esam" (English pages)
                 before the last </footer>, else before </body>
"""
import re
import sys
import subprocess
import os

ROOT = sys.argv[1] if len(sys.argv) > 1 else '.'
CSS_LINK = '<link rel="stylesheet" href="/protect.css?v=1">'
SCRIPT = '<script src="/protect.js?v=1" defer></script>'
COMMENT = ('<!-- REM-OWN-2026-7Q4N2 · © 2026 Remoon Esam. All rights reserved. · '
           'Original work: https://remoon.is-a.dev/ · Unauthorized copying, reuse or '
           'redistribution is prohibited. -->')
META = ('<meta name="author" content="Remoon Esam">'
        '<meta name="copyright" content="© 2026 Remoon Esam. All rights reserved.">')
CREDIT_AR = ('<p class="rx-credit" dir="rtl">تصميم وتطوير: '
             '<a href="https://remoon.is-a.dev/" target="_blank" rel="noopener">ريمون عصام</a></p>')
CREDIT_EN = ('<p class="rx-credit" dir="ltr">Designed &amp; built by '
             '<a href="https://remoon.is-a.dev/" target="_blank" rel="noopener">Remoon Esam</a></p>')


def is_english(path, text):
    m = re.search(r'<html[^>]*\blang\s*=\s*["\']([A-Za-z-]+)', text)
    lang = (m.group(1).lower() if m else '')
    if lang.startswith('en'):
        return True
    if lang.startswith('ar'):
        return False
    return path.startswith('en/')


def inject(path, text):
    edits = []  # (position, text)

    credit = CREDIT_EN if is_english(path, text) else CREDIT_AR

    # body: script + credit
    body_pos = text.rfind('</body>')
    if body_pos == -1:
        body_pos = len(text)
    edits.append((body_pos, SCRIPT))

    footer_pos = text.rfind('</footer>')
    if footer_pos == -1:
        footer_pos = text.rfind('</main>')
    if footer_pos == -1:
        edits.append((body_pos, credit))
    else:
        edits.append((footer_pos, credit))

    # head: stylesheet + meta
    head_end = text.rfind('</head>')
    if head_end != -1:
        edits.append((head_end, CSS_LINK))
        if 'name="author"' not in text:
            head_open = re.search(r'<head[^>]*>', text)
            if head_open:
                edits.append((head_open.end(), META))

    # ownership comment
    if 'REM-OWN-2026-7Q4N2' not in text:
        d = re.search(r'<!doctype[^>]*>', text, re.I)
        pos = d.end() if d else 0
        edits.append((pos, '\n' + COMMENT))

    # apply from the end so earlier offsets stay valid
    edits.sort(key=lambda e: e[0], reverse=True)
    for pos, ins in edits:
        text = text[:pos] + ins + text[pos:]
    return text


def main():
    files = subprocess.check_output(['git', 'ls-files', '*.html'], cwd=ROOT, text=True).split()
    changed = skipped = small = 0
    for f in files:
        p = os.path.join(ROOT, f)
        raw = open(p, 'rb').read()
        try:
            text = raw.decode('utf-8')
        except UnicodeDecodeError:
            text = raw.decode('utf-8', 'surrogateescape')
        if 'protect.js' in text:
            skipped += 1
            continue
        if len(text) < 500:
            small += 1
            continue
        new = inject(f, text)
        open(p, 'wb').write(new.encode('utf-8', 'surrogateescape'))
        changed += 1
    print(f'html files: {len(files)} | injected: {changed} | already: {skipped} | skipped tiny: {small}')


if __name__ == '__main__':
    main()
