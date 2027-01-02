#!/usr/bin/env python3
"""ready.py [subject…]  — which units have finished the Chinese review stage (post/pilot 'final' result present)
and have not been handed to a completion workflow yet (launched.txt lists 'subject/UNIT' per line)."""
import json, os, re, sys, collections
WF='/tmp/claude-0/s/947319725202/scratchpad/wf/'
RUNS='/root/.claude/projects/-home-user-mbe/31a79d45-63c4-58eb-99aa-00c2f75ad03d/subagents/workflows/'
ROOT='/home/user/mbe/bar-study-notes/content/'
want=set(sys.argv[1:])
runs=[('wf_5719e34b-30c','pilot')]
for line in open(WF+'runs.tsv',encoding='utf8'):
    p=line.rstrip('\n').split('\t')
    if len(p)>=2 and p[1].startswith('post-'): runs.append((p[0],p[1]))
done=set(); failed=set()
for run,name in runs:
    jp=RUNS+run+'/journal.jsonl'
    if not os.path.exists(jp): continue
    started={}
    for line in open(jp,encoding='utf8'):
        o=json.loads(line)
        if o.get('type')=='started' and o.get('label'): started[o['key']]=o['label']
        elif o.get('type')=='result':
            m=re.match(r'^final ([a-z]+)/(\S+)$',started.get(o['key'],''))
            if m:
                (done if o.get('result') is not None else failed).add(f'{m.group(1)}/{m.group(2)}')
launched=set(x.strip() for x in open(WF+'launched.txt',encoding='utf8')) if os.path.exists(WF+'launched.txt') else set()
units=json.load(open(ROOT+'_source/units.json'))
by=collections.defaultdict(lambda: {'ready':[], 'wait':[], 'launched':[]})
for u in units:
    if u['chapter']=='0': continue
    k=f"{u['subject']}/{u['name']}"
    b=by[u['subject']]
    (b['launched'] if k in launched else b['ready'] if k in done else b['wait']).append(u['name'])
for s in sorted(by):
    if want and s not in want: continue
    b=by[s]
    audit=os.path.exists(WF+f'gaps-{s}.json')
    print(f"{s:<10} audit {'yes' if audit else 'no '}  launched {len(b['launched']):2}  ready {len(b['ready']):2}  waiting {len(b['wait']):2}  | ready: {' '.join(b['ready'])}")
if failed: print('final returned null:', sorted(failed))
