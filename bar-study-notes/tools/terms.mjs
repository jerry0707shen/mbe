#!/usr/bin/env node
// Term consistency: the same English term should carry the same Chinese translation everywhere.
//
//   node tools/terms.mjs                 every subject, then terms translated differently in different subjects
//   node tools/terms.mjs torts           one subject
//   node tools/terms.mjs torts --json f  also write the findings to a JSON file (one list per source file)
//
// It reads every “中文（English）” gloss in the source files and compares the Chinese in front of the
// bracket with the subject's glossary (content/glossary/<subject>.tsv). Two lists come out:
//   1. glossary terms glossed with other Chinese somewhere;
//   2. terms that are not in the glossary and are glossed in more than one way.
// A finding is a place to look at, not necessarily a mistake: a word can properly be translated
// differently in another sense (assault as a tort and as a crime).
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CONTENT = join(ROOT, 'content');
const args = process.argv.slice(2);
const jsonOut = args.includes('--json') ? args[args.indexOf('--json') + 1] : null;
const only = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--json');
const skeleton = JSON.parse(readFileSync(join(CONTENT, 'skeleton.json'), 'utf8'));
const subjects = skeleton.subjects.map((s) => s.key).filter((k) => !only.length || only.includes(k));

const CJK = /[\u3400-\u9fff]/;
const norm = (en) => en.toLowerCase().replace(/[’]/g, "'").replace(/\s+/g, ' ').trim();
const singular = (en) => en.replace(/ies$/, 'y').replace(/(ch|sh|ss|x)es$/, '$1').replace(/([^s])s$/, '$1');

function loadGlossary(subject) {
  const map = new Map();
  const senses = [];
  const p = join(CONTENT, 'glossary', `${subject}.tsv`);
  if (!existsSync(p)) return map;
  for (const line of readFileSync(p, 'utf8').split('\n')) {
    if (!line.trim() || line.startsWith('#')) continue;
    const [en, zh] = line.split('\t');
    if (!en || !zh) continue;
    // "甲；乙" or "甲 / 乙" in the glossary are alternatives that are all accepted.
    const alts = zh.split(/[；;\/]|（/)[0] ? zh.split(/[；;\/]/).map((z) => z.replace(/（.*?）/g, '').trim()).filter(Boolean) : [];
    map.set(norm(en), { en: en.trim(), zh: alts });
    // "Merger (Easements)" and "Merger (Mortgages)" are senses of one English word. The text glosses it
    // as plain "merger", so the bare word is accepted with the translation of any of its senses.
    const bare = en.replace(/\s*\([^)]*\)\s*$/, '').trim();
    if (bare && bare !== en.trim()) senses.push([bare, alts]);
  }
  for (const [bare, alts] of senses) {
    const key = norm(bare);
    const have = map.get(key);
    if (have) have.zh = [...new Set([...have.zh, ...alts])];
    else map.set(key, { en: bare, zh: [...alts] });
  }
  return map;
}

// Every “中文（English）” in one file: the English, the Chinese run right before the bracket, the line.
function glosses(path) {
  const out = [];
  const lines = readFileSync(path, 'utf8').split('\n');
  lines.forEach((line, k) => {
    for (const m of line.matchAll(/[（(]([A-Za-z][A-Za-z '’\-\/]{1,58}[A-Za-z])[）)]/g)) {
      const en = m[1];
      if (/ v\. |^(FRE|FRCP|UCC|CCP|CEC|Rule|Cal|Fed|Restatement|U\.S\.|See|see|cf|e\.g|i\.e)\b/.test(en)) continue;
      // Marks that may stand between the Chinese and the bracket: bold, a marked number, a citation, a run-in head.
      let before = line.slice(0, m.index).replace(/(\*\*|==|__|`|\*)+$/, '');
      let run = '';
      for (let i = before.length - 1; i >= 0 && run.length < 14; i--) {
        const ch = before[i];
        if (CJK.test(ch) || (ch === '·' && run)) run = ch + run; else break;
      }
      if (run.length < 1) continue;
      out.push({ en, key: norm(en), run, line: k + 1, text: line.trim().slice(0, 160) });
    }
  });
  return out;
}

const report = {};
const bookTerms = new Map(); // key → Map(subject → zh)
let total = 0;
for (const subject of subjects) {
  const glossary = loadGlossary(subject);
  for (const [key, g] of glossary) {
    if (!bookTerms.has(key)) bookTerms.set(key, new Map());
    bookTerms.get(key).set(subject, g.zh.join('；'));
  }
  const dir = join(CONTENT, subject);
  const files = readdirSync(dir).filter((f) => /^[A-Z0-9]+-\d+\.md$/.test(f)).sort();
  const inGlossary = new Map(), free = new Map();
  for (const f of files) {
    for (const g of glosses(join(dir, f))) {
      const entry = glossary.get(g.key) || glossary.get(singular(g.key));
      const rec = { file: f.replace(/\.md$/, ''), line: g.line, en: g.en, zh: g.run, text: g.text };
      if (entry) {
        // Consistent when the Chinese before the bracket ends with an accepted translation
        // (or is the tail of one, when the run was cut short by a non-Chinese character).
        const ok = entry.zh.some((z) => g.run.endsWith(z) || (g.run.length >= 2 && z.endsWith(g.run)));
        if (!ok) {
          if (!inGlossary.has(g.key)) inGlossary.set(g.key, { en: entry.en, expect: entry.zh.join('；'), at: [] });
          inGlossary.get(g.key).at.push(rec);
        }
      } else {
        if (!free.has(g.key)) free.set(g.key, []);
        free.get(g.key).push(rec);
      }
    }
  }
  // Not in the glossary: inconsistent when the runs share no common ending of two characters.
  const loose = [];
  for (const [key, recs] of free) {
    if (recs.length < 2) continue;
    let suffix = recs[0].zh;
    for (const r of recs) {
      let n = 0;
      while (n < suffix.length && n < r.zh.length && suffix[suffix.length - 1 - n] === r.zh[r.zh.length - 1 - n]) n++;
      suffix = suffix.slice(suffix.length - n);
    }
    if (suffix.length >= 2) continue;
    loose.push({ en: recs[0].en, at: recs });
  }
  report[subject] = { glossary: [...inGlossary.values()], loose };
  const n1 = [...inGlossary.values()].reduce((a, v) => a + v.at.length, 0);
  total += n1;
  console.log(`\n== ${subject}：与术语表不一致 ${inGlossary.size} 个术语、${n1} 处；术语表以外译法不一的 ${loose.length} 个术语`);
  for (const v of [...inGlossary.values()].sort((a, b) => b.at.length - a.at.length)) {
    const variants = new Map();
    for (const r of v.at) { const tail = r.zh.slice(-Math.max(2, Math.min(r.zh.length, v.expect.split('；')[0].length + 1))); variants.set(tail, (variants.get(tail) || []).concat(`${r.file}:${r.line}`)); }
    console.log(`  ${v.en} → 术语表：${v.expect}`);
    for (const [zh, at] of variants) console.log(`      “…${zh}” ${at.length} 处：${at.slice(0, 6).join(' ')}${at.length > 6 ? ' …' : ''}`);
  }
  if (loose.length) console.log('  —— 术语表以外 ——');
  for (const v of loose.sort((a, b) => b.at.length - a.at.length)) {
    const variants = new Map();
    for (const r of v.at) { const tail = r.zh.slice(-6); variants.set(tail, (variants.get(tail) || []).concat(`${r.file}:${r.line}`)); }
    console.log(`  ${v.en}：` + [...variants].map(([zh, at]) => `“…${zh}”×${at.length}（${at.slice(0, 3).join(' ')}）`).join('  '));
  }
}

if (subjects.length > 1) {
  const cross = [];
  for (const [key, m] of bookTerms) {
    if (m.size < 2) continue;
    const sets = [...m.values()].map((z) => z.split('；'));
    // Different when two subjects share no accepted translation.
    let differ = false;
    for (let i = 0; i < sets.length && !differ; i++) for (let j = i + 1; j < sets.length; j++) if (!sets[i].some((z) => sets[j].includes(z))) { differ = true; break; }
    if (differ) cross.push(`  ${key}：` + [...m].map(([s, z]) => `${s} ${z}`).join(' ｜ '));
  }
  console.log(`\n== 各科术语表之间译法不同的术语 ${cross.length} 个`);
  console.log(cross.sort().join('\n'));
  report._cross = cross;
}
if (jsonOut) {
  const byFile = {};
  for (const [subject, r] of Object.entries(report)) {
    if (subject.startsWith('_')) continue;
    for (const v of r.glossary) for (const a of v.at) ((byFile[subject] ||= {})[a.file] ||= []).push({ line: a.line, en: v.en, found: a.zh, glossary: v.expect, text: a.text });
    for (const v of r.loose) for (const a of v.at) ((byFile[subject] ||= {})[a.file] ||= []).push({ line: a.line, en: v.en, found: a.zh, glossary: null, variants: [...new Set(v.at.map((x) => x.zh.slice(-6)))], text: a.text });
  }
  writeFileSync(jsonOut, JSON.stringify({ byFile, cross: report._cross || [] }, null, 1));
}
console.log(`\n与术语表不一致共 ${total} 处。`);
