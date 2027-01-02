// Build design/preview.html: the sample page in the final version of system B, with a switch at the bottom of
// the screen to compare it with the earlier B and with the design before the change. Self-contained: no
// network, no other files.
//   node design/build-preview-final.js [--themes <dir>] [--out <file>]
const fs = require('fs');
const path = require('path');
const DIR = __dirname;
const argv = process.argv.slice(2);
const THEMES = argv.includes('--themes') ? argv[argv.indexOf('--themes') + 1] : path.join(DIR, 'themes');
const OUTFILE = argv.includes('--out') ? argv[argv.indexOf('--out') + 1] : path.join(DIR, 'preview.html');
const LIST = [
  ['bf', 'B 定稿'],
  ['b', '上一版 B'],
  ['current', '改版前'],
].filter(([id]) => id === 'current' || fs.existsSync(path.join(THEMES, id + '.css')));

let page = fs.readFileSync(path.join(DIR, 'sample.html'), 'utf8');
const safe = (s) => s.replace(/<\/(script|style)/gi, '<\\/$1');
const stores = LIST.filter(([id]) => id !== 'current').map(([id]) => {
  const css = fs.readFileSync(path.join(THEMES, id + '.css'), 'utf8');
  const hookPath = path.join(THEMES, id + '.js');
  const hook = fs.existsSync(hookPath) ? fs.readFileSync(hookPath, 'utf8') : '';
  // A theme's DOM hook is an ordinary inline script (no eval, so that it also runs under a strict content security policy).
  return `<script type="text/plain" data-theme-css="${id}">${safe(css)}</script>` + (hook ? `\n<script>window.VS_HOOKS = window.VS_HOOKS || {}; window.VS_HOOKS[${JSON.stringify(id)}] = function (document) {\n${safe(hook)}\n};</script>` : '');
}).join('\n');

const ui = `
<style id="switch-css">
  .vs-bar { position: fixed; z-index: 99; left: 50%; bottom: max(10px, env(safe-area-inset-bottom)); transform: translateX(-50%); display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 2px; width: max-content; max-width: calc(100vw - 12px);
    padding: 4px; border-radius: 12px; border: 1px solid rgba(255, 255, 255, .16); background: rgba(22, 27, 34, .95); box-shadow: 0 6px 24px rgba(0, 0, 0, .28); font: 600 13px/1 -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif; }
  .vs-bar button { flex: none; border: 0; border-radius: 8px; padding: 9px 11px; background: none; color: #c9d1d9; font: inherit; cursor: pointer; white-space: nowrap; }
  .vs-bar button[aria-pressed="true"] { background: #fff; color: #0d1116; }
  .vs-bar .vs-sep { width: 1px; align-self: stretch; margin: 4px 3px; background: rgba(255, 255, 255, .22); }
  .vs-bar .vs-len { padding: 0 8px 0 6px; color: #9aa3ad; font-weight: 500; white-space: nowrap; }
  .vs-bar .vs-scheme { color: #9aa3ad; }
  .book { padding-bottom: 5rem; }
  @media (max-width: 560px) {
    .vs-bar { font-size: 12px; } .vs-bar button { padding: 9px 7px; }
    .vs-bar .vs-sep { flex-basis: 100%; width: auto; height: 0; margin: 0; background: none; }
    .vs-bar .vs-len, .vs-bar .vs-scheme { font-size: 11px; padding: 3px 8px 4px; }
  }
  @media print { .vs-bar { display: none; } }
</style>
${stores}
<div class="vs-bar" role="group" aria-label="切换版式">
  ${LIST.map(([id, name]) => `<button type="button" data-vs="${id}">${name}</button>`).join('')}
  <span class="vs-sep"></span><span class="vs-len" id="vsLen"></span>
  <button type="button" class="vs-scheme" id="vsScheme" title="切换浅色、护眼、夜间">浅色</button>
</div>
<script id="switch-js">
(function () {
  var book = document.querySelector('.book');
  var original = book.innerHTML;
  var style = document.getElementById('theme-css');
  var baseHeight = 0;
  // The block nearest the top of the screen keeps its place when the design changes.
  function place() {
    var bar = (document.querySelector('.topbar') || {}).offsetHeight || 0, list = book.querySelectorAll('.sec-h, .sub-h, .topic, .box-head, figcaption');
    for (var i = 0; i < list.length; i++) { var r = list[i].getBoundingClientRect(); if (r.bottom > bar + 4) return { i: i, off: r.top - bar }; }
    return null;
  }
  function restore(at) {
    if (!at) return;
    var list = book.querySelectorAll('.sec-h, .sub-h, .topic, .box-head, figcaption'), el = list[at.i];
    if (!el) return;
    var bar = (document.querySelector('.topbar') || {}).offsetHeight || 0;
    scrollTo(0, Math.max(0, el.getBoundingClientRect().top + scrollY - bar - at.off));
  }
  function apply(id, keep) {
    var at = keep ? place() : null;
    book.innerHTML = original;
    document.documentElement.dataset.design = id;
    var css = document.querySelector('script[data-theme-css="' + id + '"]');
    style.textContent = css ? css.textContent : '';
    var hook = (window.VS_HOOKS || {})[id];
    if (hook) { try { hook(document); } catch (e) { console.error(e); } }
    Array.prototype.forEach.call(document.querySelectorAll('.vs-bar button[data-vs]'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.vs === id)); });
    if (typeof markWide === 'function') markWide();
    var h = book.getBoundingClientRect().height;
    if (id === 'current') baseHeight = h;
    document.getElementById('vsLen').textContent = id === 'current' || !baseHeight ? '篇幅 100%' : '篇幅 ' + Math.round(h / baseHeight * 100) + '%';
    restore(at);
    try { history.replaceState(null, '', '#' + id); } catch (e) {}
  }
  document.querySelector('.vs-bar').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.vs) apply(b.dataset.vs, true);
    else if (b.id === 'vsScheme') {
      var order = ['', 'sepia', 'dark'], names = { '': '浅色', sepia: '护眼', dark: '夜间' };
      var next = order[(order.indexOf(document.documentElement.dataset.theme || '') + 1) % 3];
      if (next) document.documentElement.dataset.theme = next; else delete document.documentElement.dataset.theme;
      b.textContent = names[next];
    }
  });
  addEventListener('load', function () {
    apply('current', false);
    var want = location.hash.slice(1);
    apply(document.querySelector('.vs-bar button[data-vs="' + want + '"]') ? want : '${LIST[0][0]}', false);
  });
})();
</script>
`;
page = page.replace('<title>版式样章 · 侵权法 F 章</title>', '<title>方案 B 定稿 · 七科合订本笔记</title>\n<meta name="claude:search" content="The final version of the chosen visual design (system B, gutter labels) for a Chinese-language set of study notes, shown on one sample chapter: numbered knowledge points in the left gutter, four levels of structure markers, underlined run-in heads in lists, English sentences only in rule boxes, figure numbers in the caption line. A switch at the bottom of the screen compares it with the earlier version of B and with the layout before the redesign, in light, sepia and dark colours. Also called a design preview or style comparison.">').replace('</body>', ui + '</body>');
fs.writeFileSync(OUTFILE, page);
console.log(OUTFILE, (page.length / 1024).toFixed(0) + ' KB', LIST.map(([id]) => id).join(' '));
