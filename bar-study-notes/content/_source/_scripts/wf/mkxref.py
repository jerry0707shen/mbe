#!/usr/bin/env python3
"""mkxref.py <subject> [--tag x1] [--dry]
   → xref-<subject>-<tag>.js (from xref-units.js): for every file of the subject, trace what now relies on another
   section and restore what fell through. Run it when every unit of the subject has been condensed and checked,
   after a checkpoint commit (the confirm step reads git diff), before mkunify.py."""
import json, sys, os
ROOT = '/home/user/mbe/bar-study-notes/'
S = '/tmp/claude-0/s/947319725202/scratchpad/'
WF = S + 'wf/'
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
tag = sys.argv[sys.argv.index('--tag') + 1] if '--tag' in sys.argv else 'x1'
units = [u for u in json.load(open(ROOT + 'content/_source/units.json')) if u['subject'] == s]
todo = []
for u in units:
    if not os.path.exists(ROOT + f"content/{s}/{u['name']}.md"):
        continue
    cond = os.path.exists(S + f"condense/{s}/{u['name']}.before.md")
    todo.append({'name': u['name'], 'code': u['code'], 'codes': u['codes'], 'title': u['title'], 'condensed': cond})
print(f"{s}: {len(todo)} files, condensed {sum(1 for u in todo if u['condensed'])}, not condensed: {' '.join(u['name'] for u in todo if not u['condensed'])}")
if '--dry' in sys.argv:
    sys.exit(0)
t = open(WF + 'xref-units.js', encoding='utf8').read()
assert '/*ARGS*/{}' in t and '/*UNITS*/[]' in t
t = t.replace('/*ARGS*/{}', json.dumps({'subject': s, 'subjectName': NAMES[s], 'base': snapshot(s, 'xref-' + tag)}, ensure_ascii=False)).replace('/*UNITS*/[]', json.dumps(todo, ensure_ascii=False))
t = t.replace("name: 'xref-units'", f"name: 'xref-{s}-{tag}'")
open(WF + f'xref-{s}-{tag}.js', 'w', encoding='utf8').write(t)
print(f'xref-{s}-{tag}.js')
