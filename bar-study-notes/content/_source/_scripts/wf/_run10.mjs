// Dry run of design-apply.js with canned answers.  node wf/_run10.mjs <script with /*ARGS*/ filled> [lost]
import fs from 'node:fs';
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
let src = fs.readFileSync(process.argv[2], 'utf8').replace(/^export const meta/, 'const meta');
if (src.includes('/*ARGS*/{}')) src = src.replace('/*ARGS*/{}', JSON.stringify({ id: 'b', name: '栏标式', spec: '（方向）', notes: '选 B，表格用三线表', site: '/tmp/site/bar-study-notes', base: 'http://127.0.0.1:8770/bar-study-notes/', out: '/tmp/out', refShots: '/tmp/ref/bf', oldDesk: 18000, oldPhone: 30000, refDesk: 13000, refPhone: 21000, leadUnits: 'torts F-1 等' }));
const lose = process.argv[3] === 'lost';
const needs = +(process.argv[4] || 0);
let vround = 0;
const calls = [];
const agent = async (prompt, opts) => { calls.push({ label: opts.label, phase: opts.phase, prompt });
  const l = opts.label;
  if (l.startsWith('integrate')) return { ok: true, summary: 's', files: ['reader.css'], decisions: ['d'], deskHeight: 13010, phoneHeight: 21100, tests: 'pass', figures: '0', rebuilt: false, knownIssues: [] };
  if (l.startsWith('review')) { if (lose && l.includes('phone')) return null; return { looked: 'x', findings: l.includes('code') ? [] : [{ severity: 'high', where: 'w', problem: 'p', fix: 'f' }, { severity: 'low', where: 'w2', problem: 'p2', fix: 'f2' }], good: ['g'] }; }
  if (l.startsWith('fix')) return { ok: true, fixed: ['a'], declined: [{ issue: 'i', reason: 'r' }] };
  if (l.startsWith('verify')) { const r = +l.slice(-1); if (lose && l.includes('checks')) return null; return r <= needs && l.includes('pages') ? { verdict: 'problems', unresolved: [{ where: 'w', problem: 'still', fix: 'f' }] } : { verdict: 'ok', unresolved: [] }; }
  throw new Error('unexpected label ' + l);
};
const parallel = async (ts) => Promise.all(ts.map((t) => t().catch((e) => { console.log('ERR', e.message); return null; })));
const pipeline = async (items, ...stages) => Promise.all(items.map(async (it, k) => { let v = it; try { for (const st of stages) v = await st(v, it, k); return v; } catch (e) { console.log('ERR', e.stack); return null; } }));
const fn = new AsyncFunction('agent', 'parallel', 'pipeline', 'phase', 'log', 'args', src);
const out = await fn(agent, parallel, pipeline, () => {}, console.log, undefined);
console.log(JSON.stringify(out).slice(0, 900));
console.log(calls.length, 'calls:', calls.map((c) => c.label).join(' | '));
fs.writeFileSync('/tmp/claude-0/s/947319725202/scratchpad/wf/_apply_prompts.txt', calls.map((c) => `##### ${c.label}\n${c.prompt}`).join('\n\n'));
