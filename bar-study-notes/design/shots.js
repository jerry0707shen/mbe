// Try a candidate visual system on the sample page and measure it.
//
//   node design/shots.js <id> [--out <dir>] [--only desk|phone] [--mode core|off|figs] [--scheme sepia|dark]
//
// <id> is the name of a theme in design/themes/<id>.css (plus an optional design/themes/<id>.js that
// rearranges the DOM). "current" means the stylesheet as it is now. Needs the local server
// (python3 -m http.server 8765 in the repository root).
//
// Writes <out>/<id>/ desk-1-top.png … phone-6-sub.png, overview-desk.png, overview-phone.png and metrics.json,
// and prints the numbers that matter: how tall the same content is compared with the current design, the
// font sizes in use, how many blocks still have a background fill, and anything that overflows.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const flag = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : null);
const id = args.find((a, k) => !a.startsWith('--') && !(k > 0 && args[k - 1].startsWith('--')));
if (!id) { console.error('用法：node design/shots.js <方案名> [--out 目录] [--only desk|phone] [--mode core|off|figs] [--scheme sepia|dark]'); process.exit(2); }
const OUT = path.join(flag('--out') || '/tmp/claude-0/s/947319725202/scratchpad/design/out', id + (flag('--mode') ? '-' + flag('--mode') : '') + (flag('--scheme') ? '-' + flag('--scheme') : ''));
const BASE = process.env.READER_BASE || 'http://127.0.0.1:8765/bar-study-notes/';   // READER_BASE: another copy of the site
const THEMES = path.join(__dirname, 'themes');
const css = id === 'current' ? '' : fs.readFileSync(path.join(THEMES, id + '.css'), 'utf8');
const hookPath = path.join(THEMES, id + '.js');
const hook = id !== 'current' && fs.existsSync(hookPath) ? fs.readFileSync(hookPath, 'utf8') : '';
fs.mkdirSync(OUT, { recursive: true });

const PROFILES = [
  { key: 'desk', width: 1280, height: 900, scale: 1 },
  { key: 'phone', width: 390, height: 844, scale: 2 },
].filter((p) => !flag('--only') || flag('--only') === p.key);

// Places to look at: [name, selector, how far down the viewport the element's top should sit (0 to 1)].
const STOPS = [
  ['top', null, 0],
  ['rule', '#torts-f3', 0.02],
  ['boxes', '#torts-f3 .box.trap', 0.3],
  ['table', '#torts-f3 .tbl', 0.25],
  ['fig', '#torts-f4 .fig', 0.25],
  ['sub', '#torts-f4 .sub', 0.1],
  ['leads', '#torts-f3 ul:has(> li > .lead)', 0.3],
  ['topics', '#torts-f2 h4.topic', 0.08],
];

(async () => {
  const browser = await chromium.launch();
  const metrics = { id, profiles: {} };
  for (const prof of PROFILES) {
    const page = await browser.newPage({ viewport: { width: prof.width, height: prof.height }, deviceScaleFactor: prof.scale });
    await page.goto(BASE + 'design/sample.html');
    await page.evaluate(({ css, hook, id, mode, scheme }) => {
      document.documentElement.dataset.design = id;
      if (mode) document.documentElement.dataset.examples = mode;
      if (scheme) document.documentElement.dataset.theme = scheme;
      document.getElementById('theme-css').textContent = css;
      if (hook) new Function('document', hook)(document);
      dispatchEvent(new Event('resize'));
    }, { css, hook, id, mode: flag('--mode'), scheme: flag('--scheme') });
    await page.waitForTimeout(250);

    let n = 0;
    for (const [name, sel, at] of STOPS) {
      n++;
      const ok = await page.evaluate(({ sel, at }) => {
        if (!sel) { scrollTo(0, 0); return true; }
        const el = document.querySelector(sel);
        if (!el) return false;
        const bar = document.querySelector('.topbar')?.getBoundingClientRect().height || 0;
        scrollTo(0, Math.max(0, el.getBoundingClientRect().top + scrollY - bar - at * (innerHeight - bar)));
        return true;
      }, { sel, at });
      if (!ok) continue;
      await page.waitForTimeout(120);
      await page.screenshot({ path: path.join(OUT, `${prof.key}-${n}-${name}.png`) });
    }
    // A zoomed-out strip of the first part of the page: the rhythm of headings, text, labels and figures.
    await page.evaluate(() => scrollTo(0, 0));
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    const stripH = Math.min(total, prof.key === 'desk' ? 5200 : 6400);
    const strip = await browser.newPage({ viewport: { width: prof.width, height: stripH }, deviceScaleFactor: prof.key === 'desk' ? 0.5 : 0.6 });
    await strip.goto(BASE + 'design/sample.html');
    await strip.evaluate(({ css, hook, id, mode, scheme }) => {
      document.documentElement.dataset.design = id;
      if (mode) document.documentElement.dataset.examples = mode;
      if (scheme) document.documentElement.dataset.theme = scheme;
      document.getElementById('theme-css').textContent = css;
      if (hook) new Function('document', hook)(document);
      // The bar and the contents are sticky; in a tall strip they would only cover the text.
      for (const s of document.querySelectorAll('.topbar, .side')) s.style.position = 'static';
      dispatchEvent(new Event('resize'));
    }, { css, hook, id, mode: flag('--mode'), scheme: flag('--scheme') });
    await strip.waitForTimeout(200);
    await strip.screenshot({ path: path.join(OUT, `overview-${prof.key}.png`) });
    await strip.close();

    metrics.profiles[prof.key] = await page.evaluate(() => {
      const px = (v) => Math.round(parseFloat(v) * 10) / 10;
      const cs = (el) => getComputedStyle(el);
      const book = document.querySelector('.book');
      const h = (sel) => { const el = document.querySelector(sel); return el ? Math.round(el.getBoundingClientRect().height) : null; };
      const type = (sel) => { const el = document.querySelector(sel); if (!el) return null; const s = cs(el); return { size: px(s.fontSize), line: s.lineHeight === 'normal' ? 'normal' : px(s.lineHeight), weight: s.fontWeight, color: s.color }; };
      // Blocks in the text that still carry a background fill of their own.
      const pageBg = cs(document.body).backgroundColor;
      const fills = {};
      for (const el of book.querySelectorAll('.box, .box-head, .box-body, .box-tag, .enl, .topic, .sec-h, .sub-h, .ch-toc, .ch-intro, .ch-code, .freq, .ana-tag, .chapter > p, .sec > p, .sub > p, li')) {
        const bg = cs(el).backgroundColor;
        if (bg === 'rgba(0, 0, 0, 0)' || bg === 'transparent' || bg === pageBg) continue;
        const key = (el.getAttribute('class') || el.tagName).toString().split(' ').slice(0, 2).join('.') + ' ' + bg;
        fills[key] = (fills[key] || 0) + 1;
      }
      // Distinct text colours used in the running text (figures aside).
      const colors = {};
      const walker = document.createTreeWalker(book, NodeFilter.SHOW_TEXT);
      let minFont = 99, minWhere = '';
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        if (!node.nodeValue.trim()) continue;
        const el = node.parentElement;
        if (!el || !el.getClientRects().length) continue;
        const s = cs(el);
        const size = parseFloat(s.fontSize);
        if (size < minFont) { minFont = size; minWhere = (el.getAttribute('class') || el.tagName) + ': ' + node.nodeValue.trim().slice(0, 16); }
        if (el.closest('.dg, .tbl')) continue;
        colors[s.color] = (colors[s.color] || 0) + node.nodeValue.trim().length;
      }
      // Anything that sticks out of the page sideways.
      const vw = document.documentElement.clientWidth;
      const out = [];
      for (const el of book.querySelectorAll('*')) {
        if (el.closest('.tbl-scroll, .rl-wrap, .tree')) continue;
        const r = el.getBoundingClientRect();
        if (r.width && (r.right > vw + 1 || r.left < -1)) out.push((el.getAttribute('class') || el.tagName).toString().slice(0, 40));
      }
      const col = book.getBoundingClientRect();
      const para = book.querySelector('.sec > p:not(.enl)');
      return {
        viewport: [innerWidth, innerHeight],
        bookHeight: Math.round(book.getBoundingClientRect().height),
        sections: { head: h('.ch-head') + (h('.ch-intro') || 0) + (h('.ch-toc') || 0), f2: h('#torts-f2'), f3: h('#torts-f3'), f4: h('#torts-f4') },
        column: { left: Math.round(col.left), width: Math.round(col.width), textWidth: para ? Math.round(para.getBoundingClientRect().width) : null },
        type: { body: type('.sec > p:not(.enl)'), english: type('.enl'), rule: type('.box.rule .box-body p'), ruleEn: type('.box.rule .box-body p.en'), example: type('.box.ex .box-body p'), trap: type('.box.trap .box-body p'), list: type('.sec > ul > li'), tableCell: type('.tbl td'), figText: type('.dg'), caption: type('figcaption'), h1: type('.ch-head h1'), h2: type('.sec-h'), h3: type('.sub-h'), h4: type('.topic'), label: type('.box-tag') },
        fills,
        textColors: Object.entries(colors).sort((a, b) => b[1] - a[1]).map(([c, n]) => `${c} ×${n}`),
        minFont: { px: minFont, where: minWhere },
        overflowX: document.documentElement.scrollWidth > vw + 1,
        stickingOut: [...new Set(out)].slice(0, 12),
        hidden: { examples: !document.querySelector('.box.ex')?.getClientRects().length },
      };
    });
    await page.close();
  }
  await browser.close();

  // Compare with the current design.
  const basePath = path.join(path.dirname(OUT), 'current', 'metrics.json');
  const base = id !== 'current' && fs.existsSync(basePath) ? JSON.parse(fs.readFileSync(basePath, 'utf8')) : null;
  for (const [key, m] of Object.entries(metrics.profiles)) {
    const b = base?.profiles?.[key];
    if (b) m.vsCurrent = { bookHeight: +(m.bookHeight / b.bookHeight).toFixed(3), f2: +(m.sections.f2 / b.sections.f2).toFixed(3), f3: +(m.sections.f3 / b.sections.f3).toFixed(3), f4: +(m.sections.f4 / b.sections.f4).toFixed(3) };
  }
  fs.writeFileSync(path.join(OUT, 'metrics.json'), JSON.stringify(metrics, null, 1));
  for (const [key, m] of Object.entries(metrics.profiles)) {
    console.log(`\n[${id} · ${key} ${m.viewport.join('×')}] 同样的内容高 ${m.bookHeight}px` + (m.vsCurrent ? `，是现在的 ${(m.vsCurrent.bookHeight * 100).toFixed(0)}%（F.2 ${(m.vsCurrent.f2 * 100).toFixed(0)}%，F.3 ${(m.vsCurrent.f3 * 100).toFixed(0)}%，F.4 ${(m.vsCurrent.f4 * 100).toFixed(0)}%）` : ''));
    console.log(`  版心：左 ${m.column.left}px，宽 ${m.column.width}px，正文行宽 ${m.column.textWidth}px`);
    const t = m.type;
    const show = (k) => (t[k] ? `${k} ${t[k].size}/${t[k].line}` : `${k} —`);
    console.log('  字号/行高(px)：' + ['body', 'english', 'rule', 'example', 'list', 'tableCell', 'figText', 'caption', 'label'].map(show).join('，'));
    console.log('  标题(px)：' + ['h1', 'h2', 'h3', 'h4'].map((k) => (t[k] ? `${k} ${t[k].size}/${t[k].weight}` : `${k} —`)).join('，'));
    console.log(`  最小字号 ${m.minFont.px}px（${m.minFont.where}）`);
    console.log('  仍有底色的块：' + (Object.keys(m.fills).length ? Object.entries(m.fills).map(([k, v]) => `${k} ×${v}`).join('；') : '无'));
    console.log(`  正文里用到的文字颜色 ${m.textColors.length} 种：${m.textColors.slice(0, 9).join('；')}`);
    if (m.overflowX || m.stickingOut.length) console.log(`  !! 横向溢出：${m.overflowX ? '整页可以横向滚动；' : ''}${m.stickingOut.join('、')}`);
    if (flag('--mode') === 'off' || flag('--mode') === 'core') console.log(`  “${flag('--mode')}”模式下例题${m.hidden.examples ? '已隐藏' : '!! 仍然显示'}`);
  }
  console.log(`\n截图和 metrics.json 在 ${OUT}`);
})();
