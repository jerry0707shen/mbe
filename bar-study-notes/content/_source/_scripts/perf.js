const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  for (const [w, h, label, cpu] of [[1280, 900, 'desktop', 1], [390, 844, 'phone (4x CPU slowdown)', 4]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h } });
    const page = await ctx.newPage();
    if (cpu > 1) { const c = await ctx.newCDPSession(page); await c.send('Emulation.setCPUThrottlingRate', { rate: cpu }); }
    for (const key of process.argv.slice(2)) {
      const t0 = Date.now();
      await page.goto(`http://127.0.0.1:8765/bar-study-notes/#${key}-overview`, { waitUntil: 'load' });
      await page.waitForFunction((k) => document.querySelector(`#bookContent, .book .chapter`) && document.querySelectorAll('.book .chapter').length > 1, key, { timeout: 60000 });
      const t1 = Date.now();
      const info = await page.evaluate(() => ({ nodes: document.querySelectorAll('*').length, height: document.documentElement.scrollHeight }));
      // time to jump to a late section
      const t2 = Date.now();
      await page.evaluate(() => { const s = document.querySelectorAll('.sec'); location.hash = '#' + s[s.length - 1].id; });
      await page.waitForTimeout(100);
      const t3 = Date.now();
      console.log(`${label} ${key}: open ${t1 - t0} ms, nodes ${info.nodes}, height ${info.height}px, jump ${t3 - t2 - 100} ms`);
    }
    await ctx.close();
  }
  await browser.close();
})();
