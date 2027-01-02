// node content/_source/_scripts/syncoutline.mjs <subject> [--write]
// Bring the lists of sections that live outside the chapter files into line with the chapter files:
//   content/skeleton.json        chapters[].sections  (code, title, en, lvl, freq; `legacy` is kept)
//   content/outline/<subject>.txt
//   content/_source/units.json   codes of each unit file
// Without --write it only reports the differences.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';
import { parseFile, plain } from '../../../tools/lib/parse.mjs';
import { CONTENT, subjectFiles } from '../../../tools/lib/book.mjs';

const subject = process.argv[2];
const write = process.argv.includes('--write');
if (!subject) { console.error('用法：node content/_source/_scripts/syncoutline.mjs <科目> [--write]'); process.exit(2); }

const skPath = join(CONTENT, 'skeleton.json');
const skeleton = JSON.parse(readFileSync(skPath, 'utf8'));
const subj = skeleton.subjects.find((s) => s.key === subject);
if (!subj) { console.error(`skeleton.json 里没有科目 ${subject}`); process.exit(2); }

// headings of every file, by chapter key, in part order
const byChapter = new Map();
const byFile = new Map();
const files = subjectFiles(subject).sort((a, b) => {
  const x = basename(a).match(/^(.+)-(\d+)\.md$/), y = basename(b).match(/^(.+)-(\d+)\.md$/);
  return x[1] < y[1] ? -1 : x[1] > y[1] ? 1 : +x[2] - +y[2];
});
for (const f of files) {
  const parsed = parseFile(readFileSync(f, 'utf8'), f);
  const key = parsed.meta.chapter;
  const heads = parsed.blocks.filter((b) => b.t === 'h' && (b.level === 2 || b.level === 3) && b.code)
    .map((b) => ({ code: b.code, title: plain(b.title), en: b.en || '', lvl: b.level, freq: b.attrs?.freq || '' }));
  if (!byChapter.has(key)) byChapter.set(key, []);
  byChapter.get(key).push(...heads);
  byFile.set(basename(f, '.md'), heads.map((h) => h.code));
}

const report = [];
for (const ch of subj.chapters) {
  const now = byChapter.get(ch.key);
  if (!now) continue;                         // no source file (an optional appendix)
  const old = new Map((ch.sections || []).map((s) => [s.code, s]));
  const seen = new Set();
  const next = now.map((h) => {
    seen.add(h.code);
    const o = old.get(h.code);
    if (!o) report.push(`+ ${h.code} ${h.title} | ${h.en}`);
    else if (o.title !== h.title || (o.en || '') !== h.en) report.push(`~ ${h.code} ${o.title} | ${o.en || ''}  →  ${h.title} | ${h.en}`);
    return { code: h.code, title: h.title, en: h.en, lvl: h.lvl, legacy: o?.legacy || '', freq: h.freq || o?.freq || '' };
  });
  for (const [code, o] of old) if (!seen.has(code)) report.push(`- ${code} ${o.title}（正文里已经没有这个编号）`);
  if (ch.sections || next.length) ch.sections = next;
}

const lines = [`# ${subj.name} | ${subj.en}（subject: ${subj.key}）`, ''];
for (const ch of subj.chapters) {
  if (!byChapter.has(ch.key)) continue;
  lines.push(`${ch.code} ${ch.title} | ${ch.en}（chapter: ${ch.key}）`);
  for (const s of ch.sections || []) lines.push(`${s.lvl === 3 ? '    ' : '  '}${s.code} ${s.title} | ${s.en}`);
}

const unitsPath = join(CONTENT, '_source', 'units.json');
let unitChanges = 0, units = null;
if (existsSync(unitsPath)) {
  units = JSON.parse(readFileSync(unitsPath, 'utf8'));
  for (const u of units) {
    if (u.subject !== subject || !byFile.has(u.name)) continue;
    const codes = byFile.get(u.name);
    const missing = (u.codes || []).filter((c) => !codes.includes(c));
    if (missing.length) report.push(`! ${u.name}: 单元原有的编号在文件里找不到：${missing.join('、')}`);
    if (JSON.stringify(u.codes || []) !== JSON.stringify(codes)) { unitChanges++; u.codes = codes; }
  }
}

console.log(report.length ? report.join('\n') : '章节编号和标题与正文一致');
console.log(`${subject}: ${files.length} 个文件，${[...byChapter.values()].reduce((n, a) => n + a.length, 0)} 个节和小节；${report.length} 处不同；${unitChanges} 个单元的编号表有变化`);
if (write) {
  writeFileSync(skPath, JSON.stringify(skeleton, null, 1) + '\n');
  writeFileSync(join(CONTENT, 'outline', `${subject}.txt`), lines.join('\n') + '\n');
  if (units) writeFileSync(unitsPath, JSON.stringify(units, null, 1) + '\n');
  console.log('已写入 skeleton.json、outline 和 units.json');
}
