// 方案 D：an English rule sentence concludes the passage before it, which is often several blocks
// (a lead-in, a list, a closing paragraph). Wrap such a run in div.zh-run so that on a wide page the
// sentence stands beside the whole passage, level with its first line, and not beside its last block only.
// A run of one block needs no wrapper. Adds wrappers only; safe to run again.
for (const en of document.querySelectorAll('.book p.enl')) {
  const run = [];
  for (let el = en.previousElementSibling; el && el.matches('p, ul, ol') && !el.classList.contains('enl'); el = el.previousElementSibling) run.unshift(el);
  if (run.length < 2) continue;
  const wrap = document.createElement('div');
  wrap.className = 'zh-run';
  run[0].before(wrap);
  wrap.append(...run);
}
