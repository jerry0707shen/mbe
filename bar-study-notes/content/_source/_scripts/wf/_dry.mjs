// Generic dry run of a workflow script: node _dry.mjs <script.js> [--mode happy|alt|empty] [--lost prefix,prefix] [--args '{"k":1}'] [--prompts out.txt]
// Every agent() call is answered from its JSON schema, so the control flow of the script runs end to end
// without any agent. Catches syntax errors, undefined names, and branches that throw.
//   happy : booleans true, first enum value, arrays with one generated item, numbers 1
//   alt   : booleans false, last enum value, arrays with two items, numbers 3
//   empty : booleans true, first enum value, arrays empty, numbers 0
//   --lost: agent() returns null for labels that start with one of the prefixes (an agent that died)
import fs from 'node:fs';
const argv = process.argv.slice(2);
const file = argv[0];
const opt = (k, d) => (argv.includes(k) ? argv[argv.indexOf(k) + 1] : d);
const mode = opt('--mode', 'happy');
const lost = opt('--lost', '').split(',').filter(Boolean);
const args = argv.includes('--args') ? JSON.parse(opt('--args')) : undefined;
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
const src = fs.readFileSync(file, 'utf8').replace(/^export const meta/m, 'const meta');
const calls = [];
let seq = 0;
function gen(s, path) {
  if (!s || typeof s !== 'object') return null;
  if (s.enum) return mode === 'alt' ? s.enum[s.enum.length - 1] : s.enum[0];
  if (s.const !== undefined) return s.const;
  if (s.anyOf || s.oneOf) return gen((s.anyOf || s.oneOf)[0], path);
  let t = s.type;
  if (Array.isArray(t)) t = t.find((x) => x !== 'null') || 'null';
  if (t === 'object' || (!t && s.properties)) {
    const o = {};
    for (const [k, v] of Object.entries(s.properties || {})) o[k] = gen(v, path + '.' + k);
    return o;
  }
  if (t === 'array') {
    if (mode === 'empty') return [];
    const n = mode === 'alt' ? 2 : 1;
    return Array.from({ length: n }, (_, i) => gen(s.items || { type: 'string' }, path + '[' + i + ']'));
  }
  if (t === 'boolean') return mode !== 'alt';
  if (t === 'integer' || t === 'number') return mode === 'alt' ? 3 : mode === 'empty' ? 0 : 1;
  if (t === 'null') return null;
  return 'x' + (++seq);
}
const agent = async (prompt, opts = {}) => {
  if (typeof prompt !== 'string') throw new Error('agent(): prompt is not a string (' + typeof prompt + ') for ' + opts.label);
  if (/undefined|\[object Object\]|NaN/.test(prompt)) console.log('WARN prompt of', opts.label, 'contains', prompt.match(/undefined|\[object Object\]|NaN/)[0], '…', prompt.slice(Math.max(0, prompt.search(/undefined|\[object Object\]|NaN/) - 60)).slice(0, 140).replace(/\n/g, ' '));
  calls.push({ label: opts.label || '(no label)', phase: opts.phase || curPhase, prompt });
  if (lost.some((x) => (opts.label || '').startsWith(x))) return null;
  if (!opts.schema) return 'text';
  if (opts.schema.type !== 'object') throw new Error('schema root must be an object: ' + opts.label);
  for (const r of opts.schema.required || []) if (!(r in (opts.schema.properties || {}))) throw new Error('required ⊄ properties: ' + r + ' in ' + opts.label);
  return gen(opts.schema, '$');
};
let curPhase = '(none)';
const phases = [];
const phase = (t) => { curPhase = t; phases.push(t); };
const parallel = async (ts) => Promise.all(ts.map((t) => Promise.resolve().then(t).catch((e) => { console.log('ERR(parallel)', e.stack.split('\n').slice(0, 3).join(' | ')); return null; })));
const pipeline = async (items, ...stages) => Promise.all(items.map(async (it, k) => { let v = it; try { for (const st of stages) v = await st(v, it, k); return v; } catch (e) { console.log('ERR(pipeline)', e.stack.split('\n').slice(0, 3).join(' | ')); return null; } }));
const budget = { total: null, spent: () => 0, remaining: () => Infinity };
const workflow = async () => ({});
let meta = null;
try {
  const m = src.match(/const meta = (\{[\s\S]*?\n\})/);
  if (m) meta = Function('return ' + m[1])();
} catch (e) { console.log('WARN meta is not a pure literal:', e.message); }
let out;
try {
  const fn = new AsyncFunction('agent', 'parallel', 'pipeline', 'phase', 'log', 'args', 'budget', 'workflow', src);
  out = await fn(agent, parallel, pipeline, phase, (m) => console.log('  log:', String(m).slice(0, 200)), args, budget, workflow);
} catch (e) {
  console.log('THROWN', e.stack.split('\n').slice(0, 4).join(' | '));
  process.exitCode = 1;
}
const tally = {};
for (const c of calls) tally[c.phase] = (tally[c.phase] || 0) + 1;
console.log(`[${mode}${lost.length ? ' lost=' + lost.join(',') : ''}]`, calls.length, 'calls', JSON.stringify(tally));
if (meta && meta.phases) {
  const declared = meta.phases.map((p) => p.title);
  const used = [...new Set(calls.map((c) => c.phase))];
  const undeclared = used.filter((p) => !declared.includes(p));
  if (undeclared.length) console.log('WARN phases used but not in meta:', undeclared.join(', '));
}
console.log('  labels:', [...new Set(calls.map((c) => c.label.split(':')[0]))].join(' '));
console.log('  result:', JSON.stringify(out === undefined ? null : out).slice(0, 500));
const longest = calls.reduce((a, c) => (c.prompt.length > a.prompt.length ? c : a), { prompt: '', label: '' });
console.log('  longest prompt:', longest.label, longest.prompt.length, 'chars');
if (argv.includes('--prompts')) fs.writeFileSync(opt('--prompts'), calls.map((c) => `##### ${c.label} [${c.phase}]\n${c.prompt}`).join('\n\n'));
