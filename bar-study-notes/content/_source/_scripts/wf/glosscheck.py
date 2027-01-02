#!/usr/bin/env python3
"""glosscheck.py <subject> [--json out.json]
   Format and coverage check of content/glossary/<subject>.tsv (read-only):
     1. malformed lines (not exactly "English<TAB>中文"), empty sides, stray spaces
     2. duplicate English entries (case-insensitive); a word may have several sense entries "Word (Sense)"
     3. entries whose English never appears in the subject's chapters (the reader's glossary cannot link them)
     4. entries whose English appears, but never right after one of the entry's Chinese translations
        (the text glosses the term with other Chinese, or uses the English without a gloss)
   Exit code 1 when 1 or 2 finds anything."""
import sys, os, re, json, glob
ROOT = '/home/user/mbe/bar-study-notes/'
s = sys.argv[1]
p = ROOT + f'content/glossary/{s}.tsv'
rows, bad = [], []
for k, line in enumerate(open(p, encoding='utf8').read().split('\n'), 1):
    if not line.strip() or line.startswith('#'):
        continue
    cells = line.split('\t')
    if len(cells) != 2 or not cells[0].strip() or not cells[1].strip():
        bad.append(f'第 {k} 行不是“English<TAB>中文”：{line[:80]}')
        continue
    en, zh = cells
    if en != en.strip() or zh != zh.strip():
        bad.append(f'第 {k} 行两端有多余的空格：{line[:80]}')
    if re.search(r'[\u3400-\u9fff]', en):
        bad.append(f'第 {k} 行英文一栏里有中文：{line[:80]}')
    rows.append((k, en.strip(), zh.strip()))
seen, dups = {}, []
for k, en, zh in rows:
    key = re.sub(r'\s+', ' ', en.lower())
    if key in seen:
        dups.append(f'“{en}”重复：第 {seen[key]} 行和第 {k} 行')
    else:
        seen[key] = k
text = ''
for f in sorted(glob.glob(ROOT + f'content/{s}/*.md')):
    text += open(f, encoding='utf8').read().lower() + '\n'
text = text.replace('’', "'")
never, unglossed = [], []
for k, en, zh in rows:
    bare = re.sub(r'\s*\([^)]*\)\s*$', '', en).lower().replace('’', "'")
    e = re.escape(bare)
    if not re.search(r'(?<![a-z])' + e + r'(?![a-z])', text):
        never.append(f'{en}\t{zh}')
        continue
    alts = [re.sub(r'（.*?）', '', z).strip() for z in re.split(r'[；;/]', zh)]
    alts = [z for z in alts if z]
    ok = any(re.search(re.escape(z.lower()) + r'(\*\*|__|==)*（' + e + r'(?![a-z])', text) for z in alts)
    if not ok:
        unglossed.append(f'{en}\t{zh}')
print(f'{s}: {len(rows)} 条')
print(f'1. 格式问题 {len(bad)} 处' + ''.join('\n   ' + x for x in bad))
print(f'2. 重复条目 {len(dups)} 处' + ''.join('\n   ' + x for x in dups))
print(f'3. 英文在正文里一次也没有出现的 {len(never)} 条（读者的术语表无法链接到正文）' + ''.join('\n   ' + x for x in never))
print(f'4. 英文在正文里出现过、但没有一处写成“本条的中文（English）”的 {len(unglossed)} 条' + ''.join('\n   ' + x for x in unglossed))
if '--json' in sys.argv:
    json.dump({'rows': len(rows), 'bad': bad, 'dups': dups, 'never': never, 'unglossed': unglossed}, open(sys.argv[sys.argv.index('--json') + 1], 'w', encoding='utf8'), ensure_ascii=False, indent=1)
sys.exit(1 if bad or dups else 0)
