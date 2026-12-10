#!/usr/bin/env python3
"""يفحص كل روابط واتساب في الموقع.

القاعدة: كل لينك تواصل لازم يفتح الشات على 201223352462
(أرقام بس، بدون + وبدون صفر في الأول، والنص بعد ?text= متشفّر).

شغّله من جذر الريبو:  python3 .github/wacheck.py
بيرجع 0 لو كله تمام، و1 لو فيه مشكلة، وبيطبع كل مشكلة بالملف والسطر.
"""
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NUMBER = '201223352462'
SKIP_DIRS = {'.git', 'node_modules', '_drafts', '.github'}
SKIP_FILES = {'CHANGELOG.md'}
EXTS = {'.html', '.htm', '.js', '.mjs', '.css', '.json', '.xml', '.md', '.txt'}

# روابط المشاركة (share) بتفضل من غير رقم بقصد: الزائر بيبعت اللينك لحد من عنده.
SHARE_ALLOWED = ('share.js', 'rafeeq/reviews.js', 'tree/app.js', 'rafeeq/rafeeq.min.js')

URL_RE = re.compile(r'(?:https?://)?(?:wa\.me|api\.whatsapp\.com|web\.whatsapp\.com|whatsapp://send)[^\s"\'<>`)\\]*')
ASSIGN_RE = re.compile(r"""([A-Za-z_$][\w$]*)\s*[:=]\s*['"](\+?[\d\s()+-]{6,20})['"]""")
DATA_WA_RE = re.compile(r'data-wa\s*=\s*["\']([^"\']*)["\']')

# سياقات بتتكلم عن لينك واتساب من غير ما تكون لينك (فحص/سيليكتور)
SCAN_CONTEXT = ('indexOf(', 'href*=', 'includes(', 'querySelector', 'match(', 'startsWith(', 'test(')

problems = []
checked = 0


def rel(path):
    return os.path.relpath(path, ROOT)


def add(path, lineno, msg):
    problems.append('%s:%d: %s' % (rel(path), lineno, msg))


def is_share_file(path):
    r = rel(path).replace(os.sep, '/')
    return any(r == f or r.endswith('/' + f) for f in SHARE_ALLOWED)


def bad_number(num):
    if not num:
        return 'مفيش رقم'
    if num == 'whatsappphonenumber':
        return 'رقم وهمي من صفحة توثيق واتساب (whatsappphonenumber)'
    if num != NUMBER:
        digits = re.sub(r'\D', '', num)
        if digits.lstrip('0') == NUMBER:
            return 'الرقم %r مكتوب بشكل غير قياسي (+ أو صفر أو مسافات) — الصح %s' % (num, NUMBER)
        return 'الرقم %r مش رقمه (%s)' % (num, NUMBER)
    return None


def check_text_param(path, lineno, url):
    m = re.search(r'[?&]text=([^&]*)', url)
    if not m:
        return
    val = m.group(1)
    if not val or val.startswith(('${', "'", '"', '+')):
        return  # متبني/متشفّر في الـJS وقت التشغيل
    if re.search(r'[^\x21-\x7e]', val) or ' ' in val:
        add(path, lineno, 'النص بعد ?text= مش متشفّر: %r' % val[:40])


def check_file(path, dir_ok=False):
    global checked
    try:
        text = open(path, encoding='utf-8', errors='replace').read()
    except OSError:
        return
    low = text.lower()
    if 'wa.me' not in low and 'whatsapp' not in low:
        return

    file_has_number = NUMBER in text or dir_ok
    # أسماء المتغيرات اللي شايلة رقمه في الملف
    known = set()
    for m in ASSIGN_RE.finditer(text):
        name, val = m.group(1), m.group(2)
        digits = re.sub(r'\D', '', val)
        if digits == NUMBER or digits.endswith(NUMBER):
            known.add(name)
        elif len(digits) >= 10 and re.search(r'wa|whats', name, re.I):
            add(path, text[:m.start()].count('\n') + 1,
                'المتغير %s فيه رقم مش قياسي: %r' % (name, val))

    for m in DATA_WA_RE.finditer(text):
        why = bad_number(m.group(1).strip())
        if why:
            add(path, text[:m.start()].count('\n') + 1, 'data-wa: ' + why)

    for m in URL_RE.finditer(text):
        url = m.group(0)
        lineno = text[:m.start()].count('\n') + 1
        before = text[max(0, m.start() - 40):m.start()]
        after = text[m.end():m.end() + 30]

        if any(c in before for c in SCAN_CONTEXT):
            continue  # كود بيفحص وجود اللينك، مش لينك
        checked += 1

        # لينك متبني في الـJS: 'https://wa.me/' + var ... أو `...${var}`
        dyn_in_url = re.search(r'\$\{\s*([A-Za-z_$][\w$.]*)\s*\}', url)
        no_number = re.match(r'^(?:https?://)?wa\.me/?$', url) is not None
        dynamic = bool(dyn_in_url) or (no_number and re.match(r"""^\s*['"]\s*\+""", after))
        if dynamic:
            if dyn_in_url:
                var = dyn_in_url.group(1).split('.')[-1]
            else:
                vm = re.match(r"""^\s*['"]\s*\+\s*([A-Za-z_$][\w$.]*)""", after)
                var = (vm.group(1) if vm else '').split('.')[-1]
            if var and var not in known and not file_has_number and not re.search(r'norm|clean|digits', var, re.I):
                add(path, lineno, 'لينك واتساب متبني من %r ومش لاقي رقمه في الملف' % var)
            continue

        if url.startswith('whatsapp://send') or 'api.whatsapp.com' in url or 'web.whatsapp.com' in url:
            pm = re.search(r'[?&]phone=([^&]*)', url)
            if not pm:
                add(path, lineno, 'لينك واتساب من غير phone: %s' % url[:60])
            else:
                why = bad_number(pm.group(1).lstrip('+'))
                if why:
                    add(path, lineno, why)
            continue

        rest = url.split('wa.me', 1)[1]
        if rest.startswith('/'):
            rest = rest[1:]
        num = re.match(r'[^?&#]*', rest).group(0)
        if num == '' and 'text=' in url:
            if is_share_file(path):
                check_text_param(path, lineno, url)
                continue
            add(path, lineno, 'لينك مشاركة من غير رقم بره ملفات المشاركة: %s' % url[:70])
            continue
        why = bad_number(num)
        if why:
            add(path, lineno, why)
        check_text_param(path, lineno, url)


def main():
    files = []
    dirs_with_number = set()
    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
        for fn in filenames:
            if fn in SKIP_FILES:
                continue
            if os.path.splitext(fn)[1].lower() in EXTS:
                full = os.path.join(dirpath, fn)
                files.append(full)
                try:
                    if NUMBER in open(full, encoding='utf-8', errors='replace').read():
                        dirs_with_number.add(dirpath)
                except OSError:
                    pass
    for full in files:
        check_file(full, os.path.dirname(full) in dirs_with_number)

    if problems:
        print('لقي %d مشكلة في روابط واتساب (من %d لينك):' % (len(problems), checked))
        for p in problems:
            print('  -', p)
        return 1
    print('تمام: %d لينك واتساب، كلهم %s وبصيغة قياسية.' % (checked, NUMBER))
    return 0


if __name__ == '__main__':
    sys.exit(main())
