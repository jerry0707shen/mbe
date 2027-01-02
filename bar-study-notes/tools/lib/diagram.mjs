// Diagram specs (JSON inside ```diagram blocks) → HTML.
// Every kind except "relation" is plain HTML laid out by reader.css, so the
// text stays at reading size and reflows on a phone. "relation" needs free
// arrows between parties and is drawn as an inline SVG at its natural size.

import { inline, plain } from './parse.mjs';

export const TONES = ['accent', 'ok', 'bad', 'warn', 'muted', 'ca'];
export const KINDS = ['flow', 'tree', 'columns', 'timeline', 'elements', 'ladder', 'nest', 'balance', 'relation'];

// Display width: a CJK character counts 1, a Latin letter or digit about half.
export const width = (s) => {
  let w = 0;
  for (const ch of plain(String(s ?? ''))) w += /[\u0000-\u00ff\u2010-\u2027]/.test(ch) ? 0.52 : 1;
  return w;
};

const tone = (t) => (TONES.includes(t) ? ` tone-${t}` : '');

export function validateDiagram(spec, fail) {
  const str = (v, name, max, required = true) => {
    if (v == null || v === '') { if (required) fail(`图表缺少 ${name}`); return; }
    if (typeof v !== 'string') { fail(`${name} 必须是字符串`); return; }
    if (/[→⇒➜←↔↓↑]/.test(v)) fail(`${name} 里不要写箭头符号，连线由图表自动画出：“${v}”`);
    if (/[！!]/.test(v)) fail(`${name} 里不要用感叹号：“${v}”`);
    if (width(v) > max) fail(`${name} 太长（${Math.ceil(width(v))} > ${max} 字宽），请压缩成短语，细节写进正文：“${v}”`);
  };
  const toneOk = (t, name) => { if (t != null && !TONES.includes(t)) fail(`${name} 的 tone 只能是 ${TONES.join(' / ')}`); };
  const arr = (v, name, min, max) => {
    if (!Array.isArray(v)) { fail(`${name} 必须是数组`); return []; }
    if (v.length < min || v.length > max) fail(`${name} 需要 ${min}–${max} 项，现在 ${v.length} 项`);
    return v;
  };

  if (!spec || typeof spec !== 'object' || Array.isArray(spec)) { fail('图表必须是一个 JSON 对象'); return; }
  if (!KINDS.includes(spec.type)) { fail(`图表 type 只能是 ${KINDS.join(' / ')}`); return; }
  str(spec.title, 'title', 34);
  str(spec.note, 'note', 110, false);

  const treeNode = (n, name, depth, count) => {
    count.n++;
    str(n.text, `${name}.text`, 28);
    str(n.note, `${name}.note`, 64, false);
    toneOk(n.tone, name);
    if (n.children) {
      if (depth >= 3) fail(`${name}: 树最多 4 层（根 + 3 层）`);
      arr(n.children, `${name}.children`, 1, 8).forEach((c, k) => treeNode(c, `${name}.children[${k}]`, depth + 1, count));
    }
    return count;
  };

  switch (spec.type) {
    case 'flow': {
      const nodes = spec.nodes;
      if (!Array.isArray(nodes)) { fail('flow 需要 nodes 数组'); break; }
      // The depth-0 list may end with a fork, whose branches are short chains.
      arr(nodes, 'nodes', 2, 9);
      nodes.forEach((n, idx) => {
        if (!n.fork) return;
        arr(n.fork, `nodes[${idx}].fork`, 2, 4).forEach((b, k) => {
          if (!Array.isArray(b.nodes) || b.nodes.length < 1 || b.nodes.length > 5) fail(`nodes[${idx}].fork[${k}].nodes 需要 1–5 个节点`);
        });
      });
      flowNodesLoose(nodes, 'nodes', 0, { str, toneOk, arr, fail });
      break;
    }
    case 'tree': {
      if (!spec.root) { fail('tree 需要 root'); break; }
      const count = treeNode(spec.root, 'root', 0, { n: 0 });
      if (!spec.root.children?.length) fail('tree 的 root 至少要有 2 个子节点');
      if (count.n > 34) fail(`树的节点太多（${count.n} > 34），请拆成两张图`);
      break;
    }
    case 'columns': {
      str(spec.head, 'head', 40, false);
      arr(spec.cols, 'cols', 2, 4).forEach((c, k) => {
        str(c.title, `cols[${k}].title`, 20);
        str(c.sub, `cols[${k}].sub`, 30, false);
        toneOk(c.tone, `cols[${k}]`);
        arr(c.items, `cols[${k}].items`, 1, 7).forEach((it, j) => str(it, `cols[${k}].items[${j}]`, 60));
        str(c.foot, `cols[${k}].foot`, 64, false);
      });
      break;
    }
    case 'timeline': {
      arr(spec.events, 'events', 2, 9).forEach((e, k) => {
        str(e.time, `events[${k}].time`, 16);
        str(e.text, `events[${k}].text`, 28);
        str(e.note, `events[${k}].note`, 70, false);
        toneOk(e.tone, `events[${k}]`);
      });
      if (spec.dir && !['h', 'v'].includes(spec.dir)) fail('timeline 的 dir 只能是 h 或 v');
      break;
    }
    case 'elements': {
      arr(spec.items, 'items', 2, 6).forEach((it, k) => {
        str(it.text, `items[${k}].text`, 16);
        str(it.note, `items[${k}].note`, 44, false);
        toneOk(it.tone, `items[${k}]`);
      });
      if (spec.op && !['+', '或', '且', '×'].includes(spec.op)) fail('elements 的 op 只能是 + / 或 / 且 / ×');
      if (spec.result) { str(spec.result.text, 'result.text', 18); str(spec.result.note, 'result.note', 44, false); }
      break;
    }
    case 'ladder': {
      str(spec.top, 'top', 16, false);
      str(spec.bottom, 'bottom', 16, false);
      arr(spec.levels, 'levels', 2, 7).forEach((l, k) => {
        str(l.label, `levels[${k}].label`, 18);
        str(l.text, `levels[${k}].text`, 64);
        str(l.note, `levels[${k}].note`, 70, false);
      });
      break;
    }
    case 'nest': {
      arr(spec.layers, 'layers', 2, 5).forEach((l, k) => {
        str(l.text, `layers[${k}].text`, 28);
        str(l.note, `layers[${k}].note`, 70, false);
        toneOk(l.tone, `layers[${k}]`);
      });
      break;
    }
    case 'balance': {
      for (const side of ['left', 'right']) {
        const s = spec[side];
        if (!s) { fail(`balance 需要 ${side}`); continue; }
        str(s.title, `${side}.title`, 20);
        toneOk(s.tone, side);
        arr(s.items, `${side}.items`, 1, 6).forEach((it, j) => str(it, `${side}.items[${j}]`, 44));
      }
      str(spec.rule, 'rule', 76);
      break;
    }
    case 'relation': {
      const ids = new Set();
      const cells = new Set();
      arr(spec.nodes, 'nodes', 2, 12).forEach((n, k) => {
        if (!n.id || typeof n.id !== 'string') fail(`nodes[${k}] 缺少 id`);
        if (ids.has(n.id)) fail(`节点 id 重复：${n.id}`);
        ids.add(n.id);
        str(n.text, `nodes[${k}].text`, 20);
        str(n.note, `nodes[${k}].note`, 24, false);
        toneOk(n.tone, `nodes[${k}]`);
        if (!(Number.isInteger(n.col) && n.col >= 1 && n.col <= 4)) fail(`nodes[${k}].col 必须是 1–4 的整数`);
        if (!(Number.isInteger(n.row) && n.row >= 1 && n.row <= 6)) fail(`nodes[${k}].row 必须是 1–6 的整数`);
        const cell = `${n.col},${n.row}`;
        if (cells.has(cell)) fail(`两个节点放在了同一格（col ${n.col}, row ${n.row}）`);
        cells.add(cell);
      });
      arr(spec.edges, 'edges', 1, 16).forEach((e, k) => {
        if (!ids.has(e.from) || !ids.has(e.to)) fail(`edges[${k}] 的 from / to 必须是已有节点的 id`);
        if (e.from === e.to) fail(`edges[${k}] 不能指向自己`);
        str(e.label, `edges[${k}].label`, 16, false);
        if (e.style && !['solid', 'dashed'].includes(e.style)) fail(`edges[${k}].style 只能是 solid / dashed`);
        if (e.arrow && !['end', 'both', 'none'].includes(e.arrow)) fail(`edges[${k}].arrow 只能是 end / both / none`);
        toneOk(e.tone, `edges[${k}]`);
      });
      relationGeometry(spec, fail);
      break;
    }
  }
}

// A relation drawing is only readable when its straight connectors stay clear
// of the other boxes and of one another, so the layout is checked on the grid.
function relationGeometry(spec, fail) {
  if (!Array.isArray(spec.nodes) || !Array.isArray(spec.edges)) return;
  const BW = NODE_W, BH = 50, SX = NODE_W + GAP_X, SY = BH + GAP_Y;
  const pos = new Map();
  for (const n of spec.nodes) {
    if (!Number.isInteger(n.col) || !Number.isInteger(n.row) || !n.id) return;
    pos.set(n.id, { x: (n.col - 1) * SX, y: (n.row - 1) * SY, n });
  }
  const name = (id) => `“${plain(String(pos.get(id)?.n.text ?? id))}”`;
  const segs = [];
  const pairs = new Map();
  spec.edges.forEach((e, k) => {
    const a = pos.get(e.from), b = pos.get(e.to);
    if (!a || !b || a === b) return;
    const key = [e.from, e.to].sort().join('|');
    pairs.set(key, (pairs.get(key) || 0) + 1);
    segs.push({ k, e, a, b, key });
  });
  for (const [key, n] of pairs) {
    if (n > 2) { const [p, q] = key.split('|'); fail(`${name(p)} 与 ${name(q)} 之间有 ${n} 条连线，最多两条；把内容合并到标签里`); }
  }
  // Connector through a third box.
  const hitsBox = (s, c) => {
    const hw = BW / 2 + 6, hh = BH / 2 + 6;
    let t0 = 0, t1 = 1;
    const dx = s.b.x - s.a.x, dy = s.b.y - s.a.y;
    for (const [p, q] of [[-dx, s.a.x - (c.x - hw)], [dx, (c.x + hw) - s.a.x], [-dy, s.a.y - (c.y - hh)], [dy, (c.y + hh) - s.a.y]]) {
      if (p === 0) { if (q < 0) return false; continue; }
      const r = q / p;
      if (p < 0) { if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; }
    }
    return t0 <= t1;
  };
  for (const s of segs) {
    for (const [id, c] of pos) {
      if (id === s.e.from || id === s.e.to) continue;
      if (hitsBox(s, c)) fail(`edges[${s.k}]（${name(s.e.from)} 到 ${name(s.e.to)}）的连线会穿过节点 ${name(id)}，请调整节点的 col / row`);
    }
  }
  // Connectors crossing each other away from a shared end.
  const cross = (p, q) => {
    const d = (a, b, c) => (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
    const d1 = d(p.a, p.b, q.a), d2 = d(p.a, p.b, q.b), d3 = d(q.a, q.b, p.a), d4 = d(q.a, q.b, p.b);
    return d1 * d2 < 0 && d3 * d4 < 0;
  };
  const seen = new Set();
  for (let i = 0; i < segs.length; i++) {
    for (let j = i + 1; j < segs.length; j++) {
      const p = segs[i], q = segs[j];
      if (p.key === q.key) continue;
      if (cross(p, q)) fail(`edges[${p.k}] 与 edges[${q.k}] 的连线交叉，请调整节点位置，让连线不相交`);
      // Labels sit at the midpoints; two labels at almost the same spot overlap.
      if (p.e.label && q.e.label) {
        const mx = (s) => (s.a.x + s.b.x) / 2, my = (s) => (s.a.y + s.b.y) / 2;
        if (Math.abs(mx(p) - mx(q)) < 84 && Math.abs(my(p) - my(q)) < 20 && !seen.has(`${i},${j}`)) {
          seen.add(`${i},${j}`);
          fail(`edges[${p.k}] 与 edges[${q.k}] 的标签会重叠，请调整节点位置或去掉其中一个标签`);
        }
      }
    }
  }
}

function flowNodesLoose(nodes, name, depth, h) {
  nodes.forEach((n, idx) => {
    const at = `${name}[${idx}]`;
    if (n.fork) {
      if (idx !== nodes.length - 1) h.fail(`${at}: fork 只能放在流程的最后`);
      if (depth) { h.fail(`${at}: 分支里不能再分叉`); return; }
      (Array.isArray(n.fork) ? n.fork : []).forEach((b, k) => {
        h.str(b.label, `${at}.fork[${k}].label`, 18);
        h.toneOk(b.tone, `${at}.fork[${k}]`);
        if (Array.isArray(b.nodes)) flowNodesLoose(b.nodes, `${at}.fork[${k}].nodes`, depth + 1, h);
      });
      return;
    }
    h.str(n.text, `${at}.text`, 46);
    h.str(n.note, `${at}.note`, 76, false);
    if (n.kind && !['step', 'ask', 'end', 'start'].includes(n.kind)) h.fail(`${at}.kind 只能是 step / ask / end / start`);
    h.toneOk(n.tone, at);
    h.str(n.down, `${at}.down`, 10, false);
    if (n.side) {
      h.str(n.side.label, `${at}.side.label`, 10, false);
      h.str(n.side.text, `${at}.side.text`, 44);
      h.toneOk(n.side.tone, `${at}.side`);
    }
  });
}

const t = (s, ctx) => inline(String(s ?? ''), ctx);

function flowList(nodes, ctx, nested = false) {
  const hasSide = nodes.some((n) => n.side);
  const items = nodes.map((n, idx) => {
    const last = idx === nodes.length - 1;
    if (n.fork) {
      const branches = n.fork.map((b) =>
        `<div class="fl-branch${tone(b.tone)}"><div class="fl-branch-label">${t(b.label, ctx)}</div>${flowList(b.nodes, ctx, true)}</div>`).join('');
      return `<li class="fl-node fl-forked"><div class="fl-branches" style="--n:${n.fork.length}">${branches}</div></li>`;
    }
    const kind = n.kind || 'step';
    const side = n.side
      ? `<div class="fl-side${tone(n.side.tone)}"><span class="fl-side-label">${t(n.side.label || '否', ctx)}</span><div class="fl-side-box">${t(n.side.text, ctx)}</div></div>` : '';
    const down = last ? '' : `<div class="fl-down">${n.down ? `<span>${t(n.down, ctx)}</span>` : ''}</div>`;
    return `<li class="fl-node fl-${kind}${tone(n.tone)}"><div class="fl-box"><span class="fl-text">${t(n.text, ctx)}</span>${n.note ? `<span class="fl-note">${t(n.note, ctx)}</span>` : ''}</div>${side}${down}</li>`;
  }).join('');
  return `<ol class="flow${hasSide ? ' has-side' : ''}${nested ? ' nested' : ''}">${items}</ol>`;
}

function treeDepth(n) { return n.children?.length ? 1 + Math.max(...n.children.map(treeDepth)) : 0; }
function treeList(n, ctx, level) {
  const kids = n.children?.length ? `<ul>${n.children.map((c) => treeList(c, ctx, level + 1)).join('')}</ul>` : '';
  return `<li><div class="tr-node lv${level}${tone(n.tone)}${kids ? '' : ' leaf'}"><b>${t(n.text, ctx)}</b>${n.note ? `<span>${t(n.note, ctx)}</span>` : ''}</div>${kids}</li>`;
}

// --- relation (SVG) ---
const NODE_W = 124, GAP_X = 78, GAP_Y = 54, FS = 13, LH = 18, PAD = 14;
const RL_CLOSE = /^[，。；：、）」』”’！？％%,.;:)\]]$/, RL_OPEN = /^[（「『“‘(\[]$/;
// Latin words and numbers such as $75,000.01 stay whole.
const rlTokens = (s) => plain(s).match(/[A-Za-z0-9'’.$§&-]+(?:,\d[\d.]*)*|\s+|[^\sA-Za-z0-9]/g) || [];
let rlSegmenter;
function rlWordStarts(text) {
  if (rlSegmenter === undefined) {
    try { rlSegmenter = new Intl.Segmenter('zh-Hans', { granularity: 'word' }); } catch { rlSegmenter = null; }
  }
  if (!rlSegmenter) return null;
  const set = new Set();
  for (const seg of rlSegmenter.segment(text)) set.add(seg.index);
  return set;
}
function wrapText(s, maxPx, fs) {
  const lines = [];
  let cur = '', w = 0;
  const cw = (ch) => (/[\u0000-\u00ff\u2010-\u2027]/.test(ch) ? fs * 0.56 : fs);
  for (const tok of rlTokens(s)) {
    const tw = [...tok].reduce((a, ch) => a + cw(ch), 0);
    // No line starts with closing punctuation, none ends with an opening bracket.
    if (w + tw > maxPx && cur.trim() && !RL_CLOSE.test(tok)) {
      let carry = '';
      const last = cur.trimEnd().slice(-1);
      if (RL_OPEN.test(last) && cur.trim().length > 1) { carry = last; cur = cur.trimEnd().slice(0, -1); }
      lines.push(cur.trim()); cur = carry; w = carry ? cw(carry) : 0;
    }
    if (!cur && /^\s+$/.test(tok)) continue;
    cur += tok; w += tw;
  }
  if (cur.trim()) lines.push(cur.trim());
  return lines;
}
// The same number of lines, broken where it reads best: lines of about equal length,
// breaks at spaces and after punctuation rather than inside brackets, no one-character line.
function wrapBalanced(s, maxPx, fs) {
  const greedy = wrapText(s, maxPx, fs);
  const n = greedy.length;
  if (n < 2) return greedy;
  const toks = rlTokens(s), m = toks.length;
  const tw = toks.map((tok) => textPx(tok, fs));
  const space = toks.map((tok) => /^\s+$/.test(tok));
  const depth = [];
  for (let i = 0, d = 0; i <= m; i++) {
    depth[i] = d;
    if (i < m && /^[（(\[「『“]$/.test(toks[i])) d++;
    else if (i < m && /^[）)\]」』”]$/.test(toks[i])) d = Math.max(0, d - 1);
  }
  // Where Chinese words begin, so that a break does not split a word such as 行为.
  const starts = rlWordStarts(toks.join(''));
  const inWord = [];
  for (let i = 0, at = 0; i < m; at += toks[i].length, i++) inWord[i] = starts ? !starts.has(at) : false;
  const avg = tw.reduce((a, v, i) => a + (space[i] ? 0 : v), 0) / n;
  const cjk = (tok) => tok.length === 1 && !/[\u0000-\u00ff\u2010-\u2027]/.test(tok);
  // Cost of one line made of tokens i..j-1, or Infinity when it cannot be a line.
  const lineCost = (i, j) => {
    while (i < j && space[i]) i++;
    while (j > i && space[j - 1]) j--;
    if (i >= j) return Infinity;
    if (RL_CLOSE.test(toks[i]) && i > 0) return Infinity;
    if (RL_OPEN.test(toks[j - 1]) && j < m) return Infinity;
    let w = 0;
    for (let k = i; k < j; k++) w += tw[k];
    const fit = w - (j - i > 1 && RL_CLOSE.test(toks[j - 1]) ? tw[j - 1] : 0);
    let cost = ((w - avg) / avg) ** 2;
    if (fit > maxPx + 0.01) { if (j - i > 1) return Infinity; cost += 1; }
    if (j - i === 1 && cjk(toks[i])) cost += 2;
    return cost;
  };
  const breakCost = (i) => {
    if (space[i] || space[i - 1]) return depth[i] > 0 ? 0.25 : 0;
    if (depth[i] > 0) return 0.5;
    if (RL_CLOSE.test(toks[i - 1])) return -0.05;
    if (RL_OPEN.test(toks[i])) return 0;
    return cjk(toks[i - 1]) && cjk(toks[i]) ? (inWord[i] ? 0.34 : 0.04) : 0.01;
  };
  const best = Array.from({ length: n + 1 }, () => Array(m + 1).fill(Infinity));
  const from = Array.from({ length: n + 1 }, () => Array(m + 1).fill(-1));
  best[0][0] = 0;
  for (let k = 1; k <= n; k++) {
    for (let j = k; j <= m; j++) {
      for (let i = k - 1; i < j; i++) {
        if (best[k - 1][i] === Infinity) continue;
        const c = best[k - 1][i] + lineCost(i, j) + (i > 0 ? breakCost(i) : 0);
        if (c < best[k][j]) { best[k][j] = c; from[k][j] = i; }
      }
    }
  }
  if (best[n][m] === Infinity) return greedy;
  const out = [];
  for (let k = n, j = m; k > 0; k--) { const i = from[k][j]; out.unshift(toks.slice(i, j).join('').trim()); j = i; }
  return out.every(Boolean) ? out : greedy;
}
const textPx = (s, fs) => [...s].reduce((a, ch) => a + (/[\u0000-\u00ff\u2010-\u2027]/.test(ch) ? fs * 0.56 : fs), 0);
const x = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function relationSvg(spec, uid) {
  const cols = Math.max(...spec.nodes.map((n) => n.col));
  const rows = Math.max(...spec.nodes.map((n) => n.row));
  const boxes = new Map();
  const rowH = Array(rows + 1).fill(0);
  for (const n of spec.nodes) {
    const lines = wrapBalanced(n.text, NODE_W - 16, FS);
    const note = n.note ? wrapBalanced(n.note, NODE_W - 12, 11) : [];
    const h = 16 + lines.length * LH + note.length * 15;
    boxes.set(n.id, { n, lines, note, h });
    rowH[n.row] = Math.max(rowH[n.row], h);
  }
  const rowY = [0, PAD];
  for (let r = 2; r <= rows; r++) rowY[r] = rowY[r - 1] + rowH[r - 1] + GAP_Y;
  const W = PAD * 2 + cols * NODE_W + (cols - 1) * GAP_X;
  const H = rowY[rows] + rowH[rows] + PAD;
  for (const b of boxes.values()) {
    b.x = PAD + (b.n.col - 1) * (NODE_W + GAP_X);
    b.y = rowY[b.n.row] + (rowH[b.n.row] - b.h) / 2;
    b.cx = b.x + NODE_W / 2; b.cy = b.y + b.h / 2;
  }
  const clip = (b, tx, ty) => {
    // Point where the segment from the box centre towards (tx,ty) leaves the box.
    const dx = tx - b.cx, dy = ty - b.cy;
    const hw = NODE_W / 2 + 3, hh = b.h / 2 + 3;
    const k = Math.min(dx ? hw / Math.abs(dx) : Infinity, dy ? hh / Math.abs(dy) : Infinity);
    return [b.cx + dx * k, b.cy + dy * k];
  };
  const pairSeen = new Map();
  let edges = '', labels = '';
  for (const e of spec.edges) {
    const a = boxes.get(e.from), b = boxes.get(e.to);
    const key = [e.from, e.to].sort().join('|');
    const nth = pairSeen.get(key) || 0;
    pairSeen.set(key, nth + 1);
    const total = spec.edges.filter((o) => [o.from, o.to].sort().join('|') === key).length;
    let off = 0;
    if (total > 1) off = (nth - (total - 1) / 2) * 16 * (e.from < e.to ? 1 : -1);
    const len = Math.hypot(b.cx - a.cx, b.cy - a.cy) || 1;
    const nx = -(b.cy - a.cy) / len, ny = (b.cx - a.cx) / len;
    const [x1, y1] = clip(a, b.cx + nx * off * 2, b.cy + ny * off * 2);
    const [x2, y2] = clip(b, a.cx + nx * off * 2, a.cy + ny * off * 2);
    const sx = x1 + nx * off * 0.4, sy = y1 + ny * off * 0.4, ex = x2 + nx * off * 0.4, ey = y2 + ny * off * 0.4;
    const arrow = e.arrow || 'end';
    const cls = `rl-edge${e.style === 'dashed' ? ' dashed' : ''}${tone(e.tone)}`;
    edges += `<line class="${cls}" x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}"${arrow !== 'none' ? ` marker-end="url(#${uid}-a)"` : ''}${arrow === 'both' ? ` marker-start="url(#${uid}-a)"` : ''}/>`;
    if (e.label) {
      const lines = wrapBalanced(e.label, 92, 11.5);
      const lw = Math.max(...lines.map((l) => textPx(l, 11.5))) + 8;
      const lh = lines.length * 14 + 4;
      const mx = (sx + ex) / 2, my = (sy + ey) / 2;
      labels += `<g class="rl-label${tone(e.tone)}"><rect x="${(mx - lw / 2).toFixed(1)}" y="${(my - lh / 2).toFixed(1)}" width="${lw.toFixed(1)}" height="${lh}" rx="3"/>` +
        lines.map((l, k) => `<text x="${mx.toFixed(1)}" y="${(my - lh / 2 + 13 + k * 14).toFixed(1)}" text-anchor="middle">${x(l)}</text>`).join('') + '</g>';
    }
  }
  let nodes = '';
  for (const b of boxes.values()) {
    nodes += `<g class="rl-node${tone(b.n.tone)}"><rect x="${b.x}" y="${b.y.toFixed(1)}" width="${NODE_W}" height="${b.h}" rx="6"/>` +
      b.lines.map((l, k) => `<text class="rl-text" x="${b.cx}" y="${(b.y + 8 + (k + 1) * LH - 5).toFixed(1)}" text-anchor="middle">${x(l)}</text>`).join('') +
      b.note.map((l, k) => `<text class="rl-note" x="${b.cx}" y="${(b.y + 8 + b.lines.length * LH + (k + 1) * 15 - 4).toFixed(1)}" text-anchor="middle">${x(l)}</text>`).join('') + '</g>';
  }
  const label = x(plain(spec.title));
  return `<svg class="rl" viewBox="0 0 ${W} ${H}" style="--w:${W}px" role="img" aria-label="${label}">` +
    `<defs><marker id="${uid}-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="rl-head" d="M0 1 10 5 0 9z"/></marker></defs>` +
    edges + nodes + labels + '</svg>';
}

export function renderDiagram(spec, ctx, uid) {
  switch (spec.type) {
    case 'flow': return flowList(spec.nodes, ctx);
    case 'tree': {
      const depth = treeDepth(spec.root);
      return `<div class="tree depth-${depth}"><ul class="tr-root">${treeList(spec.root, ctx, 0)}</ul></div>`;
    }
    case 'columns':
      return `<div class="cols" style="--n:${spec.cols.length}">${spec.head ? `<div class="cols-head">${t(spec.head, ctx)}</div>` : ''}<div class="cols-grid">` +
        spec.cols.map((c) => `<div class="col${tone(c.tone)}"><div class="col-title">${t(c.title, ctx)}${c.sub ? `<span>${t(c.sub, ctx)}</span>` : ''}</div><ul>${c.items.map((it) => `<li>${t(it, ctx)}</li>`).join('')}</ul>${c.foot ? `<div class="col-foot">${t(c.foot, ctx)}</div>` : ''}</div>`).join('') +
        '</div></div>';
    case 'timeline': {
      const n = spec.events.length;
      const dir = spec.dir || (n <= 5 ? 'h' : 'v');
      return `<ol class="tl tl-${dir}" style="--n:${n}">` + spec.events.map((e) =>
        `<li class="${tone(e.tone).trim()}"><span class="tl-time">${t(e.time, ctx)}</span><span class="tl-dot"></span><div class="tl-body"><b>${t(e.text, ctx)}</b>${e.note ? `<span>${t(e.note, ctx)}</span>` : ''}</div></li>`).join('') + '</ol>';
    }
    case 'elements': {
      const op = spec.op || '+';
      const item = (it, extra = '') => `<div class="eq-item${extra}${tone(it.tone)}"><b>${t(it.text, ctx)}</b>${it.note ? `<span>${t(it.note, ctx)}</span>` : ''}</div>`;
      return `<div class="eq" style="--n:${spec.items.length}">` + spec.items.map((it, k) => (k ? `<span class="eq-op">${x(op)}</span>` : '') + item(it)).join('') +
        (spec.result ? `<span class="eq-op eq-is">=</span>${item(spec.result, ' eq-result')}` : '') + '</div>';
    }
    case 'ladder': {
      const n = spec.levels.length;
      return `<div class="ladder">${spec.top ? `<div class="ld-end">${t(spec.top, ctx)}</div>` : ''}<ol>` + spec.levels.map((l, k) => {
        const strength = n === 1 ? 1 : 1 - k / (n - 1);          // 1 at the top, 0 at the bottom
        const pct = Math.round(22 + strength * 66);
        return `<li style="--k:${pct}%"${pct >= 75 ? ' class="strong"' : ''}><div class="ld-label">${t(l.label, ctx)}</div><div class="ld-text">${t(l.text, ctx)}${l.note ? `<span>${t(l.note, ctx)}</span>` : ''}</div></li>`;
      }).join('') + `</ol>${spec.bottom ? `<div class="ld-end">${t(spec.bottom, ctx)}</div>` : ''}</div>`;
    }
    case 'nest': {
      let html = '';
      for (let k = spec.layers.length - 1; k >= 0; k--) {
        const l = spec.layers[k];
        html = `<div class="ns-layer${tone(l.tone)}"><div class="ns-label"><b>${t(l.text, ctx)}</b>${l.note ? `<span>${t(l.note, ctx)}</span>` : ''}</div>${html}</div>`;
      }
      return `<div class="nest">${html}</div>`;
    }
    case 'balance': {
      const side = (s) => `<div class="bal-side${tone(s.tone)}"><div class="bal-title">${t(s.title, ctx)}</div><ul>${s.items.map((it) => `<li>${t(it, ctx)}</li>`).join('')}</ul></div>`;
      return `<div class="bal">${side(spec.left)}<div class="bal-mid"><span class="bal-icon" aria-hidden="true"></span></div>${side(spec.right)}<div class="bal-rule">${t(spec.rule, ctx)}</div></div>`;
    }
    case 'relation': return `<div class="rl-wrap">${relationSvg(spec, uid)}</div>`;
  }
  return '';
}

// Text of a diagram for the search index.
export function diagramText(spec) {
  const out = [];
  const walk = (v) => {
    if (typeof v === 'string') out.push(plain(v));
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') for (const [k, val] of Object.entries(v)) if (!['type', 'tone', 'kind', 'id', 'from', 'to', 'style', 'arrow', 'dir', 'op'].includes(k)) walk(val);
  };
  walk(spec);
  return out.join(' ');
}
