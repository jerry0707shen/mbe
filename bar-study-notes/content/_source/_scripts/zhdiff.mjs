#!/usr/bin/env node
// Compare the Chinese content of a chapter file before and after English was added.
//   node content/_source/_scripts/zhdiff.mjs <before.md> <after.md>
// Every paragraph, list item, table cell, box title, heading and diagram label of the
// "before" file should still be present in the "after" file. Added English, added
// “（english）” glosses and added lines are ignored. Exit code 1 when Chinese text is missing.

import { readFileSync } from 'node:fs';
import { parseFile } from '../../../tools/lib/parse.mjs';

const [before, after] = process.argv.slice(2);
if (!before || !after) { console.error('用法：node zhdiff.mjs <改之前.md> <改之后.md>'); process.exit(2); }

const DIAGRAM_KEYS = new Set(['type', 'kind', 'tone', 'id', 'from', 'to', 'style', 'arrow', 'dir', 'op', 'col', 'row']);

// Chinese characters and digits only; a parenthesis holding nothing but Latin text is a gloss and is dropped.
const norm = (s) => String(s)
  .replace(/`[^`\n]*`/g, (m) => m.replace(/[^0-9]/g, ''))
  .replace(/（[^（）\u3400-\u9fff]*）/g, '')
  .replace(/\([^()\u3400-\u9fff]*\)/g, '')
  .replace(/[^\u3400-\u9fff0-9]/g, '');

function units(path) {
  const parsed = parseFile(readFileSync(path, 'utf8'), path);
  const out = [];
  const push = (kind, line, text) => { if (text && norm(text)) out.push({ kind, line, text: String(text) }); };
  const stats = { 节: 0, 小节: 0, 小标题: 0, 图: 0, 表: 0, 例题: 0, 易错点: 0, 加州: 0, 注: 0, 规则框: 0 };
  const walk = (blocks, where) => {
    for (const b of blocks) {
      if (b.t === 'h') {
        push('标题', b.line, `${b.code || ''} ${b.title}`);
        if (b.level === 2) stats.节++; else if (b.level === 3) stats.小节++; else if (b.level === 4) stats.小标题++;
      } else if (b.t === 'p') push(where ? `${where}里的段落` : '段落', b.line, b.src);
      else if (b.t === 'list') {
        const items = (node) => node.items.forEach((it) => { push(where ? `${where}里的列表项` : '列表项', it.line, it.src); it.children.forEach(items); });
        items(b);
      } else if (b.t === 'table') {
        if (!where) stats.表++;
        push('表格标题', b.line, b.caption);
        b.head.forEach((c) => push('表头', b.line, c));
        b.rows.forEach((r) => r.forEach((c) => push('表格单元格', b.line, c)));
      } else if (b.t === 'diagram') {
        stats.图++;
        const scan = (v) => {
          if (typeof v === 'string') push('图里的文字', b.line, v);
          else if (Array.isArray(v)) v.forEach(scan);
          else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => { if (!DIAGRAM_KEYS.has(k)) scan(x); });
        };
        scan(b.spec);
      } else if (b.t === 'box') {
        const name = { rule: '规则框', example: '例题', trap: '易错点', ca: '加州', note: '注', intro: '章导语' }[b.kind] || b.kind;
        if (stats[name] !== undefined) stats[name]++;
        push(`${name}标题`, b.line, b.title);
        walk(b.blocks, name);
      }
    }
  };
  walk(parsed.blocks, '');
  return { out, stats, cjk: (readFileSync(path, 'utf8').match(/[\u3400-\u9fff]/g) || []).length };
}

const A = units(before), B = units(after);
const whole = B.out.map((u) => norm(u.text)).join('\n');
const sentences = (s) => s.split(/(?<=[。；！？])/).map((x) => x.trim()).filter(Boolean);

const missing = [];
for (const u of A.out) {
  const n = norm(u.text);
  if (whole.includes(n)) continue;
  // Report the sentences of this unit that no longer appear.
  const lost = sentences(u.text).filter((s) => { const k = norm(s); return k.length >= 4 && !whole.includes(k); });
  missing.push({ ...u, lost: lost.length ? lost : [u.text] });
}

console.log(`中文字数：改之前 ${A.cjk}，改之后 ${B.cjk}（${B.cjk >= A.cjk ? '+' : ''}${B.cjk - A.cjk}）`);
const diffStats = Object.keys(A.stats).filter((k) => A.stats[k] !== B.stats[k]).map((k) => `${k} ${A.stats[k]} → ${B.stats[k]}`);
console.log(diffStats.length ? `数量变化：${diffStats.join('，')}` : '节、小节、小标题、图、表、例题和各类提示框的数量都没有变');
if (!missing.length) { console.log('改之前的中文内容全部还在。'); process.exit(0); }
console.log(`\n下面 ${missing.length} 处改之前的中文在改之后的文件里找不到原样的文字（可能被改写、精简或删除），逐条确认：`);
for (const m of missing) {
  console.log(`\n[改之前第 ${m.line} 行 · ${m.kind}]`);
  for (const s of m.lost) console.log(`  - ${s.length > 300 ? s.slice(0, 300) + '…' : s}`);
}
process.exit(1);
