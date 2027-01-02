#!/usr/bin/env node
// Check one or more chapter source files without building the book.
//   node tools/check.mjs content/torts/A-1.md [--codes A.1,A.2,A.3] [--english | --en2]
// --english also checks that the file carries enough English (content/ENGLISH.md).
// --en2 checks the later rule instead: English sentences stay in the rule boxes only. It wins over --english.
// Exit code 1 when a file has errors.

import { checkFile, loadSkeleton, fmt } from './lib/book.mjs';

const args = process.argv.slice(2);
const files = [];
let codes = null, english = false, en2 = false;
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--codes') codes = args[++i].split(',').map((s) => s.trim()).filter(Boolean);
  else if (args[i] === '--english') english = true;
  else if (args[i] === '--en2') en2 = true;
  else files.push(args[i]);
}
if (!files.length) {
  console.error('用法：node tools/check.mjs <文件.md> [--codes A.1,A.2] [--english | --en2]');
  process.exit(2);
}
const skeleton = loadSkeleton();
let failed = false;
for (const file of files) {
  let r;
  try { r = checkFile(file, skeleton, codes, { english, en2 }); }
  catch (e) { console.error(`${file}: ${e.message}`); failed = true; continue; }
  const s = r.stats;
  console.log(`${file}`);
  console.log(`  ${s.chars} 字 · ${s.sections} 节 ${s.subs} 小节 · 图 ${s.diagrams}（${Object.entries(s.kinds).map(([k, v]) => `${k}×${v}`).join(' ') || '无'}）· 表 ${s.tables} · 例 ${s.examples} · 易错点 ${s.traps} · 加州 ${s.ca} · 加粗 ${(s.boldRatio * 100).toFixed(0)}%`);
  // Under --en2 an English sentence outside the rule boxes is an error; the count is shown when there are any.
  const outside = en2 ? (s.enLines ? ` · 框外英文 ${s.enLines} 句` : '') : ` · 正文和提示框 ${s.enLines} 句`;
  console.log(`  英文：规则框 ${s.enRules} 句${outside}（小标题 ${s.topics} 个）· 英文字母占 ${(s.enShare * 100).toFixed(0)}%`);
  if (r.errors.length) { failed = true; console.log(`错误 ${r.errors.length} 处（必须改正）：\n${fmt(r.errors)}`); }
  if (r.warnings.length) console.log(`提示 ${r.warnings.length} 处（酌情处理）：\n${fmt(r.warnings)}`);
  if (!r.errors.length) console.log('  通过');
}
process.exit(failed ? 1 : 0);
