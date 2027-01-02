// node content/_source/_scripts/digest.mjs <subject> — a compact map of what
// the rewritten chapters of a subject contain (headings, rules, box titles,
// figure and table captions), written to content/_source/<subject>/digest.txt
// for the completeness and consistency reviewers.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, basename } from 'node:path';
import { parseFile, plain } from '../../../tools/lib/parse.mjs';
import { CONTENT, subjectFiles } from '../../../tools/lib/book.mjs';

const subject = process.argv[2];
const out = [];
const order = (f) => {
  const m = basename(f).match(/^(.+)-(\d+)\.md$/);
  const key = m[1];
  const rank = key === '0' ? 0 : /^P\d/.test(key) ? 1 : 2;
  return [rank, key, +m[2]];
};
const files = subjectFiles(subject).sort((a, b) => {
  const x = order(a), y = order(b);
  return x[0] - y[0] || (x[1] < y[1] ? -1 : x[1] > y[1] ? 1 : 0) || x[2] - y[2];
});
for (const f of files) {
  const parsed = parseFile(readFileSync(f, 'utf8'), f);
  out.push(`\n===== ${basename(f)} =====`);
  for (const b of parsed.blocks) {
    if (b.t === 'h') {
      const pad = ['', '', '', '  ', '    '][b.level] || '';
      out.push(`${pad}${'#'.repeat(b.level)} ${b.code ? b.code + ' ' : ''}${plain(b.title)}${b.en ? ' | ' + b.en : ''}`);
    } else if (b.t === 'box') {
      const text = b.blocks.filter((x) => x.t === 'p' || x.t === 'quote').map((x) => plain(x.src)).join(' / ');
      if (b.kind === 'rule') out.push(`      规则：${text}`);
      else if (b.kind === 'intro') out.push(`      导语：${text}`);
      else out.push(`      [${{ example: '例', trap: '易错点', ca: '加州', note: '补充' }[b.kind] || b.kind}] ${b.title}${b.kind === 'ca' || b.kind === 'trap' ? '：' + text.slice(0, 150) : ''}`);
    } else if (b.t === 'diagram') {
      out.push(`      [图 ${b.spec.type}] ${plain(b.spec.title || '')}`);
    } else if (b.t === 'table') {
      out.push(`      [表] ${plain(b.caption || '')}（${b.rows.length} 行：${b.rows.map((r) => plain(r[0] || '')).join('、').slice(0, 120)}）`);
    }
  }
}
const dest = join(CONTENT, '_source', subject, 'digest.txt');
writeFileSync(dest, out.join('\n') + '\n');
console.log(`${dest}: ${files.length} 个文件，${out.length} 行`);
