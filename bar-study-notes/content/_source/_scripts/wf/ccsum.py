#!/usr/bin/env python3
# One line per finished condense / ccheck agent: sizes, verdict, counts.
import json, os, sys
BASE='/root/.claude/projects/-home-user-mbe/31a79d45-63c4-58eb-99aa-00c2f75ad03d/subagents/workflows/'
runs=[l.rstrip('\n').split('\t') for l in open('/tmp/claude-0/s/947319725202/scratchpad/wf/runs.tsv') if l.strip()]
rows={}
for r in runs:
    if len(r)<2: continue
    rid,name=r[0],r[1]
    if not (name.startswith('condense-') or name.startswith('finish-')): continue
    j=BASE+rid+'/journal.jsonl'
    if not os.path.exists(j): continue
    started={}
    for line in open(j):
        try: o=json.loads(line)
        except Exception: continue
        if o.get('type') in ('started','start'):
            started[o.get('id') or o.get('agentId')]=o.get('label')
        if o.get('type')!='result': continue
        lab=o.get('label') or started.get(o.get('id') or o.get('agentId')) or ''
        v=o.get('result') if 'result' in o else o.get('value')
        if not isinstance(v,dict): continue
        if lab.startswith('condense:'):
            u=lab.split(':',1)[1]
            rows.setdefault(u,{})['c']=v
        elif lab.startswith('ccheck:'):
            u=lab.split(':',1)[1]
            rows.setdefault(u,{})['k']=v
        elif lab.startswith('inventory:'):
            u=lab.split(':',1)[1]
            rows.setdefault(u,{})['i']=v
for u in sorted(rows):
    d=rows[u]; c=d.get('c'); k=d.get('k'); i=d.get('i') or {}
    if not c and not k: continue
    s=u.ljust(16)
    if c: s+=' 压缩 %s→%s 删例%d 删图%d 存疑%d'%(c.get('before'),c.get('after'),len(c.get('removedExamples') or []),len(c.get('removedFigures') or []),len(c.get('unsure') or []))
    if k: s+=' | 核对 条目%s 补回%d 改义%d 补图%d 终%s %s'%(k.get('items'),len(k.get('restored') or []),len(k.get('altered') or []),len(k.get('restoredFigures') or []),k.get('after'),k.get('verdict'))
    print(s)
