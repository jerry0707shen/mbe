#!/usr/bin/env python3
"""mknotes.py <subject> → wf/notes-<subject>.json, the --notes file for mkunify.py: {"<UNIT>": ["…", …]}
   Sources:
     1. the subject's appendix workflow: problems it found in the chapters (collected-<s>-appendix.json)
     2. the subject's cross-reference workflow (xref-<s>-*): what the editor of another file must look at
     3. the chief editor's own notes: wf/notes-manual.json {"<subject>": {"<UNIT>": ["…"]}}
     4. lists whose items all begin with a short name but are not yet marked as run-in heads (__名称__。)
   Prints what could not be assigned to a unit file."""
import json, sys, os, re, subprocess, collections, glob
ROOT = '/home/user/mbe/bar-study-notes/'
S = '/tmp/claude-0/s/947319725202/scratchpad/'
WF = S + 'wf/'
TASKS = '/tmp/claude-0/-home-user-mbe/31a79d45-63c4-58eb-99aa-00c2f75ad03d/tasks/'
s = sys.argv[1]
units = [u for u in json.load(open(ROOT + 'content/_source/units.json')) if u['subject'] == s]
names = {u['name'] for u in units}
notes = collections.defaultdict(list)
loose = []

def unit_of(f):
    f = str(f or '').strip()
    m = re.match(r'^(?:content/)?(?:([a-z]+)[/:])?([A-Z0-9]+-\d+)(?:\.md)?$', f)
    if not m: return None
    if m.group(1) and m.group(1) != s: return None
    return m.group(2) if m.group(2) in names else None

# 1. appendix
subprocess.run(['python3', WF + 'collect.py', s, '--quiet'], check=False)
p = WF + f'collected-{s}-appendix.json'
if os.path.exists(p):
    app = json.load(open(p, encoding='utf8'))
    seen = set()
    for x in app.get('chapterProblems') or []:
        u = unit_of(x.get('file'))
        txt = f"附录（期限与数字对照表）的编辑核对数字时发现：原文“{str(x.get('text', ''))[:160]}”。问题：{x.get('problem', '')}。建议：{x.get('fix', '')}"
        key = (u, str(x.get('text', ''))[:40], str(x.get('problem', ''))[:40])
        if key in seen: continue
        seen.add(key)
        if u: notes[u].append(txt)
        else: loose.append(('appendix', x.get('file'), txt))
    print(f"appendix: {len(app.get('chapterProblems') or [])} chapter problems ({len(seen)} distinct)")
else:
    print('appendix: no result yet')

# 2. xref
n = 0
for l in open(WF + 'runs.tsv', encoding='utf8'):
    q = l.rstrip('\n').split('\t')
    if len(q) >= 3 and q[1].startswith(f'xref-{s}-') and os.path.exists(TASKS + q[2] + '.output') and os.path.getsize(TASKS + q[2] + '.output') > 0:
        try: res = json.load(open(TASKS + q[2] + '.output', encoding='utf8')).get('result') or {}
        except Exception as e: print('xref: cannot read', q[2], e); continue
        if isinstance(res, str):
            try: res = json.loads(res)
            except Exception: res = {}
        for t in res.get('targetNotes') or []:
            u = unit_of(t.get('file'))
            txt = f"核对跨章引用时，{t.get('from')} 的编辑指出：{t.get('note')}"
            if u: notes[u].append(txt); n += 1
            else: loose.append(('xref', t.get('file'), txt))
print(f'xref: {n} notes')

# 3. manual
mp = WF + 'notes-manual.json'
if os.path.exists(mp):
    man = json.load(open(mp, encoding='utf8')).get(s) or {}
    for f, ns in man.items():
        u = unit_of(f)
        for x in ns:
            if u: notes[u].append(x)
            else: loose.append(('manual', f, x))
    print(f"manual: {sum(len(v) for v in man.values())} notes")

# 4. unmarked run-in heads
HEAD = re.compile(r'^(\s*)([-*]|\d+\.)\s+(?!__)(\*\*)?([^\s。；;：:，,、（）()\[\]`*=_<>|！？!?“”"]{2,12})(\*\*)?((?:（[A-Za-z][^（）]{1,40}）)?)(。|：)(\S.*)$')
ITEM = lambda ind: re.compile(r'^' + re.escape(ind) + r'([-*]|\d+\.)\s+')
tot = 0
for u in units:
    path = ROOT + f"content/{s}/{u['name']}.md"
    if not os.path.exists(path): continue
    lines = open(path, encoding='utf8').read().split('\n')
    i = 0; code = False; runs = []
    while i < len(lines):
        ln = lines[i]
        if ln.lstrip().startswith('```'): code = not code; i += 1; continue
        if code: i += 1; continue
        m = HEAD.match(ln)
        if not m: i += 1; continue
        ind = m.group(1); items = [i]; j = i + 1
        while j < len(lines):
            l2 = lines[j]
            if l2.lstrip().startswith('```'): break
            if ITEM(ind).match(l2): items.append(j); j += 1; continue
            if l2.strip() == '' or len(l2) - len(l2.lstrip()) > len(ind):
                k = j + 1
                while k < len(lines) and (lines[k].strip() == '' or len(lines[k]) - len(lines[k].lstrip()) > len(ind)): k += 1
                if k < len(lines) and ITEM(ind).match(lines[k]): j += 1; continue
            break
        ms = [HEAD.match(lines[k]) for k in items]
        if len(items) >= 2 and all(ms):
            runs.append((items[0] + 1, [mm.group(4) for mm in ms]))
        i = items[-1] + 1
    if runs:
        tot += sum(len(r[1]) for r in runs)
        where = '；'.join(f"第 {a} 行起（{'、'.join(b[:6])}{'……' if len(b) > 6 else ''}）" for a, b in runs[:25])
        notes[u['name']].append('版式：下面这些列表的每一项都以一个名称开头、后面再展开，但还没有按规范标成行首小标题（__名称__。）。逐个看：开头确实是名称的，整个列表每一项都标上（句号或冒号在双下划线外面；名称带英文注释的写成 __名称__（English）。；名称是第一次出现的术语的写成 __**名称**__（English）。）；开头其实是一个完整的短句而不是名称的，整个列表都不标。' + where + ('（其余略，通读时一并处理）' if len(runs) > 25 else ''))
print(f'run-in heads: {tot} candidate items')

out = {k: v for k, v in notes.items() if v}
json.dump(out, open(WF + f'notes-{s}.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
print(f"notes-{s}.json: {len(out)} files, {sum(len(v) for v in out.values())} notes")
if loose:
    print(f'\n没有对应到单元文件的 {len(loose)} 条（手工处理）：')
    for a, f, t in loose: print(f'  [{a} → {f}] {t[:240]}')
    json.dump([{'from': a, 'file': f, 'note': t} for a, f, t in loose], open(WF + f'notes-loose-{s}.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
