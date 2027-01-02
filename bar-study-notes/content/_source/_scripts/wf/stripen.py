#!/usr/bin/env python3
"""stripen.py <file.md>… [--dry] [--out path]
   删除规则框（:::rule）以外的英文行（"> " 开头的行）。含有汉字的 > 行保留并报告。"""
import sys, re
def strip(text):
    out=[]; inrule=False; inbox=False; infence=False; removed=0; kept=[]
    for i,l in enumerate(text.split('\n')):
        s=l.strip()
        if s.startswith('```'):
            infence = not infence; out.append(l); continue
        if infence: out.append(l); continue
        if s.startswith(':::') and s!=':::':
            inbox=True; inrule=s.startswith(':::rule'); out.append(l); continue
        if s==':::':
            # drop blank lines left at the end of a box
            while out and out[-1].strip()=='' : out.pop()
            inbox=False; inrule=False; out.append(l); continue
        if s.startswith('>') and not inrule:
            if re.search(r'[\u4e00-\u9fff]', s): kept.append((i+1,s[:60])); out.append(l); continue
            removed+=1
            continue
        out.append(l)
    t='\n'.join(out)
    t=re.sub(r'\n{3,}','\n\n',t)
    return t, removed, kept
if __name__=='__main__':
    a=[x for x in sys.argv[1:] if not x.startswith('--')]
    dry='--dry' in sys.argv
    outp=sys.argv[sys.argv.index('--out')+1] if '--out' in sys.argv else None
    if outp: a=[x for x in a if x!=outp]
    tot=0
    for p in a:
        t=open(p,encoding='utf-8').read()
        n,r,k=strip(t)
        tot+=r
        print(f'{p}: 删 {r} 行' + (f'；保留含中文的 > 行 {len(k)} 处：{k[:3]}' if k else ''))
        if not dry and (r or outp): open(outp or p,'w',encoding='utf-8').write(n)
    print('合计删除', tot, '行')
