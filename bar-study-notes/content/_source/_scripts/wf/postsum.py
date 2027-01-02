#!/usr/bin/env python3
"""postsum.py <task id> — short summary of a finished post-<base>-<k> workflow (per unit: review, verify, final)."""
import json, sys
p=f'/tmp/claude-0/-home-user-mbe/31a79d45-63c4-58eb-99aa-00c2f75ad03d/tasks/{sys.argv[1]}.output'
d=json.load(open(p,encoding='utf8'))
r=d.get('result') or {}
print(d.get('summary'), '|', r.get('finished'), '/', r.get('total'), 'failed', r.get('failed'))
def short(v):
    if isinstance(v,(list,dict)): return len(v)
    if isinstance(v,str) and len(v)>60: return v[:60]+'…'
    return v
for u in r.get('units',[]):
    print('—', u.get('unit'))
    for k in ('review','verify','final'):
        x=u.get(k)
        if isinstance(x,dict): print('   ',k, {a:short(b) for a,b in x.items()})
        elif x is not None: print('   ',k, short(x))
    fx=u.get('fix') or {}
    print('    fix', {a:short(b) for a,b in fx.items()})
