#!/usr/bin/env python3
"""Per-unit status of the rewrite: status.py [subject …] [--missing] [--json]"""
import json, os, re, subprocess, sys
ROOT = '/home/user/mbe/bar-study-notes'
units = json.load(open(f'{ROOT}/content/_source/units.json'))
args = sys.argv[1:]
subs = [a for a in args if not a.startswith('--')]
rows = []
for u in units:
    if subs and u['subject'] not in subs:
        continue
    f = f"content/{u['subject']}/{u['name']}.md"
    row = {'unit': f"{u['subject']}/{u['name']}", 'old': u['oldChars'], 'drills': u['drillChars'], 'exists': os.path.exists(f'{ROOT}/{f}')}
    if row['exists']:
        cmd = ['node', 'tools/check.mjs', f]
        if u['codes']:
            cmd += ['--codes', ','.join(u['codes'])]
        r = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True)
        out = r.stdout + r.stderr
        m = re.search(r'(\d+) 字 · (\d+) 节 (\d+) 小节 · 图 (\d+).*?表 (\d+) · 例 (\d+) · 易错点 (\d+) · 加州 (\d+) · 加粗 (\d+)%', out)
        if m:
            row.update(chars=int(m[1]), secs=int(m[2]), subs=int(m[3]), figs=int(m[4]), tbls=int(m[5]), ex=int(m[6]), traps=int(m[7]), ca=int(m[8]), bold=int(m[9]))
        row['ok'] = r.returncode == 0
        row['errors'] = len(re.findall(r'^\s+✗|错误', out, re.M)) if r.returncode else 0
        row['warnings'] = out.count('提示') if '提示' in out else 0
    rows.append(row)
if '--json' in args:
    print(json.dumps(rows, ensure_ascii=False))
    sys.exit()
tot = {'old': 0, 'chars': 0, 'figs': 0, 'ex': 0, 'tbls': 0}
done = 0
for r in rows:
    if not r['exists']:
        if '--missing' in args or True:
            print(f"{r['unit']:<16} —")
        continue
    done += 1
    ratio = r.get('chars', 0) / max(1, r['old'])
    tot['old'] += r['old']; tot['chars'] += r.get('chars', 0); tot['figs'] += r.get('figs', 0); tot['ex'] += r.get('ex', 0); tot['tbls'] += r.get('tbls', 0)
    print(f"{r['unit']:<16} {'通过' if r['ok'] else '未过'}  {r.get('chars',0):>6} 字 ×{ratio:.2f}  图 {r.get('figs',0):>2} 表 {r.get('tbls',0):>2} 例 {r.get('ex',0):>2} 易错 {r.get('traps',0):>2} 加州 {r.get('ca',0):>2} 加粗 {r.get('bold',0)}%")
print(f"完成 {done}/{len(rows)} 个单元；新稿 {tot['chars']} 字（旧 {tot['old']} 字，×{tot['chars']/max(1,tot['old']):.2f}）；图 {tot['figs']}，表 {tot['tbls']}，例 {tot['ex']}")
