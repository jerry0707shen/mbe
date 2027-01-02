// Dry run of design-systems.js with canned answers.
import fs from 'node:fs';
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
const src = fs.readFileSync(process.argv[2], 'utf8').replace(/^export const meta/, 'const meta');
const calls = [];
const agent = async (prompt, opts) => { calls.push({ label: opts.label, phase: opts.phase, prompt });
  const l = opts.label;
  if (l.startsWith('design')) return { ok: true, summary: 's', deskRatio: 64, phoneRatio: 70 };
  if (l.startsWith('critique')) return l.includes(' c ') ? { verdict: 'pass', mustFix: [], shouldFix: [] } : { verdict: 'fix', mustFix: [{ where: 'w', problem: 'p', fix: 'f' }], shouldFix: [] };
  if (l.startsWith('refine')) return { ok: true, summary: 's2', deskRatio: 63, phoneRatio: 69, fixed: ['x'] };
  throw new Error('unexpected label ' + l);
};
const parallel = async (ts) => Promise.all(ts.map((t) => t().catch((e) => { console.log('ERR', e.message); return null; })));
const pipeline = async (items, ...stages) => Promise.all(items.map(async (it, k) => { let v = it; try { for (const st of stages) v = await st(v, it, k); return v; } catch (e) { console.log('ERR', e.stack); return null; } }));
const fn = new AsyncFunction('agent', 'parallel', 'pipeline', 'phase', 'log', 'args', src);
const out = await fn(agent, parallel, pipeline, () => {}, console.log, undefined);
console.log(JSON.stringify(out).slice(0, 700));
console.log(calls.length, 'calls:', calls.map((c) => c.label).join(' | '));
fs.writeFileSync('/tmp/claude-0/s/947319725202/scratchpad/wf/_design_prompts.txt', calls.map((c) => `##### ${c.label}\n${c.prompt}`).join('\n\n'));
