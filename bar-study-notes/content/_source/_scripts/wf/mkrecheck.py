#!/usr/bin/env python3
"""mkrecheck.py <workflow name> [<workflow name> …] [--tag X] [--units A-1,B-2] [--force]
For a finished condense-<s>-<tag> or finish-<s>-<tag> workflow that was launched before the template had the further
check rounds: generate recheck-<s>-<tag>.js. It runs round 2 (and, while a round still finds three or more things,
rounds 3 and 4) of the condensation check on the same units: a new reviewer recounts the backup section by section,
starting from the mechanical list of lostscan.py. The result of the first check is read from the journal of the
finished run and handed to the reviewers.
  --units   only these units of the workflow
  --force   also for a workflow whose script already has the further rounds (a follow-up after four rounds were not enough:
            the earlier rounds' results are merged into the prior)
Prints the script to launch (Workflow scriptPath), then record it:  rec.py <runId> recheck-<s>-<tag> <taskId>"""
import json, os, re, subprocess, sys
S = '/tmp/claude-0/s/947319725202/scratchpad/'
WF = S + 'wf/'
ROOT = '/home/user/mbe/bar-study-notes/'
RUNS = '/root/.claude/projects/-home-user-mbe/31a79d45-63c4-58eb-99aa-00c2f75ad03d/subagents/workflows/'
argv = sys.argv[1:]
def opt(name):
    return argv[argv.index(name) + 1] if name in argv else ''
skip = set()
for o in ('--tag', '--units'):
    if o in argv: skip.add(argv.index(o) + 1)
names = [a for k, a in enumerate(argv) if not a.startswith('--') and k not in skip]
only = [x for x in opt('--units').split(',') if x]
force = '--force' in argv
runs = {}
for line in open(WF + 'runs.tsv', encoding='utf8'):
    p = line.rstrip('\n').split('\t')
    if len(p) >= 2: runs.setdefault(p[1], []).append(p[0])
base = open(WF + 'complete-units.js', encoding='utf8').read()
for a in ("/*ARGS*/{}", "/*UNITS*/[]", "/*GAPS*/{}", "/*ADDING*/[]", "name: 'complete-units'"): assert base.count(a) == 1, a
assert 'cchk2Prompt' in base
CK = ['ccheck', 'ccheck2', 'ccheck3', 'ccheck4']
for name in names:
    m = re.fullmatch(r'(condense|finish|recheck)-([a-z]+)-(.+)', name)
    if not m: print(name, ': not a condense / finish / recheck workflow'); continue
    kind, s, tag = m.groups()
    src = WF + name + '.js'
    if not os.path.exists(src): print(name, ': no script', src); continue
    t = open(src, encoding='utf8').read()
    if 'cchk2Prompt' in t and kind != 'recheck' and not force:
        print(name, ': its script already runs the further rounds; nothing to do (use --force for a follow-up)'); continue
    mu = re.search(r'^const units = (\[.*\])\s*$', t, re.M)
    mc = re.search(r'^const cfg = (?:/\*ARGS\*/)?(\{.*\})\s*$', t, re.M)
    if not mu or not mc: print(name, ': cannot read units / cfg from the script'); continue
    units, cfg = json.loads(mu.group(1)), json.loads(mc.group(1))
    # results of the check rounds so far, from every run of this workflow (and of earlier rechecks of the same units)
    res = {}
    for nm in [name] + [n for n in runs if re.fullmatch(rf'recheck-{s}-.+', n)]:
        for rid in runs.get(nm, []):
            jp = RUNS + rid + '/journal.jsonl'
            if not os.path.exists(jp): continue
            started = {}
            for line in open(jp, encoding='utf8'):
                try: o = json.loads(line)
                except Exception: continue
                if o.get('type') == 'started' and o.get('label'): started[o.get('key')] = o['label']
                elif o.get('type') == 'result' and isinstance(o.get('result'), dict):
                    lab = started.get(o.get('key'), '')
                    mm = re.fullmatch(r'(ccheck\d?):([a-z]+)/(\S+)', lab)
                    if mm and mm.group(2) == s: res.setdefault(mm.group(3), []).append((mm.group(1), o['result']))
    todo = []
    for u in units:
        if u.get('overview') or (only and u['name'] not in only): continue
        n = u['name']
        bak = f'{S}condense/{s}/{n}.before.md'
        if not os.path.exists(bak): print(f'  {n}: no backup {bak} — not condensed yet, skipped'); continue
        rounds = res.get(n, [])
        if not rounds: print(f'  {n}: no first check result in the journal (the reviewers will be told so)')
        prior = None
        if rounds:
            prior = {'restored': [x for _, r in rounds for x in (r.get('restored') or [])],
                     'altered': [x for _, r in rounds for x in (r.get('altered') or [])],
                     'restoredFigures': [x for _, r in rounds for x in (r.get('restoredFigures') or [])],
                     'open': [x for _, r in rounds for x in (r.get('open') or [])],
                     'items': rounds[0][1].get('items'), 'after': rounds[-1][1].get('after'),
                     'figuresBefore': rounds[-1][1].get('figuresBefore'), 'figuresAfter': rounds[-1][1].get('figuresAfter'),
                     'checkPassed': rounds[-1][1].get('checkPassed'), 'verdict': rounds[-1][1].get('verdict')}
        v = dict(u); v['prior'] = prior
        if kind == 'finish' or u.get('laterEdits'): v['laterEdits'] = True
        if 'cur' not in v:
            print(f'  {n}: the unit has no size / target in {name}.js, skipped'); continue
        todo.append(v)
    if not todo: print(name, ': nothing to recheck'); continue
    cfg2 = {k: v for k, v in cfg.items() if k != 'fillOnly'}
    cfg2.update({'condense': True, 'condenseOnly': True, 'recheckOnly': True, 'en2': True})
    tg = opt('--tag') or (tag + ('x' if kind == 'recheck' else ''))
    out = f'recheck-{s}-{tg}'
    js = base.replace("/*ARGS*/{}", json.dumps(cfg2, ensure_ascii=False)).replace("/*UNITS*/[]", json.dumps(todo, ensure_ascii=False)) \
             .replace("/*ADDING*/[]", '[]').replace("/*GAPS*/{}", '{}').replace("name: 'complete-units'", f"name: '{out}'")
    open(WF + out + '.js', 'w', encoding='utf8').write(js)
    print(f'{out}.js  ' + ' '.join(f"{u['name']}(首轮补回{len((u['prior'] or {}).get('restored') or [])} 改正{len((u['prior'] or {}).get('altered') or [])}{' 补过英文' if u.get('laterEdits') else ''})" for u in todo))
    r = subprocess.run(f'node {WF}_run6.mjs {WF}{out}.js', shell=True, cwd=S, capture_output=True, text=True)
    print('  dry run:', ' / '.join((r.stdout + r.stderr).strip().split('\n')[-2:])[:300])
    print('  LAUNCH →', WF + out + '.js')
