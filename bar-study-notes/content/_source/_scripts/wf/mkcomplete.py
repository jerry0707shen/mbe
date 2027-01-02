#!/usr/bin/env python3
"""mkcomplete.py audit <subject>                      → audit-<subject>.js
   mkcomplete.py complete <subject> <gaps.json> <parts> [--no-overview]  → complete-<subject>-<k>.js
   mkcomplete.py complete <subject> <gaps.json> --like post-<base>-<k>.js [--plus A-1,G-4] [--overview] [--chunk 4]
                                                       → complete-<subject>-<tag>.js with the same units as that post script
                                                         (--chunk: split into workflows of at most that many units, tags <tag>a, <tag>b …)
   gaps.json: {"A-2": [gap, …], …} (the byFile value returned by the audit workflow)"""
import json, sys, re
ROOT='/home/user/mbe/bar-study-notes/content/'
WF='/tmp/claude-0/s/947319725202/scratchpad/wf/'
NAMES={"civpro":"民事诉讼法","conlaw":"宪法","contracts":"合同法","criminal":"刑法与刑事诉讼法","evidence":"证据法","property":"不动产法","torts":"侵权法"}
mode, s = sys.argv[1], sys.argv[2]
allu=[u for u in json.load(open(ROOT+'_source/units.json')) if u['subject']==s]
units=[u for u in allu if u['chapter']!='0']
bych={}
for u in units: bych.setdefault(u['chapter'],[]).append(u)
files=[]
for u in units:
    last=bych[u['chapter']][-1]['name']==u['name']
    nxt=''
    if last:
        tops=[c for x in bych[u['chapter']] for c in x['codes'] if re.fullmatch(r'[^.()]+\.\d+',c)]
        if tops:
            pre,num=tops[-1].rsplit('.',1)
            nxt=f"{pre}.{max(int(c.rsplit('.',1)[1]) for c in tops)+1}"
    files.append({"name":u['name'],"codes":u['codes'],"title":u['title'],"next":nxt})
args={"subject":s,"subjectName":NAMES[s],"caRequired":s in('civpro','evidence'),"files":files}
FILLONLY='--fill-only' in sys.argv
CONDONLY='--condense-only' in sys.argv          # units that already have their English: strip first (stripen.py), then inventory → condense → check
CONDENSE=CONDONLY or '--condense' in sys.argv   # --condense alone: condense, then add English by the revised guide (ENGLISH2.md), review, fix, verify
EN2=CONDENSE or '--en2' in sys.argv
if FILLONLY: args["fillOnly"]=True
if CONDENSE: args["condense"]=True
if CONDONLY: args["condenseOnly"]=True
if EN2 and not CONDONLY: args["en2"]=True
if EN2 and '--no-tool-check' not in sys.argv:
    assert 'en2' in open(ROOT+'../tools/lib/lint.mjs',encoding='utf8').read(), 'tools do not support --en2 yet'
PREFIX='fill' if FILLONLY else 'condense' if CONDONLY else 'finish' if CONDENSE else 'complete'
sys.path.insert(0,WF)
from hanzi import measure, count
import os
CNOTES=json.load(open(WF+'cond-notes.json',encoding='utf8')) if os.path.exists(WF+'cond-notes.json') else {}
def budget(name):
    cur=measure(ROOT+f'{s}/{name}.md')['total']
    old=sum(count(open(p,encoding='utf8').read()) for p in (ROOT+f'_source/{s}/{name}.old.txt',ROOT+f'_source/{s}/{name}.drills.txt') if os.path.exists(p))
    keep=0.60 if not old else min(0.78,max(0.48,0.886*(cur/old)**-0.4))
    tgt=int(round(cur*keep/100.0))*100
    return {"cur":cur,"old":old,"target":tgt,"lo":int(tgt*0.93/100)*100,"hi":int(round(tgt*1.06/100))*100}

if mode=='audit':
    t=open(WF+'audit-subject.js',encoding='utf8').read()
    assert "/*ARGS*/{}" in t
    t=t.replace("/*ARGS*/{}",json.dumps(args,ensure_ascii=False)).replace("name: 'audit-subject'",f"name: 'audit-{s}'")
    open(WF+f'audit-{s}.js','w',encoding='utf8').write(t)
    print(f'audit-{s}.js', len(files), 'files')
else:
    gaps={} if sys.argv[3]=='-' else json.load(open(sys.argv[3],encoding='utf8'))
    like=sys.argv[sys.argv.index('--like')+1] if '--like' in sys.argv else ''
    plus=[x for x in (sys.argv[sys.argv.index('--plus')+1].split(',') if '--plus' in sys.argv else []) if x]
    parts=1 if like else int(sys.argv[4])
    nextof={f['name']:f['next'] for f in files}
    def mk(u):
        return {"subject":s,"subjectName":NAMES[s],"name":u['name'],"chapter":u['chapter'],"code":u['code'],"title":u['title'],"en":u['en'],
                "part":u['part'],"parts":u['parts'],"codes":u['codes'],"next":nextof.get(u['name'],''),"overview":u['chapter']=='0',
                **(budget(u['name']) if CONDENSE and u['chapter']!='0' and os.path.exists(ROOT+f"{s}/{u['name']}.md") else {}),
                **({"note":CNOTES[f"{s}/{u['name']}"]} if f"{s}/{u['name']}" in CNOTES else {})}
    todo=[mk(u) for u in allu if u['chapter']!='0']
    ov=[mk(u) for u in allu if u['chapter']=='0']
    # files with gaps take longer; spread them evenly, and put the overview in the first group
    todo.sort(key=lambda u: -len(gaps.get(u['name'],[])))
    tags=[str(k+1) for k in range(parts)]
    if like:
        # one group with the units of a post-<base>-<k>.js script (plus --plus names; the overview only with --overview)
        if like.startswith('units:'):
            # explicit list: --like units:A-2,C-1 --tag 4
            want=[x for x in like[6:].split(',') if x]+plus
        else:
            m=re.search(r'^const units = (\[.*\])\s*$',open(WF+like,encoding='utf8').read(),re.M)
            want=[x['name'] for x in json.loads(m.group(1))]+plus
        missing=[n for n in want if n not in {u['name'] for u in todo}]
        assert not missing, missing
        g=[u for u in todo if u['name'] in want]
        tag=sys.argv[sys.argv.index('--tag')+1] if '--tag' in sys.argv else (re.sub(r'^post-[a-z]+-?','',re.sub(r'\.js$','',like)) or '1')
        if ov and '--overview' in sys.argv: g=ov+g
        chunk=int(sys.argv[sys.argv.index('--chunk')+1]) if '--chunk' in sys.argv else 0
        if chunk and len(g)>chunk:
            # several small workflows instead of one: a workflow runs at most 8 agents at a time,
            # and the review stage needs three per unit
            n=-(-len(g)//chunk)
            groups=[[] for _ in range(n)]
            for i,u in enumerate(g): groups[i%n].append(u)
            tags=[tag+chr(97+k) for k in range(n)]
        else:
            groups=[g]; tags=[tag]
    else:
        groups=[[] for _ in range(parts)]
        for i,u in enumerate(todo): groups[i%parts].append(u)
        if ov and '--no-overview' not in sys.argv: groups[0]=ov+groups[0]
    base=open(WF+'complete-units.js',encoding='utf8').read()
    adding=[{"file":n,"code":g.get('code',''),"topic":g['topic']} for n,v in gaps.items() for g in v if g.get('kind')=='missing' or g.get('severity')=='high']
    for a in ("/*ARGS*/{}","/*UNITS*/[]","/*GAPS*/{}","/*ADDING*/[]","name: 'complete-units'"): assert base.count(a)==1, a
    for k,g in enumerate(groups):
        names={u['name'] for u in g}
        t=base.replace("/*ARGS*/{}",json.dumps(args,ensure_ascii=False)).replace("/*UNITS*/[]",json.dumps(g,ensure_ascii=False)) \
              .replace("/*ADDING*/[]",json.dumps(adding,ensure_ascii=False) if any(u['overview'] for u in g) else '[]').replace("/*GAPS*/{}",json.dumps({n:v for n,v in gaps.items() if n in names},ensure_ascii=False)).replace("name: 'complete-units'",f"name: '{PREFIX}-{s}-{tags[k]}'")
        if '--detail' in sys.argv: t=t.replace("const detail = false","const detail = true")
        open(WF+f'{PREFIX}-{s}-{tags[k]}.js','w',encoding='utf8').write(t)
        print(f'{PREFIX}-{s}-{tags[k]}.js', *( [' '.join(f"{u['name']}:{u['cur']}→{u['target']}" for u in g if 'cur' in u)] if CONDENSE else [] ), len(g), ' '.join(u['name']+(f"({len(gaps.get(u['name'],[]))})" if gaps.get(u['name']) else '') for u in g))
    unknown=[n for n in gaps if n not in {u['name'] for u in todo}]
    if unknown: print('!! gaps for unknown files:', unknown)
