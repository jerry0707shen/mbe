// Turn the first sample page (design/sample-v1.html, a snapshot made with the old tools) into the page the final
// format will produce: English sentences only in rule boxes, numbered knowledge points (span.tno in h4.topic,
// restarting in every section and sub-section), and marked run-in heads (span.lead) at the start of list items
// and paragraphs. Writes design/sample.html. Once the build tools produce this markup themselves the sample is
// taken from the reader again (design/build-sample.js) and this script is no longer needed.
//   node design/sample-v2.js      (needs the local server on 8765)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const BASE = process.env.READER_BASE || 'http://127.0.0.1:8765/bar-study-notes/';
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  await p.goto(BASE + 'design/sample-v1.html');
  const report = await p.evaluate(() => {
    const book = document.querySelector('.book');
    const rep = { enRemoved: 0, topics: 0, leads: [], partial: 0 };
    for (const el of book.querySelectorAll('p.enl, .box:not(.rule) .box-body p.en')) { el.remove(); rep.enRemoved++; }
    const counters = new Map();
    for (const h of book.querySelectorAll('h4.topic')) {
      const group = h.closest('section.sub') || h.closest('section.sec') || h.closest('section.chapter');
      const n = (counters.get(group) || 0) + 1;
      counters.set(group, n);
      const s = document.createElement('span');
      s.className = 'tno';
      s.textContent = String(n);
      h.insertBefore(s, h.firstChild);
      rep.topics++;
    }
    // A run-in head: a short phrase at the very start, followed by a full stop or a colon, with at most one
    // parenthesis in between. Either plain text or one <strong>.
    const HEAD = /^([^。：；，、,.;:（）()“”]{2,14})(?=(（[^（）]{1,48}）)?[。：])/;
    const headOf = (el) => {
      const first = el.firstChild;
      if (!first) return null;
      if (first.nodeType === 3) { const m = HEAD.exec(first.nodeValue); return m ? { node: first, len: m[1].length } : null; }
      if (first.nodeType === 1 && first.tagName === 'STRONG') {
        const next = first.nextSibling;
        if (next && next.nodeType === 3 && /^(（[^（）]{1,48}）)?[。：]/.test(next.nodeValue) && first.textContent.length <= 14) return { node: first, whole: true };
      }
      return null;
    };
    const wrap = (h) => {
      const s = document.createElement('span');
      s.className = 'lead';
      if (h.whole) { h.node.parentNode.insertBefore(s, h.node); s.appendChild(h.node); }
      else { const rest = h.node.splitText(h.len); h.node.parentNode.insertBefore(s, h.node); s.appendChild(h.node); void rest; }
      return s.textContent;
    };
    for (const list of book.querySelectorAll('ul, ol')) {
      if (list.closest('.dg, table, nav, .ch-toc')) continue;
      const items = [...list.children].filter((c) => c.tagName === 'LI');
      if (items.length < 2) continue;
      const heads = items.map(headOf);
      if (heads.every(Boolean)) rep.leads.push('列表：' + heads.map(wrap).join(' / '));
      else if (heads.some(Boolean)) rep.partial++;
    }
    for (const para of book.querySelectorAll('.sec > p, .sub > p, .box.trap .box-body > p, .box.ca .box-body > p, .box.note .box-body > p')) {
      const h = headOf(para);
      if (h && !h.whole && /^[^。：]{2,10}(?=：)/.test(para.firstChild.nodeValue)) rep.leads.push('段落：' + wrap(h));
    }
    return rep;
  });
  const html = '<!DOCTYPE html>\n' + (await p.evaluate(() => document.documentElement.outerHTML)) + '\n';
  await b.close();
  fs.writeFileSync(path.join(__dirname, 'sample.html'), html);
  console.log(JSON.stringify(report, null, 1));
  console.log('design/sample.html', (html.length / 1024).toFixed(0) + ' KB');
})();
