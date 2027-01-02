// 方案 D：two wrappers, so that on a wide page the English stands beside the whole of its Chinese,
// level with the first line. Both add a wrapper only and are safe to run again.

// 1. In a box, English paragraphs that follow one another are wrapped in div.en-run: one block for the right column.
for (const en of document.querySelectorAll('.book .box-body > p.en')) {
  if (en.previousElementSibling?.matches('p.en')) continue;
  const run = [en];
  for (let el = en.nextElementSibling; el && el.matches('p.en'); el = el.nextElementSibling) run.push(el);
  if (run.length < 2) continue;
  const wrap = document.createElement('div');
  wrap.className = 'en-run';
  en.before(wrap);
  wrap.append(...run);
}

// 2. An English rule sentence concludes the passage before it, which is often several blocks (a lead-in, a list,
//    a closing paragraph). Such a run is wrapped in div.zh-run; a run of one block needs none. This applies to the
//    English in the text and to English in the middle of a box (English at the end of a box stands beside the whole box).
for (const en of document.querySelectorAll('.book p.enl, .book .box-body > :is(p.en, .en-run):not(:last-child)')) {
  const run = [];
  for (let el = en.previousElementSibling; el && el.matches('p:not(.en), ul, ol'); el = el.previousElementSibling) run.unshift(el);
  if (run.length < 2) continue;
  const wrap = document.createElement('div');
  wrap.className = 'zh-run';
  run[0].before(wrap);
  wrap.append(...run);
}
