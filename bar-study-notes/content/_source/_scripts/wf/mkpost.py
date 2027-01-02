#!/usr/bin/env python3
"""Split the post-write stages (review → fix → verify → finalize) of a running rewrite workflow
into several workflows, so they run with more agents at once.
   mkpost.py <script-name e.g. run-torts> <run id> <parts> [--check]
Writes post-<name>-<i>.js. Writer results are taken from the run's journal."""
import json, sys, re, os
WF='/tmp/claude-0/s/947319725202/scratchpad/wf/'
RUNS='/root/.claude/projects/-home-user-mbe/31a79d45-63c4-58eb-99aa-00c2f75ad03d/subagents/workflows/'
name, run, parts = sys.argv[1], sys.argv[2], int(sys.argv[3])
src=open(WF+name+'.js',encoding='utf8').read()
m=re.search(r"^const units = (\[.*\])\s*$", src, re.M)
units=json.loads(m.group(1))
ids=[f"{u['subject']}/{u['name']}" for u in units]
started={}; results={}; other=[]
for line in open(run if run.endswith('.jsonl') else RUNS+run+'/journal.jsonl',encoding='utf8'):
    o=json.loads(line)
    if o.get('type')=='started':
        started[o['key']]=o.get('label') or started.get(o['key'],'?')
    elif o.get('type')=='result':
        results[started.get(o['key'],'?')]=o.get('result')
writes={}
for i in ids:
    r=results.get('write '+i)
    if r: writes[i]=r
missing=[i for i in ids if i not in writes]
running=[l for l in started.values() if l not in results]
print(f"{name}: {len(ids)} units, writer results {len(writes)}, missing {missing}")
print('  in flight:', ' | '.join(running) or '—')
print('  finished after write:', ' | '.join(l for l in results if not l.startswith('write ')) or '—')
if '--check' in sys.argv or missing:
    sys.exit(1 if missing else 0)
old_stage="""  async (u) => {
    const w = await agent(writerPrompt(u), { label: `write ${id(u)}`, phase: 'Write', schema: WRITE_SCHEMA })
    if (!w) throw new Error(`writer failed: ${id(u)}`)
    return w
  },"""
new_stage="""  async (u) => {
    const w = WRITES[id(u)]
    if (!w) throw new Error(`no writer result: ${id(u)}`)
    return w
  },"""
# Stages whose agents had all finished in the stopped run are not repeated.
old2="""  async (w, u) => {
    const [law, cover] = await parallel(["""
new2="""  async (w, u) => {
    const d = DONE[id(u)] || {}
    if (d.law && d.cover) return { write: w, law: d.law, cover: d.cover }
    const [law, cover] = await parallel(["""
old3="""  async (r, u) => {
    const fix = await agent(fixPrompt(u, r), { label: `fix ${id(u)}`, phase: 'Fix', schema: FIX_SCHEMA })"""
new3="""  async (r, u) => {
    const d = DONE[id(u)] || {}
    if (d.law && d.cover && d.fix) return { ...r, fix: d.fix }
    const fix = await agent(fixPrompt(u, r), { label: `fix ${id(u)}`, phase: 'Fix', schema: FIX_SCHEMA })"""
old4="""  async (r, u) => {
    const [law2, polish] = await parallel(["""
new4="""  async (r, u) => {
    const d = DONE[id(u)] || {}
    if (d.law && d.cover && d.fix && d.verify && d.polish) return { ...r, law2: d.verify, polish: d.polish }
    const [law2, polish] = await parallel(["""
for a in (old_stage, old2, old3, old4, "    { title: 'Write', detail: 'one writer per unit' },\n"):
    assert src.count(a)==1, a[:50]
base=name.replace('run-','')
def done(i):
    d={}
    for k in ('law','cover','fix','verify','polish'):
        r=results.get(f'{k} {i}')
        if r: d[k]=r
    return d
for k in range(parts):
    sub=[u for i,u in enumerate(units) if i % parts == k]
    sid=[f"{u['subject']}/{u['name']}" for u in sub]
    s2=src.replace(old_stage,new_stage).replace(old2,new2).replace(old3,new3).replace(old4,new4).replace("    { title: 'Write', detail: 'one writer per unit' },\n","")
    # A reviewer that had already finished in the stopped run is not repeated either.
    for k1,k2 in (("      () => agent(lawPrompt(u), {","      () => d.law ? Promise.resolve(d.law) : agent(lawPrompt(u), {"),("      () => agent(coverPrompt(u), {","      () => d.cover ? Promise.resolve(d.cover) : agent(coverPrompt(u), {")):
        assert s2.count(k1)==1, k1
        s2=s2.replace(k1,k2)
    dn={i:done(i) for i in sid}
    dn={i:d for i,d in dn.items() if d}
    s2=s2.replace(m.group(0), "const units = "+json.dumps(sub,ensure_ascii=False)+"\nconst WRITES = "+json.dumps({i:writes[i] for i in sid},ensure_ascii=False)+"\nconst DONE = "+json.dumps(dn,ensure_ascii=False))
    s2=re.sub(r"name: '[^']*'", f"name: 'review-{base}-{k+1}'", s2, count=1)
    s2=re.sub(r"description: '[^']*'", f"description: 'Review, fix, verify and finalize rewritten units of the bar notes ({base}, group {k+1})'", s2, count=1)
    out=f"post-{base}-{k+1}.js"
    open(WF+out,'w',encoding='utf8').write(s2)
    print('  wrote', out, len(sub), ' '.join(sid), '| reused:', {i:list(d) for i,d in dn.items()})
