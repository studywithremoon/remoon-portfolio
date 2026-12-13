import re,os,sys
BAD=re.compile(r'(^|[\s،.:؛"\'(«])سريع(ة)?([\s،.:؛)"\'»)]|$)')
META=re.compile(r'<meta[^>]*(?:name|property)=["\'](?:description|og:description|twitter:description)["\'][^>]*content=["\']([^"\']*)["\']',re.I)
META2=re.compile(r'<meta[^>]*content=["\']([^"\']*)["\'][^>]*(?:name|property)=["\'](?:description|og:description|twitter:description)["\']',re.I)
bad=[]
for root,dirs,files in os.walk('.'):
    dirs[:]=[d for d in dirs if d not in ('.git','node_modules')]
    for fn in files:
        if not fn.endswith('.html'): continue
        path=os.path.join(root,fn)
        try: s=open(path,encoding='utf-8').read()
        except Exception: continue
        for rx in (META,META2):
            for m in rx.finditer(s):
                v=m.group(1)
                if BAD.search(v):
                    bad.append((path,v[:90]))
if bad:
    print('FAIL: a speed claim is back in a meta description')
    for p,v in bad[:20]: print(' -',p,'|',v)
    sys.exit(1)
print('ok: no speed claim in any meta description')
