#!/usr/bin/env python3
"""For every running rewrite workflow: how many writers have finished, what is in flight."""
import subprocess, sys
RUNS={'run-torts':'wf_e627be17-ded','run-evidence':'wf_ea5b6e7d-838','run-contracts':'wf_8ab94d99-140','run-criminal':'wf_643cb7dd-097',
      'run-conlaw':'wf_1dafb1a7-9f1','run-property':'wf_a59e72ce-0d1','run-civpro-a':'wf_f96867dc-0fd','run-civpro-b':'wf_e0b13fcd-045'}
TASK={'run-torts':'wjtw3rv4h','run-evidence':'wjf6xz1rj','run-contracts':'waifdo8ow','run-criminal':'w2o7an5ma','run-conlaw':'w8ua3rzj4','run-property':'wfwx4mh0x','run-civpro-a':'w4mh8ximw','run-civpro-b':'wd0hz7r3r'}
only=sys.argv[1:]
try: stopped=set(open('/tmp/claude-0/s/947319725202/scratchpad/wf/stopped.txt',encoding='utf-8').read().split())
except FileNotFoundError: stopped=set()
for name,run in RUNS.items():
    if (only and name not in only) or name in stopped: continue
    r=subprocess.run(['python3','/tmp/claude-0/s/947319725202/scratchpad/wf/mkpost.py',name,run,'1','--check'],capture_output=True,text=True)
    lines=r.stdout.strip().split('\n')
    ready = r.returncode==0
    print(('READY ' if ready else 'wait  ')+TASK[name]+' '+lines[0])
    for l in lines[1:]: print('      '+l.strip()[:300])
