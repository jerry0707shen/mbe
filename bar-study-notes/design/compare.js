// Comparison pictures of the candidate visual systems, all starting at the same place in the text so that
// one can see how much each of them fits on a screen of the same size.
//
//   node design/compare.js [--out <dir>] [--start <selector>] [--themes <dir>]
//
// Writes, into <out> (default design/compare):
//   desk-<id>.png      each system on a 1280 × 1300 desktop screen (without the list of chapters at the left), from the start of section F.3
//   phone-<id>.png     each system on a 390 × 1400 phone screen, same place
//   phones.png         the five phone screens side by side (now, A, B, C, D)
//   desks.png          the desktop screens in a grid, reduced
// Needs the local server (python3 -m http.server 8765 in the repository root).
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const flag = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : null);
const OUT = flag('--out') || path.join(__dirname, 'compare');
const START = flag('--start') || '#torts-f3';
const BASE = process.env.READER_BASE || 'http://127.0.0.1:8765/bar-study-notes/';   // READER_BASE: another copy of the site
const THEMES = flag('--themes') || path.join(__dirname, 'themes');
const LIST = [['current', '现在'], ['a', 'A 大纲式'], ['b', 'B 栏标式'], ['c', 'C 素卡式'], ['d', 'D 对照式']]
  .filter(([id]) => id === 'current' || fs.existsSync(path.join(THEMES, id + '.css')));
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  const ratios = {};
  for (const prof of [{ key: 'desk', width: 1280, height: 1300, scale: 1 }, { key: 'phone', width: 390, height: 1400, scale: 2 }]) {
    let base = 0;
    for (const [id] of LIST) {
      const css = id === 'current' ? '' : fs.readFileSync(path.join(THEMES, id + '.css'), 'utf8');
      const hookPath = path.join(THEMES, id + '.js');
      const hook = id !== 'current' && fs.existsSync(hookPath) ? fs.readFileSync(hookPath, 'utf8') : '';
      const page = await browser.newPage({ viewport: { width: prof.width, height: prof.height }, deviceScaleFactor: prof.scale });
      await page.goto(BASE + 'design/sample.html');
      const h = await page.evaluate(({ css, hook, id, start }) => {
        document.documentElement.dataset.design = id;
        document.getElementById('theme-css').textContent = css;
        if (hook) new Function('document', hook)(document);
        dispatchEvent(new Event('resize'));
        const el = document.querySelector(start);
        const bar = document.querySelector('.topbar')?.getBoundingClientRect().height || 0;
        scrollTo(0, Math.max(0, el.getBoundingClientRect().top + scrollY - bar - 6));
        return document.querySelector('.book').getBoundingClientRect().height;
      }, { css, hook, id, start: START });
      await page.waitForTimeout(200);
      // On the desktop the list of chapters at the left is the same in every system: leave it out of the picture.
      const edge = prof.key === 'desk' ? await page.evaluate(() => ({ side: Math.round(document.querySelector('.side')?.getBoundingClientRect().right || 0), bar: Math.round(document.querySelector('.topbar')?.getBoundingClientRect().bottom || 0) })) : null;
      await page.screenshot({ path: path.join(OUT, `${prof.key}-${id}.png`), ...(edge && edge.side > 0 && edge.side < prof.width / 2 ? { clip: { x: edge.side, y: edge.bar, width: prof.width - edge.side, height: prof.height - edge.bar } } : {}) });
      await page.close();
      if (id === 'current') base = h;
      (ratios[id] = ratios[id] || {})[prof.key] = Math.round((h / base) * 100);
    }
  }
  // Sheets: the screens side by side under their names.
  const sheet = async (file, key, cols, shown, gap) => {
    const cells = LIST.map(([id, name]) => `<figure><figcaption><b>${name}</b><span>${id === 'current' ? '篇幅 100%' : '篇幅 ' + ratios[id][key] + '%'}</span></figcaption><img src="file://${path.join(OUT, `${key}-${id}.png`)}" width="${shown}"></figure>`).join('');
    const html = `<!DOCTYPE html><meta charset="utf-8"><style>
      body { margin: 0; padding: ${gap}px; background: #e9ecef; font: 15px/1.3 -apple-system, "PingFang SC", "Noto Sans CJK SC", "WenQuanYi Zen Hei", sans-serif; }
      main { display: grid; grid-template-columns: repeat(${cols}, ${shown}px); gap: ${gap}px; }
      figure { margin: 0; } img { display: block; border: 1px solid #c9d0d8; background: #fff; }
      figcaption { display: flex; justify-content: space-between; align-items: baseline; padding: 0 2px 8px; color: #0d1116; }
      figcaption b { font-size: 18px; } figcaption span { color: #5d6773; font-size: 13px; }
    </style><main>${cells}</main>`;
    const tmp = path.join(OUT, `_${key}.html`);
    fs.writeFileSync(tmp, html);
    const rows = Math.ceil(LIST.length / cols);
    const width = cols * shown + (cols + 1) * gap;
    const page = await browser.newPage({ viewport: { width, height: 800 }, deviceScaleFactor: key === 'phone' ? 1.5 : 1 });
    await page.goto('file://' + tmp);
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT, file), fullPage: true });
    await page.close();
    fs.unlinkSync(tmp);
    void rows;
  };
  await sheet('phones.png', 'phone', LIST.length, 390, 24);
  await sheet('desks.png', 'desk', 2, 1000, 24);
  await browser.close();
  fs.writeFileSync(path.join(OUT, 'ratios.json'), JSON.stringify(ratios, null, 1));
  console.log('篇幅（样章总高度，现在 = 100%）：' + LIST.map(([id, name]) => `${name} 电脑 ${ratios[id].desk}% 手机 ${ratios[id].phone}%`).join('；'));
  console.log('图在 ' + OUT);
})();
