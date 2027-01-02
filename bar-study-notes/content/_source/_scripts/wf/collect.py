#!/usr/bin/env python3
"""collect.py <subject> [--json out.json] [--quiet]

Gather, for every unit of a subject, what the finished workflow agents reported
(from the journals of the runs listed in runs.tsv plus the pilot):
  - which stages have a result (write / law / cover / fix / verify / polish / final;
    fill / recheck / enrich / law-en / integrity / fix-en / verify-en)
  - open questions left by the last Chinese-stage agent and by the English verifier
  - changes another file needs (reported by the gap-filling editor)
  - glossary entries the English editors want changed
  - final verdict of the English verifier
"""
import json, sys, re, os, collections

ROOT = '/home/user/mbe/bar-study-notes/content/'
WF = '/tmp/claude-0/s/947319725202/scratchpad/wf/'
RUNS = '/root/.claude/projects/-home-user-mbe/31a79d45-63c4-58eb-99aa-00c2f75ad03d/subagents/workflows/'
PILOT = 'wf_5719e34b-30c'

s = sys.argv[1]
out = sys.argv[sys.argv.index('--json') + 1] if '--json' in sys.argv else WF + f'collected-{s}.json'
quiet = '--quiet' in sys.argv

units = [u for u in json.load(open(ROOT + '_source/units.json')) if u['subject'] == s]
names = [u['name'] for u in units]

runs = [(PILOT, 'pilot')]
# original rewrite runs (stopped ones still hold finished review results)
ORIG = {
    'torts': ['wf_e627be17-ded'], 'civpro': ['wf_e0b13fcd-045', 'wf_f96867dc-0fd'], 'evidence': ['wf_ea5b6e7d-838'],
    'contracts': ['wf_8ab94d99-140'], 'criminal': ['wf_643cb7dd-097'], 'conlaw': ['wf_1dafb1a7-9f1'], 'property': ['wf_a59e72ce-0d1'],
}
for r in ORIG.get(s, []):
    runs.append((r, 'run'))
for line in open(WF + 'runs.tsv', encoding='utf8'):
    p = line.rstrip('\n').split('\t')
    if len(p) >= 2 and re.search(rf'-{s}(-|$)', p[1]):
        runs.append((p[0], p[1]))

# label → stage
def stage(label):
    m = re.match(r'^(write|law|cover|fix|verify|polish|final|fill|recheck) ([a-z]+)/(\S+)$', label)
    if m and m.group(2) == s:
        return m.group(1), m.group(3)
    m = re.match(r'^(enrich|law|integrity|figure|fix|verify|inventory|condense|ccheck|ccheck2|ccheck3|ccheck4):([a-z]+)/(\S+)$', label)
    if m and m.group(2) == s:
        return {'law': 'law-en', 'fix': 'fix-en', 'verify': 'verify-en'}.get(m.group(1), m.group(1)), m.group(3)
    m = re.match(r'^(apply|confirm) ([a-z]+)/(\S+)$', label)
    if m and m.group(2) == s:
        return 'unify-' + m.group(1), m.group(3)
    m = re.match(r'^(overview|overview-review|overview-fix) ([a-z]+)$', label)
    if m and m.group(2) == s:
        return m.group(1), '0-1'
    return None, None

data = {n: {} for n in names}
for run, rname in runs:
    jp = RUNS + run + '/journal.jsonl'
    if not os.path.exists(jp):
        continue
    started = {}
    for line in open(jp, encoding='utf8'):
        o = json.loads(line)
        if o.get('type') == 'started' and o.get('label'):
            started[o['key']] = o['label']
        elif o.get('type') == 'result':
            st, name = stage(started.get(o['key'], ''))
            if st and name in data and o.get('result') is not None:
                data[name][st] = o['result']          # later runs overwrite earlier ones

CK = ['ccheck', 'ccheck2', 'ccheck3', 'ccheck4']
def found(c): return len(c.get('restored') or []) + len(c.get('altered') or []) + len(c.get('restoredFigures') or [])
ORDER = ['write', 'law', 'cover', 'fix', 'verify', 'polish', 'final', 'fill', 'recheck', 'overview', 'overview-review', 'overview-fix',
         'inventory', 'condense', 'ccheck', 'ccheck2', 'ccheck3', 'ccheck4', 'enrich', 'law-en', 'integrity', 'figure', 'fix-en', 'verify-en', 'unify-apply', 'unify-confirm']
res = {}
for n in names:
    d = data[n]
    zh_last = d.get('final') or d.get('fix') or {}
    rounds = [d[k] for k in CK if isinstance(d.get(k), dict)]
    later = [k for k in CK[1:] if isinstance(d.get(k), dict)]
    # dry: the last further round found fewer than three things and was satisfied
    dry = bool(later) and found(d[later[-1]]) < 3 and d[later[-1]].get('verdict') == 'ok'
    r = {
        'stages': [k for k in ORDER if k in d],
        'open_zh': (zh_last.get('open_questions') or []) if isinstance(zh_last, dict) else [],
        'fill_open': (d.get('fill') or {}).get('open_questions') or [],
        'fill_rejected': (d.get('fill') or {}).get('rejected') or [],
        'other_files': (d.get('fill') or {}).get('other_files') or [],
        'recheck_open': (d.get('recheck') or {}).get('open_questions') or [] if isinstance(d.get('recheck'), dict) else [],
        'unify_open': ((d.get('unify-apply') or {}).get('open_questions') or []) + ((d.get('unify-confirm') or {}).get('problems') or [] if isinstance(d.get('unify-confirm'), dict) else []),
        'en_unsure': ((d.get('enrich') or {}).get('unsure') or []) + ((d.get('fix-en') or {}).get('unsure') or []),
        'en_open': (d.get('verify-en') or {}).get('openQuestions') or [],
        'glossary': ((d.get('fix-en') or {}).get('glossary') or []) + ((d.get('verify-en') or {}).get('glossary') or []),
        'verdict': (d.get('verify-en') or {}).get('verdict'),
        'en_check': (d.get('verify-en') or {}).get('checkPassed'),
        'en_lines': (d.get('enrich') or {}).get('enLines'),
        'cond_unsure': (d.get('condense') or {}).get('unsure') or [],
        'cond_notes': ((d.get('inventory') or {}).get('notes') or []) + ((d.get('condense') or {}).get('notes') or []),
        'cond_open': [x for c in rounds for x in (c.get('open') or [])],
        'cond_altered': [x for c in rounds for x in (c.get('altered') or [])],
        'cond_restored': sum(len(c.get('restored') or []) for c in rounds),
        'cond_verdict': rounds[-1].get('verdict') if rounds else None,
        'cond_rounds': [[k, found(d[k]), d[k].get('verdict')] for k in CK if isinstance(d.get(k), dict)],
        'cond_dry': dry,
        'cond_size': [(d.get('condense') or {}).get('before'), (rounds[-1].get('after') if rounds else None) or (d.get('condense') or {}).get('after')],
        'overview_open': ((d.get('overview') or {}).get('open_questions') or []) + ((d.get('overview-fix') or {}).get('open_questions') or []) if isinstance(d.get('overview'), dict) else [],
    }
    res[n] = r
json.dump(res, open(out, 'w', encoding='utf8'), ensure_ascii=False, indent=1)

if not quiet:
    for n in names:
        r = res[n]
        print(f"{n:<6} {' '.join(r['stages']) or '-'}")
    tot = collections.Counter()
    for r in res.values():
        for k in ('open_zh', 'fill_open', 'other_files', 'en_unsure', 'en_open', 'glossary', 'cond_unsure', 'cond_open', 'cond_altered', 'overview_open'):
            tot[k] += len(r[k])
    ca = sum(1 for r in res.values() for q in r['open_zh'] + r['en_open'] + r['en_unsure'] + r['fill_open'] + r['cond_open'] + r['overview_open'] if re.search(r'加州|Cal\.|CCP|CEC|Evid\. Code|Civ\. Code|leginfo', q))
    print(f"{s}: units {len(names)}; totals {dict(tot)}; California-related open items {ca}; wrote {out}")

# the subject's appendix workflow (its final result is in the task output)
TASKS = '/tmp/claude-0/-home-user-mbe/31a79d45-63c4-58eb-99aa-00c2f75ad03d/tasks/'
app = None
for line in open(WF + 'runs.tsv', encoding='utf8'):
    p = line.rstrip('\n').split('\t')
    if len(p) >= 3 and p[1] == f'appendix-{s}' and os.path.exists(TASKS + p[2] + '.output') and os.path.getsize(TASKS + p[2] + '.output') > 0:
        try:
            o = json.load(open(TASKS + p[2] + '.output', encoding='utf8'))
            app = o.get('result') if isinstance(o, dict) else None
        except Exception as e:
            app = {'error': str(e)}
if app is not None:
    json.dump(app, open(WF + f'collected-{s}-appendix.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    if not quiet:
        print(f"appendix: written={app.get('written')} chapterProblems={len(app.get('chapterProblems') or [])} open={len(app.get('open') or [])}")
