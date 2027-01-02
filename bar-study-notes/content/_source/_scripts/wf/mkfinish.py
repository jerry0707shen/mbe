#!/usr/bin/env python3
"""mkfinish.py <subject> — write wf/finish-<subject>.js with the subject's file list embedded."""
import json, sys
ROOT='/home/user/mbe/bar-study-notes/content/'
NAMES={"civpro":"民事诉讼法","conlaw":"宪法","contracts":"合同法","criminal":"刑法与刑事诉讼法","evidence":"证据法","property":"不动产法","torts":"侵权法"}
s=sys.argv[1]
units=[u for u in json.load(open(ROOT+'_source/units.json')) if u['subject']==s and u['chapter']!='0']
a={"subject":s,"subjectName":NAMES[s],"caRequired":s in('civpro','evidence'),"overview":True,"detail":True,
   "files":[]}
import re
bych={}
for u in units: bych.setdefault(u['chapter'],[]).append(u)
for u in units:
    last=bych[u['chapter']][-1]['name']==u['name']
    nxt=''
    if last:
        tops=[c for x in bych[u['chapter']] for c in x['codes'] if re.fullmatch(r'[^.()]+\.\d+',c)]
        if tops:
            pre,num=tops[-1].rsplit('.',1)
            nxt=f"{pre}.{max(int(c.rsplit('.',1)[1]) for c in tops)+1}"
    a['files'].append({"name":u['name'],"codes":u['codes'],"title":u['title'],"next":nxt})
base=open('/tmp/claude-0/s/947319725202/scratchpad/wf/finish-subject.js',encoding='utf-8').read()
t=base.replace("name: 'finish-subject'",f"name: 'finish-{s}'").replace("description: 'Audit a rewritten subject",f"description: 'Audit the rewritten {s} subject")
assert "const S = args.subject" in t
t=t.replace("const ROOT = '/home/user/mbe/bar-study-notes'","const ROOT = '/home/user/mbe/bar-study-notes'\nconst args = "+json.dumps(a,ensure_ascii=False))
open(f'/tmp/claude-0/s/947319725202/scratchpad/wf/finish-{s}.js','w',encoding='utf-8').write(t)
print(s,len(units))
