#!/usr/bin/env python3
"""Tree webfonts: make url(/f/<hash>.woff2) resolve under /tree/f/."""
import pathlib, re, shutil
T = pathlib.Path('tree')
F = T / 'f'
made = []
if F.is_dir():
    for p in sorted(F.glob('*.woff2')):
        m = re.match(r'^\d+-(.+\.woff2)$', p.name)
        if m:
            q = F / m.group(1)
            if not q.exists():
                shutil.copy2(p, q); made.append(q.name)
idx = T / 'index.html'
if idx.exists():
    h = idx.read_text(encoding='utf-8')
    n = h.count('url(/f/')
    h2 = h.replace('url(/f/', 'url(/tree/f/')
    h2 = h2.replace('href="#/privacy">سياسة الخصوصية والشروط</a>',
                    'href="#/privacy" style="color:#e8cf8f;text-decoration:underline">سياسة الخصوصية والشروط</a>')
    if h2 != h:
        idx.write_text(h2, encoding='utf-8')
    print('tree/index.html: %d font urls rewritten, privacy link styled' % n)
print('unprefixed font copies created:', ', '.join(made) if made else 'none')
