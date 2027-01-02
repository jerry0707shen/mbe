#!/usr/bin/env python3
"""Print workflow args for the given units: mkargs.py torts/A-1 evidence/G-4 … | mkargs.py --subject torts [--skip-existing]"""
import json, sys, os
ROOT='/home/user/mbe/bar-study-notes/content/'
NAMES={"civpro":"民事诉讼法","conlaw":"宪法","contracts":"合同法","criminal":"刑法与刑事诉讼法","evidence":"证据法","property":"不动产法","torts":"侵权法"}
units=json.load(open(ROOT+'_source/units.json'))
args=sys.argv[1:]
skip='--skip-existing' in args
sel=[]
if '--subject' in args:
    subs=args[args.index('--subject')+1].split(',')
    sel=[u for u in units if u['subject'] in subs and u['chapter']!='0']
else:
    want=[a for k,a in enumerate(args) if not a.startswith('--') and (k==0 or args[k-1] not in ('--exclude','--only','--subject'))]
    by={f"{u['subject']}/{u['name']}":u for u in units}
    sel=[by[w] for w in want]
if skip:
    sel=[u for u in sel if not os.path.exists(f"{ROOT}{u['subject']}/{u['name']}.md")]
if '--exclude' in args:
    ex=set(args[args.index('--exclude')+1].split(','))
    sel=[u for u in sel if f"{u['subject']}/{u['name']}" not in ex]
if '--only' in args:
    on=set(args[args.index('--only')+1].split(','))
    sel=[u for u in sel if f"{u['subject']}/{u['name']}" in on]
out=[]
for u in sel:
    out.append({"subject":u['subject'],"subjectName":NAMES[u['subject']],"name":u['name'],"chapter":u['chapter'],"code":u['code'],"title":u['title'],"en":u['en'],
                "part":u['part'],"parts":u['parts'],"codes":u['codes'],"continues":u.get('continues',''),"oldChars":u['oldChars'],"drillChars":u['drillChars']})
print(json.dumps({"units":out,"detail":'--detail' in args},ensure_ascii=False))
