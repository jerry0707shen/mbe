#!/usr/bin/env python3
"""mkunify.py <subject> [--notes notes.json] [--tag u1] [--dry]
   → unify-<subject>-<tag>.js (from unify-units.js), one list of small corrections per finished file:
     other     what the editor of another file (any subject) said this file must change
     decision  book-wide terminology decisions (term-decisions.json) not yet applied in this file
     term      what tools/terms.mjs finds now: glosses that differ from the glossary, terms glossed two ways
     note      --notes file: {"<UNIT>": ["…", …]} (the chief editor's own notes, problems reported by the appendix workflow)
   Also prints what is addressed to the glossary and to things that are not a unit file (to be handled by hand).
   Run it when every completion workflow of the subject has finished, after a checkpoint commit."""
import json, sys, os, re, subprocess, collections
ROOT = '/home/user/mbe/bar-study-notes/'
WF = '/tmp/claude-0/s/947319725202/scratchpad/wf/'
NAMES = {"civpro": "民事诉讼法", "conlaw": "宪法", "contracts": "合同法", "criminal": "刑法与刑事诉讼法", "evidence": "证据法", "property": "不动产法", "torts": "侵权法"}
s = sys.argv[1]
tag = sys.argv[sys.argv.index('--tag') + 1] if '--tag' in sys.argv else 'u1'
notes = json.load(open(sys.argv[sys.argv.index('--notes') + 1], encoding='utf8')) if '--notes' in sys.argv else {}
allunits = json.load(open(ROOT + 'content/_source/units.json'))
units = [u for u in allunits if u['subject'] == s]
names = {u['name'] for u in units}
items = collections.defaultdict(list)
manual = []

# 1. what other editors asked for (from every subject: a file may be named by an editor of another subject)
for subj in NAMES:
    subprocess.run(['python3', WF + 'collect.py', subj, '--quiet'], check=True)
    col = json.load(open(WF + f'collected-{subj}.json', encoding='utf8'))
    for src, r in col.items():
        for o in r.get('other_files') or []:
            f = str(o.get('file', '')).strip()
            change = o.get('change', '')
            m = re.match(r'^(?:content/)?(?:([a-z]+)[/:])?([A-Z0-9]+-\d+)(?:\.md)?$', f)
            if m:
                tsub, tname = m.group(1) or subj, m.group(2)
                if tsub == s and tname in names:
                    items[tname].append({'kind': 'other', 'from': f'{subj}/{src}', 'change': change})
                elif tsub == s:
                    manual.append((f'{subj}/{src}', f, change))
            elif subj == s or re.search(rf'\b{s}\b', f):
                manual.append((f'{subj}/{src}', f, change))
        if subj == s:
            for g in r.get('glossary') or []:
                manual.append((f'{subj}/{src}', f'glossary/{s}.tsv', json.dumps(g, ensure_ascii=False)))

# 2. terminology decisions not yet applied
decisions = json.load(open(WF + 'term-decisions.json', encoding='utf8')) if os.path.exists(WF + 'term-decisions.json') else []
for u in units:
    p = ROOT + f"content/{s}/{u['name']}.md"
    if not os.path.exists(p):
        continue
    lines = open(p, encoding='utf8').read().split('\n')
    for d in decisions:
        hits = []
        for fs in d.get('find') or []:
            if not fs or fs == d['zh']:
                continue
            for k, l in enumerate(lines):
                if fs in l:
                    hits.append((k + 1, fs))
        if not hits:
            continue
        where = '、'.join(f'第 {k} 行“{fs}”' for k, fs in hits[:12]) + (f' 等共 {len(hits)} 处' if len(hits) > 12 else '')
        senses = ''.join(f"；{x['where']}用“{x['zh']}”" for x in d.get('senses') or [])
        items[u['name']].append({'kind': 'decision', 'en': d['en'], 'zh': d['zh'], 'where': where, 'note': f"全书统一译作“{d['zh']}”{senses}。理由：{d.get('reason', '')}"})

# 3. what the checker finds now
out = WF + f'_terms-{s}.json'
subprocess.run(['node', 'tools/terms.mjs', s, '--json', out], cwd=ROOT, stdout=subprocess.DEVNULL, check=True)
found = json.load(open(out, encoding='utf8'))['byFile'].get(s, {})
for f, recs in found.items():
    if f not in names:
        continue
    seen = set()
    for r in recs:
        if r.get('glossary'):
            items[f].append({'kind': 'term', 'line': r['line'], 'found': r['found'][-10:], 'en': r['en'], 'glossary': r['glossary'], 'text': r['text'][:110]})
        elif r['en'].lower() not in seen:
            seen.add(r['en'].lower())
            items[f].append({'kind': 'term', 'line': r['line'], 'found': r['found'][-10:], 'en': r['en'], 'variants': r.get('variants', []), 'text': r['text'][:110],
                             'note': '术语表没有收这个词，全科有几种译法；用 Grep 看全科的用法，改成用得最多、最准确的那一种'})

# 4. notes
for name, ns in notes.items():
    if name in names:
        for n in ns:
            items[name].append({'kind': 'note', 'note': n})
    else:
        manual.append(('notes', name, '；'.join(ns)))

todo = [{'name': u['name'], 'codes': u['codes'], 'items': items[u['name']]} for u in units if items.get(u['name']) and os.path.exists(ROOT + f"content/{s}/{u['name']}.md")]
kinds = collections.Counter(i['kind'] for u in todo for i in u['items'])
print(f"{s}: {len(todo)} files with corrections, {sum(len(u['items']) for u in todo)} items {dict(kinds)}")
for u in todo:
    print(f"  {u['name']:<6} " + ' '.join(f"{k}×{n}" for k, n in collections.Counter(i['kind'] for i in u['items']).items()))
if manual:
    print(f"\n要手工处理的 {len(manual)} 条（术语表和不是单元文件的目标）：")
    for src, f, change in manual:
        print(f"  [{src} → {f}] {change[:260]}")
    json.dump([{'from': a, 'file': b, 'change': c} for a, b, c in manual], open(WF + f'unify-manual-{s}.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
if '--dry' in sys.argv or not todo:
    sys.exit(0)
t = open(WF + 'unify-units.js', encoding='utf8').read()
assert '/*ARGS*/{}' in t and '/*UNITS*/[]' in t
t = t.replace('/*ARGS*/{}', json.dumps({'subject': s, 'subjectName': NAMES[s]}, ensure_ascii=False)).replace('/*UNITS*/[]', json.dumps(todo, ensure_ascii=False))
t = t.replace("name: 'unify-units'", f"name: 'unify-{s}-{tag}'")
open(WF + f'unify-{s}-{tag}.js', 'w', encoding='utf8').write(t)
print(f'unify-{s}-{tag}.js')
