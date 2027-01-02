#!/usr/bin/env python3
"""hanzi.py <file.md> [--target N] [--json]  — 数正文的汉字数（不含图的 JSON、不含 "> " 开头的英文行），按 ## 节列出。
   这是全书压缩篇幅时用的统一口径。"""
import sys, re, json
def count(t): return len(re.findall(r'[\u4e00-\u9fff]', t))
def measure(path):
    t=open(path,encoding='utf-8').read()
    t=re.sub(r'^---\n.*?\n---\n','',t,flags=re.S)
    figs=len(re.findall(r'```diagram\n',t))
    t=re.sub(r'```diagram\n.*?\n```','',t,flags=re.S)
    secs=[]; cur={'code':'章首','title':'','n':0,'ex':0,'trap':0}
    for l in t.split('\n'):
        s=l.strip()
        if s.startswith('> '): continue
        m=re.match(r'^## (\S+)\s+(.*)$',l)
        if m:
            secs.append(cur); cur={'code':m.group(1),'title':m.group(2).split('|')[0].strip(),'n':0,'ex':0,'trap':0}
        if s.startswith(':::example'): cur['ex']+=1
        if s.startswith(':::trap'): cur['trap']+=1
        cur['n']+=count(s)
    secs.append(cur)
    return {'total':sum(x['n'] for x in secs),'figs':figs,'sections':[x for x in secs if x['n']]}
if __name__=='__main__':
    a=sys.argv[1:]; tgt=int(a[a.index('--target')+1]) if '--target' in a else 0
    r=measure(a[0])
    if '--json' in a: print(json.dumps(r,ensure_ascii=False)); sys.exit(0)
    for x in r['sections']: print(f"  {x['code']:10s} {x['n']:6d} 字  例 {x['ex']:2d}  易错点 {x['trap']:2d}  {x['title']}")
    print(f"合计 {r['total']} 字（汉字，不含图和英文行）· 图 {r['figs']} 张" + (f" · 目标 {tgt} 字，现为目标的 {r['total']*100//tgt}%" if tgt else ''))
