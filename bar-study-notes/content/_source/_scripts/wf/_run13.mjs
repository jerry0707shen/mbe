// Dry run of design-b-final.js with canned answers.  node wf/_run13.mjs [lost label prefixes, comma separated] [needs]
import fs from 'node:fs';
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
const src = fs.readFileSync(new URL('./design-b-final.js', import.meta.url), 'utf8').replace(/^export const meta/, 'const meta');
const lost = (process.argv[2] || '').split(',').filter(Boolean);
const needs = process.argv[3] === 'needs';
const calls = [];
let verifies = 0;
const agent = async (prompt, opts) => { calls.push({ label: opts.label, phase: opts.phase, prompt });
  const l = opts.label;
  if (lost.some((p) => l.startsWith(p))) return null;
  if (l.startsWith('draft')) return { id: 'x', file: 'f', deskHeight: 13000, phoneHeight: 21000, tno: 't', markers: 'm', lead: 'l', justify: 'j', captions: 'c', decisions: ['d'], weaknesses: ['w'], checks: 'c' };
  if (l.startsWith('judge')) return { ranking: ['b2', 'b1', 'b3'], drafts: [{ id: 'b1', score: 7, strengths: ['s'], defects: ['d'], ideas: ['i'] }], final: ['f'] };
  if (l.startsWith('synth')) return { file: 'f', base: 'b2', taken: ['t'], deskHeight: 13100, phoneHeight: 21100, vocabulary: ['v'], lead: 'l', justify: 'j', notTaken: [], checks: 'c' };
  if (l.startsWith('review')) return { looked: 'x', findings: l.includes('robust') ? [] : [{ severity: 'high', where: 'w', problem: 'p', fix: 'f' }], met: ['1 ok'], verdict: 'v' };
  if (l.startsWith('fix')) return { fixed: ['a'], declined: [], deskHeight: 13100, phoneHeight: 21100, checks: 'c' };
  if (l.startsWith('verify')) { verifies++; return needs && verifies < 3 ? { items: [{ what: 'w', ok: false, evidence: 'e', fix: 'f' }], deskHeight: 1, phoneHeight: 1, verdict: 'needs-work', summary: 's' } : { items: [{ what: 'w', ok: true, evidence: 'e' }], deskHeight: 1, phoneHeight: 1, verdict: 'ok', summary: 's' }; }
  throw new Error('unexpected label ' + l);
};
const parallel = async (ts) => Promise.all(ts.map((t) => t().catch((e) => { console.log('ERR', e.message); return null; })));
const pipeline = async (items, ...stages) => Promise.all(items.map(async (it, k) => { let v = it; try { for (const st of stages) v = await st(v, it, k); return v; } catch (e) { console.log('ERR', e.stack); return null; } }));
const fn = new AsyncFunction('agent', 'parallel', 'pipeline', 'phase', 'log', 'args', src);
try { const out = await fn(agent, parallel, pipeline, () => {}, console.log, undefined); console.log(JSON.stringify(out).slice(0, 700)); } catch (e) { console.log('THROWN', e.message); }
console.log(calls.length, 'calls:', calls.map((c) => c.label).join(' | '));
const all = calls.map((c) => `##### ${c.label}\n${c.prompt}`).join('\n\n');
fs.writeFileSync(new URL('./_bfinal_prompts.txt', import.meta.url), all);
console.log('bad tokens:', (all.match(/\$\{|undefined|\[object Object\]/g) || []).length);
