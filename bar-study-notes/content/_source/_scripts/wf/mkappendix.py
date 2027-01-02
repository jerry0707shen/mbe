#!/usr/bin/env python3
"""mkappendix.py <subject>  → appendix-<subject>.js (from appendix-subject.js)
   Chapters are split into groups for the completeness reviewers."""
import json, sys
ROOT='/home/user/mbe/bar-study-notes/content/'
WF='/tmp/claude-0/s/947319725202/scratchpad/wf/'
NAMES={"civpro":"民事诉讼法","conlaw":"宪法","contracts":"合同法","criminal":"刑法与刑事诉讼法","evidence":"证据法","property":"不动产法","torts":"侵权法"}
# chapter keys per reviewer group
GROUPS={
 "civpro":[["A","B","C","D","E"],["F","G","H","I"],["J","K"],["L","M"],["N","O"]],
 "conlaw":[["A","B","C","D","E","F","G","H"],["I","J","K","L","M","N","O","P","Q"]],
 "contracts":[["P1","P2","A","B","C"],["D","E","F","G","H"]],
 "criminal":[["A","B","C","D","E","F","G"],["H","I","J","K","L","M","N","O"]],
 "evidence":[["P1","A","B","C","D","E"],["F","G","H"]],
 "property":[["A","B","C","D","E","F"],["G","H","I","J","K","L","M","N"]],
 "torts":[["A","B","C","D","E"],["F","G","H","I","J"]],
}
s=sys.argv[1]
units=[u for u in json.load(open(ROOT+'_source/units.json')) if u['subject']==s and u['chapter']!='0']
files=[{"name":u['name'],"codes":u['codes'],"title":u['title']} for u in units]
groups=[]
for g in GROUPS[s]:
    fs=[u['name'] for u in units if u['chapter'] in g]
    codes=[]
    for u in units:
        if u['chapter'] in g and u['code'] not in codes: codes.append(u['code'])
    assert fs, g
    groups.append({"chapters":[f"第 {c} 章" for c in codes],"files":fs})
assert sum(len(g['files']) for g in groups)==len(units), 'some chapters are in no group'
args={"subject":s,"subjectName":NAMES[s],"files":files,"groups":groups,
      "big": s=='civpro',
      "caColumn": s in('civpro','evidence','torts','property','contracts','criminal'),
      "byNumber": s=='civpro'}
t=open(WF+'appendix-subject.js',encoding='utf8').read()
for a in ("/*ARGS*/{}","name: 'appendix-subject'"): assert t.count(a)==1, a
t=t.replace("/*ARGS*/{}",json.dumps(args,ensure_ascii=False)).replace("name: 'appendix-subject'",f"name: 'appendix-{s}'")
open(WF+f'appendix-{s}.js','w',encoding='utf8').write(t)
print(f'appendix-{s}.js', len(files),'files', [len(g['files']) for g in groups])
