#!/usr/bin/env python3
"""agents.py <run dir> — one line per agent: label, events, last tool calls, last text."""
import json, sys, os, glob, time
d = sys.argv[1]
labels = {}
for line in open(os.path.join(d, 'journal.jsonl'), encoding='utf-8'):
    try: o = json.loads(line)
    except Exception: continue
    if o.get('type') == 'started': labels[o['agentId']] = [o.get('label'), 'running']
    elif o.get('type') in ('completed', 'finished', 'result', 'done', 'failed', 'error') and o.get('agentId') in labels: labels[o['agentId']][1] = o['type']
    elif o.get('agentId') in labels and o.get('type') != 'started': labels[o['agentId']][1] = o.get('type')
for p in sorted(glob.glob(os.path.join(d, 'agent-*.jsonl')), key=os.path.getmtime):
    aid = os.path.basename(p)[6:-6]
    tools = []; last = ''; n = 0
    for line in open(p, encoding='utf-8'):
        try: o = json.loads(line)
        except Exception: continue
        n += 1
        m = o.get('message') or {}
        c = m.get('content')
        if isinstance(c, list):
            for b in c:
                if b.get('type') == 'tool_use':
                    i = b.get('input') or {}
                    tools.append(b.get('name') + ':' + (i.get('description') or i.get('file_path') or i.get('url') or i.get('pattern') or json.dumps(i, ensure_ascii=False))[:70])
                if b.get('type') == 'text' and m.get('role') == 'assistant' and b.get('text', '').strip():
                    last = b['text'].strip()[:160].replace('\n', ' ')
    lab = labels.get(aid, ['?', '?'])
    age = int(time.time() - os.path.getmtime(p))
    print(f"{lab[0]:<22} {lab[1]:<9} events {n:>4} tools {len(tools):>3} idle {age:>4}s | {' ; '.join(tools[-2:])}")
    if '--text' in sys.argv: print('     ', last)
