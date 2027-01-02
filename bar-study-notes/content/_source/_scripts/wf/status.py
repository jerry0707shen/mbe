#!/usr/bin/env python3
"""status.py — one line per subject: where its units are in the pipeline (for progress reports)."""
import json, subprocess, os, re
WF = '/tmp/claude-0/s/947319725202/scratchpad/wf/'
ROOT = '/home/user/mbe/bar-study-notes/content/'
NAMES = {"civpro": "民诉", "conlaw": "宪法", "contracts": "合同", "criminal": "刑法刑诉", "evidence": "证据", "property": "不动产", "torts": "侵权"}
fillonly = set()
for l in open(WF + 'fillonly.txt', encoding='utf8'):
    for w in l.split():
        fillonly.add(w.strip())
tot = dict(units=0, a=0, inv=0, cond=0, chk=0, dry=0, done=0)
rows = []
for s in NAMES:
    subprocess.run(['python3', WF + 'collect.py', s, '--quiet'], check=True)
    col = json.load(open(WF + f'collected-{s}.json', encoding='utf8'))
    n = a = inv = cond = chk = dry = done = 0
    ov = app = '—'
    for u, r in col.items():
        st = set(r['stages'])
        if u == '0-1':
            ov = '已审定' if 'overview-fix' in st else ('审阅中' if 'overview' in st else '撰写中')
            continue
        if u.startswith('T-'):
            continue
        n += 1
        fo = f'{s}/{u}' in fillonly
        first = ('recheck' in st) if fo else ('verify-en' in st)
        if fo and ('inventory' in st): first = True
        a += first
        inv += 'inventory' in st
        cond += 'condense' in st
        chk += 'ccheck' in st
        d = bool(r.get('cond_dry'))
        dry += d
        fin = (d and 'verify-en' in st) if fo else d
        done += fin
    t = ROOT + f'{s}/T-1.md'
    app = '有初稿' if os.path.exists(t) else '编写中'
    rows.append((NAMES[s], n, a, inv, cond, chk, dry, done, ov, app))
    for k, v in zip(('units', 'a', 'inv', 'cond', 'chk', 'dry', 'done'), (n, a, inv, cond, chk, dry, done)): tot[k] += v
print('科目      章节  补写核对完  清点完  压缩完  首轮核对完  复查查净  全部完成  导读    附录')
for r in rows:
    print(f'{r[0]:<8}{r[1]:>4}{r[2]:>9}{r[3]:>8}{r[4]:>8}{r[5]:>9}{r[6]:>9}{r[7]:>10}    {r[8]}  {r[9]}')
print(f"合计    {tot['units']:>4}{tot['a']:>9}{tot['inv']:>8}{tot['cond']:>8}{tot['chk']:>9}{tot['dry']:>9}{tot['done']:>10}")
print('（复查查净：压缩后的第二轮及以后的独立核对里，最后一轮只找到不足三处问题。全部完成：复查查净，且需要补英文的章节已补完并通过终检。）')
