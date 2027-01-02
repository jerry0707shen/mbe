#!/usr/bin/env node
// Render the figures and tables of one source file the way the reader shows them, on a desktop and on a
// phone, and report what can be measured about them: size, sideways scrolling, smallest text, clipped or
// overlapping boxes. Use it after drawing or changing a figure, then look at the pictures.
//
//   node tools/figshots.mjs torts A-1                   every figure and table of content/torts/A-1.md
//   node tools/figshots.mjs torts A-1 --only 3,7        only the 3rd and the 7th
//   node tools/figshots.mjs torts A-1 --out /tmp/figs   where to put the pictures and index.json
//   node tools/figshots.mjs torts A-1 --no-shots        measure only
//
// The file is built into a throwaway copy of the site, so it does not touch subjects/ and several runs can
// go on at once. Needs Playwright with Chromium; the build itself does not.

import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, readdirSync, cpSync, existsSync, rmSync, statSync } from 'node:fs';
import { join, dirname, extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { createRequire } from 'node:module';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const opt = (name) => { const k = argv.indexOf(name); return k >= 0 ? argv[k + 1] : null; };
const flag = (name) => argv.includes(name);
const valued = new Set(['--out', '--only']);
const pos = argv.filter((a, k) => !a.startsWith('--') && !valued.has(argv[k - 1]));
const [subject, unit] = pos;
if (!subject || !unit) { console.error('用法：node tools/figshots.mjs <科目> <文件名，如 A-1> [--only 3,7] [--out 目录] [--no-shots]'); process.exit(2); }
const src = join(ROOT, 'content', subject, `${unit}.md`);
if (!existsSync(src)) { console.error(`找不到 ${src}`); process.exit(2); }
const only = opt('--only') ? new Set(opt('--only').split(',').map(Number)) : null;
const out = resolve(opt('--out') || join(tmpdir(), 'figshots', `${subject}-${unit}`));
const shots = !flag('--no-shots');

const front = (text) => Object.fromEntries((text.match(/^---\n([\s\S]*?)\n---/)?.[1] || '').split('\n').map((l) => l.split(/:\s*/, 2)).filter((p) => p.length === 2));
const text = readFileSync(src, 'utf8');
const meta = front(text);
const codes = [...text.matchAll(/^#{2,3} (\S+)\s/gm)].map((m) => m[1]);
const parts = readdirSync(join(ROOT, 'content', subject)).filter((f) => f.endsWith('.md'))
  .filter((f) => front(readFileSync(join(ROOT, 'content', subject, f), 'utf8')).chapter === meta.chapter);

// 1. A throwaway copy of the site that holds only this chapter.
const site = join(mkdtempSync(join(tmpdir(), 'figsite-')), 'bar-study-notes');
mkdirSync(join(site, 'content', subject), { recursive: true });
for (const f of ['index.html', 'reader.css', 'reader.js', 'manifest.webmanifest']) if (existsSync(join(ROOT, f))) cpSync(join(ROOT, f), join(site, f));
cpSync(join(ROOT, 'tools'), join(site, 'tools'), { recursive: true });
for (const f of ['skeleton.json', 'drills.json', 'glossary', 'outline']) if (existsSync(join(ROOT, 'content', f))) cpSync(join(ROOT, 'content', f), join(site, 'content', f), { recursive: true });
for (const f of parts) cpSync(join(ROOT, 'content', subject, f), join(site, 'content', subject, f));
const build = spawnSync(process.execPath, ['tools/build.mjs', subject], { cwd: site, encoding: 'utf8' });
if (!existsSync(join(site, 'subjects', `${subject}.html`))) { console.error(build.stdout + build.stderr); console.error('构建失败，没有生成页面。'); process.exit(1); }
const buildErrors = (build.stdout + build.stderr).split('\n').filter((l) => /错误|找不到对应的章节/.test(l) && l.includes(`${unit}.md`));

// 2. Serve it.
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png' };
const server = createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const file = join(dirname(site), p);
  if (!file.startsWith(dirname(site)) || !existsSync(file) || statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${server.address().port}/bar-study-notes/`;

// 3. Open the chapter and measure every figure of this file. Each run starts a browser, so only a few run
// at the same time; the others wait for a free slot.
const SLOTS = 6;
const slotDir = join(tmpdir(), 'figshots-slots');
mkdirSync(slotDir, { recursive: true });
let slot = null;
while (!slot) {
  for (let k = 0; k < SLOTS && !slot; k++) {
    const dir = join(slotDir, `slot-${k}`);
    try { mkdirSync(dir); slot = dir; } catch {
      try { if (Date.now() - statSync(dir).mtimeMs > 240000) rmSync(dir, { recursive: true, force: true }); } catch { /* taken or gone */ }
    }
  }
  if (!slot) await new Promise((ok) => setTimeout(ok, 400 + Math.random() * 600));
}
process.on('exit', () => { try { rmSync(slot, { recursive: true, force: true }); } catch { /* nothing to free */ } });
let chromium;
try { ({ chromium } = createRequire(import.meta.url)('playwright')); } catch { console.error('需要 Playwright（npm i playwright，并装好 Chromium）。'); process.exit(1); }
const browser = await chromium.launch();
const PROFILES = [
  { key: 'desk', label: '电脑', viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1.5 },
  { key: 'phone', label: '手机', viewport: { width: 390, height: 844 }, deviceScaleFactor: 1.5, isMobile: true, hasTouch: true },
];
const firstId = meta.chapter === '0' ? `${subject}-overview` : `${subject}-ch-${String(meta.chapter).toLowerCase()}`;
mkdirSync(out, { recursive: true });
const figures = [];
for (const profile of PROFILES) {
  const ctx = await browser.newContext({ viewport: profile.viewport, deviceScaleFactor: profile.deviceScaleFactor, isMobile: profile.isMobile, hasTouch: profile.hasTouch });
  const page = await ctx.newPage();
  await page.goto(base + '#' + firstId, { waitUntil: 'networkidle' });
  await page.waitForSelector('section.chapter:not([hidden])');
  await page.waitForTimeout(250);
  const found = await page.evaluate(({ codes, wholeChapter, firstPart }) => {
    const chapter = document.querySelector('section.chapter:not([hidden])');
    const want = new Set(codes);
    const rows = [];
    const visible = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
    const ownText = (el) => [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim();
    for (const fig of chapter.querySelectorAll('figure.fig, figure.tbl')) {
      const sec = fig.closest('section.sub, section.sec');
      const code = sec?.querySelector(':scope > h2 .code, :scope > h3 .code')?.textContent.trim() || '';
      if (!wholeChapter && !(sec ? want.has(code) : firstPart)) continue;
      const n = rows.length + 1;
      fig.setAttribute('data-fs', n);
      const rect = fig.getBoundingClientRect();
      const kind = [...fig.classList].find((c) => c.startsWith('dg-'))?.slice(3) || (fig.classList.contains('tbl') ? `table(${[...fig.classList].find((c) => c.startsWith('cols-'))?.slice(5) || '?'}列)` : '?');
      // Sideways scrolling.
      let scrollX = 0;
      for (const box of [fig, ...fig.querySelectorAll('*')]) if (box.scrollWidth > box.clientWidth + 4 && /auto|scroll/.test(getComputedStyle(box).overflowX)) scrollX = Math.max(scrollX, box.scrollWidth - box.clientWidth);
      // Text sizes, clipped boxes, boxes that stick out of the figure.
      let minFont = 99, tiny = 0, clipped = 0, clippedSample = '', longest = 0, longestText = '', outside = 0;
      const leaf = [];
      for (const el of fig.querySelectorAll('*')) {
        if (!visible(el)) continue;
        const own = ownText(el);
        const cs = getComputedStyle(el);
        if (own) {
          const size = parseFloat(cs.fontSize);
          if (size < minFont) minFont = size;
          if (size < 11) tiny++;
        }
        if (/hidden|clip/.test(cs.overflowX + cs.overflowY) && (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1) && el.textContent.trim()) { clipped++; clippedSample ||= el.textContent.trim().slice(0, 24); }
        const r = el.getBoundingClientRect();
        if (!scrollX && own && (r.right > rect.right + 2 || r.left < rect.left - 2)) outside++;
        if (el.matches('.fl-box, .rl-node, .tr-node, .col, .eq-item, .ld-text, .ns-label, .tl-body, .bal-side, .fl-side-box, .ld-end')) leaf.push(el);
        if (el.matches('.fl-text, .rl-text, .tr-node > b, .eq-item, .ld-text, .ns-label, .col li, .col-title, .bal-side li, .tl-body > b')) {
          const t = el.textContent.trim().replace(/\s+/g, ' ');
          // A Latin letter takes about half the room of a Chinese character.
          const len = Math.round([...t].reduce((n, ch) => n + (ch.charCodeAt(0) > 0x2e7f ? 1 : 0.5), 0));
          if (len > longest) { longest = len; longestText = t.slice(0, 48); }
        }
      }
      // Boxes of a relation diagram are placed by coordinates and can land on top of each other.
      let overlap = 0;
      const nodes = [...fig.querySelectorAll('.rl-node')].map((el) => el.getBoundingClientRect());
      for (let a = 0; a < nodes.length; a++) for (let b = a + 1; b < nodes.length; b++) {
        const w = Math.min(nodes[a].right, nodes[b].right) - Math.max(nodes[a].left, nodes[b].left);
        const h = Math.min(nodes[a].bottom, nodes[b].bottom) - Math.max(nodes[a].top, nodes[b].top);
        if (w > 4 && h > 4) overlap++;
      }
      const narrow = leaf.filter((el) => { const r = el.getBoundingClientRect(); return r.width < 84 && el.textContent.trim().length > 8; }).length;
      rows.push({ n, id: fig.id, kind, code, section: sec?.querySelector(':scope > h2 .ttl, :scope > h3 .ttl')?.textContent.trim() || '（章首）',
        caption: [fig.querySelector('figcaption .fig-no')?.textContent, [...(fig.querySelector('figcaption')?.childNodes || [])].filter((x) => !x.classList?.contains('fig-no')).map((x) => x.textContent).join('')].filter(Boolean).join(' ').trim().replace(/\s+/g, ' '),
        w: Math.round(rect.width), h: Math.round(rect.height), scrollX, minFont: minFont === 99 ? null : Math.round(minFont * 10) / 10, tiny, clipped, clippedSample, outside, overlap, narrow, longest, longestText,
        rowsCount: fig.querySelectorAll('tbody tr').length || null });
    }
    return rows;
  }, { codes, wholeChapter: parts.length === 1, firstPart: String(meta.part || '1') === '1' });
  for (const row of found) {
    if (only && !only.has(row.n)) continue;
    let rec = figures.find((f) => f.n === row.n);
    if (!rec) figures.push(rec = { n: row.n, id: row.id, kind: row.kind, code: row.code, section: row.section, caption: row.caption });
    const flags = [];
    if (row.scrollX) flags.push(`要横向滚动 ${row.scrollX}px`);
    if (row.tiny) flags.push(`${row.tiny} 处字号小于 11px（最小 ${row.minFont}px）`);
    if (row.clipped) flags.push(`${row.clipped} 处文字被截断（如“${row.clippedSample}”）`);
    if (row.outside) flags.push(`${row.outside} 处文字伸出图外`);
    if (row.overlap) flags.push(`${row.overlap} 对节点重叠`);
    if (row.narrow) flags.push(`${row.narrow} 个框过窄（不足 84px 却有较长文字）`);
    if (row.h > (profile.key === 'desk' ? 1100 : 1900)) flags.push(`很高（${row.h}px）`);
    if (row.longest > 44 && !row.kind.startsWith('table')) flags.push(`有一处文字过长（约 ${row.longest} 个汉字宽：“${row.longestText}…”）`);
    rec[profile.key] = { w: row.w, h: row.h, flags };
    if (shots) {
      const file = join(out, `${String(row.n).padStart(2, '0')}-${profile.key}.png`);
      // Bring the figure into the window and cut it out. (Element and full-page screenshots wait for a long
      // page to settle and can hang; a window the height of the figure does not.)
      const vp = profile.viewport;
      const tall = Math.min(Math.ceil(row.h) + 110, 8000);
      if (tall > vp.height) await page.setViewportSize({ width: vp.width, height: tall });
      const box = await page.evaluate((n) => {
        const el = document.querySelector(`figure[data-fs="${n}"]`);
        scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + scrollY - 72), behavior: 'instant' });
        const r = el.getBoundingClientRect();
        return { x: Math.max(0, r.left - 6), y: Math.max(0, r.top - 6), width: Math.min(r.width + 12, innerWidth), height: Math.min(r.height + 12, innerHeight - Math.max(0, r.top - 6)) };
      }, row.n);
      await page.waitForTimeout(60);
      await page.screenshot({ path: file, clip: box, animations: 'disabled' });
      if (tall > vp.height) await page.setViewportSize(vp);
      rec[profile.key].file = file;
    }
  }
  await ctx.close();
}
await browser.close();
server.close();
rmSync(dirname(site), { recursive: true, force: true });

// 4. Report.
writeFileSync(join(out, 'index.json'), JSON.stringify({ subject, unit, source: `content/${subject}/${unit}.md`, figures, buildErrors }, null, 1) + '\n');
console.log(`content/${subject}/${unit}.md：${figures.length} 张图表${shots ? `，截图在 ${out}` : ''}`);
for (const f of figures) {
  console.log(`\n${String(f.n).padStart(2)}. [${f.kind}] ${f.code || '章首'} ${f.section} —— ${f.caption}`);
  for (const p of PROFILES) {
    const m = f[p.key];
    if (!m) continue;
    console.log(`    ${p.label} ${m.w}×${m.h}${m.file ? '  ' + m.file : ''}${m.flags.length ? '\n      ⚠ ' + m.flags.join('；') : ''}`);
  }
}
if (buildErrors.length) console.log('\n构建时的报错：\n' + buildErrors.join('\n'));
const flagged = figures.filter((f) => PROFILES.some((p) => f[p.key]?.flags.length)).length;
console.log(`\n共 ${figures.length} 张，其中 ${flagged} 张有量得出来的问题。量不出来的问题（结构是否一目了然、颜色是否有含义、留白是否过多）要看截图。`);
