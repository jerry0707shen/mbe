#!/usr/bin/env python3
"""Write an English-pass workflow script for a set of units.
   mkenglish.py <out-name> --subject torts [--only a,b] [--exclude a,b] [--split N --part K] [--with-overview]
   mkenglish.py <out-name> --trial content/_source/_trial/torts-E-1.md:torts/E-1
"""
import json, sys, re
ROOT='/home/user/mbe/bar-study-notes/content/'
WF='/tmp/claude-0/s/947319725202/scratchpad/wf/'
NAMES={"civpro":"民事诉讼法","conlaw":"宪法","contracts":"合同法","criminal":"刑法与刑事诉讼法","evidence":"证据法","property":"不动产法","torts":"侵权法"}
units=json.load(open(ROOT+'_source/units.json'))
by={f"{u['subject']}/{u['name']}":u for u in units}
args=sys.argv[1:]
out=args[0]
def opt(name, default=None):
    return args[args.index(name)+1] if name in args else default
def mk(u, file=None, backup=None):
    d={"subject":u['subject'],"subjectName":NAMES[u['subject']],"name":u['name'],"chapter":u['chapter'],"code":u['code'],"title":u['title'],"en":u['en'],
       "part":u['part'],"parts":u['parts'],"codes":u['codes']}
    if file: d['file']=file
    if backup: d['backup']=backup
    return d
sel=[]
if '--trial' in args:
    for spec in opt('--trial').split(','):
        path,key=spec.split(':')
        sel.append(mk(by[key], path, path.replace('.md','.pre-en.md')))
else:
    subs=opt('--subject').split(',')
    cand=[u for u in units if u['subject'] in subs and (u['chapter']!='0' or '--with-overview' in args)]
    if '--only' in args:
        on=set(opt('--only').split(','))
        cand=[u for u in cand if f"{u['subject']}/{u['name']}" in on or u['name'] in on]
    if '--exclude' in args:
        ex=set(opt('--exclude').split(','))
        cand=[u for u in cand if f"{u['subject']}/{u['name']}" not in ex and u['name'] not in ex]
    n=int(opt('--split','1')); k=int(opt('--part','1'))
    # Interleave so each part gets a mix of long and short units.
    cand=[u for i,u in enumerate(cand) if i % n == k-1]
    sel=[mk(u) for u in cand]
src=open(WF+'english-units.js',encoding='utf8').read()
assert "/*UNITS*/[]" in src and "name: 'english-units'" in src
src=src.replace("/*UNITS*/[]", json.dumps(sel,ensure_ascii=False)).replace("name: 'english-units'", f"name: '{out}'")
if '--detail' in args: src=src.replace("const detail = false","const detail = true")
open(WF+out+'.js','w',encoding='utf8').write(src)
print(out, len(sel), ' '.join(f"{u['subject']}/{u['name']}" for u in sel))
