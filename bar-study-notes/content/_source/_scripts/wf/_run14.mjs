// Dry run of fig-polish.js with canned answers.  node wf/_run14.mjs [lost] [needs]
import fs from 'node:fs';
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
let src = fs.readFileSync('/tmp/claude-0/s/947319725202/scratchpad/wf/fig-polish.js', 'utf8').replace(/^export const meta/, 'const meta');
src = src.replace('/*ARGS*/{}', JSON.stringify({ site: '/tmp/site/bar-study-notes', base: 'http://127.0.0.1:8772/bar-study-notes/', out: '/tmp/out' }));
const lose = process.argv[2] === 'lost';
const needs = +(process.argv[3] || 0);
const calls = [];
const agent = async (prompt, opts) => { calls.push({ label: opts.label, phase: opts.phase, prompt });
  const l = opts.label;
  if (l === 'implement') return { ok: true, summary: 's', files: ['tools/lib/diagram.mjs'], before: 'b', after: 'a', worse: [], tests: 'pass', decisions: ['d'], knownIssues: [] };
  if (l.startsWith('review')) { if (lose && l.includes('phone')) return null; return { looked: 'x', findings: l.includes('text') ? [] : [{ severity: 'high', where: 'w', problem: 'p', fix: 'f' }], good: ['g'] }; }
  if (l.startsWith('fix')) return lose && l === 'fix r1' ? null : { ok: true, fixed: ['a'], declined: [{ issue: 'i', reason: 'r' }] };
  if (l.startsWith('verify')) { const r = +l.slice(-1); if (lose && l.includes('checks')) return null; return r <= needs && l.includes('figures') ? { verdict: 'problems', unresolved: [{ where: 'w', problem: 'still', fix: 'f' }] } : { verdict: 'ok', unresolved: [] }; }
  throw new Error('unexpected label ' + l);
};
const parallel = async (ts) => Promise.all(ts.map((t) => t().catch((e) => { console.log('ERR', e.message); return null; })));
const fn = new AsyncFunction('agent', 'parallel', 'pipeline', 'phase', 'log', 'args', src);
const out = await fn(agent, parallel, null, () => {}, console.log, undefined);
console.log(JSON.stringify(out).slice(0, 300));
console.log(calls.length, 'calls:', calls.map((c) => c.label).join(' | '));
fs.writeFileSync('/tmp/claude-0/s/947319725202/scratchpad/wf/_figpolish_prompts.txt', calls.map((c) => `##### ${c.label}\n${c.prompt}`).join('\n\n'));
