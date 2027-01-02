#!/usr/bin/env python3
"""mkaccept.py <subject> [--tag a1] [--dry] [--only A,B] [--chunk 6]
   → accept-<subject>-<tag>[a-z].js (from accept-chapters.js): the final acceptance reading, chapter by chapter
   (a bar candidate and a copy editor read each chapter; one editor per file applies the findings; an
   independent check of every change). Run it after the subject's unify and record workflows, right after a
   checkpoint commit (the check compares each file with the last commit).
   --chunk N splits the chapters into several workflows of at most N chapters (a workflow runs 8 agents at a time)."""
import json, sys, os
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
tag = sys.argv[sys.argv.index('--tag') + 1] if '--tag' in sys.argv else 'a1'
only = set(sys.argv[sys.argv.index('--only') + 1].split(',')) if '--only' in sys.argv else None
chunk = int(sys.argv[sys.argv.index('--chunk') + 1]) if '--chunk' in sys.argv else 0
sk = [x for x in json.load(open(ROOT + 'content/skeleton.json'))['subjects'] if x['key'] == s][0]
units = [u for u in json.load(open(ROOT + 'content/_source/units.json')) if u['subject'] == s]
chapters = []
for ch in sk['chapters']:
    files = [{'name': u['name'], 'codes': u['codes']} for u in sorted([u for u in units if u['chapter'] == ch['key']], key=lambda u: u['part'])]
    if ch.get('kind') == 'appendix' and os.path.exists(ROOT + f"content/{s}/{ch['key']}-1.md"):
        files = [{'name': f"{ch['key']}-1", 'codes': []}]
    files = [f for f in files if os.path.exists(ROOT + f"content/{s}/{f['name']}.md")]
    if not files or (only and ch['key'] not in only):
        continue
    chapters.append({'key': ch['key'], 'code': ch['code'], 'title': ch['title'], 'en': ch.get('en', ''), 'kind': ch.get('kind', ''), 'files': files})
print(f"{s}: {len(chapters)} chapters, {sum(len(c['files']) for c in chapters)} files: " + ' '.join(f"{c['code']}({len(c['files'])})" for c in chapters))
if '--dry' in sys.argv or not chapters:
    sys.exit(0)
t = open(WF + 'accept-chapters.js', encoding='utf8').read()
assert t.count('/*ARGS*/{}') == 1 and t.count('/*CHAPTERS*/[]') == 1
if chunk and len(chapters) > chunk:
    n = -(-len(chapters) // chunk)
    # spread the long chapters evenly
    order = sorted(chapters, key=lambda c: -len(c['files']))
    groups = [[] for _ in range(n)]
    for i, c in enumerate(order):
        groups[i % n].append(c)
    groups = [sorted(g, key=lambda c: chapters.index(c)) for g in groups]
    tags = [tag + chr(97 + k) for k in range(n)]
else:
    groups, tags = [chapters], [tag]
BASE = snapshot(s, 'accept-' + tag)
for g, tg in zip(groups, tags):
    x = t.replace('/*ARGS*/{}', json.dumps({'subject': s, 'subjectName': NAMES[s], 'base': BASE}, ensure_ascii=False)).replace('/*CHAPTERS*/[]', json.dumps(g, ensure_ascii=False))
    x = x.replace("name: 'accept-chapters'", f"name: 'accept-{s}-{tg}'")
    open(WF + f'accept-{s}-{tg}.js', 'w', encoding='utf8').write(x)
    print(f'accept-{s}-{tg}.js', ' '.join(c['code'] for c in g))
