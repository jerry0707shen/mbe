// Screenshots of real pages of the reader, for checking a design on the whole book and not only on the sample.
//
//   node design/pageshots.js --hash torts-f3 --out <dir>
//     [--base http://127.0.0.1:8765/bar-study-notes/]   which copy of the site (default: the repository, served on 8765)
//     [--profile desk|tablet|phone]                      1280×900, 820×1100, 390×844 (phone at 2×); default desk
//     [--prefs '{"theme":"dark","examples":"core","font":"song","width":"wide","size":17}']   reading settings
//     [--screens 3]                                      how many screens to take, scrolling down from the target (default 2)
//     [--sel '.box.trap']                                start at the first element matching this inside the target instead
//     [--panel prefs|toc|search:<words>]                 open the settings panel, the contents (phone) or the search with these words
//     [--full]                                           one picture of the whole chapter instead (reduced; for rhythm and spacing)
//     [--name prefix]                                    file name prefix (default: the hash)
//
//   --hash takes what the reader takes after "#": "" (cover), torts-overview, torts-f3, torts-ch-t (appendix), torts-glossary …
// Prints the size of the page, sideways overflow, errors from the page, and the names of the pictures.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const opt = (name, fallback = null) => (args.includes(name) ? args[args.indexOf(name) + 1] : fallback);
const BASE = opt('--base', 'http://127.0.0.1:8765/bar-study-notes/');
const HASH = opt('--hash', '');
const OUT = opt('--out');
if (!OUT) { console.error('用法：node design/pageshots.js --hash <编号> --out <目录> [--base 网址] [--profile desk|tablet|phone] [--prefs JSON] [--screens N] [--sel 选择器] [--panel prefs|toc|search:词] [--full] [--name 前缀]'); process.exit(2); }
const PROFILES = { desk: { width: 1280, height: 900, scale: 1 }, tablet: { width: 820, height: 1100, scale: 1 }, phone: { width: 390, height: 844, scale: 2 } };
const profKey = opt('--profile', 'desk');
const prof = PROFILES[profKey];
if (!prof) { console.error('profile 只能是 desk、tablet、phone'); process.exit(2); }
let prefs = null;
try { prefs = opt('--prefs') ? JSON.parse(opt('--prefs')) : null; } catch (e) { console.error('--prefs 不是合法的 JSON'); process.exit(2); }
const screens = Math.max(1, +opt('--screens', 2));
const panel = opt('--panel');
const sel = opt('--sel');
const name = opt('--name', HASH || 'cover');
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: prof.width, height: prof.height }, deviceScaleFactor: prof.scale });
  if (prefs) await ctx.addInitScript((p) => { try { localStorage.setItem('barnotes_prefs', JSON.stringify(p)); } catch (e) {} }, prefs);
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  await page.goto(BASE + (HASH ? '#' + HASH : ''), { waitUntil: 'networkidle' });
  if (HASH) await page.waitForSelector('#book .chapter:not([hidden])', { timeout: 20000 });
  await page.waitForTimeout(500);
  const files = [];
  const shot = async (suffix, options = {}) => {
    const file = path.join(OUT, `${name}-${profKey}${suffix}.png`);
    await page.screenshot({ path: file, ...options });
    files.push(file);
  };

  if (sel) {
    const found = await page.evaluate(({ id, sel }) => {
      const scope = (id && document.getElementById(id)) || document;
      const start = scope.matches && scope.matches('.sec-h, .sub-h') ? scope.closest('section') || scope : scope;
      const el = start.querySelector(sel) || document.querySelector(sel);
      if (!el) return false;
      const bar = document.querySelector('.topbar')?.getBoundingClientRect().height || 0;
      scrollTo(0, Math.max(0, el.getBoundingClientRect().top + scrollY - bar - 8));
      return true;
    }, { id: HASH, sel });
    if (!found) console.log(`没有找到 ${sel}`);
    await page.waitForTimeout(250);
  }

  if (opt('--full') !== null || args.includes('--full')) {
    // The whole chapter in one picture, reduced to a strip that can be looked at in one go.
    const box = await page.evaluate(() => { const el = document.querySelector('#book .chapter:not([hidden])') || document.querySelector('#book'); const r = el.getBoundingClientRect(); return { top: r.top + scrollY, height: r.height, width: document.documentElement.clientWidth }; });
    const max = 16000;
    const height = Math.min(box.height, max);
    await page.setViewportSize({ width: prof.width, height: Math.min(Math.ceil(height), 12000) });
    await page.evaluate((y) => scrollTo(0, y), Math.max(0, box.top - 50));
    await page.waitForTimeout(300);
    await shot('-full');
    console.log(`整章高 ${Math.round(box.height)}px` + (box.height > max ? `（只截了前 ${max}px）` : ''));
  } else if (panel) {
    if (panel === 'prefs') await page.click('#prefBtn');
    else if (panel === 'toc') { if (await page.locator('#tocBtn').isVisible()) await page.click('#tocBtn'); }
    else if (panel.startsWith('search')) {
      await page.click('#searchBtn');
      const words = panel.includes(':') ? panel.slice(panel.indexOf(':') + 1) : '';
      if (words) { await page.fill('#searchInput', words); await page.waitForTimeout(1500); }
    } else { console.error('--panel 只能是 prefs、toc、search:词'); process.exit(2); }
    await page.waitForTimeout(400);
    await shot('-' + panel.split(':')[0]);
  } else {
    for (let k = 0; k < screens; k++) {
      await shot(screens > 1 ? `-${k + 1}` : '');
      const more = await page.evaluate(() => { const bar = document.querySelector('.topbar')?.getBoundingClientRect().height || 0; const before = scrollY; scrollBy(0, innerHeight - bar - 40); return scrollY > before; });
      if (!more) break;
      await page.waitForTimeout(200);
    }
  }

  const info = await page.evaluate(() => {
    const chapter = document.querySelector('#book .chapter:not([hidden])');
    const root = document.documentElement;
    const wide = [];
    for (const el of document.querySelectorAll('#book *')) {
      if (el.closest('.tbl-scroll, .dg-scroll, .fig-scroll, svg')) continue;
      const r = el.getBoundingClientRect();
      if (r.width && r.right > root.clientWidth + 1) { wide.push((el.getAttribute('class') || el.tagName).slice(0, 40)); if (wide.length > 5) break; }
    }
    return { chapterHeight: chapter ? Math.round(chapter.getBoundingClientRect().height) : null, overflow: root.scrollWidth - root.clientWidth, wide, theme: root.dataset.theme || 'light', examples: root.dataset.examples || 'on', fontSize: getComputedStyle(document.body).fontSize };
  });
  console.log(`${profKey} ${prof.width}×${prof.height} #${HASH || '(封面)'}：` + (info.chapterHeight ? `本章高 ${info.chapterHeight}px，` : '') + `横向溢出 ${info.overflow}px` + (info.wide.length ? `（${info.wide.join('、')}）` : '') + `，配色 ${info.theme}，阅读方式 ${info.examples}，正文字号 ${info.fontSize}`);
  if (errors.length) console.log('页面报错：' + errors.slice(0, 5).join(' | '));
  console.log(files.join('\n'));
  await browser.close();
})();
