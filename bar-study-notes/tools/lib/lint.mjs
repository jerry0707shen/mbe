// Structure and style checks for a parsed chapter file.
// Errors block the build; warnings are printed for the author to weigh.

import { plain, BOX_KINDS } from './parse.mjs';
import { validateDiagram, width } from './diagram.mjs';

// Words that make the notes read like exam-cram marketing copy.
const BANNED = [
  '必考', '秒杀', '秒选', '秒懂', '套路', '考坑', '坑点', '踩坑', '避坑', '设坑', '送分', '母题', '硬门槛',
  '一句话总结', '一句话结论', '一句话记', '一句话版', '划重点', '敲黑板', '干货', '切记', '千万别', '千万不要', /(?<!分)别被/, '唬住', '杀手锏', '半壁江山', '神器',
  '最爱考', '爱考', '万能公式', '重中之重', '必背', '牢记', '大白话', '说白了', '雷区', '一图看懂', '速记口诀',
  '最易漏考', '易漏考', '高频必背', '超高频', '王牌', '法宝', '绕进去', '拿分', '抢分', '提分', '白给',
  'TL;DR', 'tl;dr',
];
const SOFT = [
  '值得注意的是', '需要注意的是', '需要强调的是', '需要指出的是', '总而言之', '总的来说', '综上所述', '换句话说', '换言之',
  '简单来说', '简而言之', '不难发现', '显而易见', '众所周知', '核心考点', '高频考点', '毫无疑问', '某种意义上',
  '不仅仅是', '至关重要', '关键在于', '本质上',
];
// A banned entry is a plain word or a pattern; returns the matched text.
const hitWord = (text, w) => (typeof w === 'string' ? (text.includes(w) ? w : '') : (w.exec(text)?.[0] || ''));
const ARROWS = /[→⇒➜➔←↔⇔↑↓⟶⟹]/;
const CIRCLED = /[\u2460-\u2473\u2776-\u277f\u3251-\u325f]/;
const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{2712}\u{2714}\u{2716}\u{2718}-\u{27BF}\u{2B50}\u{2B55}\u2605\u2606]/u;

export function lintFile(parsed, opts = {}) {
  const { file, meta, blocks } = parsed;
  const errors = [...parsed.errors], warnings = [...parsed.warnings];
  const err = (line, msg) => errors.push({ file, line, msg });
  const warn = (line, msg) => warnings.push({ file, line, msg });
  const stats = { chars: 0, bold: 0, sections: 0, subs: 0, diagrams: 0, tables: 0, examples: 0, traps: 0, ca: 0, notes: 0, kinds: {} };

  // --- text-level checks ---
  function text(src, line, where) {
    const body = src.replace(/`[^`\n]+`/g, '').replace(/\[\[[^\]\n]+\]\]/g, '');
    const p = plain(src);
    if (where !== 'en') {
      stats.chars += p.length;
      for (const m of src.matchAll(/\*\*([^*\n]+?)\*\*/g)) stats.bold += m[1].length;
    }
    if (/[！!]/.test(body)) err(line, `不用感叹号：“${clip(p)}”`);
    if (EMOJI.test(body)) err(line, `不用表情或装饰符号：“${clip(p)}”`);
    if (where !== 'cell') {
      if (ARROWS.test(body)) err(line, `正文不用箭头符号，用完整的句子说明先后或因果：“${clip(p)}”`);
      if (CIRCLED.test(body)) err(line, `不用带圈数字，改用列表或“第一、第二”：“${clip(p)}”`);
      if (/[✓✗✕✔✖]/.test(body)) err(line, `对勾和叉号只能用在表格单元格里：“${clip(p)}”`);
    }
    for (const w of BANNED) { const hit = hitWord(body, w); if (hit) err(line, `改掉应试营销式的说法“${hit}”：“${clip(p)}”`); }
    for (const w of SOFT) if (body.includes(w)) warn(line, `套话“${w}”通常可以直接删掉：“${clip(p)}”`);
    if (/\bvs\.?(?![a-z])/i.test(body) && where !== 'cell') warn(line, `用“与……的区别”之类的中文表述代替 vs.：“${clip(p)}”`);
    if (/（注意|注意[：:]|【注意】/.test(body)) warn(line, `不要用“注意：”起头，把提醒写成普通的句子或放进易错点：“${clip(p)}”`);
    if (where === 'p' && p.length > 420) warn(line, `这一段有 ${p.length} 字，考虑拆成两段或改成列表`);
    if (where === 'li' && p.length > 280) warn(line, `这一条有 ${p.length} 字，列表项应当简短，展开的内容写成段落`);
    if (where === 'cell' && p.length > 240) warn(line, `单元格有 ${p.length} 字，表格只放要点`);
  }
  const clip = (s) => (s.length > 42 ? s.slice(0, 42) + '…' : s);

  function list(node, depth) {
    if (depth > 3) err(node.line, '列表最多嵌套三层');
    if (node.items.length > 12) warn(node.line, `这个列表有 ${node.items.length} 条，考虑分组或改成表格`);
    for (const it of node.items) {
      text(it.src, it.line, 'li');
      it.children.forEach((c) => list(c, depth + 1));
    }
  }

  function box(b) {
    const { kind, title, line } = b;
    if (!BOX_KINDS.includes(kind)) return;
    if (title) text(title, line, 'title');
    const kinds = b.blocks.map((x) => x.t);
    if (kinds.some((k) => k === 'h' || k === 'box' || k === 'diagram')) err(line, `:::${kind} 里只能放段落、列表和表格`);
    if (kind !== 'rule' && kinds.includes('quote')) err(line, '“> 英文规则表述”只能放在 :::rule 里');
    if (kind === 'rule') {
      if (title) err(line, ':::rule 不带标题');
      if (!b.blocks.some((x) => x.t === 'p' || x.t === 'list')) err(line, ':::rule 里要有中文的规则表述');
      for (const q of b.blocks.filter((x) => x.t === 'quote')) {
        const letters = (q.src.match(/[A-Za-z]/g) || []).length;
        if (letters < q.src.length * 0.6) err(q.line, '“> ” 这一行是英文的规则表述（black-letter rule），应当全部用英文');
        if (q.src.length > 520) warn(q.line, '英文规则表述过长，保留最核心的一两句');
      }
    }
    if (kind === 'example') {
      stats.examples++;
      if (!title) err(line, ':::example 需要一个简短的标题，如 “:::example 抽走椅子”');
      else if (width(title) > 22) err(line, `例题标题太长（最多 22 字宽）：“${title}”`);
      const ps = b.blocks.filter((x) => x.t === 'p');
      const idx = b.blocks.findIndex((x) => x.t === 'p' && /^分析[：:]/.test(x.src));
      if (idx < 0) err(line, '例题里要有一段以“分析：”开头的结论与理由');
      else if (idx === 0) err(line, '例题要先写事实，再写“分析：”');
      if (ps.filter((x) => /^分析[：:]/.test(x.src)).length > 1) err(line, '一个例题只写一段“分析：”；多个变化情形拆成多个例题，或在分析里依次说明');
    } else if (title && width(title) > 30) err(line, `提示框标题太长（最多 30 字宽）：“${title}”`);
    if (kind === 'trap') stats.traps++;
    if (kind === 'ca') stats.ca++;
    if (kind === 'note') stats.notes++;
    for (const x of b.blocks) block(x, true);
  }

  function block(b, inBox = false) {
    switch (b.t) {
      case 'p': text(b.src, b.line, 'p'); break;
      case 'quote': text(b.src, b.line, 'en'); break;
      case 'list': list(b, 1); break;
      case 'table':
        if (!inBox) stats.tables++;
        if (!b.caption && !inBox) err(b.line, '表格上方要有一行 “表：标题”');
        if (b.caption) text(b.caption, b.line, 'title');
        if (b.head.length > 6) err(b.line, `表格最多 6 列，现在 ${b.head.length} 列`);
        if (b.head.length < 2) err(b.line, '表格至少 2 列');
        b.head.forEach((c) => text(c, b.line, 'cell'));
        b.rows.forEach((r) => r.forEach((c) => text(c, b.line, 'cell')));
        break;
      case 'diagram': {
        stats.diagrams++;
        stats.kinds[b.spec?.type] = (stats.kinds[b.spec?.type] || 0) + 1;
        validateDiagram(b.spec, (msg) => err(b.line, msg));
        const scan = (v) => {
          if (typeof v === 'string') { for (const w of BANNED) { const hit = hitWord(v, w); if (hit) err(b.line, `图表里改掉“${hit}”`); } if (EMOJI.test(v) || CIRCLED.test(v)) err(b.line, `图表里不用表情、带圈数字等装饰符号：“${v}”`); }
          else if (Array.isArray(v)) v.forEach(scan);
          else if (v && typeof v === 'object') Object.values(v).forEach(scan);
        };
        scan(b.spec);
        break;
      }
      case 'box': box(b); break;
      case 'h': break;
    }
  }

  // --- document structure ---
  const isOverview = meta.chapter === '0';
  if (!meta.subject) err(1, '文件头缺少 subject');
  if (!meta.chapter) err(1, '文件头缺少 chapter');
  const part = Number(meta.part || 1);
  if (!Number.isInteger(part) || part < 1) err(1, 'part 必须是正整数');
  const display = opts.display || meta.chapter;

  // A file may continue the sub-sections of a section that began in the previous part (`continues: G.3`).
  let section = meta.continues ? { code: meta.continues } : null, sub = null, sawChapterHead = false;
  blocks.forEach((b, idx) => {
    if (b.t === 'h') {
      text(b.title, b.line, 'title');
      if (/[？?]$/.test(b.title)) (b.level <= 3 ? err : warn)(b.line, `标题用名词短语，不用问句：“${b.title}”`);
      if (/[一二三四五六七八九十两\d]大(?![陆学法])/.test(b.title)) warn(b.line, `标题里不用“N 大”式的口号：“${b.title}”`);
      if (width(b.title) > (b.level === 4 ? 26 : 34)) warn(b.line, `标题偏长：“${b.title}”`);
      if (b.level === 1) {
        if (idx !== 0) err(b.line, '章标题（#）只能出现在文件的第一行内容');
        if (part !== 1) err(b.line, '只有 part 1 的文件写章标题（#）');
        if (b.code !== display) err(b.line, `章标题的编号应为 “${display}”，现在是 “${b.code}”`);
        sawChapterHead = true;
        const next = blocks[idx + 1];
        if (!(next?.t === 'box' && next.kind === 'intro')) err(b.line, '章标题后面紧跟 :::intro 章导语');
      } else if (b.level === 2) {
        if (isOverview) err(b.line, '科目导读里不分节，只用 #### 小标题');
        stats.sections++;
        section = b; sub = null;
        if (!new RegExp('^' + escapeRe(display) + '\\.\\d+$').test(b.code || '')) err(b.line, `节编号应形如 “${display}.1”，现在是 “${b.code}”`);
        const next = blocks[idx + 1];
        if (!(next?.t === 'box' && next.kind === 'rule')) err(b.line, `${b.code || ''} 节标题后面第一项必须是 :::rule 规则框`);
        else if (!next.blocks.some((x) => x.t === 'quote')) err(next.line, `${b.code || ''} 的规则框里要有一行 “> 英文规则表述”`);
        if (b.attrs.freq && !['H', 'M', 'L'].includes(b.attrs.freq)) err(b.line, 'freq 只能是 H / M / L');
      } else if (b.level === 3) {
        stats.subs++;
        if (!section) err(b.line, '小节（###）必须在某一节（##）之内');
        else if (!new RegExp('^' + escapeRe(section.code || '') + '\\([a-z]\\)$').test(b.code || '')) err(b.line, `小节编号应形如 “${section.code}(a)”，现在是 “${b.code}”`);
        sub = b;
        if (b.attrs.freq && !['H', 'M', 'L'].includes(b.attrs.freq)) err(b.line, 'freq 只能是 H / M / L');
      } else if (b.level === 4) {
        if (!section && !isOverview && !sawChapterHead) err(b.line, '小标题（####）必须在章或节之内');
      }
      return;
    }
    if (b.t === 'box' && b.kind === 'intro') {
      const prev = blocks[idx - 1];
      if (!(prev?.t === 'h' && prev.level === 1)) err(b.line, ':::intro 只能紧跟在章标题（#）后面');
    }
    if (b.t === 'quote') err(b.line, '“> 英文规则表述”只能放在 :::rule 里');
    if (b.t === 'box' && b.kind === 'rule') {
      const prev = blocks[idx - 1];
      if (!(prev?.t === 'h' && (prev.level === 2 || prev.level === 3))) err(b.line, ':::rule 只能紧跟在节（##）或小节（###）标题后面');
    }
    block(b);
  });
  if (part === 1 && !sawChapterHead) err(1, 'part 1 的文件要以章标题（# 编号 标题 | English）开头');

  // Each section should show at least one diagram or table.
  if (!isOverview) {
    let cur = null;
    const flush = () => { if (cur && !cur.visual) warn(cur.h.line, `${cur.h.code} 这一节没有图表，也没有表格`); };
    for (const b of blocks) {
      if (b.t === 'h' && b.level === 2) { flush(); cur = { h: b, visual: false }; }
      else if (cur && (b.t === 'diagram' || b.t === 'table')) cur.visual = true;
    }
    flush();
    const need = Math.ceil(stats.sections * 0.75 + stats.subs * 0.34);
    if (stats.diagrams < need) err(1, `图表不足：本文件有 ${stats.sections} 节、${stats.subs} 小节，至少需要 ${need} 张图（现在 ${stats.diagrams} 张）`);
  }
  const ratio = stats.chars ? stats.bold / stats.chars : 0;
  if (ratio > 0.16) err(1, `加粗过多（占正文 ${(ratio * 100).toFixed(0)}%）。只给第一次出现的术语和真正起限定作用的词加粗，控制在 10% 以内`);
  else if (ratio > 0.1) warn(1, `加粗偏多（占正文 ${(ratio * 100).toFixed(0)}%），建议控制在 10% 以内`);
  stats.boldRatio = +ratio.toFixed(3);
  return { errors, warnings, stats };
}

const escapeRe = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
