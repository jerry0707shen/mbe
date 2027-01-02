// Usage: node qa-pages.js [subject …] [--shots N]
// Loads every subject at three widths and reports console errors, horizontal
// overflow, clipped diagram text and unresolved links. With --shots N it also
// saves N evenly spaced figures per subject (phone and desktop) for a visual check.
const { chromium } = require('playwright');
const fs = require('fs');
const BASE = process.env.READER_BASE || 'http://127.0.0.1:8765/bar-study-notes/';
const ALL = ['civpro', 'conlaw', 'contracts', 'criminal', 'evidence', 'property', 'torts'];
(async () => {
  const argv = process.argv.slice(2);
  const shots = argv.includes('--shots') ? +argv[argv.indexOf('--shots') + 1] : 0;
  const subjects = argv.filter((a, k) => !a.startsWith('--') && argv[k - 1] !== '--shots');
  const keys = subjects.length ? subjects : ALL;
  const browser = await chromium.launch();
  let bad = 0;
  for (const key of keys) {
    for (const width of [390, 820, 1280]) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
      const page = await ctx.newPage();
      const errors = [];
      page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
      page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
      await page.goto(BASE + '#' + key + '-overview', { waitUntil: 'networkidle' });
      await page.waitForSelector('#book .chapter', { timeout: 20000 });
      await page.waitForTimeout(400);
      // The reader shows one chapter at a time; lay out all of them for the checks.
      await page.evaluate(() => { for (const c of document.querySelectorAll('#book > .chapter')) c.hidden = false; });
      const r = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const out = { vw, scrollW: document.documentElement.scrollWidth, wide: [], clipped: [], deadLinks: [], figs: 0, tbls: 0, scrollTbls: 0, scrollRel: 0, scrollTree: 0, emptyFig: 0 };
        const desc = (el) => {
          const fig = el.closest('figure');
          const cap = fig ? (fig.querySelector('figcaption')?.innerText || '').slice(0, 40) : '';
          return `${el.tagName.toLowerCase()}.${String(el.className.baseVal ?? el.className).split(' ').slice(0, 2).join('.')} ${cap} :: ${(el.innerText || '').slice(0, 30).replace(/\n/g, ' ')}`;
        };
        for (const el of document.querySelectorAll('#book *')) {
          const b = el.getBoundingClientRect();
          if (!b.width) continue;
          if (b.right > vw + 1 && !el.closest('.tbl-scroll, .rl-wrap, .tree')) out.wide.push(desc(el));
        }
        // Text boxes inside diagrams whose content is cut off.
        for (const el of document.querySelectorAll('#book .dg *')) {
          if (el.closest('svg')) continue;
          const cs = getComputedStyle(el);
          if ((cs.overflowX === 'hidden' || cs.overflowY === 'hidden') && (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1)) out.clipped.push(desc(el));
        }
        out.figs = document.querySelectorAll('#book figure.fig').length;
        out.tbls = document.querySelectorAll('#book figure.tbl').length;
        for (const el of document.querySelectorAll('#book .tbl-scroll')) if (el.scrollWidth > el.clientWidth + 1) out.scrollTbls++;
        for (const el of document.querySelectorAll('#book .rl-wrap')) if (el.scrollWidth > el.clientWidth + 1) out.scrollRel++;
        for (const el of document.querySelectorAll('#book .tree')) if (el.scrollWidth > el.clientWidth + 1) out.scrollTree++;
        for (const el of document.querySelectorAll('#book figure.fig .dg')) if (!el.innerText.trim() && !el.querySelector('svg')) out.emptyFig++;
        for (const a of document.querySelectorAll('#book a[href^="#"]')) {
          const id = decodeURIComponent(a.getAttribute('href').slice(1));
          if (id && !document.getElementById(id) && !/^(civpro|conlaw|contracts|criminal|evidence|property|torts)-/.test(id)) out.deadLinks.push(id);
        }
        out.wide = out.wide.slice(0, 8); out.clipped = out.clipped.slice(0, 8); out.deadLinks = out.deadLinks.slice(0, 8);
        return out;
      });
      const problems = [];
      if (errors.length) problems.push('console: ' + errors.slice(0, 3).join(' | '));
      if (r.scrollW > r.vw + 1) problems.push(`page overflows: ${r.scrollW} > ${r.vw}`);
      if (r.wide.length) problems.push('wide: ' + r.wide.join(' ;; '));
      if (r.clipped.length) problems.push('clipped: ' + r.clipped.join(' ;; '));
      if (r.deadLinks.length) problems.push('dead links: ' + r.deadLinks.join(', '));
      if (r.emptyFig) problems.push(`empty figures: ${r.emptyFig}`);
      bad += problems.length;
      console.log(`${key} @${width}: 图 ${r.figs} 表 ${r.tbls}（需横向滚动：表 ${r.scrollTbls}，关系图 ${r.scrollRel}，树 ${r.scrollTree}） ${problems.length ? 'PROBLEMS\n   ' + problems.join('\n   ') : 'ok'}`);
      if (shots && (width === 390 || width === 1280)) {
        const dir = `${process.env.READER_SHOTS || '/tmp/claude-0/s/947319725202/scratchpad/shots'}/qa/${key}`;
        fs.mkdirSync(dir, { recursive: true });
        const figs = await page.$$('#book figure.fig');
        const step = Math.max(1, Math.floor(figs.length / shots));
        for (let k = 0, n = 0; k < figs.length && n < shots; k += step, n++) {
          // Only the figure's own chapter is laid out while it is photographed.
          await figs[k].evaluate((f) => { for (const c of document.querySelectorAll('#book > .chapter')) c.hidden = c !== f.closest('.chapter'); f.scrollIntoView({ block: 'start' }); });
          await figs[k].screenshot({ path: `${dir}/${width}-${String(k + 1).padStart(3, '0')}.png` });
        }
      }
      await ctx.close();
    }
  }
  await browser.close();
  console.log(bad ? `共 ${bad} 类问题` : '全部正常');
})();
