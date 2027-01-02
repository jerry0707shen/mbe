import fs from 'node:fs';
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
const file = process.argv[2];
const src = fs.readFileSync(file, 'utf8').replace(/^export const meta/, 'const meta');
const calls = [];
let n = 0;
const agent = async (prompt, opts) => { calls.push({ label: opts.label, phase: opts.phase, prompt }); n++;
  if (opts.label.startsWith('enrich')) { if (opts.label.endsWith('B-1')) return null; return { enLines: 40, checkPassed: true, corrections: [{ where: 'A.1', before: 'x', after: 'y', reason: 'r' }], unsure: ['u1'] }; }
  if (opts.label.startsWith('law')) { if (opts.label.endsWith('C-1')) return null; return { findings: opts.label.endsWith('C-2') ? [] : [{ line: 10, kind: 'wrong-law', text: 't', problem: 'p', fix: 'f', severity: 'high' }, { line: 12, kind: 'zh-error', text: 't', problem: 'p', fix: 'f', severity: 'low' }], summary: 's' }; }
  if (opts.label.startsWith('integrity')) return { findings: opts.label.endsWith('C-2') ? [] : [{ line: 20, kind: 'lost', text: 't', problem: 'p', fix: 'f', severity: 'high' }], summary: 's' };
  if (opts.label.startsWith('fix')) { if (opts.label.endsWith('C-3')) return null; return { handled: [{ line: 10, result: '采纳' }, { line: 20, result: '不采纳', note: 'why' }], checkPassed: true }; }
  if (opts.label.startsWith('verify')) { if (opts.label.endsWith('C-4')) return null; return { fixed: [{ before: 'a', after: 'b', reason: 'r' }], openQuestions: [], checkPassed: true, diffClean: true, verdict: opts.label.endsWith('D-1') ? 'needs-work' : 'ok' }; }
};
const parallel = async (ts) => Promise.all(ts.map((t) => t().catch((e) => { console.log('ERR', e.message); return null; })));
const pipeline = async (items, ...stages) => Promise.all(items.map(async (it, k) => { let v = it; try { for (const st of stages) v = await st(v, it, k); return v; } catch (e) { console.log('ERR', e.message); return null; } }));
const fn = new AsyncFunction('agent', 'parallel', 'pipeline', 'phase', 'log', 'args', src);
const out = await fn(agent, parallel, pipeline, () => {}, console.log, undefined);
console.log(JSON.stringify({ ...out, results: out.results.slice(0, 2) }, null, 1).slice(0, 2400));
console.log(calls.length, 'agent calls');
const tally = {}; for (const c of calls) tally[c.phase] = (tally[c.phase] || 0) + 1; console.log(tally);
fs.writeFileSync('/tmp/claude-0/s/947319725202/scratchpad/wf/_english_prompts.txt', calls.filter((c) => /A-1|0-1|C-1$|E-1|D-1/.test(c.label)).map((c) => `##### ${c.label}\n${c.prompt}`).join('\n\n'));
