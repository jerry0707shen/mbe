#!/usr/bin/env python3
"""gate.py [subject …] — mechanical acceptance of the condensation: for every unit with a backup, figures, tables and boxes
before → after, and how many numbers / citations / case names of the backup are no longer in the file (see lostscan.py)."""
import subprocess, json, glob, os, sys
S='/tmp/claude-0/s/947319725202/scratchpad/'
want=set(a for a in sys.argv[1:] if not a.startswith('--'))
rows=[]
for b in sorted(glob.glob(S+'condense/*/*.before.md')):
    s=b.split('/')[-2]; u=os.path.basename(b)[:-10]
    if want and s not in want: continue
    f=f'/home/user/mbe/bar-study-notes/content/{s}/{u}.md'
    r=subprocess.run(['python3',S+'wf/lostscan.py',b,f,'--json'],capture_output=True,text=True)
    try: d=json.loads(r.stdout)
    except Exception: print(s,u,'ERR',r.stderr[:200]); continue
    fb,fa=d['figureCount']; tb,ta=d['tableCount']
    gone=[t for t in d['table'] if t['state']=='找不到同题的表']
    cut=[t for t in d['table'] if t['state']!='找不到同题的表']
    rows.append((s,u,fb,fa,tb,ta,len(gone),len(cut),len(d['number']),len(d['cite']),len(d['case']),d['boxes']['ca'],d['boxes']['trap'],d['boxes']['rule']))
print('单元            图前 图后 表前 表后 表找不到 表少行列 数字 条文 案名  加州框  易错点  规则框')
for r in rows:
    flag=' <<' if r[2]!=r[3] or r[5]<r[4] or r[13][0]!=r[13][1] or r[11][1]<r[11][0] else ''
    print(f'{r[0]+"/"+r[1]:<16}{r[2]:>4}{r[3]:>5}{r[4]:>5}{r[5]:>5}{r[6]:>8}{r[7]:>8}{r[8]:>6}{r[9]:>5}{r[10]:>5}  {r[11][0]}→{r[11][1]}  {r[12][0]}→{r[12][1]}  {r[13][0]}→{r[13][1]}{flag}')
