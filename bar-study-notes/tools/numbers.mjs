#!/usr/bin/env node
// List every number marked ==…== in a subject (time limits, amounts, votes, ages), with the section it
// belongs to and the sentence around it. The list is the raw material for the subject's appendix
// “期限与数字对照表” (content/<subject>/T-1.md) and the way to check that the appendix is complete.
//
//   node tools/numbers.mjs civpro              print the list
//   node tools/numbers.mjs civpro --json f     write it as JSON
//   node tools/numbers.mjs civpro --check      compare the appendix with the chapters, both ways: numbers in the
//                                              appendix that the cited sections do not contain, rows without a
//                                              source, and marked time limits the appendix leaves out
//   node tools/numbers.mjs civpro --check --all   the same for every marked number, not only time limits
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const subject = args.find((a) => !a.startsWith('--') && args[args.indexOf(a) - 1] !== '--json');
if (!subject) { console.error('用法：node tools/numbers.mjs <科目> [--json 文件] [--check]'); process.exit(2); }
const dir = join(ROOT, 'content', subject);
const APPENDIX = 'T-1.md';
const files = readdirSync(dir).filter((f) => /^[A-Z0-9]+-\d+\.md$/.test(f) && f !== APPENDIX && f !== '0-1.md')
  .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));

const TIME = /(天|日|小时|分钟|周|星期|个月|月|年|day|week|month|year|hour)/;
const kindOf = (mark) => (TIME.test(mark) && !/美元|\$|%|票|人|名|岁|分之/.test(mark) ? 'time'
  : /岁/.test(mark) ? 'age' : /美元|\$/.test(mark) ? 'amount' : /票|分之|%|多数|一致/.test(mark) ? 'vote' : TIME.test(mark) ? 'time' : 'other');

const items = [];
for (const f of files) {
  const lines = readFileSync(join(dir, f), 'utf8').split('\n');
  let code = '', title = '', box = '', inDiagram = false;
  lines.forEach((line, k) => {
    const h = line.match(/^(#{1,3})\s+(\S+)\s+(.*?)(?:\s*\|.*)?$/);
    if (h) { code = h[2]; title = h[3].replace(/\s*\{.*\}\s*$/, ''); }
    if (/^```diagram/.test(line)) inDiagram = true; else if (/^```\s*$/.test(line)) inDiagram = false;
    const b = line.match(/^:::(rule|example|trap|ca|note|intro)\b/);
    if (b) box = b[1]; else if (/^:::\s*$/.test(line)) box = '';
    for (const m of line.matchAll(/==([^=]+)==/g)) {
      // The sentence around the mark: up to the nearest full stops, at most 150 characters.
      const s = line.lastIndexOf('。', m.index) + 1;
      let e = line.indexOf('。', m.index); if (e < 0) e = line.length;
      let text = line.slice(s, e + 1).replace(/\*\*|==|__/g, '').trim();
      if (text.length > 150) { const at = m.index - s; text = '…' + line.slice(Math.max(s, m.index - 60), Math.min(line.length, m.index + 90)).replace(/\*\*|==|__/g, '') + '…'; void at; }
      items.push({ file: f.replace(/\.md$/, ''), line: k + 1, code, title, where: inDiagram ? 'diagram' : box || 'text', mark: m[1].trim(), kind: kindOf(m[1]), ca: box === 'ca' || /加州|Cal\.|CCP|CEC/.test(line), text });
    }
  });
}

if (args.includes('--json')) writeFileSync(args[args.indexOf('--json') + 1], JSON.stringify(items, null, 1));

// --- the appendix against the chapters, both ways -------------------------------------------------
if (args.includes('--check')) {
  const p = join(dir, APPENDIX);
  if (!existsSync(p)) { console.log(`${subject}：还没有 ${APPENDIX}`); process.exit(1); }
  const norm = (x) => x.replace(/\*\*|==|`/g, '').replace(/[\s,，]/g, '');
  // The text of every chapter, section and sub-section, keyed by its number ("L", "L.4", "L.4(a)").
  const texts = new Map();
  const add = (k, line) => { if (k) texts.set(k, (texts.get(k) || '') + line + '\n'); };
  for (const f of files) {
    const src = readFileSync(join(dir, f), 'utf8');
    const chapter = (src.match(/^chapter:\s*(\S+)/m) || [])[1] || '';
    let shown = '', sec = (src.match(/^continues:\s*(\S+)/m) || [])[1] || '', sub = '';
    for (const line of src.split('\n')) {
      const h = line.match(/^(#{1,3})\s+(\S+)\s/);
      if (h) {
        if (h[1].length === 1) shown = h[2];
        else if (h[1].length === 2) { sec = h[2]; sub = ''; }
        else sub = h[2];
      }
      add(chapter, line); if (shown && shown !== chapter) add(shown, line);
      add(sec, line); add(sub, line);
    }
  }
  for (const [k, v] of texts) texts.set(k, norm(v));
  // The numbers inside a mark, each with its unit: "不少于 7 天" → ["7天"]; a mark without digits is compared whole.
  const UNIT = '(?:个?法院日|个?日历日|个?工作日|个?营业日|天|日|小时|分钟|周|星期|个月|月|年|岁|美元|人|名|票|%|％|英尺|英里|倍|次)';
  const tokens = (mark) => {
    const m = norm(mark).match(new RegExp(`\\$?\\d[\\d.]*(?:万|亿)?${UNIT}?`, 'g')) || [];
    return m.length ? m : [norm(mark)];
  };
  const has = (text, tok) => {
    let at = -1;
    while ((at = text.indexOf(tok, at + 1)) >= 0) if (!/^\d/.test(tok) || !/[\d.]/.test(text[at - 1] || '')) return true;
    return false;
  };
  const hasAll = (text, mark) => !!text && tokens(mark).every((t) => has(text, t));

  // Rows of the appendix: the references and the marked numbers of each table row.
  const rows = [];
  let head = false;
  readFileSync(p, 'utf8').split('\n').forEach((line, k) => {
    if (!/^\|/.test(line)) { head = false; return; }
    if (/^\|\s*:?-{2,}/.test(line)) return;
    if (!head) { head = true; return; }                     // the header row
    const refs = [...line.matchAll(/\[\[([^\]]+)\]\]/g)].map((m) => m[1].trim());
    const marks = [...new Set([...line.matchAll(/==([^=]+)==/g)].map((m) => m[1].trim()))];
    rows.push({ line: k + 1, refs, marks, text: line.replace(/\*\*|==/g, '').replace(/\s*\|\s*/g, ' ｜ ').trim(), norm: norm(line) });
  });
  const own = (ref) => (ref.includes(':') ? (ref.startsWith(subject + ':') ? ref.slice(subject.length + 1) : null) : ref);
  const appendix = norm(readFileSync(p, 'utf8'));

  // (1) Appendix → chapters: every marked number of a row must be found in one of the sections the row cites.
  const noSource = [], unknown = [], notFound = [];
  for (const r of rows) {
    if (!r.refs.length) { if (r.marks.length) noSource.push(r); continue; }
    const cited = r.refs.map(own).filter((x) => x !== null);
    for (const c of cited) if (!texts.has(c)) unknown.push({ r, ref: c });
    if (!cited.length) continue;                            // only other subjects are cited: not checked here
    for (const mark of r.marks) if (!cited.some((c) => hasAll(texts.get(c), mark))) notFound.push({ r, mark });
  }
  // (2) Chapters → appendix: a marked time limit should appear in a row that cites its section (or the section
  // it belongs to); failing that, at least somewhere in the appendix.
  const citing = (code) => rows.filter((r) => r.refs.map(own).some((c) => c && (c === code || code.startsWith(c + '(') || code.startsWith(c + '.') || c.startsWith(code + '('))));
  const absent = new Map(), untied = new Map();
  for (const it of items) {
    if (it.kind !== 'time' && !args.includes('--all')) continue;
    if (!it.code) continue;
    const id = `${it.code}｜${tokens(it.mark).join('+')}`;
    if (citing(it.code).some((r) => hasAll(r.norm, it.mark))) continue;
    if (hasAll(appendix, it.mark)) { if (!untied.has(id)) untied.set(id, it); } else if (!absent.has(id)) absent.set(id, it);
  }
  const what = args.includes('--all') ? '数字' : '期限';
  console.log(`${subject}：附录 ${rows.length} 行；正文标出的${what} ${items.filter((x) => x.kind === 'time' || args.includes('--all')).length} 处`);
  console.log(`\n一、附录里的数字，在它注明的出处里找不到（${notFound.length} 处）——出处写错了，或者两边的数字不一致：`);
  for (const x of notFound) console.log(`  T-1:${x.r.line} ${x.mark}（出处 ${x.r.refs.join('、')}）—— ${x.r.text.slice(0, 110)}`);
  console.log(`\n二、附录里有数字却没有注明出处的行（${noSource.length} 行）：`);
  for (const r of noSource) console.log(`  T-1:${r.line} ${r.text.slice(0, 110)}`);
  console.log(`\n三、附录里引用了不存在的编号（${unknown.length} 处）：`);
  for (const x of unknown) console.log(`  T-1:${x.r.line} [[${x.ref}]]`);
  console.log(`\n四、正文标出的${what}，数字在附录里完全没有出现（${absent.size} 处）——多半是漏收：`);
  for (const it of absent.values()) console.log(`  ${it.file}:${it.line} [${it.code}] ${it.mark} —— ${it.text.slice(0, 100)}`);
  console.log(`\n五、正文标出的${what}，数字在附录里有，但没有哪一行把出处指向这一节（${untied.size} 处）——确认是同一个期限，还是另有一个没有收：`);
  for (const it of untied.values()) console.log(`  ${it.file}:${it.line} [${it.code}] ${it.mark} —— ${it.text.slice(0, 100)}`);
  process.exit(notFound.length || noSource.length || unknown.length ? 1 : 0);
}

const by = {};
for (const it of items) by[it.kind] = (by[it.kind] || 0) + 1;
console.log(`# ${subject}：正文里用 ==…== 标出的数字共 ${items.length} 处（${Object.entries(by).map(([k, v]) => `${k} ${v}`).join('，')}）`);
console.log('# 格式：文件:行 [节编号 节标题] (位置；ca = 加州) 数字 —— 所在的句子\n');
let last = '';
for (const it of items) {
  const head = `${it.code} ${it.title}`;
  if (head !== last) { console.log(`\n## ${head}`); last = head; }
  console.log(`${it.file}:${it.line} (${it.where}${it.ca ? '；ca' : ''}；${it.kind}) ${it.mark} —— ${it.text}`);
}
