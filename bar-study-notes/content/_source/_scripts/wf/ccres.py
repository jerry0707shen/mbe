#!/usr/bin/env python3
# Print results of finished condense / ccheck agents from workflow journals.
import json, os, sys, glob
BASE='/root/.claude/projects/-home-user-mbe/31a79d45-63c4-58eb-99aa-00c2f75ad03d/subagents/workflows/'
runs=[l.rstrip('\n').split('\t') for l in open('/tmp/claude-0/s/947319725202/scratchpad/wf/runs.tsv') if l.strip()]
want=sys.argv[1:] 
for r in runs:
    if len(r)<2: continue
    rid,name=r[0],r[1]
    if not (name.startswith('condense-') or name.startswith('finish-')): continue
    if want and not any(w in name for w in want): continue
    j=BASE+rid+'/journal.jsonl'
    if not os.path.exists(j): continue
    started={}
    for line in open(j):
        try: o=json.loads(line)
        except Exception: continue
        if o.get('type')=='started' or o.get('type')=='start':
            started[o.get('id') or o.get('agentId')]=o.get('label')
        if o.get('type')=='result':
            lab=o.get('label') or started.get(o.get('id') or o.get('agentId')) or ''
            if lab.startswith('condense:') or lab.startswith('ccheck:'):
                v=o.get('result') if 'result' in o else o.get('value')
                print('=====',name,lab)
                s=json.dumps(v,ensure_ascii=False,indent=1) if not isinstance(v,str) else v
                print(s[:6000])
