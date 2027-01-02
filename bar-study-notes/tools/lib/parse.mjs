// Parser for the chapter source files in content/<subject>/*.md.
// The format is a strict subset of Markdown plus a few block directives; see
// content/AUTHORING.md. Anything outside the subset is reported as an error,
// so a file that parses cleanly always renders the same way.

export const BOX_KINDS = ['rule', 'example', 'trap', 'ca', 'note', 'intro'];

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// A run-in head: `__…__` at the very start of a paragraph or list item, followed by “。” or “：”, with one
// bracketed gloss allowed in between: “__车主__。”, “__**善意买受人**__（bona fide purchaser）：”.
// LEAD_PAIR matches the pair of marks alone (a citation may hold underscores); lint.mjs uses it to tell
// a missing mark from a wrong follower.
export const LEAD_PAIR = /^__((?:`[^`\n]+`|[^`_]|_(?!_))+)__/;
// The gloss, when there is one, has something in it.
const LEAD_TAIL = /^(?:（(?!\s*）)[^（）]*）)?[。：]/;
const LEAD_BREAK = '开头的小标题（__…__）要写在同一行里，中间不能换行';
const LEAD_GLUED = '开头的小标题（__…__）要另起一段：这一行接在上一段的后面，两段之间要空一行';
export function splitLead(src) {
  const m = LEAD_PAIR.exec(src);
  if (!m || !LEAD_TAIL.test(src.slice(m[0].length))) return null;
  return { head: m[1], rest: src.slice(m[0].length) };
}

// Inline markup → HTML. `ctx.br` allows <br> (table cells only); `ctx.lead` allows a run-in head
// (paragraphs and list items only), which becomes <span class="lead">.
export function inline(src, ctx = {}) {
  const lead = ctx.lead ? splitLead(src) : null;
  if (lead) {
    const sub = { ...ctx, lead: false };
    return `<span class="lead">${inline(lead.head, sub)}</span>${inline(lead.rest, sub)}`;
  }
  let text = src;
  const slots = [];
  const stash = (html) => { slots.push(html); return `\u0001${slots.length - 1}\u0002`; };

  // Citations and cross references are opaque to the other rules.
  // A long citation may wrap; a short one (FRE 403, 28 U.S.C. § 1332) stays on one line.
  text = text.replace(/`([^`\n]+)`/g, (_, body) => {
    let w = 0;
    for (const ch of body) w += ch.charCodeAt(0) < 0x250 ? 0.5 : 1;
    return stash(`<span class="cite${w > 12 ? ' long' : ''}">${esc(body)}</span>`);
  });
  text = text.replace(/\[\[([^\]\n]+)\]\]/g, (_, ref) => {
    ctx.refs?.push(ref.trim());
    return stash(`<a class="xref" data-ref="${esc(ref.trim())}"></a>`);
  });
  if (ctx.br) text = text.replace(/<br\s*\/?>/gi, () => stash('<br>'));

  if (/<\/?[a-zA-Z][^>]*>/.test(text)) ctx.error?.('正文里不能写 HTML 标签');
  text = esc(text);
  text = text.replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>');
  text = text.replace(/(^|[^*])\*([^*\s][^*\n]*?)\*(?!\*)/g, '$1<em>$2</em>');
  text = text.replace(/==([^=\n]+?)==/g, '<mark class="num">$1</mark>');
  if (/\*\*|==/.test(text.replace(/<[^>]+>/g, ''))) ctx.error?.('加粗（**…**）或数字标记（==…==）没有成对闭合');
  return text.replace(/\u0001(\d+)\u0002/g, (_, i) => slots[+i]);
}

// Plain text of an inline source, for length checks and the search index.
// Of a run-in head only the words are kept.
export function plain(src) {
  const lead = splitLead(src);
  if (lead) src = lead.head + lead.rest;
  return src.replace(/`([^`\n]+)`/g, '$1').replace(/\[\[([^\]\n]+)\]\]/g, '$1')
    .replace(/\*\*|==|<br\s*\/?>/gi, '').replace(/(^|[^*])\*([^*\n]+)\*/g, '$1$2');
}

const joinLines = (lines) => lines.reduce((acc, line) => {
  const t = line.trim();
  if (!acc) return t;
  // Chinese text wraps without a space; Latin words need one.
  return acc + (/[A-Za-z0-9,.;:)\]]$/.test(acc) && /^[A-Za-z0-9(\[]/.test(t) ? ' ' : '') + t;
}, '');

const RE = {
  heading: /^(#{1,4})\s+(.+?)\s*$/,
  listItem: /^(\s*)([-*]|\d{1,2}[.)])\s+(.+)$/,
  boxOpen: /^:::\s*([a-z]+)(?:\s+(.+?))?\s*$/,
  boxClose: /^:::\s*$/,
  fence: /^```\s*(\w*)\s*$/,
  tableRow: /^\s*\|.*\|\s*$/,
  tableSep: /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/,
  quote: /^>\s?(.*)$/,
};

const splitRow = (line) => {
  const cells = [];
  let cur = '';
  const body = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  for (let i = 0; i < body.length; i++) {
    if (body[i] === '\\' && body[i + 1] === '|') { cur += '|'; i++; }
    else if (body[i] === '|') { cells.push(cur.trim()); cur = ''; }
    else cur += body[i];
  }
  cells.push(cur.trim());
  return cells;
};

export function parseFile(src, file = '') {
  const errors = [], warnings = [];
  const err = (line, msg) => errors.push({ file, line, msg });
  const lines = src.replace(/\r\n?/g, '\n').split('\n');
  let i = 0;

  // Front matter
  const meta = {};
  if (lines[0]?.trim() === '---') {
    for (i = 1; i < lines.length && lines[i].trim() !== '---'; i++) {
      const m = /^([a-z]+)\s*:\s*(.*)$/.exec(lines[i].trim());
      if (m) meta[m[1]] = m[2].trim();
      else if (lines[i].trim()) err(i + 1, '文件头只能写 “键: 值”');
    }
    if (i >= lines.length) err(1, '文件头缺少结束的 ---');
    i++;
  } else err(1, '文件必须以 --- 开头的文件头开始（subject / chapter / part）');

  function heading(m, line) {
    const level = m[1].length;
    let text = m[2];
    const attrs = {};
    text = text.replace(/\s*\{([^}]*)\}\s*$/, (_, body) => {
      for (const pair of body.trim().split(/\s+/)) {
        const [k, v] = pair.split('=');
        if (k) attrs[k] = v ?? '1';
      }
      return '';
    });
    let en = '';
    const bar = text.lastIndexOf(' | ');
    if (bar >= 0) { en = text.slice(bar + 3).trim(); text = text.slice(0, bar).trim(); }
    const node = { t: 'h', level, title: text, en, attrs, line };
    if (level <= 3) {
      const cm = /^(\S+)\s+(.+)$/.exec(text);
      if (!cm) err(line, '章节标题要写成 “编号 标题 | English Title”');
      else { node.code = cm[1]; node.title = cm[2]; }
      if (!en) err(line, '章节标题缺少英文名（“ | English Title”）');
    }
    return node;
  }

  function parseList(start, baseIndent) {
    // Returns [listNode, nextIndex]. Items are single logical lines.
    const first = RE.listItem.exec(lines[start]);
    const ordered = /\d/.test(first[2]);
    const indent = first[1].length;
    const node = { t: 'list', ordered, items: [], line: start + 1 };
    let j = start;
    while (j < lines.length) {
      const line = lines[j];
      if (!line.trim()) {
        // A blank line ends the list unless another item of this list follows.
        let k = j + 1;
        while (k < lines.length && !lines[k].trim()) k++;
        const next = k < lines.length && RE.listItem.exec(lines[k]);
        if (next && next[1].length >= indent) { j = k; continue; }
        break;
      }
      const m = RE.listItem.exec(line);
      if (m) {
        const ind = m[1].length;
        if (ind < indent) break;
        if (ind >= indent + 2) {
          const last = node.items[node.items.length - 1];
          if (!last) { err(j + 1, '列表缩进不对'); j++; continue; }
          const [child, next] = parseList(j, ind);
          last.children.push(child);
          j = next;
          continue;
        }
        if (/\d/.test(m[2]) !== ordered) break;
        node.items.push({ src: m[3].trim(), children: [], line: j + 1 });
        j++;
        continue;
      }
      // Continuation of the current item: an indented non-marker line.
      if (/^\s{2,}\S/.test(line) && node.items.length && !RE.boxOpen.test(line.trim()) && !RE.fence.test(line.trim())) {
        const last = node.items[node.items.length - 1];
        if (last.children.length) err(j + 1, '子列表后面不能再接这一条的续行');
        // A run-in head that closes only on the continuation line was broken across two lines.
        const open = last.src.startsWith('__') && !LEAD_PAIR.test(last.src);
        last.src = joinLines([last.src, line]);
        if (open && LEAD_PAIR.test(last.src)) err(last.line, LEAD_BREAK);
        j++;
        continue;
      }
      break;
    }
    return [node, j];
  }

  function parseBlocks(until, inBox) {
    const blocks = [];
    while (i < lines.length) {
      const raw = lines[i];
      const line = raw.trim();
      if (!line) { i++; continue; }
      if (until && until(line)) return blocks;
      const at = i + 1;

      let m;
      if ((m = RE.fence.exec(line))) {
        const kind = m[1];
        const body = [];
        i++;
        while (i < lines.length && !/^```\s*$/.test(lines[i].trim())) body.push(lines[i++]);
        if (i >= lines.length) err(at, '``` 代码块没有闭合');
        i++;
        if (kind !== 'diagram') { err(at, '只支持 ```diagram 图表块'); continue; }
        if (inBox) err(at, '图表要放在提示框外面');
        let spec = null;
        try { spec = JSON.parse(body.join('\n')); }
        catch (e) { err(at, '图表 JSON 解析失败：' + e.message); }
        if (spec) blocks.push({ t: 'diagram', spec, line: at });
        continue;
      }
      if ((m = RE.boxOpen.exec(line))) {
        const kind = m[1];
        if (inBox) { err(at, '提示框不能嵌套'); }
        if (!BOX_KINDS.includes(kind)) err(at, `未知的提示框类型 :::${kind}（可用：${BOX_KINDS.join(' / ')}）`);
        i++;
        const inner = parseBlocks((l) => RE.boxClose.test(l), true);
        if (i >= lines.length) err(at, `:::${kind} 没有用单独一行的 ::: 结束`);
        i++;
        blocks.push({ t: 'box', kind, title: (m[2] || '').trim(), blocks: inner, line: at });
        continue;
      }
      if (RE.boxClose.test(line)) { err(at, '多余的 :::'); i++; continue; }
      if ((m = RE.heading.exec(raw))) {
        if (inBox) err(at, '提示框里不能有标题');
        blocks.push(heading(m, at));
        i++;
        continue;
      }
      if (/^#{5,}\s/.test(raw)) { err(at, '标题最多四级（####）'); i++; continue; }
      if (RE.tableRow.test(raw) && RE.tableSep.test(lines[i + 1] || '')) {
        const head = splitRow(raw);
        i += 2;
        const rows = [];
        while (i < lines.length && RE.tableRow.test(lines[i])) {
          const row = splitRow(lines[i]);
          if (row.length !== head.length) err(i + 1, `表格这一行有 ${row.length} 列，表头是 ${head.length} 列`);
          rows.push(row);
          i++;
        }
        if (!rows.length) err(at, '表格没有数据行');
        let caption = '';
        const prev = blocks[blocks.length - 1];
        if (prev?.t === 'p' && /^表[：:]/.test(prev.src)) {
          caption = prev.src.replace(/^表[：:]\s*/, '');
          blocks.pop();
        }
        blocks.push({ t: 'table', caption, head, rows, line: at });
        continue;
      }
      if (RE.tableRow.test(raw)) { err(at, '表格缺少表头下面的分隔行（|---|---|）'); i++; continue; }
      if (RE.listItem.test(raw) && /^\s{0,1}\S/.test(raw)) {
        const [node, next] = parseList(i, 0);
        blocks.push(node);
        i = next;
        continue;
      }
      if ((m = RE.quote.exec(line))) {
        const body = [];
        while (i < lines.length && (m = RE.quote.exec(lines[i].trim()))) { body.push(m[1]); i++; }
        blocks.push({ t: 'quote', src: joinLines(body), line: at });
        continue;
      }
      if (/^(-{3,}|\*{3,}|_{3,})$/.test(line)) { err(at, '不使用分隔线'); i++; continue; }
      // Paragraph
      const body = [];
      while (i < lines.length) {
        const l = lines[i].trim();
        if (!l || RE.boxOpen.test(l) || RE.boxClose.test(l) || RE.fence.test(l) || RE.heading.test(lines[i]) ||
            (RE.listItem.test(lines[i]) && /^\s{0,1}\S/.test(lines[i])) || RE.quote.test(l) ||
            (RE.tableRow.test(lines[i]) && body.length)) break;
        // A line that opens with a run-in head is a paragraph of its own; the blank line before it was left out.
        if (body.length && LEAD_PAIR.test(l)) { err(i + 1, LEAD_GLUED); break; }
        body.push(lines[i]);
        i++;
      }
      const src = joinLines(body);
      // The lines are joined, so a run-in head broken across two of them has to be caught here.
      if (line.startsWith('__') && !LEAD_PAIR.test(line) && LEAD_PAIR.test(src)) err(at, LEAD_BREAK);
      blocks.push({ t: 'p', src, line: at });
    }
    return blocks;
  }

  const blocks = parseBlocks(null, false);
  return { file, meta, blocks, errors, warnings };
}
