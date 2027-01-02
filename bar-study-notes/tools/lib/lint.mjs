// Structure and style checks for a parsed chapter file.
// Errors block the build; warnings are printed for the author to weigh.

import { plain, splitLead, LEAD_PAIR, BOX_KINDS } from './parse.mjs';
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
  const stats = { chars: 0, bold: 0, sections: 0, subs: 0, topics: 0, diagrams: 0, tables: 0, examples: 0, traps: 0, ca: 0, notes: 0, kinds: {},
    enRules: 0, enLines: 0, latin: 0, cjk: 0 };
  // `--english` turns on the checks for the amount of English (see content/ENGLISH.md).
  // `--en2` is the later rule and wins when both are given: an English sentence belongs in a rule box and
  // nowhere else. Headings, rule boxes, tables, figures and the appendix keep the requirements of `--english`
  // (`named`); the amount of English in the text is no longer checked.
  const en2 = !!opts.en2;
  const strict = !!opts.english && !en2;
  const named = strict || en2;
  const must = (line, msg) => { if (strict) err(line, msg); };
  const mustNamed = (line, msg) => { if (named) err(line, msg); };

  // --- run-in heads: `__…__` may only open a paragraph or a list item ---
  // The messages quote the source as written, so that the marks can be seen.
  function lead(src, line, where) {
    let rest = src;
    if (src.startsWith('__') && (where === 'p' || where === 'li')) {
      const pair = LEAD_PAIR.exec(src);
      if (!pair) {
        // Underscores and nothing else before the stop: both marks, with nothing between them. Three or more before
        // the words: one too many. Otherwise the closing mark is missing.
        const what = /^_{4,}\s*(?:[。：（]|$)/.test(src) ? '开头的小标题是空的' : src.startsWith('___') ? LEAD_EXTRA : '开头的小标题少了配对的“__”（写法如“__车主__。”）';
        err(line, `${what}：“${clip(src)}”`);
        return;
      }
      rest = src.slice(pair[0].length);
      if (pair[1].startsWith('_') || rest.startsWith('_')) {
        err(line, `${LEAD_EXTRA}：“${clip(src)}”`);
        rest = rest.replace(/^_+/, '');
      } else if (/^（\s*）/.test(rest)) err(line, `开头的小标题后面的括号注释是空的：“${clip(src)}”`);
      else if (!splitLead(src)) err(line, `开头的小标题后面要紧跟句号“。”或冒号“：”，中间可以有一个括号注释（如“__车主__。”“__善意买受人__（bona fide purchaser）：”）：“${clip(src)}”`);
      const fault = leadFault(pair[1]);
      if (fault) err(line, `${fault}：“${clip(pair[1])}”`);
    }
    if (hasLeadMark(rest)) err(line, `${LEAD_ONLY}：“${clip(src)}”`);
  }

  // --- text-level checks ---
  function text(src, line, where) {
    lead(src, line, where);
    const body = src.replace(/`[^`\n]+`/g, '').replace(/\[\[[^\]\n]+\]\]/g, '');
    const p = plain(src);
    stats.latin += (p.match(/[A-Za-z]/g) || []).length;
    stats.cjk += (p.match(CJK_G) || []).length;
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
    if (/\bvs\.?(?![a-z])/i.test(body) && where !== 'cell' && where !== 'en') warn(line, `用“与……的区别”之类的中文表述代替 vs.：“${clip(p)}”`);
    if (/（注意|注意[：:]|【注意】/.test(body)) warn(line, `不要用“注意：”起头，把提醒写成普通的句子或放进易错点：“${clip(p)}”`);
    if (where === 'p' && p.length > 420) warn(line, `这一段有 ${p.length} 字，考虑拆成两段或改成列表`);
    if (where === 'li' && p.length > 280) warn(line, `这一条有 ${p.length} 字，列表项应当简短，展开的内容写成段落`);
    if (where === 'cell' && p.length > 240) warn(line, `单元格有 ${p.length} 字，表格只放要点`);
  }
  const clip = (s) => (s.length > 42 ? s.slice(0, 42) + '…' : s);

  function list(node, depth) {
    if (depth > 3) err(node.line, '列表最多嵌套三层');
    if (node.items.length > 12) warn(node.line, `这个列表有 ${node.items.length} 条，考虑分组或改成表格`);
    const heads = node.items.filter((it) => it.src.startsWith('__')).length;
    if (heads && heads < node.items.length) warn(node.line, '同一个列表里，有的项有开头的小标题、有的没有：要么每项都写，要么都不写');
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
    const quotes = b.blocks.filter((x) => x.t === 'quote');
    if (kind === 'intro' && quotes.length) err(line, ':::intro 里不放英文规则句');
    if (kind === 'rule') {
      if (title) err(line, ':::rule 不带标题');
      if (!b.blocks.some((x) => x.t === 'p' || x.t === 'list')) err(line, ':::rule 里要有中文的规则表述');
      stats.enRules += quotes.length;
    } else stats.enLines += quotes.length;
    if (kind === 'ca' && !quotes.length) must(line, `:::ca 里要有一行 “> ” 开头的英文，写出加州规则的英文表述${title ? `（${title}）` : ''}`);
    if (kind === 'trap' && strict && !quotes.length && !ENGLISH_PHRASE.test(b.blocks.map((x) => blockText(x)).join(' '))) {
      warn(line, `这个易错点里没有英文：写出选择题里常见的英文说法或相关术语的英文${title ? `（${title}）` : ''}`);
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
    for (const x of b.blocks) block(x, true, kind);
  }

  function block(b, inBox = false, boxKind = '') {
    switch (b.t) {
      case 'p': text(b.src, b.line, 'p'); break;
      case 'quote': {
        text(b.src, b.line, 'en');
        // Under `--en2` only the sentence in a rule box stays, so only its wording is checked.
        if (en2 && boxKind !== 'rule') { err(b.line, '英文句只写在规则框里：删除这一行；术语的英文写在中文后面的括号里'); break; }
        const bare = plain(b.src);
        const letters = (bare.match(/[A-Za-z]/g) || []).length;
        if (letters < bare.length * 0.6) err(b.line, '“> ” 开头的行是英文的规则表述，应当全部用英文');
        else if (CJK.test(bare) || /[，。；：、（）“”‘’《》]/.test(bare.replace(/[“”‘’]/g, ''))) mustNamed(b.line, `英文规则句里不夹中文和中文标点：“${clip(bare)}”`);
        if (bare.length > 520) warn(b.line, '英文规则表述过长，保留最核心的一两句');
        if (bare.length < 24) mustNamed(b.line, `英文规则句要是一个完整的句子：“${bare}”`);
        break;
      }
      case 'list': list(b, 1); break;
      case 'table':
        if (!inBox) stats.tables++;
        if (!b.caption && !inBox) err(b.line, '表格上方要有一行 “表：标题”');
        if (b.caption) text(b.caption, b.line, 'title');
        if (b.head.length > 6) err(b.line, `表格最多 6 列，现在 ${b.head.length} 列`);
        if (b.head.length < 2) err(b.line, '表格至少 2 列');
        b.head.forEach((c) => text(c, b.line, 'cell'));
        b.rows.forEach((r) => r.forEach((c) => text(c, b.line, 'cell')));
        if (named && !inBox && !/[A-Za-z]{4,}/.test([...b.head, ...b.rows.flat()].join(' ').replace(/`[^`]*`/g, ' '))) {
          warn(b.line, `这张表里没有英文：给表头或行名里的法律概念补上英文术语（“${clip(b.caption || '')}”）`);
        }
        break;
      case 'diagram': {
        stats.diagrams++;
        stats.kinds[b.spec?.type] = (stats.kinds[b.spec?.type] || 0) + 1;
        validateDiagram(b.spec, (msg) => err(b.line, msg));
        const words = [];
        const scan = (v) => {
          if (typeof v === 'string') { words.push(v); for (const w of BANNED) { const hit = hitWord(v, w); if (hit) err(b.line, `图表里改掉“${hit}”`); } if (EMOJI.test(v) || CIRCLED.test(v)) err(b.line, `图表里不用表情、带圈数字等装饰符号：“${v}”`); if (hasLeadMark(v)) err(b.line, `${LEAD_ONLY}：“${v}”`); }
          else if (Array.isArray(v)) v.forEach(scan);
          else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => { if (!DIAGRAM_KEYS.has(k)) scan(x); });
        };
        scan(b.spec);
        const label = words.join(' ').replace(/`[^`]*`/g, ' ');
        stats.latin += (label.match(/[A-Za-z]/g) || []).length;
        stats.cjk += (label.match(CJK_G) || []).length;
        if (named && !/[A-Za-z]{4,}/.test(label)) warn(b.line, `这张图里没有英文：给表示法律概念的节点补上英文术语（“${clip(String(b.spec?.title || ''))}”）`);
        break;
      }
      case 'box': box(b); break;
      case 'h': break;
    }
  }

  // --- document structure ---
  const isOverview = meta.chapter === '0';
  // The appendix of time limits and numbers (skeleton: kind "appendix") is free-form like the overview:
  // sub-headings, tables and figures, no numbered sections.
  const isAppendix = !!opts.appendix;
  const free = isOverview || isAppendix;
  if (!meta.subject) err(1, '文件头缺少 subject');
  if (!meta.chapter) err(1, '文件头缺少 chapter');
  const part = Number(meta.part || 1);
  if (!Number.isInteger(part) || part < 1) err(1, 'part 必须是正整数');
  const display = opts.display || meta.chapter;

  // A file may continue the sub-sections of a section that began in the previous part (`continues: G.3`).
  let section = meta.continues ? { code: meta.continues } : null, sub = null, sawChapterHead = false;
  const topicList = [];
  let topic = null;
  blocks.forEach((b, idx) => {
    if (b.t === 'h') {
      text(b.title, b.line, 'title');
      if (/[？?]$/.test(b.title)) (b.level <= 3 ? err : warn)(b.line, `标题用名词短语，不用问句：“${b.title}”`);
      if (/[一二三四五六七八九十两\d]大(?![陆学法])/.test(b.title)) warn(b.line, `标题里不用“N 大”式的口号：“${b.title}”`);
      if (width(b.title) > (b.level === 4 ? 26 : 34)) warn(b.line, `标题偏长：“${b.title}”`);
      if (b.en && (CJK.test(b.en) || !/[A-Za-z]{2}/.test(b.en))) err(b.line, `标题竖线后面写英文名：“${b.en}”`);
      if (hasLeadMark(b.en)) err(b.line, `${LEAD_ONLY}：“${b.en}”`);
      if (b.level === 4 && b.en.length > 64) warn(b.line, `小标题的英文名偏长：“${b.en}”`);
      if (b.level <= 3) topic = null;
      if (b.level === 1) {
        if (idx !== 0) err(b.line, '章标题（#）只能出现在文件的第一行内容');
        if (part !== 1) err(b.line, '只有 part 1 的文件写章标题（#）');
        if (b.code !== display) err(b.line, `章标题的编号应为 “${display}”，现在是 “${b.code}”`);
        sawChapterHead = true;
        const next = blocks[idx + 1];
        if (!(next?.t === 'box' && next.kind === 'intro')) err(b.line, '章标题后面紧跟 :::intro 章导语');
      } else if (b.level === 2) {
        if (free) err(b.line, isAppendix ? '附录里不分节，只用 #### 小标题' : '科目导读里不分节，只用 #### 小标题');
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
        if (named) {
          const next = blocks[idx + 1];
          if (!(next?.t === 'box' && next.kind === 'rule')) err(b.line, `${b.code || ''} 小节标题后面第一项要有 :::rule 规则框（中文规则加一行英文）`);
          else if (!next.blocks.some((x) => x.t === 'quote')) err(next.line, `${b.code || ''} 的规则框里要有一行 “> 英文规则表述”`);
        }
      } else if (b.level === 4) {
        if (!section && !free && !sawChapterHead) err(b.line, '小标题（####）必须在章或节之内');
        stats.topics++;
        topic = { h: b, en: 0 };
        topicList.push(topic);
        if (!b.en) mustNamed(b.line, `小标题要带英文名，写成 “#### ${b.title} | English Name”`);
      }
      return;
    }
    if (b.t === 'box' && b.kind === 'intro') {
      const prev = blocks[idx - 1];
      if (!(prev?.t === 'h' && prev.level === 1)) err(b.line, ':::intro 只能紧跟在章标题（#）后面');
    }
    if (b.t === 'quote') {
      stats.enLines++;
      const prev = blocks[idx - 1];
      if (!prev || prev.t === 'h' || prev.t === 'quote') must(b.line, '正文里的英文规则句紧跟在它对应的中文段落或列表后面，一处只写一条');
    }
    if (topic && (b.t === 'quote' || (b.t === 'box' && b.kind !== 'rule' && b.kind !== 'intro' && b.blocks.some((x) => x.t === 'quote')))) topic.en++;
    if (b.t === 'box' && b.kind === 'rule') {
      const prev = blocks[idx - 1];
      if (!(prev?.t === 'h' && (prev.level === 2 || prev.level === 3))) err(b.line, ':::rule 只能紧跟在节（##）或小节（###）标题后面');
    }
    block(b);
  });
  if (part === 1 && !sawChapterHead) err(1, 'part 1 的文件要以章标题（# 编号 标题 | English）开头');

  // Each section should show at least one diagram or table.
  if (!free) {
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
  // How much English the file carries: sentences after the rules they state, and the share of Latin letters.
  stats.enShare = stats.latin + stats.cjk ? +(stats.latin / (stats.latin + stats.cjk)).toFixed(3) : 0;
  if (isAppendix) {
    if (!blocks.some((b) => b.t === 'table')) err(1, '附录至少要有一张对照表');
    if (named && stats.enShare < 0.22) err(1, `附录里英文偏少（英文字母占 ${(stats.enShare * 100).toFixed(0)}%，至少 22%）：每个事项写出英文名称和条文号`);
  }
  if (strict && !free) {
    const need = stats.topics;
    if (stats.enLines < need) {
      err(1, `英文规则句不足：本文件有 ${stats.topics} 个小标题，规则框之外至少需要 ${need} 条 “> ” 开头的英文规则句（现在 ${stats.enLines} 条）`);
    }
    const bare = topicList.filter((x) => !x.en);
    if (bare.length) warn(1, `这些小标题下面没有英文规则句，确认是否应当补上：${bare.slice(0, 40).map((x) => `${x.h.line} 行“${x.h.title}”`).join('、')}`);
    if (stats.enShare < 0.3) err(1, `英文偏少（英文字母占 ${(stats.enShare * 100).toFixed(0)}%，至少 30%）：按 content/ENGLISH.md 补上术语的英文、英文规则句和图表里的英文`);
  }
  const ratio = stats.chars ? stats.bold / stats.chars : 0;
  if (ratio > 0.16) err(1, `加粗过多（占正文 ${(ratio * 100).toFixed(0)}%）。只给第一次出现的术语和真正起限定作用的词加粗，控制在 10% 以内`);
  else if (ratio > 0.1) warn(1, `加粗偏多（占正文 ${(ratio * 100).toFixed(0)}%），建议控制在 10% 以内`);
  stats.boldRatio = +ratio.toFixed(3);
  return { errors, warnings, stats };
}

const escapeRe = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const CJK = /[\u3400-\u9fff]/;
const CJK_G = /[\u3400-\u9fff]/g;
// English throughout: letters, digits and marks of Latin text only, the narrow characters of width() in diagram.mjs.
// Full-width letters, kana and the like are as wide as Chinese characters and count as such.
const LATIN = /^[\u0020-\u00ff\u2010-\u2027]+$/;
// Run-in heads. The mark counts wherever it stands, except inside a citation or a cross reference.
const LEAD_ONLY = '“__”只用来标出列表项或段落开头的小标题，不能出现在别的位置';
const LEAD_EXTRA = '开头的小标题的标记是两个下划线“__”，这里多写了下划线';
const hasLeadMark = (s) => s.replace(/`[^`\n]+`/g, '').replace(/\[\[[^\]\n]+\]\]/g, '').includes('__');
// What is wrong inside a run-in head, or ''. It holds plain words, bold around the whole of it, citations and
// ==numbers==; 20 characters at most, 40 when it is English throughout. The marks touch the words, and a gloss
// in brackets comes after the closing mark.
function leadFault(head) {
  const bare = head.replace(/`[^`\n]+`/g, '');
  const whole = plain(head), words = whole.trim();
  if (!words) return '开头的小标题是空的';
  if (whole !== words) return '开头的小标题两端不能有空格，“__”要紧贴文字';
  if (/\[\[/.test(bare)) return '开头的小标题里不能有交叉引用';
  if (/[。；;]/.test(bare)) return '开头的小标题里不能有句号和分号';
  // A bracket that closes the number of a rule, as in “Rule 12(b)(6)”, is not a gloss.
  const end = bare.replace(/(?:\*\*|==)+$/, '');
  if (/）$/.test(end) || (/\)$/.test(end) && !/[A-Za-z0-9)]\([A-Za-z0-9]{1,4}\)$/.test(end))) return '开头的小标题里不写括号注释，括号要放在“__”的外面（如“__车主__（owner）。”）';
  const inner = bare.trim().replace(/^\*\*([^*]*)\*\*$/, '$1').replace(/==[^=\n]+?==/g, '');
  if (/\*|==|<br\s*\/?>/i.test(inner)) return '开头的小标题里只能有普通文字、整个加粗（**…**）、反引号引注和 ==数字==';
  const max = LATIN.test(words) ? 40 : 20;
  const n = [...words].length;
  if (n > max) return `开头的小标题太长（${n} 个字符；最多 20 个，纯英文最多 40 个）`;
  return '';
}
// Three or more English words in a row: a quoted phrase rather than a single glossed term.
const ENGLISH_PHRASE = /[A-Za-z][A-Za-z'’-]*(?:[ ,]+[A-Za-z][A-Za-z'’-]*){2,}/;
// Diagram fields that are settings, not wording.
const DIAGRAM_KEYS = new Set(['type', 'kind', 'tone', 'id', 'from', 'to', 'style', 'arrow', 'dir', 'op', 'col', 'row']);
const blockText = (x) => (x.t === 'p' || x.t === 'quote' ? x.src : x.t === 'list' ? x.items.map((it) => it.src).join(' ') : x.t === 'table' ? x.rows.flat().join(' ') : '');
