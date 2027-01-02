#!/usr/bin/env python3
"""termgaps.py <subject> — add terminology opinions to gaps-<subject>.json (run after mkgaps.py):
   1. book-wide decisions (term-decisions.json, from the terms-decide workflow): every file that still uses a replaced translation;
   2. what tools/terms.mjs finds in the subject now: glosses that differ from the glossary, and terms outside the glossary glossed two ways."""
import json, sys, os, re, subprocess, collections
ROOT='/home/user/mbe/bar-study-notes/'
WF='/tmp/claude-0/s/947319725202/scratchpad/wf/'
s=sys.argv[1]
gp=WF+f'gaps-{s}.json'
gaps=json.load(open(gp,encoding='utf8'))
for f in list(gaps): gaps[f]=[g for g in gaps[f] if g.get('lens')!='terms']      # idempotent
units=[u for u in json.load(open(ROOT+'content/_source/units.json')) if u['subject']==s and u['chapter']!='0']
decisions=json.load(open(WF+'term-decisions.json',encoding='utf8')) if os.path.exists(WF+'term-decisions.json') else []
added=collections.Counter()
for u in units:
    p=ROOT+f"content/{s}/{u['name']}.md"
    if not os.path.exists(p): continue
    lines=open(p,encoding='utf8').read().split('\n')
    items=[]
    for d in decisions:
        hits=[]
        for fs in d.get('find') or []:
            if not fs or fs==d['zh']: continue
            for k,l in enumerate(lines):
                if fs in l: hits.append((k+1,fs))
        if not hits: continue
        where='、'.join(f'第 {k} 行“{fs}”' for k,fs in hits[:12])+(f' 等共 {len(hits)} 处' if len(hits)>12 else '')
        senses=''.join(f"；{x['where']}用“{x['zh']}”" for x in d.get('senses') or [])
        items.append(f"- {d['en']}：全书统一译作“{d['zh']}”{senses}。本文件 {where}。理由：{d.get('reason','')}")
    if items:
        gaps.setdefault(u['name'],[]).append({"file":u['name'],"code":"","topic":"全书术语译名统一（总编决定）","kind":"contradiction","severity":"medium","lens":"terms",
            "detail":"全书七科的术语译名已经统一，下列术语在本文件里还有旧的译法，请改为统一的译名：指这一法律概念的地方都改（标题、规则框、正文、例题、图表、表格），第一次出现处写成“**译名**（English）”；作普通词语使用的不改；改后读一遍上下文，句子要通顺。术语表 content/glossary/"+s+".tsv 已按决定更新，以它为准。\n"+'\n'.join(items)})
        added['decision']+=len(items)
# what the checker finds now
out=WF+f'_terms-{s}.json'
subprocess.run(['node','tools/terms.mjs',s,'--json',out],cwd=ROOT,stdout=subprocess.DEVNULL,check=True)
found=json.load(open(out,encoding='utf8'))['byFile'].get(s,{})
for f,recs in found.items():
    if f not in {u['name'] for u in units}: continue
    a=[r for r in recs if r.get('glossary')]; b=[r for r in recs if not r.get('glossary')]
    items=[]
    for r in a: items.append(f"- 第 {r['line']} 行：“…{r['found'][-8:]}（{r['en']}）”，术语表作“{r['glossary']}”。原文：{r['text'][:90]}")
    seen=set()
    for r in b:
        if r['en'].lower() in seen: continue
        seen.add(r['en'].lower())
        items.append(f"- {r['en']}：全科有几种译法（{' / '.join('…'+v for v in r.get('variants',[]))}），本文件第 {r['line']} 行作“…{r['found'][-8:]}”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。")
    if items:
        gaps.setdefault(f,[]).append({"file":f,"code":"","topic":"术语与术语表不一致（检查工具发现）","kind":"contradiction","severity":"low","lens":"terms",
            "detail":"检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n"+'\n'.join(items)})
        added['checker']+=len(items)
gaps={f:v for f,v in gaps.items() if v}
json.dump(gaps,open(gp,'w',encoding='utf8'),ensure_ascii=False,indent=1)
print(f"{s}: terminology opinions added: {dict(added)}; files with opinions now {len(gaps)}")
