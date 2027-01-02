// node sheet.js <dir> <prefix> <out.png> [cols] [from] [to] — contact sheet of PNGs whose names start with prefix.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const [dir, prefix, out, cols = '3', from = '0', to = '999'] = process.argv.slice(2);
  const files = fs.readdirSync(dir).filter((f) => f.startsWith(prefix) && f.endsWith('.png')).sort().slice(+from, +to);
  const html = `<body style="margin:0;background:#888"><div style="columns:${cols};column-gap:10px;padding:10px">` +
    files.map((f) => `<div style="background:#fff;break-inside:avoid;margin-bottom:10px"><div style="font:12px sans-serif;padding:2px 6px;background:#222;color:#fff">${f}</div><img src="data:image/png;base64,${fs.readFileSync(path.resolve(dir, f)).toString('base64')}" style="width:100%;display:block"></div>`).join('') + '</div></body>';
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1900, height: 1000 } });
  await page.setContent(html, { waitUntil: 'load' });
  await page.waitForTimeout(400);
  await page.screenshot({ path: out, fullPage: true });
  await browser.close();
  console.log(out, files.length);
})();
