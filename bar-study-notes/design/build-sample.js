// Build design/sample.html: a static snapshot of the reader showing part of one real chapter
// (torts, chapter F: head, intro, list of sections, then F.2 to F.4) with the current stylesheet inlined.
// The four candidate visual systems are tried on this page (design/shots.js) and shown side by side
// in design/preview.html (design/build-preview.js).
//   node design/build-sample.js          (needs a local server: python3 -m http.server 8765 in the repository root)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const BASE = process.env.READER_BASE || 'http://127.0.0.1:8765/bar-study-notes/';   // READER_BASE: another copy of the site
const ROOT = path.join(__dirname, '..');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  await p.goto(BASE + 'index.html#torts-ch-f');
  await p.waitForSelector('#torts-ch-f:not([hidden]) .sec', { timeout: 20000 });
  await p.waitForTimeout(500);
  const html = await p.evaluate(() => {
    const keep = new Set(['torts-f2', 'torts-f3', 'torts-f4']);
    for (const ch of document.querySelectorAll('#book > .chapter')) if (ch.id !== 'torts-ch-f') ch.remove();
    for (const s of document.querySelectorAll('#torts-ch-f > .sec')) if (!keep.has(s.id)) s.remove();
    for (const n of document.querySelectorAll('script, link[rel="stylesheet"], link[rel="manifest"], link[rel="icon"], link[rel="apple-touch-icon"], dialog, .panel, noscript, #status')) n.remove();
    for (const f of document.querySelectorAll('[data-scroll]')) f.removeAttribute('data-scroll');
    for (const a of document.querySelectorAll('a[href]')) { const h = a.getAttribute('href'); if (!h.startsWith('#') || !document.getElementById(h.slice(1))) a.setAttribute('href', '#'); }
    document.documentElement.removeAttribute('style');
    return document.body.innerHTML;
  });
  await b.close();
  const css = fs.readFileSync(path.join(ROOT, 'reader.css'), 'utf8');
  const page = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>版式样章 · 侵权法 F 章</title>
<style id="base-css">
${css}
</style>
<style id="theme-css"></style>
</head>
<body>
${html.trim()}
<script id="sample-js">
// The reader marks figures and tables that are wider than the column; the static page does the same.
function markWide() {
  for (const box of document.querySelectorAll('.rl-wrap, .tbl-scroll, .tree')) box.closest('figure')?.toggleAttribute('data-scroll', box.scrollWidth > box.clientWidth + 4);
}
addEventListener('load', markWide); addEventListener('resize', markWide);
document.addEventListener('click', (e) => { const a = e.target.closest('a[href="#"]'); if (a) e.preventDefault(); });
</script>
</body>
</html>
`;
  fs.writeFileSync(path.join(__dirname, 'sample.html'), page);
  console.log('design/sample.html', (page.length / 1024).toFixed(0) + ' KB');
})();
