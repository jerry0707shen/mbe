#!/usr/bin/env python3
"""marklead.py <content dir> [--write] — for a SANDBOX copy only: mark run-in heads (__名称__。) in lists whose
items all begin with a short name followed by 。 or ：, so that real pages show the new style before the editors
have marked the whole book. Never run this on the repository."""
import re, sys, os, glob
root = sys.argv[1]
write = '--write' in sys.argv
HEAD = re.compile(r'^(\s*)([-*]|\d+\.)\s+(?!__)(\*\*)?([^\s。；;：:，,、（）()\[\]`*=_<>|！？!?“”"]{2,12})(\*\*)?((?:（[A-Za-z][^（）]{1,40}）)?)(。|：)(\S.*)$')
tot = {}
for path in sorted(glob.glob(os.path.join(root, '*', '*.md'))):
    subj = os.path.basename(os.path.dirname(path))
    if subj in ('glossary', 'outline', 'scope', '_source'): continue
    lines = open(path, encoding='utf8').read().split('\n')
    out = lines[:]
    i = 0; marked = 0; in_code = False
    while i < len(lines):
        ln = lines[i]
        if ln.lstrip().startswith('```'):
            in_code = not in_code; i += 1; continue
        if in_code: i += 1; continue
        m = HEAD.match(ln)
        if not m: i += 1; continue
        # collect the run of sibling items at this indent (continuation lines allowed)
        indent = m.group(1); items = [i]; j = i + 1
        while j < len(lines):
            l2 = lines[j]
            if l2.lstrip().startswith('```'): break
            if re.match(r'^' + re.escape(indent) + r'([-*]|\d+\.)\s+', l2): items.append(j); j += 1; continue
            if l2.strip() == '' or len(l2) - len(l2.lstrip()) > len(indent):
                # blank line or continuation/nested line: stays in the list only if another sibling follows
                k = j + 1
                while k < len(lines) and (lines[k].strip() == '' or len(lines[k]) - len(lines[k].lstrip()) > len(indent)): k += 1
                if k < len(lines) and re.match(r'^' + re.escape(indent) + r'([-*]|\d+\.)\s+', lines[k]) and not lines[j].lstrip().startswith('```'): j += 1; continue
            break
        ms = [HEAD.match(lines[k]) for k in items]
        if len(items) >= 2 and all(ms):
            for k, mm in zip(items, ms):
                ind, bullet, b1, name, b2, en, punct, rest = mm.groups()
                head = f'__**{name}**__' if (b1 and b2) else f'__{name}__'
                out[k] = f'{ind}{bullet} {head}{en}{punct}{rest}'
                marked += 1
        i = items[-1] + 1
    if marked:
        tot[subj] = tot.get(subj, 0) + marked
        if write: open(path, 'w', encoding='utf8').write('\n'.join(out))
        print(f'{subj}/{os.path.basename(path)}: {marked}')
print(tot, sum(tot.values()))
