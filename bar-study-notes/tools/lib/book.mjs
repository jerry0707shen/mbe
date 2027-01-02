// Shared loading and checking for build.mjs and check.mjs.

import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFile } from './parse.mjs';
import { lintFile } from './lint.mjs';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const CONTENT = join(ROOT, 'content');

export const loadSkeleton = () => JSON.parse(readFileSync(join(CONTENT, 'skeleton.json'), 'utf8'));

// Chapter display code from the skeleton ("P1" is shown as "序").
export function chapterInfo(skeleton, subject, key) {
  const s = skeleton.subjects.find((x) => x.key === subject);
  return s?.chapters.find((c) => c.key === key) || null;
}

export function checkFile(path, skeleton, expectCodes = null, opts = {}) {
  const src = readFileSync(path, 'utf8');
  const parsed = parseFile(src, path);
  const info = chapterInfo(skeleton, parsed.meta.subject, parsed.meta.chapter);
  if (parsed.meta.subject && !skeleton.subjects.some((x) => x.key === parsed.meta.subject)) {
    parsed.errors.push({ file: path, line: 1, msg: `未知的 subject：“${parsed.meta.subject}”` });
  } else if (parsed.meta.chapter && !info) {
    parsed.errors.push({ file: path, line: 1, msg: `skeleton.json 里没有 chapter “${parsed.meta.chapter}”` });
  }
  const result = lintFile(parsed, { display: info?.code, english: !!opts.english, en2: !!opts.en2, appendix: info?.kind === 'appendix' });
  const codes = parsed.blocks.filter((b) => b.t === 'h' && (b.level === 2 || b.level === 3)).map((b) => b.code);
  const seen = new Set();
  for (const c of codes) {
    if (seen.has(c)) result.errors.push({ file: path, line: 1, msg: `编号重复：${c}` });
    seen.add(c);
  }
  if (expectCodes) {
    for (const c of expectCodes) if (!seen.has(c)) result.errors.push({ file: path, line: 1, msg: `缺少原有的节：${c}（每个原有编号都必须保留）` });
    const extra = codes.filter((c) => !expectCodes.includes(c));
    if (extra.length) result.warnings.push({ file: path, line: 1, msg: `新增了原大纲没有的编号：${extra.join('、')}（确认不与本章其他文件冲突）` });
  }
  return { parsed, codes, ...result };
}

export function subjectFiles(subject) {
  const dir = join(CONTENT, subject);
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((f) => f.endsWith('.md')).sort().map((f) => join(dir, f));
}

export const fmt = (list) => list.map((e) => `  ${e.file ? e.file.replace(ROOT + '/', '') : ''}:${e.line}  ${e.msg}`).join('\n');
