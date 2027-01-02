#!/usr/bin/env python3
"""bookstat.py — whole-book size now, planned size after condensation, per subject. Uses the same formula as mkcomplete.budget()."""
import os, re, glob, sys, json
sys.path.insert(0, '/tmp/claude-0/s/947319725202/scratchpad/wf')
from hanzi import measure, count
ROOT = '/home/user/mbe/bar-study-notes/content/'
COND = '/tmp/claude-0/s/947319725202/scratchpad/condense/'
tot = {}
for s in ['civpro', 'conlaw', 'contracts', 'criminal', 'evidence', 'property', 'torts']:
    cur = plan = done = n = 0
    for p in sorted(glob.glob(ROOT + s + '/*.md')):
        name = os.path.basename(p)[:-3]
        if name in ('0-1', 'T-1'): continue
        n += 1
        c = measure(p)['total']
        before = COND + f'{s}/{name}.before.md'
        if os.path.exists(before):      # condensation has started or finished: the current size is what it is
            cur += c; plan += c; done += 1; continue
        old = sum(count(open(q, encoding='utf8').read()) for q in (ROOT + f'_source/{s}/{name}.old.txt', ROOT + f'_source/{s}/{name}.drills.txt') if os.path.exists(q))
        keep = 0.60 if not old else min(0.78, max(0.48, 0.886 * (c / old) ** -0.4))
        cur += c; plan += round(c * keep / 100.0) * 100
    extra = sum(measure(p)['total'] for p in glob.glob(ROOT + s + '/0-1.md') + glob.glob(ROOT + s + '/T-1.md'))
    tot[s] = (n, done, cur, plan, extra)
    print(f'{s:10s} units {n:3d} (condensing/condensed {done:3d})  now {cur:8d}  planned {plan:8d}  overview+appendix {extra:6d}')
print('TOTAL      now %d  planned %d  (+ overview/appendix %d)' % (sum(v[2] for v in tot.values()), sum(v[3] for v in tot.values()), sum(v[4] for v in tot.values())))
