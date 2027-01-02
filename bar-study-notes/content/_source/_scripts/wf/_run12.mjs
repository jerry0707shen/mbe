// Dry run of an accept-<subject>-<tag>.js script with canned answers.  node wf/_run12.mjs <script> [lost]
import fs from 'node:fs';
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
const src = fs.readFileSync(process.argv[2], 'utf8').replace(/^export const meta/, 'const meta');
const lose = process.argv[3] === 'lost';
const calls = [];
let n = 0;
const agent = async (prompt, opts) => { calls.push({ label: opts.label, phase: opts.phase, prompt });
  const l = opts.label; n++;
  if (/undefined|\[object Object\]/.test(prompt)) console.log('BAD PROMPT', l);
  const files = [...prompt.matchAll(/content\/[a-z]+\/([A-Z0-9]+-\d+)\.md/g)].map((m) => m[1]);
  if (l.startsWith('student')) { if (lose && n % 5 === 0) return null; return { findings: [{ file: files[0], line: 10, kind: '读不懂', quote: 'q', problem: 'p', fix: 'f', severity: 'high' }, { file: 'content/x/' + files[files.length - 1] + '.md', line: 3, kind: '重复', quote: 'q', problem: 'p', fix: 'f', severity: 'low' }, { file: 'ZZ-9', quote: 'q', problem: 'stray', fix: 'f', severity: 'low' }], impression: 'i', ready: false }; }
  if (l.startsWith('editor')) { if (lose && n % 4 === 0) return null; return { findings: n % 3 ? [{ file: files[0], line: 20, kind: '机器腔', quote: 'q', problem: 'p', fix: 'f', severity: 'medium' }] : [], impression: 'i', ready: true }; }
  if (l.startsWith('fix')) { if (lose && n % 7 === 0) return null; return { check_passed: true, handled: [{ n: 1, result: '采纳' }], other_files: [{ file: 'B-1', what: 'w' }] }; }
  if (l.startsWith('check')) { if (lose && n % 6 === 0) return null; return { ok: n % 5 !== 0, fixed: [], problems: [] }; }
  throw new Error('unexpected label ' + l);
};
const parallel = async (ts) => Promise.all(ts.map((t) => t().catch((e) => { console.log('ERR', e.message); return null; })));
const pipeline = async (items, ...stages) => Promise.all(items.map(async (it, k) => { let v = it; try { for (const st of stages) v = await st(v, it, k); return v; } catch (e) { console.log('ERR', e.message); return null; } }));
const fn = new AsyncFunction('agent', 'parallel', 'pipeline', 'phase', 'log', 'args', src);
const out = await fn(agent, parallel, pipeline, () => {}, console.log, undefined);
const { results, ...rest } = out;
console.log(JSON.stringify(rest).slice(0, 1500));
const by = {}; for (const c of calls) by[c.phase] = (by[c.phase] || 0) + 1;
console.log(calls.length, 'calls', JSON.stringify(by));
const pick = (p) => calls.find((c) => c.label.startsWith(p));
fs.writeFileSync('/tmp/claude-0/s/947319725202/scratchpad/wf/_accept_prompts.txt', ['student', 'editor', 'fix', 'check'].map(pick).filter(Boolean).map((c) => `##### ${c.label}\n${c.prompt}`).join('\n\n'));
