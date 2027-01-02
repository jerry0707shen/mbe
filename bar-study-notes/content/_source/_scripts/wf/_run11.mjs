// Dry run of a record-<subject>-<tag>.js script with canned answers.  node wf/_run11.mjs <script> [lost]
import fs from 'node:fs';
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
const src = fs.readFileSync(process.argv[2], 'utf8').replace(/^export const meta/, 'const meta');
const lose = process.argv[3] === 'lost';
const calls = [];
const rec = (k) => [{ code: 'A.1', claim: '加州的期限是 30 天', cite: '`CCP § 412.20`', kind: 'ca-statute', key: true, note: '' }].concat(k ? [{ code: 'A.2', claim: '多数法院认为……', cite: '通说', kind: 'state-law', key: false }] : []);
let n = 0;
const agent = async (prompt, opts) => { calls.push({ label: opts.label, phase: opts.phase, prompt });
  const l = opts.label; n++;
  if (/undefined|\[object Object\]/.test(prompt)) console.log('BAD PROMPT', l);
  if (l.startsWith('triage')) { if (lose && n === 2) return null; return { check_passed: true, items: [{ n: 1, status: 'verified', what: 'ok' }, { n: 2, status: 'unverified', what: 'x' }, { n: 3, status: 'stale', what: 'x' }], record: rec(0), other_files: [{ file: 'B-1', what: 'w' }] }; }
  if (l.startsWith('countercheck')) { if (lose && n % 3 === 0) return null; return { ok: n % 4 !== 0, fixed: ['f'], problems: [], record: rec(1) }; }
  throw new Error('unexpected label ' + l);
};
const parallel = async (ts) => Promise.all(ts.map((t) => t().catch((e) => { console.log('ERR', e.message); return null; })));
const pipeline = async (items, ...stages) => Promise.all(items.map(async (it, k) => { let v = it; try { for (const st of stages) v = await st(v, it, k); return v; } catch (e) { console.log('ERR', e.message); return null; } }));
const fn = new AsyncFunction('agent', 'parallel', 'pipeline', 'phase', 'log', 'args', src);
const out = await fn(agent, parallel, pipeline, () => {}, console.log, undefined);
const { results, ...rest } = out;
console.log(JSON.stringify(rest));
console.log(calls.length, 'calls;', 'results', results.length, 'first record', JSON.stringify(results[0].record).slice(0, 200));
fs.writeFileSync('/tmp/claude-0/s/947319725202/scratchpad/wf/_record_prompts.txt', calls.slice(0, 2).concat(calls.filter((c) => c.label.startsWith('countercheck')).slice(0, 1)).map((c) => `##### ${c.label}\n${c.prompt}`).join('\n\n'));
