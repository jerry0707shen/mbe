// Parsed chapter blocks → reader HTML, table of contents and search records.

import { inline, plain } from './parse.mjs';
import { renderDiagram, diagramText } from './diagram.mjs';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export const slug = (code) => String(code).replace(/序/g, 'p').replace(/[.()\s]/g, '').toLowerCase();
export const sectionId = (subject, code) => `${subject}-${slug(code)}`;
export const chapterId = (subject, key) => `${subject}-ch-${String(key).toLowerCase()}`;

const BOX_TAG = { rule: '规则', example: '例', trap: '易错点', ca: '加州', note: '注' };
const FREQ = { H: '高频', M: '中频', L: '低频' };

// English sentences (`> ` lines) are shown in the rule boxes only. Those still in the sources elsewhere, in
// the text and in the other boxes, are neither rendered nor indexed for search; `true` brings them back.
export const EN_OUTSIDE_RULES = false;

export function renderChapter(ch, subject) {
  // ch: { key, code, figPrefix, title, en, blocks }
  const sid = subject.key;
  const cid = ch.key === '0' ? `${sid}-overview` : chapterId(sid, ch.key);
  const refs = [];
  const ctx = { refs };
  const cell = { refs, br: true };
  const prose = { refs, lead: true };              // paragraphs and list items may open with a run-in head
  const search = [];
  const toc = { id: cid, code: ch.code, title: ch.title, en: ch.en, sections: [] };
  const stats = { figures: 0, tables: 0, examples: 0 };
  let fig = 0, tbl = 0, ex = 0;
  let here = { id: cid, path: ch.key === '0' ? '科目导读' : `${ch.code} ${ch.title}` };
  const rec = (kind, text) => { const tx = text.replace(/\s+/g, ' ').trim(); if (tx) search.push({ i: here.id, p: here.path, k: kind, t: tx }); };

  const list = (node) => {
    const tag = node.ordered ? 'ol' : 'ul';
    return `<${tag}>` + node.items.map((it) => {
      rec('', plain(it.src));
      return `<li>${inline(it.src, prose)}${it.children.map(list).join('')}</li>`;
    }).join('') + `</${tag}>`;
  };

  const table = (b, numbered) => {
    // A leading ✓ / ✗ / △ becomes a coloured mark; the wording keeps the text colour.
    const mark = (src) => {
      const m = /^([✓✗✕✔✖△])\s*/.exec(src);
      if (!m) return ['', src];
      const cls = m[1] === '✓' || m[1] === '✔' ? 'yes' : m[1] === '△' ? 'part' : 'no';
      const glyph = cls === 'yes' ? '✓' : cls === 'part' ? '△' : '✕';
      return [`<span class="mk ${cls}" aria-hidden="true">${glyph}</span>`, src.slice(m[0].length)];
    };
    const head = `<thead><tr>${b.head.map((c) => `<th>${inline(c, cell)}</th>`).join('')}</tr></thead>`;
    const body = '<tbody>' + b.rows.map((r) => '<tr>' + r.map((c, k) => {
      const [mk, src] = mark(c);
      const word = mk && !src.trim() ? '' : inline(src, cell);
      return k === 0 ? `<th scope="row">${mk}${word}</th>` : `<td>${mk}${word}</td>`;
    }).join('') + '</tr>').join('') + '</tbody>';
    const text = [b.caption, ...b.head, ...b.rows.flat()].map(plain).join(' ｜ ');
    rec('表', text);
    let cap = '';
    if (numbered) {
      tbl++; stats.tables++;
      cap = `<figcaption><span class="fig-no">表 ${esc(ch.figPrefix)}-${tbl}</span>${inline(b.caption || '', ctx)}</figcaption>`;
    } else if (b.caption) cap = `<figcaption>${inline(b.caption, ctx)}</figcaption>`;
    const id = numbered ? ` id="${cid}-t${tbl}"` : '';
    return `<figure class="tbl cols-${b.head.length}"${id}>${cap}<div class="tbl-scroll"><table>${head}${body}</table></div></figure>`;
  };

  const inner = (blocks, kind) => blocks.map((b) => {
    if (b.t === 'p') {
      rec(BOX_TAG[kind] || '', plain(b.src));
      if (kind === 'example' && /^分析[：:]/.test(b.src)) {
        return `<p class="ana"><b class="ana-tag">分析</b>${inline(b.src.replace(/^分析[：:]\s*/, ''), ctx)}</p>`;
      }
      return `<p>${inline(b.src, prose)}</p>`;
    }
    if (b.t === 'quote') {
      if (kind !== 'rule' && !EN_OUTSIDE_RULES) return '';
      rec(BOX_TAG[kind] || '', plain(b.src));
      return `<p class="en" lang="en">${inline(b.src, ctx)}</p>`;
    }
    if (b.t === 'list') return list(b);
    if (b.t === 'table') return table(b, false);
    return '';
  }).join('');

  const box = (b) => {
    if (b.kind === 'intro') { intro = `<div class="ch-intro">${inner(b.blocks, 'intro')}</div>`; return ''; }
    let tag = BOX_TAG[b.kind];
    if (b.kind === 'example') { ex++; stats.examples++; tag = `例 ${ex}`; }
    const title = b.title ? `<span class="box-title">${inline(b.title, ctx)}</span>` : '';
    if (b.title) rec(BOX_TAG[b.kind], plain(b.title));
    return `<div class="box ${b.kind === 'example' ? 'ex' : b.kind}"><div class="box-head"><span class="box-tag">${tag}</span>${title}</div><div class="box-body">${inner(b.blocks, b.kind)}</div></div>`;
  };

  const diagram = (b) => {
    fig++; stats.figures++;
    const uid = `${cid}-f${fig}`;
    rec('图', diagramText(b.spec));
    const note = b.spec.note ? `<p class="fig-note">${inline(b.spec.note, ctx)}</p>` : '';
    return `<figure class="fig dg-${b.spec.type}" id="${uid}"><figcaption><span class="fig-no">图 ${esc(ch.figPrefix)}-${fig}</span>${inline(b.spec.title, ctx)}</figcaption><div class="dg">${renderDiagram(b.spec, ctx, uid)}</div>${note}</figure>`;
  };

  let html = '', intro = '';
  const groups = [];
  let openSec = false, openSub = false;
  const closeSub = () => { if (openSub) { html += '</section>'; openSub = false; } };
  const closeSec = () => { closeSub(); if (openSec) { html += '</section>'; openSec = false; } };
  let curSec = null;
  let topicNo = 0;                                  // #### headings are numbered under the nearest ## or ###

  for (const b of ch.blocks) {
    switch (b.t) {
      case 'h':
        if (b.level === 1) break;                       // rendered from ch itself
        if (b.level === 2) {
          closeSec();
          ex = 0;
          topicNo = 0;
          const id = sectionId(sid, b.code);
          curSec = { id, code: b.code, title: b.title, en: b.en, freq: b.attrs.freq || '', subs: [] };
          toc.sections.push(curSec);
          here = { id, path: `${b.code} ${b.title}` };
          rec('标题', `${b.code} ${b.title} ${b.en}`);
          html += `<section class="sec" id="${id}"><h2 class="sec-h"><span class="code">${esc(b.code)}</span><span class="ttl">${inline(b.title, ctx)}</span><span class="en" lang="en">${esc(b.en)}</span>${b.attrs.freq ? `<span class="freq freq-${b.attrs.freq.toLowerCase()}">${FREQ[b.attrs.freq]}</span>` : ''}</h2>`;
          openSec = true;
        } else if (b.level === 3) {
          closeSub();
          topicNo = 0;
          const id = sectionId(sid, b.code);
          curSec?.subs.push({ id, code: b.code, title: b.title, en: b.en, freq: b.attrs.freq || '' });
          here = { id, path: `${b.code} ${b.title}` };
          rec('标题', `${b.code} ${b.title} ${b.en}`);
          html += `<section class="sub" id="${id}"><h3 class="sub-h"><span class="code">${esc(b.code)}</span><span class="ttl">${inline(b.title, ctx)}</span><span class="en" lang="en">${esc(b.en)}</span>${b.attrs.freq ? `<span class="freq freq-${b.attrs.freq.toLowerCase()}">${FREQ[b.attrs.freq]}</span>` : ''}</h3>`;
          openSub = true;
        } else {
          rec('小标题', plain(b.title) + (b.en ? ' ' + b.en : ''));
          // In the appendix the sub-headings are the groups of the tables; they get anchors and are listed at the top.
          // Everywhere else they are the topics of a section and carry their number within it.
          let tid = '', tno = '';
          if (ch.kind === 'appendix') { groups.push({ id: `${cid}-g${groups.length + 1}`, title: plain(b.title), en: b.en }); tid = ` id="${groups[groups.length - 1].id}"`; }
          else tno = `<span class="tno">${++topicNo}</span>`;
          html += `<h4 class="topic"${tid}>${tno}<span class="ttl">${inline(b.title, ctx)}</span>${b.en ? `<span class="en" lang="en">${esc(b.en)}</span>` : ''}</h4>`;
        }
        break;
      case 'p': rec('', plain(b.src)); html += `<p>${inline(b.src, prose)}</p>`; break;
      // An English statement of the rule just explained (see EN_OUTSIDE_RULES); it stays visible in the key-points view.
      case 'quote': if (EN_OUTSIDE_RULES) { rec('英文', plain(b.src)); html += `<p class="en enl" lang="en">${inline(b.src, ctx)}</p>`; } break;
      case 'list': html += list(b); break;
      case 'table': html += table(b, true); break;
      case 'box': html += box(b); break;
      case 'diagram': html += diagram(b); break;
    }
  }
  closeSec();

  // The chapter's own list of sections sits between the intro and the first section.
  const firstSec = html.indexOf('<section class="sec"');
  const lead = firstSec < 0 ? html : html.slice(0, firstSec);
  const rest = firstSec < 0 ? '' : html.slice(firstSec);
  const chToc = groups.length > 1
    ? `<nav class="ch-toc" aria-label="本附录各组"><ol>${groups.map((g) => `<li><a href="#${g.id}"><span class="tt">${esc(g.title)}<span class="en" lang="en">${esc(g.en)}</span></span></a></li>`).join('')}</ol></nav>`
    : toc.sections.length
    ? `<nav class="ch-toc" aria-label="本章各节"><ol>${toc.sections.map((s) => `<li><a href="#${s.id}"><span class="code">${esc(s.code)}</span><span class="tt">${esc(s.title)}<span class="en" lang="en">${esc(s.en)}</span></span></a></li>`).join('')}</ol></nav>` : '';
  const head = ch.key === '0'
    ? `<header class="book-head"><p class="book-kicker">CA Bar · MBE</p><h1>${esc(subject.name)}<span class="en" lang="en">${esc(subject.en)}</span></h1></header>`
    : `<header class="ch-head"><span class="ch-code">${esc(ch.code)}</span><h1>${esc(ch.title)}<span class="en" lang="en">${esc(ch.en)}</span></h1></header>`;
  const out = `<section class="chapter${ch.key === '0' ? ' overview' : ch.kind === 'appendix' ? ' appendix' : ''}" id="${cid}" data-code="${esc(ch.code)}">${head}${intro}${chToc}${lead}${rest}</section>`;
  return { html: out, toc, search, refs, stats };
}

// The English–Chinese glossary at the end of a subject. `records` are the subject's
// search records in book order; each term links to the first place that explains it.
export function renderGlossary(subject, rows, records) {
  const id = `${subject.key}-glossary`;
  let big = '';
  const marks = [];
  for (const r of records) { marks.push(big.length); big += r.t.toLowerCase() + '\n'; }
  const at = (pos) => {
    let lo = 0, hi = marks.length - 1, hit = 0;
    while (lo <= hi) { const mid = (lo + hi) >> 1; if (marks[mid] <= pos) { hit = mid; lo = mid + 1; } else hi = mid - 1; }
    return records[hit];
  };
  const reEsc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const find = (re) => { const m = re.exec(big); return m ? at(m.index) : null; };
  const locate = (en, zh) => {
    const e = reEsc(en.toLowerCase()), z = reEsc(zh.toLowerCase());
    // Prefer the place where the term is introduced, “中文（english）”, then any use of the English term as a whole word.
    return find(new RegExp(`${z}\\**（${e}(?![a-z])`)) || find(new RegExp(`（${e}[），；,;]`)) || find(new RegExp(`(?<![a-z])${e}(?![a-z])`));
  };
  const groups = new Map();
  for (const row of rows) {
    const letter = /^[A-Za-z]/.test(row.en) ? row.en[0].toUpperCase() : '#';
    if (!groups.has(letter)) groups.set(letter, []);
    groups.get(letter).push(row);
  }
  const letters = [...groups.keys()].sort((a, b) => (a === '#') - (b === '#') || a.localeCompare(b));
  const search = [];
  let html = `<section class="chapter glossary" id="${id}" data-code="附"><header class="ch-head"><span class="ch-code">附</span><h1>英汉术语表<span class="en" lang="en">English–Chinese Glossary</span></h1></header>` +
    `<div class="ch-intro"><p>按英文字母顺序列出${esc(subject.name)}的术语和本书采用的中文译名，共 ${rows.length} 条。译名后面的编号是讲解这个术语的章节。</p></div>` +
    `<nav class="gl-az" aria-label="按字母跳转">${letters.map((l) => `<a href="#${id}-${l === '#' ? 'num' : l.toLowerCase()}">${l}</a>`).join('')}</nav>`;
  let linked = 0;
  const unlinked = [];
  for (const l of letters) {
    const gid = `${id}-${l === '#' ? 'num' : l.toLowerCase()}`;
    html += `<section class="gl-group" id="${gid}"><h2 class="gl-letter">${l}</h2><dl class="gl">`;
    for (const row of groups.get(l)) {
      const hit = records.length ? locate(row.en, row.zh) : null;
      let ref = '';
      if (hit) {
        linked++;
        const code = hit.p === '科目导读' ? '导读' : hit.p.split(' ')[0];
        ref = `<a class="gl-ref" href="#${hit.i}">${esc(code)}</a>`;
      } else unlinked.push(`${row.en} ${row.zh}`);
      html += `<div><dt lang="en">${esc(row.en)}</dt><dd>${esc(row.zh)}${ref}</dd></div>`;
      search.push({ i: gid, p: '英汉术语表', k: '术语', t: `${row.en} ${row.zh}` });
    }
    html += '</dl></section>';
  }
  html += '</section>';
  return { html, search, linked, unlinked, toc: { id, code: '附', title: '英汉术语表', en: 'Glossary', sections: [] } };
}
