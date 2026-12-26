#!/usr/bin/env python3
"""Font guard: refuse a publish when a page uses a character the Amiri subset does not have.

The Amiri Arabic faces in fonts/amiri-*-ar-w.woff2 are subsets (a few dozen glyphs).
A character outside that subset still renders, but in a different font, so the page
looks subtly broken and nobody notices for a week. This check reads every page that
loads Amiri, collects the characters it actually shows, and fails if any of them is
missing from the subset.

  python3 scripts/font_guard.py            # check (exit 1 on any missing glyph)
  python3 scripts/font_guard.py --quiet    # only print problems

Run it before every push, next to the link check.
"""
import argparse
import pathlib
import re
import sys

from fontTools.ttLib import TTFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
SUBSETS = sorted(ROOT.glob('fonts/amiri-*-ar-w.woff2'))
FAMILY = 'Amiri'


def covered_codepoints():
    cov = set()
    for f in SUBSETS:
        cov |= set(TTFont(str(f)).getBestCmap())
    return cov


def loads_amiri(html: str) -> bool:
    low = html.lower()
    return 'amiri-' in low or 'pfs.css' in low


def is_arabic(cp: int) -> bool:
    """Arabic script blocks - the only ranges the Amiri faces are asked to render."""
    return (0x0600 <= cp <= 0x06FF or 0x0750 <= cp <= 0x077F or 0x08A0 <= cp <= 0x08FF
            or 0xFB50 <= cp <= 0xFDFF or 0xFE70 <= cp <= 0xFEFC)


def visible_text(html: str) -> str:
    t = re.sub(r'<script[\s\S]*?</script>', ' ', html, flags=re.I)
    t = re.sub(r'<style[\s\S]*?</style>', ' ', t, flags=re.I)
    t = re.sub(r'<[^>]+>', ' ', t)
    t = t.replace('&nbsp;', ' ').replace('&amp;', '&')
    return t


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--quiet', action='store_true')
    args = ap.parse_args()

    if not SUBSETS:
        print('font_guard: no subset files found in fonts/amiri-*-ar-w.woff2')
        return 1
    cov = covered_codepoints()

    problems = []
    pages = 0
    for f in ROOT.rglob('*.html'):
        if '.git' in f.parts:
            continue
        html = f.read_text(encoding='utf-8', errors='replace')
        if not loads_amiri(html):
            continue
        pages += 1
        for ch in sorted(set(visible_text(html))):
            if not is_arabic(ord(ch)):     # Latin, punctuation and symbols use other faces
                continue
            if ord(ch) in cov:
                continue
            problems.append((str(f.relative_to(ROOT)), ch, 'U+%04X' % ord(ch)))

    if problems:
        print('font_guard: FAIL - %d character(s) not in the Amiri subset:' % len(problems))
        for page, ch, cp in problems[:60]:
            print('  %-42s %s  %s' % (page, cp, ch))
        if len(problems) > 60:
            print('  ... and %d more' % (len(problems) - 60))
        print('Add the characters to /tmp/chars_a.txt, rebuild the subsets with pyftsubset, then publish.')
        return 1

    if not args.quiet:
        print('font_guard: OK - %d page(s) using Amiri, %d codepoints in the subset, none missing'
              % (pages, len(cov)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
