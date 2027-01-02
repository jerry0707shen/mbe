#!/usr/bin/env python3
"""mkterms2.py → material for the second terminology round (terms-r2.js), written to S/terms2/:
     <s>-notes.json   what the chapter editors and reviewers said about terms of the subject (deduplicated)
     <s>-terms.txt    node tools/terms.mjs <s>
     <s>-gloss.txt    glosscheck.py <s>
     book-terms.txt   node tools/terms.mjs (ends with the terms the subjects' glossaries translate differently)
   Prints sizes."""
import json, re, subprocess, collections, os
ROOT = '/home/user/mbe/bar-study-notes/'
S = '/tmp/claude-0/s/947319725202/scratchpad/'
WF = S + 'wf/'
OUT = S + 'terms2/'
SUBJ = ['civpro', 'conlaw', 'contracts', 'criminal', 'evidence', 'property', 'torts']
KW = re.compile(r'译名|译作|译法|译为|术语表|统稿|glossary')
os.makedirs(OUT, exist_ok=True)
for s in SUBJ:
    subprocess.run(['python3', WF + 'collect.py', s, '--quiet'], check=True)
    col = json.load(open(WF + f'collected-{s}.json', encoding='utf8'))
    notes, seen = [], set()
    def add(unit, kind, text):
        text = text if isinstance(text, str) else json.dumps(text, ensure_ascii=False)
        key = re.sub(r'\s+', '', text)[:70]
        if key in seen: return
        seen.add(key)
        notes.append({'unit': unit, 'kind': kind, 'text': text})
    for u, r in col.items():
        for g in r.get('glossary') or []:
            add(u, '术语表建议', g)
        for o in r.get('other_files') or []:
            f = str(o.get('file', ''))
            if re.search(r'glossary|术语表', f):
                add(u, '术语表建议', o.get('change', ''))
            elif KW.search(o.get('change', '')):
                add(u, f'给 {f} 的意见', o.get('change', ''))
        for k in ('open_zh', 'fill_open', 'recheck_open', 'en_open', 'en_unsure', 'cond_open', 'overview_open', 'unify_open'):
            for q in r.get(k) or []:
                q = q if isinstance(q, str) else json.dumps(q, ensure_ascii=False)
                if KW.search(q):
                    add(u, '未决问题', q)
    json.dump(notes, open(OUT + f'{s}-notes.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    t = subprocess.run(['node', 'tools/terms.mjs', s], cwd=ROOT, capture_output=True, text=True).stdout
    open(OUT + f'{s}-terms.txt', 'w', encoding='utf8').write(t)
    g = subprocess.run(['python3', WF + 'glosscheck.py', s], capture_output=True, text=True).stdout
    open(OUT + f'{s}-gloss.txt', 'w', encoding='utf8').write(g)
    print(f"{s}: notes {len(notes)} ({sum(len(n['text']) for n in notes)} chars); terms.txt {len(t)} chars; gloss.txt {len(g)} chars")
t = subprocess.run(['node', 'tools/terms.mjs'], cwd=ROOT, capture_output=True, text=True).stdout
open(OUT + 'book-terms.txt', 'w', encoding='utf8').write(t)
i = t.find('各科术语表之间')
print('book-terms.txt', len(t), 'chars; cross-subject part', len(t) - i if i >= 0 else 'NOT FOUND')
