#!/usr/bin/env node
// Build the seven-subject notes: content/<subject>/*.md → subjects/<subject>.html,
// search/<subject>.json and book.json.
//
//   node tools/build.mjs              build every subject
//   node tools/build.mjs torts        build one subject
//   node tools/build.mjs --strict     fail when a chapter or section of the outline is missing
//   node tools/build.mjs --english    also require the amount of English described in content/ENGLISH.md
//   node tools/build.mjs --en2        check the later rule instead: English sentences in the rule boxes only
//   node tools/build.mjs --terms      also list the glossary terms whose English never appears in the text
//
// The pages are static; GitHub Pages serves the generated files as they are.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { ROOT, CONTENT, loadSkeleton, checkFile, subjectFiles, fmt } from './lib/book.mjs';
import { renderChapter, renderGlossary, sectionId, chapterId, EN_OUTSIDE_RULES } from './lib/render.mjs';

const args = process.argv.slice(2);
const strict = args.includes('--strict');
const english = args.includes('--english');
const en2 = args.includes('--en2');
const only = args.filter((a) => !a.startsWith('--'));
const skeleton = loadSkeleton();
const drills = existsSync(join(CONTENT, 'drills.json')) ? JSON.parse(readFileSync(join(CONTENT, 'drills.json'), 'utf8')) : {};
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

let failed = false;
const problems = [];
const built = new Map();        // subject key → { chapters: [{info, rendered}], ... }

// Pass 1: parse, check and render every chapter that has source files.
for (const subject of skeleton.subjects) {
  const groups = new Map();
  for (const file of subjectFiles(subject.key)) {
    const r = checkFile(file, skeleton, null, { english, en2 });
    if (r.errors.length) { failed = true; problems.push(`错误：\n${fmt(r.errors)}`); }
    if (r.parsed.meta.subject !== subject.key) { failed = true; problems.push(`${file}: subject 与所在目录不一致`); continue; }
    const key = r.parsed.meta.chapter;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push({ part: Number(r.parsed.meta.part || 1), file, r });
  }
  const chapters = [];
  for (const info of subject.chapters) {
    const parts = (groups.get(info.key) || []).sort((a, b) => a.part - b.part);
    groups.delete(info.key);
    if (!parts.length) {
      // The appendix of time limits is optional: a subject without one simply has no such chapter.
      if (info.kind === 'appendix') continue;
      if (strict) { failed = true; problems.push(`${subject.key}: 第 ${info.code} 章（${info.title}）没有源文件`); }
      chapters.push({ info, missing: true });
      continue;
    }
    parts.forEach((p, k) => { if (p.part !== k + 1) { failed = true; problems.push(`${p.file}: part 编号应从 1 起连续（这里应为 ${k + 1}）`); } });
    const blocks = parts.flatMap((p) => p.r.parsed.blocks);
    const head = blocks.find((b) => b.t === 'h' && b.level === 1);
    const ch = { key: info.key, code: info.code, kind: info.kind || '', figPrefix: info.figPrefix || info.code, title: head?.title || info.title, en: head?.en || info.en, blocks };
    const have = new Set(parts.flatMap((p) => p.r.codes));
    const all = parts.flatMap((p) => p.r.codes);
    for (const c of new Set(all.filter((c, k) => all.indexOf(c) !== k))) { failed = true; problems.push(`${subject.key} 第 ${info.code} 章：编号 ${c} 在多个文件中重复`); }
    const lost = info.sections.filter((s) => !have.has(s.code));
    if (lost.length) {
      const msg = `${subject.key} 第 ${info.code} 章缺少原大纲的节：${lost.map((s) => s.code).join('、')}`;
      if (strict) { failed = true; problems.push(msg); } else problems.push('提示：' + msg);
    }
    const stats = parts.reduce((acc, p) => { for (const [k, v] of Object.entries(p.r.stats)) if (typeof v === 'number') acc[k] = (acc[k] || 0) + v; return acc; }, {});
    chapters.push({ info, ch, stats, rendered: renderChapter(ch, subject) });
  }
  for (const key of groups.keys()) { failed = true; problems.push(`${subject.key}: chapter “${key}” 不在 skeleton.json 中`); }
  built.set(subject.key, { subject, chapters });
}

// Pass 2: cross references. Section ids follow from the code, so a reference
// can point at a chapter that has not been rewritten yet.
const titles = new Map();       // "subject:code" → { id, label }
for (const { subject, chapters } of built.values()) {
  for (const c of chapters) {
    const toc = c.rendered?.toc;
    titles.set(`${subject.key}:${c.info.code === '导' ? '0' : c.info.key}`, { id: c.info.key === '0' ? `${subject.key}-overview` : chapterId(subject.key, c.info.key), label: `${c.info.code} ${toc?.title || c.info.title}` });
    if (c.info.key !== c.info.code) titles.set(`${subject.key}:${c.info.code}`, titles.get(`${subject.key}:${c.info.key}`));
    const secs = toc ? toc.sections.flatMap((s) => [s, ...s.subs]) : c.info.sections;
    for (const s of secs) titles.set(`${subject.key}:${s.code}`, { id: sectionId(subject.key, s.code), label: `${s.code} ${s.title}` });
    for (const s of c.info.sections) if (!titles.has(`${subject.key}:${s.code}`)) titles.set(`${subject.key}:${s.code}`, { id: sectionId(subject.key, s.code), label: `${s.code} ${s.title}` });
  }
}
// Inside the tables of the appendix a reference shows the section number only; the title is its tooltip.
const shortRefs = (html) => html.replace(/<table>[\s\S]*?<\/table>/g, (t) => t.replace(/<a class="xref" data-ref=/g, '<a class="xref short" data-ref='));
const resolve = (html, subject, where) => html.replace(/<a class="xref( short)?" data-ref="([^"]*)"><\/a>/g, (_, short, ref) => {
  const raw = ref.replace(/&amp;/g, '&');
  const [a, b] = raw.includes(':') ? raw.split(':') : [subject.key, raw];
  const hit = titles.get(`${a}:${b}`);
  if (!hit) { failed = true; problems.push(`${where}: 交叉引用 [[${raw}]] 找不到对应的章节`); return esc(raw); }
  const other = a !== subject.key ? skeleton.subjects.find((x) => x.key === a)?.short + ' ' : '';
  if (short) return `<a class="xref" href="#${hit.id}" title="${esc(other + hit.label)}">${esc(other + hit.label.split(' ')[0])}</a>`;
  return `<a class="xref" href="#${hit.id}">${esc(other + hit.label)}</a>`;
});

// Pass 3: write the subject files.
mkdirSync(join(ROOT, 'subjects'), { recursive: true });
mkdirSync(join(ROOT, 'search'), { recursive: true });
const manifest = { subjects: [] };
for (const { subject, chapters } of built.values()) {
  const done = chapters.filter((c) => c.rendered);
  const toc = [], search = [];
  let html = '';
  const totals = {};
  for (const c of chapters) {
    if (!c.rendered) {
      const id = c.info.key === '0' ? `${subject.key}-overview` : chapterId(subject.key, c.info.key);
      if (c.info.key === '0') {
        html += `<section class="chapter overview" id="${id}" data-code="导"><header class="book-head"><p class="book-kicker">CA Bar · MBE</p><h1>${esc(subject.name)}<span class="en" lang="en">${esc(subject.en)}</span></h1></header></section>`;
        toc.push({ id, code: '导', title: '科目导读', en: 'Overview', sections: [] });
      } else {
        html += `<section class="chapter pending" id="${id}" data-code="${esc(c.info.code)}"><header class="ch-head"><span class="ch-code">${esc(c.info.code)}</span><h1>${esc(c.info.title)}<span class="en" lang="en">${esc(c.info.en)}</span></h1></header><p class="pending-note">本章正在改写，稍后更新。</p></section>`;
        toc.push({ id, code: c.info.code, title: c.info.title, en: c.info.en, sections: [], pending: true });
      }
      continue;
    }
    html += resolve(c.info.kind === 'appendix' ? shortRefs(c.rendered.html) : c.rendered.html, subject, `${subject.key} 第 ${c.info.code} 章`);
    toc.push(c.rendered.toc);
    search.push(...c.rendered.search);
    for (const [k, v] of Object.entries(c.stats)) totals[k] = (totals[k] || 0) + v;
  }
  // The subject ends with its English–Chinese glossary (content/glossary/<subject>.tsv).
  const glossaryPath = join(CONTENT, 'glossary', `${subject.key}.tsv`);
  let terms = 0, termsLinked = 0;
  if (existsSync(glossaryPath)) {
    const rows = readFileSync(glossaryPath, 'utf8').split('\n').filter((l) => l.trim() && !l.startsWith('#'))
      .map((l) => l.split('\t').map((x) => x.trim())).filter((c) => c.length >= 2 && c[0] && c[1]).map(([en, zh]) => ({ en, zh }));
    rows.sort((a, b) => a.en.localeCompare(b.en, 'en', { sensitivity: 'base' }));
    if (rows.length) {
      const g = renderGlossary(subject, rows, search);
      html += g.html;
      toc.push(g.toc);
      search.push(...g.search);
      terms = rows.length;
      termsLinked = g.linked;
      if (args.includes('--terms')) console.log(`${subject.key} 术语表里在正文中找不到英文的术语（${g.unlinked.length} 条）：\n  ${g.unlinked.join('；')}`);
    }
  }
  // Old anchors and the practice app's per-question links keep working.
  const alias = {};
  const legacyToNew = new Map();
  for (const c of chapters) {
    const chId = c.info.key === '0' ? `${subject.key}-overview` : chapterId(subject.key, c.info.key);
    if (c.info.legacy) legacyToNew.set(c.info.legacy, chId);
    for (const s of c.info.sections) if (s.legacy) legacyToNew.set(s.legacy, sectionId(subject.key, s.code));
  }
  for (const [old, id] of legacyToNew) alias[old] = id;
  for (const [qid, old] of Object.entries(drills[subject.key] || {})) {
    if (legacyToNew.has(old)) alias[`${subject.key}-drill-${qid}`] = legacyToNew.get(old);
  }
  const meta = { key: subject.key, name: subject.name, en: subject.en, short: subject.short, toc, alias };
  const body = `<!-- 由 tools/build.mjs 生成。请修改 content/${subject.key}/ 下的源文件后重新构建，不要直接改这个文件。 -->\n` +
    `<script type="application/json" id="bookMeta">${JSON.stringify(meta).replace(/</g, '\\u003c')}</script>\n` +
    `<article id="bookContent" data-subject="${subject.key}">\n${html}\n</article>\n`;
  // Search records are grouped by the section they belong to: [{ i: id, p: path, b: [[kind, text], …] }].
  const grouped = [];
  for (const r of search) {
    const last = grouped[grouped.length - 1];
    if (last && last.i === r.i) last.b.push([r.k, r.t]); else grouped.push({ i: r.i, p: r.p, b: [[r.k, r.t]] });
  }
  const searchJson = JSON.stringify(grouped);
  const hash = createHash('sha256').update(body).update(searchJson).digest('hex').slice(0, 12);
  if (!only.length || only.includes(subject.key)) {
    writeFileSync(join(ROOT, 'subjects', `${subject.key}.html`), body);
    writeFileSync(join(ROOT, 'search', `${subject.key}.json`), searchJson);
  }
  manifest.subjects.push({
    key: subject.key, name: subject.name, en: subject.en, short: subject.short, v: hash,
    chapters: chapters.filter((c) => c.info.key !== '0' && c.info.kind !== 'appendix').length, done: done.filter((c) => c.info.key !== '0' && c.info.kind !== 'appendix').length,
    sections: totals.sections || 0, figures: totals.diagrams || 0, tables: totals.tables || 0, examples: totals.examples || 0, chars: totals.chars || 0,
    // English sentences that are in the pages: those outside the rule boxes count only when they are rendered.
    english: (totals.enRules || 0) + (EN_OUTSIDE_RULES ? totals.enLines || 0 : 0), terms, termsLinked,
    // The appendix of time limits and numbers, when the subject has one; the cover links to it.
    ...(done.some((c) => c.info.kind === 'appendix') ? { appendix: chapterId(subject.key, done.find((c) => c.info.kind === 'appendix').info.key) } : {}),
  });
}
writeFileSync(join(ROOT, 'book.json'), JSON.stringify(manifest, null, 1) + '\n');

// index.html refers to the stylesheet and script by content hash, so a changed file is never served stale.
const indexPath = join(ROOT, 'index.html');
if (existsSync(indexPath)) {
  const page = readFileSync(indexPath, 'utf8');
  const stamped = page.replace(/(reader\.(css|js))\?v=[\w-]*/g, (_, file) =>
    `${file}?v=${createHash('sha256').update(readFileSync(join(ROOT, file))).digest('hex').slice(0, 10)}`);
  if (stamped !== page) writeFileSync(indexPath, stamped);
}

if (problems.length) console.log(problems.join('\n'));
console.log('\n科目        章(完成/总)   节    图    表    例     字数  英文句  术语(正文有英文/总数)');
for (const s of manifest.subjects) {
  console.log(`${s.key.padEnd(10)}  ${String(s.done).padStart(3)}/${String(s.chapters).padEnd(3)}     ${String(s.sections).padStart(4)}  ${String(s.figures).padStart(4)}  ${String(s.tables).padStart(4)}  ${String(s.examples).padStart(4)}  ${String(s.chars).padStart(7)}  ${String(s.english).padStart(6)}  ${String(s.termsLinked).padStart(4)}/${s.terms}`);
}
if (failed) { console.error('\n构建有错误，见上。'); process.exit(1); }
console.log('\n构建完成。');
