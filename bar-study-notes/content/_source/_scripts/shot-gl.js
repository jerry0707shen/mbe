const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const BASE = 'http://127.0.0.1:8766/bar-study-notes/';
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 1100 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errs = [];
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(BASE + '#torts-glossary', { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'preview-en/电脑-术语表.png' });
  const n = await page.evaluate(() => ({ rows: document.querySelectorAll('.gl > div').length, refs: document.querySelectorAll('.gl-ref').length, toc: [...document.querySelectorAll('.toc-ch > a')].map((a) => a.textContent).slice(-2) }));
  console.log(JSON.stringify(n), errs.join('|') || 'no console errors');
  await browser.close();
})();
