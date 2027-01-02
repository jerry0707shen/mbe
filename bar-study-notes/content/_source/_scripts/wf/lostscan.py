#!/usr/bin/env python3
"""lostscan.py <备份.md> <现稿.md> [--json] [--max N]
机械地比对压缩前的备份和压缩后的现稿，列出“备份里有、现稿里找不到”的事实性标记：
  数字和期限（==…== 标出的，以及带单位的数字）、条文号（反引号里的）、案名、加粗的术语、
  括号里的英文术语、#### 小标题、表（表题和每一行的行名）、图（图题和节点文字）、加州框和规则框的数量。
每一条给出备份里的行号和所在的一句话。它只是线索：一个标记不见了，可能是规则被删，也可能只是重复的那一处被删、
或者换了说法；要由人逐条判断。反过来，列不出来不等于没有丢（整句被改写而标记还在的情况，这个工具看不出来）。"""
import json, re, sys

def strip_front(t):
    return re.sub(r'^---\n.*?\n---\n', '', t, flags=re.S)

def norm(s):
    s = s.replace('\u00a0', ' ').replace('’', "'").replace('‘', "'").replace('“', '"').replace('”', '"')
    s = re.sub(r'\s+', ' ', s).strip()
    return s

def key(s):
    return re.sub(r'[\s,，、。；;:：()（）\[\]《》“”"\'‘’*_=`|—–-]', '', norm(s)).lower()

def sec_of(lines):
    """line index → section code (## / ###) for context"""
    cur, out = '章首', []
    for l in lines:
        m = re.match(r'^#{2,3} (\S+)', l)
        if m: cur = m.group(1)
        out.append(cur)
    return out

def diagrams(t):
    out = []
    for m in re.finditer(r'```diagram\n(.*?)\n```', t, flags=re.S):
        raw = m.group(1)
        line = t[:m.start()].count('\n') + 1
        try: d = json.loads(raw)
        except Exception: d = None
        texts = []
        def walk(x):
            if isinstance(x, str):
                if x.strip(): texts.append(x.strip())
            elif isinstance(x, list):
                for y in x: walk(y)
            elif isinstance(x, dict):
                for k, y in x.items():
                    if k in ('kind', 'tone', 'id', 'from', 'to', 'dir', 'accent', 'side', 'layout', 'width', 'col', 'row', 'group'): continue
                    walk(y)
        if d is not None: walk(d)
        title = (d or {}).get('title') or (d or {}).get('caption') or ''
        out.append({'line': line, 'raw': raw, 'title': title, 'texts': texts})
    return out

def tables(lines):
    """[{line, title, rows:[first cell…]}]"""
    out, i = [], 0
    while i < len(lines):
        if lines[i].lstrip().startswith('|') and i + 1 < len(lines) and re.match(r'^\s*\|[\s:|-]+\|\s*$', lines[i + 1]):
            title = ''
            for k in range(i - 1, max(-1, i - 4), -1):
                m = re.match(r'^\s*表[：:]\s*(.+)$', lines[k])
                if m: title = m.group(1).strip(); break
            rows, j = [], i + 2
            while j < len(lines) and lines[j].lstrip().startswith('|'):
                cells = [c.strip() for c in lines[j].strip().strip('|').split('|')]
                rows.append({'line': j + 1, 'first': cells[0] if cells else '', 'cells': cells})
                j += 1
            head = [c.strip() for c in lines[i].strip().strip('|').split('|')]
            out.append({'line': i + 1, 'title': title, 'head': head, 'rows': rows})
            i = j
        else:
            i += 1
    return out

UNIT = r'(?:个工作日|工作日|个月|小时|分钟|天|日|年|周|岁|英尺|英里|英亩|美元|万美元|亿美元|名|人|票|次|倍|项|条|%|％)'
NUM = re.compile(r'(?:\$\s?\d[\d,\.]*(?:\s?(?:万|亿|million|billion))?|\d[\d,\.]*\s?' + UNIT + r'|[一二三四五六七八九十百千两]+分之[一二三四五六七八九十百千两]+|\d+\s?/\s?\d+)')
CASE = re.compile(r"((?:(?:[A-Z][\w.&'-]*|of|the|de|la|ex|rel\.|and|&)\s){1,6}v\.\s(?:(?:[A-Z][\w.&'-]*|of|the|de|la|and|&)\s?){1,6})")
CASE2 = re.compile(r"\b((?:In re|Ex parte|Matter of|Estate of)\s(?:[A-Z][\w.&'-]*\s?){1,4})")

def tokens(t):
    """kind → {key: (display, line, context)}"""
    body = re.sub(r'```diagram\n.*?\n```', lambda m: '\n' * m.group(0).count('\n'), t, flags=re.S)
    lines = body.split('\n')
    secs = sec_of(lines)
    out = {k: {} for k in ('number', 'cite', 'case', 'term', 'english', 'heading')}
    def add(kind, disp, i, l):
        k = key(disp)
        if len(k) < 2 and kind != 'number': return
        if k and k not in out[kind]:
            ctx = norm(l)
            out[kind][k] = (norm(disp), i + 1, secs[i], ctx if len(ctx) <= 150 else ctx[:150] + '…')
    for i, l in enumerate(lines):
        s = l.strip()
        if not s: continue
        if s.startswith('> '): continue  # English rule line: compared separately by the reviewers
        m = re.match(r'^#### (.+)$', s)
        if m:
            add('heading', m.group(1).split('|')[0].strip(), i, l); continue
        for m in re.finditer(r'==(.+?)==', s): add('number', m.group(1), i, l)
        plain = re.sub(r'`[^`]*`', ' ', s)
        for m in NUM.finditer(plain): add('number', m.group(0), i, l)
        for m in re.finditer(r'`([^`]+)`', s): add('cite', m.group(1), i, l)
        for m in CASE.finditer(plain): add('case', m.group(1).strip(' ,.;'), i, l)
        for m in CASE2.finditer(plain): add('case', m.group(1).strip(' ,.;'), i, l)
        for m in re.finditer(r'\*\*(.+?)\*\*', s): add('term', m.group(1).strip('_'), i, l)
        for m in re.finditer(r"（([A-Za-z][A-Za-z0-9 ,.'’\-/&§]*[A-Za-z0-9.)])", s):
            e = m.group(1).strip(' ,.')
            if len(e) >= 3: add('english', e, i, l)
    return out

def scan(before, after):
    tb, ta = strip_front(open(before, encoding='utf8').read()), strip_front(open(after, encoding='utf8').read())
    B, A = tokens(tb), tokens(ta)
    flat_a = key(re.sub(r'```diagram\n.*?\n```', '', ta, flags=re.S))
    flat_a_all = key(ta)
    res = {}
    for kind in B:
        miss = []
        for k, (disp, line, sec, ctx) in B[kind].items():
            if k in A[kind]: continue
            # still present somewhere in the text in another role (e.g. a number no longer highlighted)?
            where = 'text' if k in flat_a else 'figure' if k in flat_a_all else ''
            if kind in ('number', 'case', 'cite', 'english', 'term') and where:
                if kind == 'number' and where == 'text': continue
                if kind != 'number': continue
            miss.append({'what': disp, 'line': line, 'section': sec, 'context': ctx})
        res[kind] = miss
    # figures
    db, da = diagrams(tb), diagrams(ta)
    raws = {re.sub(r'\s+', '', d['raw']) for d in da}
    titles = {key(d['title']) for d in da if d['title']}
    alltexts = flat_a_all
    figs = []
    for d in db:
        if re.sub(r'\s+', '', d['raw']) in raws: continue
        lost = [x for x in d['texts'] if key(x) and key(x) not in alltexts]
        state = '改过' if d['title'] and key(d['title']) in titles else '找不到同题的图'
        if state == '改过' and not lost: continue
        figs.append({'line': d['line'], 'title': d['title'], 'state': state, 'lostTexts': lost[:40]})
    res['figure'] = figs
    res['figureCount'] = [len(db), len(da)]
    # tables
    lb, la = tb.split('\n'), ta.split('\n')
    tbs, tas = tables(lb), tables(la)
    tabs = []
    for t in tbs:
        same = [x for x in tas if t['title'] and key(x['title']) == key(t['title'])]
        if not same:
            lostrows = [r for r in t['rows'] if key(r['first']) and key(r['first']) not in flat_a_all]
            lostcells = sorted({c for r in t['rows'] for c in r['cells'][1:] if len(key(c)) >= 4 and key(c) not in flat_a_all})
            tabs.append({'line': t['line'], 'title': t['title'] or '（无表题）', 'state': '找不到同题的表', 'rows': len(t['rows']),
                         'lostRows': [r['first'] for r in lostrows][:30], 'lostCells': lostcells[:30]})
            continue
        x = same[0]
        have = {key(r['first']) for r in x['rows']}
        lostrows = [r['first'] for r in t['rows'] if key(r['first']) and key(r['first']) not in have]
        lostcols = [h for h in t['head'] if key(h) and key(h) not in {key(y) for y in x['head']}]
        if lostrows or lostcols:
            tabs.append({'line': t['line'], 'title': t['title'], 'state': '少了行或列', 'rows': len(t['rows']), 'lostRows': lostrows[:30], 'lostCols': lostcols})
    res['table'] = tabs
    res['tableCount'] = [len(tbs), len(tas)]
    # boxes
    def boxes(t):
        c = {}
        for m in re.finditer(r'^:::(rule|ca|trap|example|note|intro)\b[ \t]*(.*)$', t, flags=re.M):
            c.setdefault(m.group(1), []).append(m.group(2).strip())
        return c
    bb, ba = boxes(tb), boxes(ta)
    res['boxes'] = {k: [len(bb.get(k, [])), len(ba.get(k, []))] for k in ('rule', 'ca', 'trap', 'example', 'note')}
    gone = []
    for k in ('ca', 'trap', 'note'):
        have = {key(x) for x in ba.get(k, [])}
        for title in bb.get(k, []):
            if title and key(title) not in have: gone.append(f'{k}：{title}')
    res['boxTitlesGone'] = gone
    res['sections'] = {'before': re.findall(r'^#{2,3} (\S+)', tb, flags=re.M), 'after': re.findall(r'^#{2,3} (\S+)', ta, flags=re.M)}
    return res

if __name__ == '__main__':
    a = [x for x in sys.argv[1:] if not x.startswith('--')]
    mx = int(sys.argv[sys.argv.index('--max') + 1]) if '--max' in sys.argv else 400
    r = scan(a[0], a[1])
    if '--json' in sys.argv:
        print(json.dumps(r, ensure_ascii=False, indent=1)); sys.exit(0)
    names = {'number': '数字和期限', 'cite': '条文号（反引号里的）', 'case': '案名', 'english': '括号里的英文术语', 'term': '加粗的术语', 'heading': '#### 小标题'}
    total = 0
    sb, sa = r['sections']['before'], r['sections']['after']
    if sb != sa:
        print('## 节的编号或顺序变了'); print('  备份：', ' '.join(sb)); print('  现稿：', ' '.join(sa)); print()
    for k in ('number', 'cite', 'case', 'english', 'term', 'heading'):
        m = r[k]
        print(f'## {names[k]}：备份里有、现稿里找不到的 {len(m)} 处')
        for x in m[:mx]:
            print(f"  - {x['what']}　｜{x['section']}，备份第 {x['line']} 行：{x['context']}")
        if len(m) > mx: print(f'  ……另有 {len(m) - mx} 处，加 --max {len(m)} 看全部')
        total += len(m); print()
    fb, fa = r['figureCount']
    print(f'## 图：备份 {fb} 张，现稿 {fa} 张；内容不再原样存在的 {len(r["figure"])} 张')
    for x in r['figure']:
        print(f"  - 备份第 {x['line']} 行「{x['title']}」：{x['state']}" + (f"；现稿里找不到的文字：{'／'.join(x['lostTexts'])}" if x['lostTexts'] else ''))
    print()
    tb_, ta_ = r['tableCount']
    print(f'## 表：备份 {tb_} 张，现稿 {ta_} 张；有出入的 {len(r["table"])} 张')
    for x in r['table']:
        print(f"  - 备份第 {x['line']} 行「{x['title']}」（{x['rows']} 行）：{x['state']}" + (f"；行名找不到：{'／'.join(x['lostRows'])}" if x.get('lostRows') else '') + (f"；列找不到：{'／'.join(x['lostCols'])}" if x.get('lostCols') else '') + (f"；格子里的内容找不到：{'／'.join(x['lostCells'])}" if x.get('lostCells') else ''))
    print()
    print('## 各类框的数量（备份 → 现稿）：' + '，'.join(f'{k} {v[0]}→{v[1]}' for k, v in r['boxes'].items()))
    if r['boxTitlesGone']:
        print('  标题找不到的框：'); [print('  -', x) for x in r['boxTitlesGone']]
    print(f'\n合计 {total} 处标记、{len(r["figure"])} 张图、{len(r["table"])} 张表需要逐条判断。')
