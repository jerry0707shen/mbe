#!/usr/bin/env python3
"""mkgaps.py <subject> <audit run id> — collect the audit critics' opinions from the run's journal,
group them by unit file and write gaps-<subject>.json (input of mkcomplete.py complete)."""
import json, sys, re, collections
ROOT='/home/user/mbe/bar-study-notes/content/'
WF='/tmp/claude-0/s/947319725202/scratchpad/wf/'
RUNS='/root/.claude/projects/-home-user-mbe/31a79d45-63c4-58eb-99aa-00c2f75ad03d/subagents/workflows/'
s, run = sys.argv[1], sys.argv[2]
units=[u for u in json.load(open(ROOT+'_source/units.json')) if u['subject']==s and u['chapter']!='0']
names={u['name'] for u in units}
bycode={c:u['name'] for u in units for c in u['codes']}
lastof={}
for u in units: lastof[u['chapter']]=u['name']
started={}; results={}
for line in open(RUNS+run+'/journal.jsonl',encoding='utf8'):
    o=json.loads(line)
    if o.get('type')=='started' and o.get('label'): started[o['key']]=o['label']
    elif o.get('type')=='result': results[started.get(o['key'],'?')]=o.get('result')
lenses=['scope','mbe','essay','consistency']
byfile=collections.defaultdict(list); orphan=[]; stats={}
for l in lenses:
    r=results.get(f'audit {s}:{l}')
    stats[l]=None if r is None else len(r.get('gaps') or [])
    for g in (r or {}).get('gaps') or []:
        g=dict(g); g['lens']=l
        f=re.sub(r'\.md$','',re.sub(r'^.*/','',str(g.get('file') or '').strip()))
        if f not in names:
            # try the section code, then the chapter letter
            code=str(g.get('code') or '').strip()
            m=re.match(r'^([A-Z][0-9]?|P1)[.-]',f+'.') if f else None
            if code in bycode: f=bycode[code]
            elif re.sub(r'\(.*$','',code) in bycode: f=bycode[re.sub(r'\(.*$','',code)]
            elif code.split('.')[0] in lastof: f=lastof[code.split('.')[0]]
            elif m and m.group(1) in lastof: f=lastof[m.group(1)]
            else: orphan.append(g); continue
        g['file']=f
        byfile[f].append(g)
# items found by hand (wf/manual-gaps.json: {subject: [gap, …]}) go through the same mapping
import os
if os.path.exists(WF+'manual-gaps.json'):
    for g in json.load(open(WF+'manual-gaps.json',encoding='utf8')).get(s,[]):
        g=dict(g); g.setdefault('lens','manual'); g.setdefault('severity','medium'); g.setdefault('kind','inconsistent')
        if g.get('file') in names: byfile[g['file']].append(g)
        else: orphan.append(g)
json.dump(byfile,open(WF+f'gaps-{s}.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
json.dump(orphan,open(WF+f'gaps-{s}-orphan.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
tot=sum(len(v) for v in byfile.values())
sev=collections.Counter(g['severity'] for v in byfile.values() for g in v)
kind=collections.Counter(g['kind'] for v in byfile.values() for g in v)
print(f"{s}: critics {stats}; {tot} opinions on {len(byfile)} of {len(units)} files; severity {dict(sev)}; kind {dict(kind)}; orphan {len(orphan)}")
for f in sorted(byfile, key=lambda x: [u['name'] for u in units].index(x)):
    print(f"  {f:<6} {len(byfile[f]):>2}  " + ' | '.join(f"[{g['lens'][0]}{g['severity'][0]}] {g['topic'][:26]}" for g in byfile[f])[:230])
for g in orphan: print('  ORPHAN', g.get('file'), g.get('code'), g['topic'][:60])
