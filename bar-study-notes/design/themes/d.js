// 方案 D：wrappers, so that on a wide page the English stands beside the whole of its Chinese,
// level with the first line. Everything here adds a wrapper only and is safe to run again.
const wrap = (nodes, name) => {
  const box = document.createElement('div');
  box.className = name;
  nodes[0].before(box);
  box.append(...nodes);
  return box;
};
const before = (el, what) => {   // the unbroken run of siblings before el that match
  const run = [];
  for (let x = el.previousElementSibling; x && x.matches(what); x = x.previousElementSibling) run.unshift(x);
  return run;
};
const TEXT = 'p:not(.en), ul, ol';

// 1. In a box, English paragraphs that follow one another become one block for the right column: div.en-run.
for (const en of document.querySelectorAll('.book .box-body > p.en')) {
  if (en.previousElementSibling?.matches('p.en')) continue;
  const run = [en];
  for (let x = en.nextElementSibling; x && x.matches('p.en'); x = x.nextElementSibling) run.push(x);
  if (run.length > 1) wrap(run, 'en-run');
}

// 2. An English rule sentence concludes the passage before it, which is often several blocks (a lead-in, a list,
//    a closing paragraph). Such a run becomes div.zh-run; a run of one block needs no wrapper. This applies to the
//    English in the text and to English in the middle of a box (English at the end of a box stands beside the whole box).
for (const en of document.querySelectorAll('.book p.enl, .book .box-body > :is(p.en, .en-run):not(:last-child)')) {
  const run = before(en, TEXT);
  if (run.length > 1) wrap(run, 'zh-run');
}

// 3. Where a figure or a table stands between the passage and its English, the three become div.zh-fig:
//    passage left, English right, the figure below them.
for (const en of document.querySelectorAll('.book p.enl')) {
  if (en.parentElement.classList.contains('zh-fig')) continue;
  const figs = before(en, 'figure');
  if (!figs.length) continue;
  const run = before(figs[0], TEXT);
  if (!run.length) continue;
  wrap([run.length > 1 ? wrap(run, 'zh-run') : run[0], ...figs, en], 'zh-fig');
}
