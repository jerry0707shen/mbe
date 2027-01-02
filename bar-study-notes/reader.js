// Reader for the seven-subject notes. The book is built by tools/build.mjs into
// subjects/<key>.html (one file per subject), search/<key>.json and book.json;
// this script loads one subject at a time, shows one chapter of it at a time,
// and handles contents, position, search and reading preferences.
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const book = $('book'), tocNav = $('toc'), side = $('side'), statusBox = $('status');
  const store = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch { /* private mode */ } },
  };
  const readJson = (key) => { try { return JSON.parse(store.get(key) || 'null'); } catch { return null; } };
  const el = (tag, attrs = {}, ...kids) => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === 'class') node.className = v; else if (k === 'text') node.textContent = v; else node.setAttribute(k, v === true ? '' : v);
    }
    node.append(...kids.filter((x) => x != null));
    return node;
  };

  const ESSAY = /^essay(-|$)/;
  let manifest = null;            // book.json
  let current = null;             // { key, meta, labels, chapters, chapter, anchors }
  let loadSeq = 0;
  const narrow = matchMedia('(max-width: 860px)');

  // ---------- preferences ----------
  const prefs = readJson('barnotes_prefs') || {};
  const savePrefs = () => store.set('barnotes_prefs', JSON.stringify(prefs));
  const THEME_COLOR = { light: '#ffffff', sepia: '#f7f1e3', dark: '#000000' };
  const DEFAULTS = { theme: 'light', font: 'hei', width: 'standard', examples: 'on' };
  if (!prefs.theme) prefs.theme = ['sepia', 'dark'].includes(store.get('barstudy_v2_theme')) ? store.get('barstudy_v2_theme') : 'light';

  function applyPrefs() {
    const set = (name, value, fallback) => (value && value !== fallback ? root.setAttribute(name, value) : root.removeAttribute(name));
    set('data-theme', prefs.theme, 'light');
    set('data-font', prefs.font, 'hei');
    set('data-width', prefs.width, 'standard');
    set('data-examples', prefs.examples, 'on');
    if (prefs.size) root.style.setProperty('--font-size', prefs.size + 'px'); else root.style.removeProperty('--font-size');
    $('metaThemeColor').setAttribute('content', THEME_COLOR[prefs.theme] || THEME_COLOR.light);
    for (const seg of document.querySelectorAll('.seg[data-pref]')) {
      const value = prefs[seg.dataset.pref] || DEFAULTS[seg.dataset.pref];
      for (const b of seg.children) b.setAttribute('aria-pressed', String(b.dataset.value === value));
    }
  }

  // Keep the reading position when a preference changes the page height.
  function keepPlace(change) {
    const at = currentAnchor();
    const before = at ? at.el.getBoundingClientRect().top : 0;
    change();
    if (at) scrollBy(0, at.el.getBoundingClientRect().top - before);
    onScroll();
  }

  $('prefPanel').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const seg = b.closest('.seg[data-pref]');
    keepPlace(() => {
      if (seg) prefs[seg.dataset.pref] = b.dataset.value;
      else {
        const size = parseFloat(getComputedStyle(root).fontSize) || 16;
        if (b.id === 'fontUp') prefs.size = Math.min(24, Math.round(size) + 1);
        if (b.id === 'fontDown') prefs.size = Math.max(13, Math.round(size) - 1);
        if (b.id === 'fontReset') delete prefs.size;
      }
      savePrefs();
      applyPrefs();
      markWide();
    });
  });
  const prefPanel = $('prefPanel'), prefBtn = $('prefBtn');
  const showPrefs = (open) => { prefPanel.hidden = !open; prefBtn.setAttribute('aria-expanded', String(open)); };
  prefBtn.addEventListener('click', (e) => { e.stopPropagation(); showPrefs(prefPanel.hidden); });
  document.addEventListener('click', (e) => { if (!prefPanel.hidden && !prefPanel.contains(e.target)) showPrefs(false); });

  // ---------- contents ----------
  const tocOpen = () => (narrow.matches ? root.classList.contains('toc-open') : !root.classList.contains('toc-off'));
  function showToc(open) {
    if (narrow.matches) root.classList.toggle('toc-open', open);
    else {
      root.classList.toggle('toc-off', !open);
      prefs.toc = open ? 'on' : 'off';
      savePrefs();
    }
    $('tocBtn').setAttribute('aria-expanded', String(open));
    if (open) revealActive(true);
  }
  $('tocBtn').addEventListener('click', () => showToc(!tocOpen()));
  $('tocClose').addEventListener('click', () => showToc(false));
  $('scrim').addEventListener('click', () => showToc(false));
  $('crumb').addEventListener('click', () => { if (narrow.matches) showToc(true); });
  narrow.addEventListener('change', () => root.classList.remove('toc-open'));

  function buildSubjectList() {
    const list = el('ul');
    list.append(el('li', { class: 'toc-subject toc-home' }, el('a', { href: '#home' }, el('span', { class: 'n', text: '·' }), '封面')));
    manifest.subjects.forEach((s, k) => {
      list.append(el('li', { class: 'toc-subject', 'data-key': s.key },
        el('a', { href: `#${s.key}-overview` }, el('span', { class: 'n', text: String(k + 1) }), s.name)));
    });
    list.append(el('li', { class: 'toc-subject toc-extra' }, el('a', { href: 'essay.html' }, el('span', { class: 'n', text: '+' }), 'Essay + PT')));
    tocNav.replaceChildren(list);
  }

  function buildChapterList(meta) {
    for (const old of tocNav.querySelectorAll('.toc-chapters')) old.remove();
    for (const li of tocNav.querySelectorAll('.toc-subject')) li.classList.toggle('current', meta ? li.dataset.key === meta.key : li.classList.contains('toc-home'));
    if (!meta) return;
    const host = tocNav.querySelector(`.toc-subject[data-key="${meta.key}"]`);
    const chapters = el('ul', { class: 'toc-chapters' });
    for (const ch of meta.toc) {
      if (ch.id.endsWith('-overview')) continue;
      const item = el('li', { class: 'toc-ch' + (ch.pending ? ' pending' : ''), 'data-id': ch.id });
      if (ch.sections.length) item.append(el('button', { class: 'toc-tw', type: 'button', 'aria-label': `展开或收起 ${ch.code} ${ch.title}` }));
      // Each entry shows the Chinese title followed by its English name.
      const name = (x) => (x.en ? el('span', { class: 'tt' }, x.title, el('span', { class: 'en', lang: 'en', text: x.en })) : x.title);
      item.append(el('a', { href: `#${ch.id}` }, el('span', { class: 'code', text: ch.code }), name(ch)));
      if (ch.sections.length) {
        const secs = el('ul', { class: 'toc-secs' });
        for (const s of ch.sections) {
          secs.append(el('li', {}, el('a', { href: `#${s.id}` }, el('span', { class: 'code', text: s.code }), name(s))));
          for (const sub of s.subs || []) secs.append(el('li', { class: 'l3' }, el('a', { href: `#${sub.id}` }, el('span', { class: 'code', text: sub.code }), name(sub))));
        }
        item.append(secs);
      }
      chapters.append(item);
    }
    host.append(chapters);
  }

  tocNav.addEventListener('click', (e) => {
    const tw = e.target.closest('.toc-tw');
    if (tw) {
      const item = tw.parentElement;
      item.classList.toggle('open');
      item.classList.toggle('pinned', item.classList.contains('open'));
      return;
    }
    if (e.target.closest('a') && narrow.matches) showToc(false);
  });

  let activeLink = null;
  function markActive(ids) {
    // ids: [chapterId, sectionId, subId] of the place being read; the deepest one is highlighted.
    const id = ids.filter(Boolean).pop();
    const link = id ? tocNav.querySelector(`.toc-chapters a[href="#${CSS.escape(id)}"]`) : null;
    if (link === activeLink) return;
    activeLink?.classList.remove('active');
    activeLink = link;
    link?.classList.add('active');
    const chapter = link?.closest('.toc-ch');
    for (const item of tocNav.querySelectorAll('.toc-ch.open:not(.pinned)')) if (item !== chapter) item.classList.remove('open');
    chapter?.classList.add('open');
    revealActive(false);
  }
  function revealActive(center) {
    if (!activeLink || !tocOpen()) return;
    const box = side.getBoundingClientRect(), r = activeLink.getBoundingClientRect();
    if (!center && r.top >= box.top + 40 && r.bottom <= box.bottom - 24) return;
    side.scrollTop += r.top - box.top - side.clientHeight / 2 + r.height / 2;
  }

  // ---------- loading ----------
  const say = (text, retry) => {
    statusBox.hidden = !text;
    statusBox.textContent = text || '';
    if (retry) statusBox.append(el('button', { type: 'button', text: '重试' }));
  };
  statusBox.addEventListener('click', (e) => { if (e.target.closest('button')) route(); });

  async function fetchText(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${url}: ${res.status}`);
    return res.text();
  }

  const subjectOf = (id) => manifest.subjects.find((s) => id === s.key || id.startsWith(s.key + '-')) || null;

  async function openSubject(key) {
    if (current?.key === key) return true;
    const seq = ++loadSeq;
    const info = manifest.subjects.find((s) => s.key === key);
    savePlace();
    current = null;
    book.replaceChildren();
    buildChapterList(null);
    setCrumb(info.short, '', '');
    say(`正在打开${info.name}…`);
    let doc;
    try {
      doc = new DOMParser().parseFromString(await fetchText(`subjects/${key}.html?v=${info.v}`), 'text/html');
    } catch {
      if (seq === loadSeq) say(`${info.name}没有加载成功，请检查网络。`, true);
      return false;
    }
    if (seq !== loadSeq) return false;
    const meta = JSON.parse(doc.getElementById('bookMeta').textContent);
    const article = document.adoptNode(doc.getElementById('bookContent'));
    const labels = new Map();
    for (const ch of meta.toc) {
      labels.set(ch.id, ch.id.endsWith('-overview') ? '科目导读' : `${ch.code} ${ch.title}`);
      for (const s of ch.sections) {
        labels.set(s.id, `${s.code} ${s.title}`);
        for (const sub of s.subs || []) labels.set(sub.id, `${sub.code} ${sub.title}`);
      }
    }
    addChapterLinks(article, meta);
    addChapterIndex(article, meta);
    // One chapter is shown at a time; the others stay in the document, hidden.
    const chapters = [...article.querySelectorAll(':scope > .chapter')];
    for (const node of chapters) node.hidden = true;
    say('');
    book.replaceChildren(...article.childNodes);
    current = { key, meta, labels, chapters, chapter: null, anchors: [] };
    buildChapterList(meta);
    store.set('barnotes_last', key);
    document.title = `${info.name} · CA Bar 七科合订本笔记`;
    return true;
  }

  // "Previous / next chapter" links at the end of each chapter.
  function addChapterLinks(article, meta) {
    const chapters = meta.toc;
    const at = manifest.subjects.findIndex((s) => s.key === meta.key);
    const link = (cls, label, href, text) => el('a', { class: cls, href }, el('span', { text: label }), text);
    chapters.forEach((ch, k) => {
      const node = article.querySelector(`#${CSS.escape(ch.id)}`);
      if (!node) return;
      const nav = el('nav', { class: 'ch-nav', 'aria-label': '前后章节' });
      const prev = chapters[k - 1], next = chapters[k + 1];
      if (prev) nav.append(link('prev', '上一章', `#${prev.id}`, prev.id.endsWith('-overview') ? '科目导读' : `${prev.code} ${prev.title}`));
      else if (manifest.subjects[at - 1]) nav.append(link('prev', '上一科', `#${manifest.subjects[at - 1].key}-overview`, manifest.subjects[at - 1].name));
      if (next) nav.append(link('next', '下一章', `#${next.id}`, `${next.code} ${next.title}`));
      else if (manifest.subjects[at + 1]) nav.append(link('next', '下一科', `#${manifest.subjects[at + 1].key}-overview`, manifest.subjects[at + 1].name));
      if (nav.children.length) node.append(nav);
    });
  }

  // The list of chapters on the first page of a subject.
  function addChapterIndex(article, meta) {
    const first = article.querySelector('.chapter.overview');
    const rows = meta.toc.filter((ch) => !ch.id.endsWith('-overview'));
    if (!first || !rows.length) return;
    const list = el('ol', { class: 'sub-toc' });
    for (const ch of rows) {
      const count = ch.pending ? '正在改写' : ch.sections.length ? `${ch.sections.length} 节` : '';
      list.append(el('li', { class: ch.pending ? 'pending' : null }, el('a', { href: `#${ch.id}` },
        el('span', { class: 'code', text: ch.code }),
        el('span', { class: 'tt' }, ch.title, ch.en ? el('span', { class: 'en', lang: 'en', text: ch.en }) : null),
        el('span', { class: 'n', text: count }))));
    }
    const box = el('nav', { class: 'sub-toc-box', 'aria-label': '本科目各章' }, el('h2', { text: '本科目各章' }), list);
    first.insertBefore(box, first.querySelector('.ch-nav'));
  }

  // Show the chapter that contains `node` (or the first chapter) and hide the rest.
  function showChapter(node) {
    if (!current) return;
    const chapter = node?.closest?.('.chapter') || current.chapters[0];
    if (!chapter || chapter === current.chapter) return;
    for (const ch of current.chapters) ch.hidden = ch !== chapter;
    current.chapter = chapter;
    current.anchors = [chapter, ...chapter.querySelectorAll('.sec, .sub')].map((x) => ({ id: x.id, el: x }));
    markWide();
  }

  // Figures and tables wider than the column scroll sideways; mark them so that they can say so.
  function markWide() {
    if (!current?.chapter) return;
    const wide = [];
    for (const box of current.chapter.querySelectorAll('.rl-wrap, .tbl-scroll, .tree')) wide.push([box.closest('figure'), box.scrollWidth > box.clientWidth + 4]);
    for (const [fig, on] of wide) fig?.toggleAttribute('data-scroll', on);
  }

  function showHome() {
    loadSeq++;
    savePlace();
    current = null;
    buildChapterList(null);
    say('');
    setCrumb('七科合订本笔记', '', '');
    document.title = 'CA Bar 七科合订本笔记';
    const last = store.get('barnotes_last');
    const place = last && readJson('barnotes_place_' + last);
    const lastInfo = manifest.subjects.find((s) => s.key === last);
    const home = el('section', { class: 'home' },
      el('header', { class: 'home-head' },
        el('p', { class: 'book-kicker', text: 'CALIFORNIA BAR EXAM · MBE SUBJECTS' }),
        el('h1', { text: '七科合订本笔记' }),
        el('p', { class: 'home-sub', text: '民事诉讼法、宪法、合同法、刑法与刑事诉讼法、证据法、不动产法、侵权法。每一节先给规则，再讲要件、例题、易错点和加州的不同规定；规则和术语都配英文。' })));
    if (lastInfo && place?.id) {
      home.append(el('a', { class: 'home-resume', href: `#${place.id}` }, el('span', { text: '继续阅读' }), el('b', { text: `${lastInfo.name}${place.label ? ' · ' + place.label : ''}` })));
    }
    const grid = el('ol', { class: 'home-grid' });
    manifest.subjects.forEach((s, k) => {
      const stats = s.done ? `${s.chapters} 章 · ${s.sections} 节 · ${s.figures} 图 · ${s.examples} 例` : '正在改写';
      grid.append(el('li', {}, el('a', { href: `#${s.key}-overview` },
        el('span', { class: 'n', text: String(k + 1) }), el('b', { text: s.name }), el('span', { class: 'en', lang: 'en', text: s.en }), el('span', { class: 'st', text: stats }))));
    });
    home.append(grid);
    // Each subject's table of time limits and numbers is one step from the cover.
    const tables = manifest.subjects.filter((s) => s.appendix);
    if (tables.length) {
      const quick = el('nav', { class: 'home-quick', 'aria-label': '各科的期限与数字对照表' }, el('b', { text: '期限与数字对照表' }));
      for (const s of tables) quick.append(el('a', { href: `#${s.appendix}`, text: s.short || s.name }));
      home.append(quick);
    }
    const guide = el('section', { class: 'home-guide' }, el('h2', { text: '体例' }));
    const sample = (cls, tag, text) => el('div', { class: `box ${cls}` }, el('div', { class: 'box-head' }, el('span', { class: 'box-tag', text: tag })), el('div', { class: 'box-body' }, el('p', { text })));
    guide.append(
      sample('rule', '规则', '每一节开头是规则框：先用中文概括规则，再给出英文的规则表述，可直接用于论述题。'),
      el('p', { text: '术语在每一节第一次出现时附英文，每科末尾有英汉术语表。' }),
      sample('ex', '例', '例题紧跟在它说明的规则后面，先写事实，再写分析。可在“阅读设置”里暂时隐藏例题，只看规则。'),
      sample('trap', '易错点', '选择题里常见的错误选项和容易混淆的相邻规则。'),
      sample('ca', '加州', '加州法与联邦规则或多数规则不同的地方，论述题要求按加州法作答时使用。'),
      sample('note', '注', '补充说明，以及与中国法的对照。'));
    home.append(guide);
    home.append(el('p', { class: 'home-links' }, el('a', { href: 'essay.html', text: 'Essay + PT 笔记' }), el('a', { href: '../', text: 'MBE 刷题' })));
    book.replaceChildren(home);
    scrollTo(0, 0);
    onScroll();
  }

  // ---------- navigation ----------
  const topbar = document.querySelector('.topbar');
  const pad = () => topbar.getBoundingClientRect().height + 12;
  function jump(node, offset = 0) {
    scrollTo({ top: Math.max(0, node.getBoundingClientRect().top + scrollY - pad() + offset), behavior: 'instant' });
    onScroll();
  }

  async function route(opts = {}) {
    const id = decodeURIComponent(location.hash.slice(1));
    if (ESSAY.test(id)) { location.replace('essay.html' + location.hash); return; }
    if (!id) {
      const last = store.get('barnotes_last');
      const place = last && readJson('barnotes_place_' + last);
      if (manifest.subjects.some((s) => s.key === last) && place?.id) {
        if (await openSubject(last)) {
          const node = document.getElementById(place.id);
          showChapter(node);
          if (node) jump(node, place.off || 0); else { scrollTo(0, 0); onScroll(); }
        }
        return;
      }
      showHome();
      return;
    }
    const subject = subjectOf(id);
    if (!subject) { showHome(); return; }
    if (!(await openSubject(subject.key))) return;
    const target = current.meta.alias?.[id] || id;
    const node = document.getElementById(target) || document.getElementById(`${subject.key}-overview`) || book.firstElementChild;
    if (target !== id) history.replaceState(null, '', '#' + target);
    showChapter(node);
    // The top of a chapter is the top of the page, so that its heading is not pushed under the bar.
    if (node && node === current.chapter) { scrollTo({ top: 0, behavior: 'instant' }); onScroll(); }
    else if (node) jump(node);
    if (opts.term && node) flash(node, opts.term);
  }
  addEventListener('hashchange', () => route());
  history.scrollRestoration = 'manual';

  function currentAnchor() {
    const list = current?.anchors;
    if (!list?.length) return null;
    const line = pad() + 8;
    let lo = 0, hi = list.length - 1, hit = 0;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (list[mid].el.getBoundingClientRect().top <= line) { hit = mid; lo = mid + 1; } else hi = mid - 1;
    }
    // A sub-section that has ended hands the place back to its parent section.
    let at = list[hit];
    while (at.el.getBoundingClientRect().bottom < line) {
      const parent = at.el.parentElement?.closest('.sub, .sec, .chapter');
      if (!parent) break;
      at = list.find((a) => a.el === parent) || at;
      if (at.el !== parent) break;
    }
    return at;
  }

  function setCrumb(subject, chapter, section) {
    $('crumbSubject').textContent = subject;
    $('crumbChapter').textContent = chapter;
    $('crumbSection').textContent = section;
  }

  let ticking = false, saveTimer = 0, hashTimer = 0, lastId = '';
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    const part = max > 0 ? Math.min(1, scrollY / max) : 0;
    // Within a subject the bar shows how far through the whole subject the reader is.
    const n = current?.chapters.length || 1, k = current ? Math.max(0, current.chapters.indexOf(current.chapter)) : 0;
    $('progress').style.width = ((k + part) / n) * 100 + '%';
    if (!current) { markActive([]); return; }
    const at = currentAnchor();
    if (!at) return;
    const chapter = at.el.closest('.chapter'), sec = at.el.closest('.sec'), sub = at.el.closest('.sub');
    const info = manifest.subjects.find((s) => s.key === current.key);
    setCrumb(info.short, current.labels.get(chapter?.id) || '', current.labels.get((sub || sec)?.id) || '');
    markActive([chapter?.id, sec?.id, sub?.id]);
    if (at.id !== lastId) {
      lastId = at.id;
      clearTimeout(hashTimer);
      hashTimer = setTimeout(() => { if (current && location.hash.slice(1) !== at.id) history.replaceState(null, '', '#' + at.id); }, 400);
    }
    clearTimeout(saveTimer);
    saveTimer = setTimeout(savePlace, 300);
  }
  addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; onScroll(); });
  }, { passive: true });
  let wideTimer = 0;
  addEventListener('resize', () => { onScroll(); clearTimeout(wideTimer); wideTimer = setTimeout(markWide, 150); });

  function savePlace() {
    if (!current) return;
    const at = currentAnchor();
    if (!at) return;
    const off = Math.round(pad() - at.el.getBoundingClientRect().top);
    store.set('barnotes_place_' + current.key, JSON.stringify({ id: at.id, off: Math.max(0, off), label: current.labels.get(at.id) || '' }));
  }
  addEventListener('pagehide', savePlace);

  function step(dir) {
    if (!current) return;
    const list = () => current.anchors.filter((a) => a.el.matches('.chapter, .sec'));
    let secs = list();
    const at = currentAnchor();
    const here = at ? secs.findIndex((a) => a.el === (at.el.closest('.sec') || at.el.closest('.chapter'))) : -1;
    let next = secs[here + dir];
    // Going back first returns to the top of the section being read.
    if (dir < 0 && here >= 0 && secs[here].el.getBoundingClientRect().top < pad() - 40) next = secs[here];
    if (!next) {
      // Past the end of this chapter: the first section of the next one, or the last of the previous one.
      const other = current.chapters[current.chapters.indexOf(current.chapter) + dir];
      if (!other) return;
      showChapter(other);
      secs = list();
      next = dir > 0 ? secs[0] : secs[secs.length - 1];
    }
    history.replaceState(null, '', '#' + next.id);
    if (next.el === current.chapter) { scrollTo({ top: 0, behavior: 'instant' }); onScroll(); } else jump(next.el);
  }

  // ---------- search ----------
  const dlg = $('searchDlg'), input = $('searchInput'), scope = $('searchScope'), info = $('searchInfo'), results = $('searchList');
  const indexes = new Map();
  const loadIndex = (key) => {
    if (!indexes.has(key)) {
      const v = manifest.subjects.find((s) => s.key === key).v;
      indexes.set(key, fetch(`search/${key}.json?v=${v}`).then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
        .then((groups) => groups.flatMap((g) => g.b.map(([k, t]) => ({ i: g.i, p: g.p, k, t, key, lc: (g.p + ' ' + t).toLowerCase() }))))
        .catch((e) => { indexes.delete(key); throw e; }));
    }
    return indexes.get(key);
  };
  const RANK = { 标题: 100, 规则: 40, 小标题: 30, 英文: 20, 易错点: 12, 加州: 12, 表: 6, 图: 6, 术语: 4 };
  let searchSeq = 0;

  function openSearch() {
    showPrefs(false);
    scope.options[0].textContent = current ? `当前科目 · ${manifest.subjects.find((s) => s.key === current.key).short}` : '当前科目';
    if (!current) scope.value = 'all';
    if (!dlg.open) dlg.showModal();
    input.focus();
    input.select();
    runSearch();
  }

  async function runSearch(limit = 60) {
    const seq = ++searchSeq;
    const terms = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    results.replaceChildren();
    if (!terms.length) { info.textContent = '可以搜索正文、例题、图表里的文字，也可以直接输入编号，如 A.4 或 FRE 403。'; return; }
    const keys = scope.value === 'here' && current ? [current.key] : manifest.subjects.map((s) => s.key);
    info.textContent = '正在搜索…';
    const loaded = await Promise.allSettled(keys.map(loadIndex));
    if (seq !== searchSeq) return;
    const rows = loaded.flatMap((r) => (r.status === 'fulfilled' ? r.value : []));
    const hits = [];
    rows.forEach((r, order) => {
      if (!terms.every((t) => r.lc.includes(t))) return;
      const inText = terms.every((t) => r.t.toLowerCase().includes(t));
      hits.push({ r, order, score: (RANK[r.k] || 0) + (inText ? 3 : 0) });
    });
    hits.sort((a, b) => b.score - a.score || a.order - b.order);
    const failed = loaded.filter((r) => r.status === 'rejected').length;
    info.textContent = (hits.length ? `找到 ${hits.length} 处` : '没有找到') + (failed ? `（有 ${failed} 科的索引没有加载成功）` : '');
    const many = keys.length > 1;
    for (const { r } of hits.slice(0, limit)) {
      const subject = manifest.subjects.find((s) => s.key === r.key);
      const where = el('span', { class: 'sp' });
      if (many) where.append(el('b', { text: subject.short }), ' · ');
      where.append(r.p + (r.k && r.k !== '标题' ? ` · ${r.k}` : ''));
      const row = el('button', { type: 'button', 'data-id': r.i }, where, snippet(r.t, terms));
      row.dataset.term = terms[0];
      results.append(row);
    }
    if (hits.length > limit) {
      const more = el('button', { type: 'button', class: 'more', text: `显示其余 ${hits.length - limit} 处` });
      more.addEventListener('click', (e) => { e.stopPropagation(); runSearch(limit + 200); });
      results.append(more);
    }
  }

  function snippet(text, terms) {
    const lc = text.toLowerCase();
    const first = Math.min(...terms.map((t) => lc.indexOf(t)).filter((i) => i >= 0), Infinity);
    const start = Number.isFinite(first) ? Math.max(0, first - 26) : 0;
    const end = Math.min(text.length, start + 110);
    const piece = text.slice(start, end), plc = piece.toLowerCase();
    const spans = [];
    for (const t of terms) for (let i = plc.indexOf(t); i >= 0; i = plc.indexOf(t, i + t.length)) spans.push([i, i + t.length]);
    spans.sort((a, b) => a[0] - b[0]);
    const out = el('span', { class: 'st' });
    let pos = 0;
    if (start > 0) out.append('…');
    for (const [a, b] of spans) {
      if (a < pos) continue;
      out.append(piece.slice(pos, a), el('mark', { text: piece.slice(a, b) }));
      pos = b;
    }
    out.append(piece.slice(pos) + (end < text.length ? '…' : ''));
    return out;
  }

  let typing = 0;
  input.addEventListener('input', () => { clearTimeout(typing); typing = setTimeout(() => runSearch(), 120); });
  scope.addEventListener('change', () => runSearch());
  $('searchClose').addEventListener('click', () => dlg.close());
  $('searchBtn').addEventListener('click', openSearch);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  results.addEventListener('click', (e) => {
    const row = e.target.closest('button[data-id]');
    if (!row) return;
    dlg.close();
    const id = row.dataset.id, term = row.dataset.term;
    if (location.hash.slice(1) === id) route({ term });
    else { history.pushState(null, '', '#' + id); route({ term }); }
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') results.querySelector('button[data-id]')?.click();
    if (e.key === 'ArrowDown') { e.preventDefault(); results.querySelector('button')?.focus(); }
  });
  results.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const next = e.key === 'ArrowDown' ? document.activeElement.nextElementSibling : document.activeElement.previousElementSibling;
    (next || (e.key === 'ArrowUp' ? input : null))?.focus();
  });

  // Scroll to the first block under `scopeNode` that contains the term and flash it.
  function flash(scopeNode, term) {
    const walker = document.createTreeWalker(scopeNode, NodeFilter.SHOW_TEXT);
    const needle = term.toLowerCase();
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (!n.data.toLowerCase().includes(needle)) continue;
      if (n.parentElement.closest('.tno')) continue;
      const block = n.parentElement.closest('p, li, td, th, h2, h3, h4, figcaption, .fl-box, .tr-node, .col, .eq-item, .ld-text, .ns-label, .bal-side, .tl-body, svg') || n.parentElement;
      if (block.closest('[hidden]') || !block.getClientRects().length) continue;
      const top = block.getBoundingClientRect().top;
      if (top > innerHeight * 0.6 || top < pad()) scrollBy({ top: top - innerHeight * 0.3, behavior: 'instant' });
      block.classList.remove('hit');
      void block.offsetWidth;
      block.classList.add('hit');
      setTimeout(() => block.classList.remove('hit'), 2700);
      return;
    }
  }

  // ---------- keyboard ----------
  addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); return; }
    if (e.key === 'Escape') { showPrefs(false); if (narrow.matches) showToc(false); return; }
    if (e.ctrlKey || e.metaKey || e.altKey || dlg.open || e.target.closest?.('input, select, textarea, [contenteditable]')) return;
    if (e.key === '/') { e.preventDefault(); openSearch(); }
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });

  // ---------- start ----------
  async function start() {
    applyPrefs();
    $('tocBtn').setAttribute('aria-expanded', String(tocOpen()));
    say('正在打开笔记…');
    try {
      const res = await fetch('book.json', { cache: 'no-cache' });
      if (!res.ok) throw new Error(res.status);
      manifest = await res.json();
    } catch {
      say('笔记没有加载成功，请检查网络。', true);
      statusBox.querySelector('button').onclick = (e) => { e.stopPropagation(); start(); };
      return;
    }
    buildSubjectList();
    route();
  }
  start();
})();
