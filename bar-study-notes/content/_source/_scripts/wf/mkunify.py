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
def snapshot(s, tag):
    """Copy of the subject's files as they are now: the confirm step of the workflow compares with it."""
    import shutil, glob
    d = f'/tmp/claude-0/s/947319725202/scratchpad/base/{s}-{tag}'
    os.makedirs(d, exist_ok=True)
    for f in glob.glob(ROOT + f'content/{s}/*.md'):
        shutil.copy2(f, d)
    return d
s = sys.argv[1]
tag = sys.argv[sys.argv.index('--tag') + 1] if '--tag' in sys.argv else 'u1'
notes = json.load(open(sys.argv[sys.argv.index('--notes') + 1], encoding='utf8')) if '--notes' in sys.argv else {}
allunits = json.load(open(ROOT + 'content/_source/units.json'))
units = [u for u in allunits if u['subject'] == s]
names = {u['name'] for u in units}
items = collections.defaultdict(list)
manual = []

# 1. what other editors asked for (from every subject: a file may be named by an editor of another subject)
#    The "file" an editor names is free text: "C-1", "torts/A-2", "torts H-1、H-2、A-2、J-2",
#    "property/E-2、property/M-1", "A-3、B-1、L-2", "glossary/civpro.tsv", "outline/torts.txt 与 skeleton.json".
#    Every unit file it names gets the item; what names the glossary, the outline or nothing recognisable is manual.
if os.path.exists(ROOT + f'content/{s}/T-1.md'):
    names.add('T-1')
ALIAS = {'civpro': ['civpro', '民诉', '民事诉讼'], 'conlaw': ['conlaw', '宪法'], 'contracts': ['contracts', '合同'], 'criminal': ['criminal', '刑法', '刑诉', '刑事诉讼'],
         'evidence': ['evidence', '证据'], 'property': ['property', '不动产', '财产法', '物权'], 'torts': ['torts', '侵权']}
TOKEN = re.compile(r'(?<![A-Za-z0-9.§\-])((?:[A-Z]|P[12]|0)-\d)(?![\d(（.])')
KEYWORD = re.compile(r'glossary|术语表|outline|skeleton|digest|units\.json|大纲')

def targets(f, src_subject):
    """[(subject, unit)] named in the free-text file string f; the subject defaults to the one of the editor who wrote it."""
    out = []
    cur = src_subject
    for seg in re.split(r'[、，,；;]|\s+和\s*|\s*与\s*|\s*及\s*|\s+and\s+', f):
        for k, al in ALIAS.items():
            if any(re.search(r'(?<![A-Za-z])' + re.escape(a) + r'(?![A-Za-z])', seg) for a in al):
                cur = k
                break
        for m in TOKEN.finditer(seg):
            out.append((cur, m.group(1)))
    return out

for subj in NAMES:
    subprocess.run(['python3', WF + 'collect.py', subj, '--quiet'], check=True)
    col = json.load(open(WF + f'collected-{subj}.json', encoding='utf8'))
    for src, r in col.items():
        for o in r.get('other_files') or []:
            f = str(o.get('file', '')).strip()
            change = o.get('change', '')
            tg = targets(f, subj)
            mine = sorted({u for (ts, u) in tg if ts == s and u in names})
            others = sorted({f'{ts}/{u}' for (ts, u) in tg if not (ts == s and u in names)})
            for u in mine:
                if f'{subj}/{src}' == f'{s}/{u}':
                    continue
                note = change if len(tg) <= 1 else f'（这条意见写给几个文件：{f}。只处理与本文件有关的部分。）{change}'
                items[u].append({'kind': 'other', 'from': f'{subj}/{src}', 'change': note})
            if KEYWORD.search(f):
                if subj == s or any(a in f for a in ALIAS[s]):
                    manual.append((f'{subj}/{src}', f, change))
            elif not tg and (subj == s or any(a in f for a in ALIAS[s])):
                manual.append((f'{subj}/{src}', f, change))
            elif not mine and tg and all(ts == s for ts, _ in tg):
                manual.append((f'{subj}/{src}', f, change))      # names a file of this subject that does not exist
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
if items.get('T-1'):
    todo.append({'name': 'T-1', 'codes': [], 'items': items['T-1']})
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
t = t.replace('/*ARGS*/{}', json.dumps({'subject': s, 'subjectName': NAMES[s], 'base': snapshot(s, 'unify-' + tag)}, ensure_ascii=False)).replace('/*UNITS*/[]', json.dumps(todo, ensure_ascii=False))
t = t.replace("name: 'unify-units'", f"name: 'unify-{s}-{tag}'")
open(WF + f'unify-{s}-{tag}.js', 'w', encoding='utf8').write(t)
print(f'unify-{s}-{tag}.js')
