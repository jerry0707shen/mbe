#!/usr/bin/env python3
"""mon.py — progress of every workflow run: per phase started/finished, failures, and unit files on disk."""
import json, os, glob, time, sys, collections
B = '/root/.claude/projects/-home-user-mbe/31a79d45-63c4-58eb-99aa-00c2f75ad03d/subagents/workflows'
NAMES = {'wf_ded3f39c-af3': 'glossary', 'wf_5719e34b-30c': 'pilot', 'wf_e627be17-ded': 'torts', 'wf_ea5b6e7d-838': 'evidence', 'wf_8ab94d99-140': 'contracts',
         'wf_643cb7dd-097': 'criminal', 'wf_1dafb1a7-9f1': 'conlaw', 'wf_a59e72ce-0d1': 'property', 'wf_f96867dc-0fd': 'civpro-a', 'wf_e0b13fcd-045': 'civpro-b', 'wf_be837770-ecc': 'en-trial'}
# later runs are listed in runs.tsv: <run id>\t<name>\t<task id>
try:
    for line in open('/tmp/claude-0/s/947319725202/scratchpad/wf/runs.tsv', encoding='utf-8'):
        c = line.rstrip('\n').split('\t')
        if len(c) >= 2: NAMES[c[0]] = c[1]
except FileNotFoundError:
    pass
STOPPED = set()
try:
    STOPPED = set(open('/tmp/claude-0/s/947319725202/scratchpad/wf/stopped.txt', encoding='utf-8').read().split())
except FileNotFoundError:
    pass
extra = [a for a in sys.argv[1:] if a.startswith('wf_')]
verbose = '-v' in sys.argv
tot = collections.Counter()
for d in sorted(glob.glob(B + '/wf_*'), key=os.path.getmtime):
    rid = os.path.basename(d)
    name = NAMES.get(rid, rid)
    started = {}; done = {}; failed = []
    for line in open(os.path.join(d, 'journal.jsonl'), encoding='utf-8'):
        try: o = json.loads(line)
        except Exception: continue
        if o.get('type') == 'started': started[o['agentId']] = (o.get('label', ''), o.get('phase', ''))
        elif o.get('type') == 'result': done[o['agentId']] = o.get('result')
        elif o.get('type') not in ('launched',): failed.append((o.get('type'), o.get('agentId'), json.dumps(o, ensure_ascii=False)[:200]))
    ph = collections.OrderedDict()
    for aid, (label, phase) in started.items():
        p = ph.setdefault(phase, [0, 0, 0])
        p[0] += 1
        if aid in done:
            p[1] += 1
            if done[aid] is None: p[2] += 1
    running = [(started[a][0], int(time.time() - os.path.getmtime(os.path.join(d, f'agent-{a}.jsonl')))) for a in started if a not in done and os.path.exists(os.path.join(d, f'agent-{a}.jsonl'))]
    if 'run-' + name in STOPPED or name in STOPPED:
        s0 = '  '.join(f"{k} {v[1]}/{v[0]}" for k, v in ph.items() if k)
        print(f"{name:<10} {s0}   已停止（后续由 post-* 接手）")
        continue
    s = '  '.join(f"{k} {v[1]}/{v[0]}" + (f"(空{v[2]})" if v[2] else '') for k, v in ph.items())
    stuck = [f"{l}:{t}s" for l, t in running if t > 900]
    print(f"{name:<10} {s}   运行中 {len(running)}" + (f"  久无动静: {', '.join(stuck)}" if stuck else '') + (f"  其他事件: {failed[:3]}" if failed else ''))
    for k, v in ph.items(): tot[k + ' done'] += v[1]; tot[k + ' started'] += v[0]
    tot['running'] += len(running)
    if verbose:
        for l, t in sorted(running): print(f"      {l:<24} idle {t}s")
print('合计:', dict(tot))
n = 0
for s in ['civpro', 'conlaw', 'contracts', 'criminal', 'evidence', 'property', 'torts']:
    fs = glob.glob(f'/home/user/mbe/bar-study-notes/content/{s}/*.md')
    n += len(fs)
    print(f"  {s}: {len(fs)} 个文件", end='')
print(f"\n  共 {n} 个单元文件已落盘；{time.strftime('%H:%M:%S', time.gmtime())} UTC")
