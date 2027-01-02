import fs from 'node:fs';
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
for (const s of ['civpro', 'conlaw', 'contracts', 'criminal', 'evidence', 'property', 'torts']) {
  const src = fs.readFileSync(`/tmp/claude-0/s/947319725202/scratchpad/wf/run-${s}.js`, 'utf8').replace(/^export const meta/, 'const meta');
  const calls = [];
  const agent = async (prompt, opts) => { calls.push({ label: opts.label, phase: opts.phase, prompt });
    if (opts.label.startsWith('write')) return { chars: 1, diagrams: 2, check_passed: true, corrections: [], additions: [], unverified: [] };
    if (opts.label.startsWith('law')) return { findings: [], missing: [] };
    if (opts.label.startsWith('cover')) return { missing: [], style: [], diagrams: [], structure: [] };
    if (opts.label.startsWith('fix')) return { check_passed: true, rejected: [], open_questions: [], final_stats: 's' };
    if (opts.label.startsWith('verify')) return { findings: [{ quote: 'q', problem: 'p', fix: 'f', severity: 'low' }] };
    if (opts.label.startsWith('polish')) return { issues: [] };
    if (opts.label.startsWith('final')) return { check_passed: true, rejected: [], open_questions: [], final_stats: 's2' };
  };
  const parallel = async (ts) => Promise.all(ts.map((t) => t().catch(() => null)));
  const pipeline = async (items, ...stages) => Promise.all(items.map(async (it, k) => { let v = it; try { for (const st of stages) v = await st(v, it, k); return v; } catch (e) { console.log('ERR', e.message); return null; } }));
  const fn = new AsyncFunction('agent', 'parallel', 'pipeline', 'phase', 'log', 'args', src);
  const out = await fn(agent, parallel, pipeline, () => {}, () => {}, undefined);
  const w = calls.filter((c) => c.phase === 'Write');
  console.log(s, 'finished', out.finished, '/', out.total, 'calls', calls.length, 'writers', w.length, '| sample:', w[w.length - 1].prompt.split('\n').filter((l) => /^(本单元|包含的编号|输出文件|文件头|这是本章)/.test(l)).join(' // ').slice(0, 330));
}
