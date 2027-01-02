# Bilingual term pairs from the old notes, to keep translations consistent in the rewrite.
import re, json, collections, os, sys
base='old/units'
out='/home/user/mbe/bar-study-notes/content/glossary'
os.makedirs(out, exist_ok=True)
pat=re.compile(r"([A-Z][A-Za-z0-9'’\-\./&,§ ]{2,70}?)\s*（([^（）\n]{1,24})）")
pat2=re.compile(r"([\u4e00-\u9fff]{2,16})\s*[（(]([A-Z][A-Za-z0-9'’\-\./& ]{2,60})[）)]")
tot=0
for sub in sorted(os.listdir(base)):
    d=os.path.join(base,sub)
    if not os.path.isdir(d): continue
    pairs=collections.defaultdict(collections.Counter)
    for f in sorted(os.listdir(d)):
        if not f.endswith('.old.txt'): continue
        t=open(os.path.join(d,f),encoding='utf-8').read().replace('**','')
        for m in pat.finditer(t):
            en=m.group(1).strip(' ,.'); zh=m.group(2).strip()
            if re.search(r'[A-Za-z]{3}',zh) and not re.search(r'[\u4e00-\u9fff]',zh): continue
            if not re.search(r'[\u4e00-\u9fff]',zh): continue
            if len(en.split())>7: continue
            pairs[en][zh]+=1
        for m in pat2.finditer(t):
            zh=m.group(1); en=m.group(2).strip(' ,.')
            if len(en.split())>7: continue
            pairs[en][zh]+=1
    rows=[]
    for en,c in pairs.items():
        zh,n=c.most_common(1)[0]
        total=sum(c.values())
        rows.append((total,en,zh,[z for z,_ in c.most_common(3)][1:]))
    rows.sort(key=lambda r:(-r[0],r[1].lower()))
    with open(os.path.join(out,sub+'.tsv'),'w',encoding='utf-8') as fh:
        fh.write('# English\t中文\t旧笔记中的其他译法\n')
        for total,en,zh,alts in rows:
            fh.write(f"{en}\t{zh}\t{'；'.join(alts)}\n")
    tot+=len(rows)
    print(sub,len(rows),os.path.getsize(os.path.join(out,sub+'.tsv')))
print(tot)
