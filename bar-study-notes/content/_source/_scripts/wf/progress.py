#!/usr/bin/env python3
"""progress.py [filter…] — one line per workflow run: started/finished per stage, from the journals."""
import json, os, sys, collections
BASE = '/root/.claude/projects/-home-user-mbe/31a79d45-63c4-58eb-99aa-00c2f75ad03d/subagents/workflows'
WF = '/tmp/claude-0/s/947319725202/scratchpad/wf'
runs = [('wf_5719e34b-30c', 'pilot', 'w8v1p1637'), ('wf_be837770-ecc', 'en-trial', 'wmp9ev9ac'),
        ('wf_643cb7dd-097', 'run-criminal', 'w2o7an5ma')]
for line in open(os.path.join(WF, 'runs.tsv')):
    p = line.rstrip('\n').split('\t')
    if len(p) >= 2 and p[0].startswith('wf_'):
        runs.append((p[0], p[1], p[2] if len(p) > 2 else ''))
flt = sys.argv[1:]
for rid, name, tid in runs:
    if flt and not any(f in name for f in flt):
        continue
    j = os.path.join(BASE, rid, 'journal.jsonl')
    if not os.path.exists(j):
        print(f'{name:22s} (no journal)'); continue
    started, done, lab = collections.Counter(), collections.Counter(), {}
    for l in open(j):
        try: e = json.loads(l)
        except Exception: continue
        if e.get('type') == 'started':
            lab[e.get('agentId')] = e.get('label') or '?'
            started[(e.get('label') or '?').split()[0].split(':')[0]] += 1
        elif e.get('type') == 'result':
            done[(lab.get(e.get('agentId')) or '?').split()[0].split(':')[0]] += 1
    parts = [f'{k} {done[k]}/{started[k]}' for k in started]
    running = sum(started.values()) - sum(done.values())
    print(f'{name:22s} running {running:2d} | ' + ' · '.join(parts))
