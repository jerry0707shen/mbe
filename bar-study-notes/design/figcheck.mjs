#!/usr/bin/env node
// Measure every figure and table of the book under one stylesheet, and compare two such measurements.
// A change of design must not make any figure worse (clipped or overlapping text, sideways scrolling,
// boxes squeezed by a narrower column), and this is how that is checked on all of them, not on a sample.
//
//   node design/figcheck.mjs run --root <site> --out <dir> [--jobs 6] [subject …]
//       <site> is a copy of bar-study-notes (the repository itself or a sandbox copy); its own tools, content
//       and reader.css are used. Writes <dir>/<subject>/<unit>/index.json and <dir>/summary.json.
//   node design/figcheck.mjs diff <old summary.json> <new summary.json> [--json file]
//       Lists the figures that got worse: new measured problems, a lot taller, or narrower than before.
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { spawn } from 'node:child_process';

const argv = process.argv.slice(2);
const cmd = argv[0];
const opt = (name, fallback = null) => (argv.includes(name) ? argv[argv.indexOf(name) + 1] : fallback);
const ALL = ['civpro', 'conlaw', 'contracts', 'criminal', 'evidence', 'property', 'torts'];

if (cmd === 'run') {
  const root = resolve(opt('--root', '.'));
  const out = resolve(opt('--out'));
  const jobs = +opt('--jobs', 6);
  const valued = new Set(['--root', '--out', '--jobs']);
  const wanted = argv.slice(1).filter((a, k) => !a.startsWith('--') && !valued.has(argv[k]));
  const subjects = wanted.length ? wanted : ALL;
  const units = [];
  for (const s of subjects) {
    const dir = join(root, 'content', s);
    if (!existsSync(dir)) continue;
    for (const f of readdirSync(dir).sort()) if (f.endsWith('.md')) units.push([s, f.slice(0, -3)]);
  }
  mkdirSync(out, { recursive: true });
  let next = 0, done = 0;
  const failed = [];
  const one = ([s, u]) => new Promise((ok) => {
    const child = spawn('node', [join(root, 'tools', 'figshots.mjs'), s, u, '--no-shots', '--out', join(out, s, u)], { cwd: root, stdio: ['ignore', 'ignore', 'pipe'] });
    let err = '';
    child.stderr.on('data', (d) => { err += d; });
    const timer = setTimeout(() => child.kill('SIGKILL'), 240000);
    child.on('close', (code) => {
      clearTimeout(timer);
      if (code !== 0 || !existsSync(join(out, s, u, 'index.json'))) failed.push(`${s}/${u}` + (err ? ': ' + err.trim().split('\n').pop().slice(0, 160) : ''));
      done++;
      if (done % 20 === 0) console.log(`${done}/${units.length}`);
      ok();
    });
  });
  const worker = async () => { while (next < units.length) await one(units[next++]); };
  await Promise.all(Array.from({ length: jobs }, worker));
  // A unit that failed is tried once more, alone: a busy machine makes a browser start time out now and then.
  const again = failed.splice(0);
  for (const f of again) await one(f.split(':')[0].split('/'));
  const figures = {};
  let flagged = 0;
  const kinds = {};
  for (const [s, u] of units) {
    const file = join(out, s, u, 'index.json');
    if (!existsSync(file)) continue;
    const data = JSON.parse(readFileSync(file, 'utf8'));
    for (const f of data.figures) {
      const key = `${s}/${u}#${f.n}`;
      figures[key] = { kind: f.kind, code: f.code, caption: f.caption, desk: f.desk || null, phone: f.phone || null };
      const flags = [...(f.desk?.flags || []), ...(f.phone?.flags || [])];
      if (flags.length) flagged++;
      for (const x of flags) { const type = x.replace(/[\d.]+/g, 'N').replace(/（如.*$/, '').replace(/（约.*$/, '').replace(/（最小.*$/, '').replace(/（N ?px）/, '').slice(0, 24); kinds[type] = (kinds[type] || 0) + 1; }
    }
  }
  writeFileSync(join(out, 'summary.json'), JSON.stringify({ root, units: units.length, failed, figures }, null, 1) + '\n');
  console.log(`${units.length} 个文件，${Object.keys(figures).length} 张图表，${flagged} 张有量得出来的问题；没有量成的文件 ${failed.length} 个${failed.length ? '：' + failed.join('；') : ''}`);
  for (const [k, n] of Object.entries(kinds).sort((a, b) => b[1] - a[1])) console.log(`  ${n} × ${k}`);
  console.log(join(out, 'summary.json'));
} else if (cmd === 'diff') {
  const a = JSON.parse(readFileSync(argv[1], 'utf8')).figures;
  const b = JSON.parse(readFileSync(argv[2], 'utf8')).figures;
  const norm = (x) => x.replace(/[\d.]+/g, 'N').replace(/（如.*$/, '').replace(/（约.*$/, '');
  const count = (x) => +(x.match(/^(\d+)/)?.[1] || x.match(/([\d.]+)px/)?.[1] || 1);
  const worse = [], better = [], taller = [], narrower = [], missing = [];
  for (const [key, old] of Object.entries(a)) {
    const now = b[key];
    if (!now) { missing.push(key); continue; }
    for (const prof of ['desk', 'phone']) {
      const o = old[prof], n = now[prof];
      if (!o || !n) continue;
      const oldTypes = new Map(o.flags.map((x) => [norm(x), x]));
      const newTypes = new Map(n.flags.map((x) => [norm(x), x]));
      for (const [type, text] of newTypes) {
        if (!oldTypes.has(type)) worse.push({ key, prof, kind: now.kind, caption: now.caption, problem: text, was: '没有这个问题' });
        else if (count(text) > count(oldTypes.get(type)) * 1.25 + 1) worse.push({ key, prof, kind: now.kind, caption: now.caption, problem: text, was: oldTypes.get(type) });
      }
      for (const [type, text] of oldTypes) if (!newTypes.has(type)) better.push({ key, prof, was: text });
      if (n.h > o.h * 1.25 && n.h - o.h > 120) taller.push({ key, prof, kind: now.kind, caption: now.caption, was: `${o.w}×${o.h}`, now: `${n.w}×${n.h}` });
      if (n.w < o.w * 0.9) narrower.push({ key, prof, kind: now.kind, caption: now.caption, was: `${o.w}×${o.h}`, now: `${n.w}×${n.h}` });
    }
  }
  const added = Object.keys(b).filter((k) => !a[k]);
  console.log(`比较 ${Object.keys(a).length} 张 → ${Object.keys(b).length} 张：变差 ${worse.length} 处，变好 ${better.length} 处，明显变高 ${taller.length} 处，变窄一成以上 ${narrower.length} 处，新版里没有的 ${missing.length} 张，新增 ${added.length} 张`);
  const show = (title, rows, fmt) => { if (rows.length) { console.log(`\n${title}`); for (const r of rows.slice(0, 80)) console.log('  ' + fmt(r)); if (rows.length > 80) console.log(`  … 共 ${rows.length} 处`); } };
  show('变差：', worse, (r) => `${r.key} [${r.kind}] ${r.prof}：${r.problem}（原来：${r.was}）—— ${r.caption}`);
  show('明显变高：', taller, (r) => `${r.key} [${r.kind}] ${r.prof}：${r.was} → ${r.now} —— ${r.caption}`);
  show('变窄：', narrower, (r) => `${r.key} [${r.kind}] ${r.prof}：${r.was} → ${r.now} —— ${r.caption}`);
  if (opt('--json')) writeFileSync(opt('--json'), JSON.stringify({ worse, better, taller, narrower, missing, added }, null, 1) + '\n');
  process.exit(worse.length ? 1 : 0);
} else {
  console.error('用法：\n  node design/figcheck.mjs run --root <站点目录> --out <目录> [--jobs 6] [科目 …]\n  node design/figcheck.mjs diff <旧 summary.json> <新 summary.json> [--json 文件]');
  process.exit(2);
}
