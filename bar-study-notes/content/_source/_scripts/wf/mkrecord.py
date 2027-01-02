#!/usr/bin/env python3
"""mkrecord.py <subject> [--tag v1] [--dry] [--only A-1,B-2]
   → record-<subject>-<tag>.js (from record-units.js): for every finished unit file of the subject, the open
   questions its editors and reviewers left (collect.py), to be checked, settled or listed as unverified.
   Run it when the subject's completion and unify workflows have finished, right after a checkpoint commit
   (the independent check compares each file with the last commit)."""
import json, sys, os, re, subprocess
ROOT = '/home/user/mbe/bar-study-notes/'
WF = '/tmp/claude-0/s/947319725202/scratchpad/wf/'
NAMES = {"civpro": "民事诉讼法", "conlaw": "宪法", "contracts": "合同法", "criminal": "刑法与刑事诉讼法", "evidence": "证据法", "property": "不动产法", "torts": "侵权法"}
def snapshot(s, tag):
    """Copy of the subject's files as they are now: the confirm step of the workflow compares with it."""
    import shutil, glob
    d = f'/tmp/claude-0/s/947319725202/scratchpad/base/{s}-{tag}'
    os.makedirs(d, exist_ok=True)
    for f in glob.glob(ROOT + f'content/{s}/*.md'):
        shutil.copy2(f, d)
    return d
s = sys.argv[1]
tag = sys.argv[sys.argv.index('--tag') + 1] if '--tag' in sys.argv else 'v1'
only = set(sys.argv[sys.argv.index('--only') + 1].split(',')) if '--only' in sys.argv else None
units = [u for u in json.load(open(ROOT + 'content/_source/units.json')) if u['subject'] == s]
subprocess.run(['python3', WF + 'collect.py', s, '--quiet'], check=True)
col = json.load(open(WF + f'collected-{s}.json', encoding='utf8'))

def norm(q):
    return re.sub(r'\s+', '', q)[:80]

todo = []
for u in units:
    n = u['name']
    if only and n not in only:
        continue
    if not os.path.exists(ROOT + f'content/{s}/{n}.md'):
        continue
    r = col.get(n, {})
    seen, qs = set(), []
    for k in ('open_zh', 'fill_open', 'recheck_open', 'en_unsure', 'en_open', 'cond_unsure', 'cond_open', 'overview_open', 'unify_open'):
        for q in r.get(k) or []:
            q = (json.dumps(q, ensure_ascii=False) if isinstance(q, (dict, list)) else str(q)).strip()
            if q and norm(q) not in seen:
                seen.add(norm(q)); qs.append(q)
    todo.append({'name': n, 'codes': u['codes'], 'open': qs})
print(f"{s}: {len(todo)} files, {sum(len(u['open']) for u in todo)} open questions, {sum(len(q) for u in todo for q in u['open'])} chars")
print('  ' + ' '.join(f"{u['name']}({len(u['open'])})" for u in todo))
if '--dry' in sys.argv or not todo:
    sys.exit(0)
t = open(WF + 'record-units.js', encoding='utf8').read()
assert '/*ARGS*/{}' in t and '/*UNITS*/[]' in t
t = t.replace('/*ARGS*/{}', json.dumps({'subject': s, 'subjectName': NAMES[s], 'base': snapshot(s, 'record-' + tag)}, ensure_ascii=False)).replace('/*UNITS*/[]', json.dumps(todo, ensure_ascii=False))
t = t.replace("name: 'record-units'", f"name: 'record-{s}-{tag}'")
open(WF + f'record-{s}-{tag}.js', 'w', encoding='utf8').write(t)
print(f'record-{s}-{tag}.js')
