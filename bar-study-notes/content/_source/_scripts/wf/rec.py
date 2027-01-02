#!/usr/bin/env python3
"""rec.py <runId> <name> <taskId>   — record a launched workflow in runs.tsv."""
import sys
run, name, task = sys.argv[1:4]
p = '/tmp/claude-0/s/947319725202/scratchpad/wf/runs.tsv'
have = open(p, encoding='utf8').read()
if run in have: print('already recorded')
else:
    open(p, 'a', encoding='utf8').write(f'{run}\t{name}\t{task}\n'); print('recorded', name)
