#!/usr/bin/env python3
"""after.py <task id> [<task id> …] [--dry]
What to do when a fill-only workflow (fill-*) or a completion workflow (complete-*) has finished.
  fill-<s>-<tag>      → finish-<s>-<tag>.js    (inventory → condense → check → English by ENGLISH2.md → review → fix → verify)
  complete-<s>-<tag>  → strip the English sentences outside rule boxes (a copy of the long version is kept in
                        scratchpad/condense/<s>/<U>.full.md), check with --en2, then condense-<s>-<tag>.js
                        (inventory → condense → check)
Prints what was found (failed units, units that need work), generates the next script and dry-runs it.
The script is not launched here: launch it with the Workflow tool, then record it with  rec.py <runId> <name> <taskId>."""
import json, os, re, shutil, subprocess, sys
S = '/tmp/claude-0/s/947319725202/scratchpad/'
WF = S + 'wf/'
ROOT = '/home/user/mbe/bar-study-notes/'
TASKS = '/tmp/claude-0/-home-user-mbe/31a79d45-63c4-58eb-99aa-00c2f75ad03d/tasks/'
dry = '--dry' in sys.argv
ids = [a for a in sys.argv[1:] if not a.startswith('--')]
runs = {}
for line in open(WF + 'runs.tsv', encoding='utf8'):
    p = line.rstrip('\n').split('\t')
    if len(p) >= 3: runs[p[2]] = p[1]
def sh(cmd, cwd=None):
    r = subprocess.run(cmd, shell=True, cwd=cwd, capture_output=True, text=True)
    return r.returncode, (r.stdout + r.stderr).strip()
for tid in ids:
    name = runs.get(tid)
    if not name: print(tid, 'not in runs.tsv'); continue
    m = re.fullmatch(r'(fill|complete)-([a-z]+)-(.+)', name)
    if not m: print(tid, name, 'is not a fill or completion workflow'); continue
    kind, s, tag = m.groups()
    try: out = json.load(open(TASKS + tid + '.output', encoding='utf8'))
    except Exception as e: print(tid, name, 'no readable output yet:', e); continue
    res = out.get('result') or {}
    if isinstance(res, str):
        try: res = json.loads(res)
        except Exception: print(tid, name, 'result is not JSON:', res[:200]); continue
    results = [r for r in (res.get('results') or []) if r]
    done = [r['unit'].split('/')[1] for r in results if r.get('unit')]
    failed = res.get('failed') or []
    needs = res.get('needsWork') or []
    print(f'== {name} ({tid}): {len(done)} unit(s) finished: {" ".join(done)}' + (f' | FAILED: {failed}' if failed else '') + (f' | needs work: {needs}' if needs else ''))
    if not done: continue
    if kind == 'complete':
        for u in done:
            f = f'{ROOT}content/{s}/{u}.md'
            keep = f'{S}condense/{s}/{u}.full.md'
            os.makedirs(os.path.dirname(keep), exist_ok=True)
            if not os.path.exists(keep) and not dry: shutil.copy(f, keep)
            code, o = sh(f'python3 {WF}stripen.py {f}' + (' --dry' if dry else ''))
            print('  strip', u, o.split('\n')[-1][:150])
            code, o = sh(f'node tools/check.mjs content/{s}/{u}.md --en2', cwd=ROOT)
            last = [l for l in o.split('\n') if l.strip()][-1] if o.strip() else ''
            print('  check', u, 'exit', code, '|', last[:170])
    if '0-1' in done:
        # The subject overview is short by design and was written to the final format: nothing to condense.
        print('  overview: written to the final format, no condensation; next for it is the unify stage')
        done = [u for u in done if u != '0-1']
        if not done: continue
    flag = '--condense' if kind == 'fill' else '--condense-only'
    prefix = 'finish' if kind == 'fill' else 'condense'
    code, o = sh(f'python3 {WF}mkcomplete.py complete {s} - --like units:{",".join(done)} --tag {tag} {flag}', cwd=S)
    print('  ' + o.replace('\n', '\n  ')[-400:])
    script = f'{WF}{prefix}-{s}-{tag}.js'
    if code or not os.path.exists(script): print('  !! script not generated'); continue
    code, o = sh(f'node {WF}_run6.mjs {script}', cwd=S)
    print('  dry run:', ' / '.join(o.split('\n')[-2:])[:300])
    print('  LAUNCH →', script)
