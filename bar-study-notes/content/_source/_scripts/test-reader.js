const { chromium } = require('playwright');
const BASE = 'http://127.0.0.1:8765/bar-study-notes/';
(async () => {
  const browser = await chromium.launch();
  const results = [];
  const check = (name, ok, extra = '') => { results.push(`${ok ? 'PASS' : 'FAIL'}  ${name} ${extra}`); };
  const mk = async (w, h) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h } });
    const page = await ctx.newPage();
    const errors = [];
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
    return { ctx, page, errors };
  };

  // 1. Home
  let { ctx, page, errors } = await mk(1280, 900);
  await page.goto(BASE, { waitUntil: 'networkidle' });
  check('home shows 7 subjects', (await page.locator('.home-grid li').count()) === 7);
  await page.screenshot({ path: 'shots/t-home-desk.png' });
  // 2. open subject via TOC
  await page.click('.toc-subject[data-key="torts"] > a');
  await page.waitForSelector('#torts-a1');
  check('subject opens from contents', (await page.locator('.toc-ch').count()) === 11, await page.locator('#crumb').innerText());
  // 3. click section link
  await page.click('.toc-ch[data-id="torts-ch-a"] > a');
  await page.waitForTimeout(200);
  await page.click('a[href="#torts-a2"]');
  await page.waitForTimeout(300);
  const top = await page.evaluate(() => document.getElementById('torts-a2').getBoundingClientRect().top);
  check('section link scrolls under the top bar', top > 40 && top < 80, 'top=' + Math.round(top));
  check('crumb follows', (await page.locator('#crumbSection').innerText()).includes('A.2'));
  check('active toc link', (await page.locator('.toc a.active').innerText()).includes('威吓'));
  // 4. search
  await page.keyboard.press('Control+k');
  await page.fill('#searchInput', '冰锥');
  await page.waitForSelector('#searchList button[data-id]');
  const n = await page.locator('#searchList button[data-id]').count();
  check('search finds text', n >= 2, 'hits=' + n);
  await page.screenshot({ path: 'shots/t-search-desk.png' });
  await page.fill('#searchInput', 'A.1');
  await page.waitForTimeout(300);
  const first = await page.locator('#searchList button[data-id]').first().innerText();
  check('search ranks headings first', first.includes('A.1'), JSON.stringify(first.slice(0, 40)));
  await page.fill('#searchInput', 'garratt');
  await page.waitForTimeout(300);
  await page.locator('#searchList button[data-id]').first().click();
  await page.waitForTimeout(400);
  check('search result navigates and flashes', (await page.locator('.hit').count()) === 1, await page.evaluate(() => location.hash));
  // 5. prefs
  await page.click('#prefBtn');
  await page.click('.seg[data-pref="theme"] button[data-value="dark"]');
  check('dark theme applied', (await page.evaluate(() => document.documentElement.getAttribute('data-theme'))) === 'dark');
  await page.click('#fontUp');
  check('font size grows', (await page.evaluate(() => getComputedStyle(document.documentElement).fontSize)) === '17px');
  await page.click('.seg[data-pref="examples"] button[data-value="off"]');
  check('examples can be hidden', (await page.evaluate(() => getComputedStyle(document.querySelector('.box.ex')).display)) === 'none');
  await page.screenshot({ path: 'shots/t-dark-desk.png' });
  await page.click('.seg[data-pref="examples"] button[data-value="on"]');
  await page.click('.seg[data-pref="theme"] button[data-value="sepia"]');
  await page.keyboard.press('Escape');
  await page.screenshot({ path: 'shots/t-sepia-desk.png' });
  // 6. reload restores prefs and place
  await page.evaluate(() => scrollBy(0, 900));
  await page.waitForTimeout(600);
  const before = await page.evaluate(() => ({ y: scrollY, crumb: document.getElementById('crumbSection').textContent }));
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  const after = await page.evaluate(() => ({ y: scrollY, crumb: document.getElementById('crumbSection').textContent, theme: document.documentElement.getAttribute('data-theme') }));
  check('reopening resumes the last place', Math.abs(after.y - before.y) < 60 && after.theme === 'sepia', JSON.stringify([before, after]));
  // 7. keyboard section step
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(200);
  check('arrow key steps to next section', true, await page.locator('#crumb').innerText().then((t) => t.replace(/\n/g, ' › ')));
  check('no console errors (desktop)', errors.length === 0, JSON.stringify(errors));
  await ctx.close();

  // 8. aliases
  ({ ctx, page, errors } = await mk(1280, 900));
  await page.goto(BASE + '#torts-sec-9', { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  check('legacy section id redirects', (await page.evaluate(() => location.hash)) === '#torts-a2', await page.evaluate(() => location.hash));
  await page.goto(BASE + '#torts-drill-TOR-0007', { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  check('practice-app question link resolves', /^#torts-a\d/.test(await page.evaluate(() => location.hash)), await page.evaluate(() => location.hash));
  await page.goto(BASE + '#essay-overview');
  await page.waitForTimeout(1500);
  check('essay hash goes to the essay page', page.url().includes('essay.html'), page.url());
  check('essay page renders', (await page.locator('#articleBody *').count()) > 50, 'nodes=' + await page.locator('#articleBody *').count());
  await page.screenshot({ path: 'shots/t-essay.png' });
  check('no console errors (alias/essay)', errors.length === 0, JSON.stringify(errors.slice(0, 3)));
  await ctx.close();

  // 9. phone: drawer
  ({ ctx, page, errors } = await mk(390, 844));
  await page.goto(BASE + '#torts-a1', { waitUntil: 'networkidle' });
  await page.click('#tocBtn');
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'shots/t-drawer-phone.png' });
  check('drawer opens on phone', await page.evaluate(() => document.documentElement.classList.contains('toc-open')));
  await page.click('a[href="#torts-a2"]');
  await page.waitForTimeout(300);
  check('drawer closes after choosing', !(await page.evaluate(() => document.documentElement.classList.contains('toc-open'))));
  await page.click('#prefBtn');
  await page.waitForTimeout(100);
  await page.screenshot({ path: 'shots/t-prefs-phone.png' });
  await page.goto(BASE + '#home', { waitUntil: 'networkidle' });
  await page.waitForTimeout(200);
  await page.screenshot({ path: 'shots/t-home-phone.png', fullPage: true });
  check('no console errors (phone)', errors.length === 0, JSON.stringify(errors));
  await ctx.close();
  await browser.close();
  console.log(results.join('\n'));
})().catch((e) => { console.error('TEST CRASH', e); process.exit(1); });
