// Dry run of appendix-<subject>.js with canned answers.
import fs from 'node:fs';
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
const src = fs.readFileSync(process.argv[2], 'utf8').replace(/^export const meta/, 'const meta');
const calls = [];
const agent = async (prompt, opts) => { calls.push({ label: opts.label, phase: opts.phase, prompt });
  const l = opts.label;
  if (l.startsWith('compile')) return { written: true, check_passed: true, groups: ['期间的计算'], rows: 100, tables: 10, figures: 4, left_out: [], unmarked: [], chapter_problems: [{ file: 'L-3', text: 't', problem: 'p', fix: 'f' }], open: ['o1'] };
  if (l.startsWith('review')) { if (l.endsWith('complete-3')) throw new Error('boom'); return { findings: [{ where: 'w', kind: 'missing', severity: 'high', problem: 'p', fix: 'f' }], chapter_problems: [], open: [] }; }
  if (l.startsWith('fix')) return { check_passed: true, applied: ['a'], rejected: [], chapter_problems: [], open: [] };
  if (l.startsWith('verify')) return { verdict: 'ok', check_passed: true, rows_checked: 50, fixed: [], remaining: [] };
  throw new Error('unexpected label ' + l);
};
const parallel = async (ts) => Promise.all(ts.map((t) => t().catch((e) => { console.log('ERR', e.message); return null; })));
const pipeline = async (items, ...stages) => Promise.all(items.map(async (it, k) => { let v = it; try { for (const st of stages) v = await st(v, it, k); return v; } catch (e) { console.log('ERR', e.stack); return null; } }));
const fn = new AsyncFunction('agent', 'parallel', 'pipeline', 'phase', 'log', 'args', src);
const out = await fn(agent, parallel, pipeline, () => {}, console.log, undefined);
console.log(JSON.stringify(out).slice(0, 900));
console.log(calls.length, 'calls:', calls.map((c) => c.label).join(' | '));
fs.writeFileSync('/tmp/claude-0/s/947319725202/scratchpad/wf/_appendix_prompts.txt', calls.map((c) => `##### ${c.label}\n${c.prompt}`).join('\n\n'));
