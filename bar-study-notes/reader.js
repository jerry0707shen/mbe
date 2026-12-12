(() => {
  // Private browsing and disabled site storage must not break navigation.
  const memory = new Map();
  function get(name) {
    try { return localStorage.getItem(name) ?? memory.get(name); }
    catch { return memory.get(name); }
  }
  function put(name, value) {
    memory.set(name, value);
    try { localStorage.setItem(name, value); } catch {}
  }
  const root = document.documentElement;
  const sidebar = document.getElementById("sidebar");
  const tocDrawer = document.getElementById("tocDrawer");
  const readingLayout = document.getElementById("readingLayout");
  const wideLayout = window.matchMedia("screen and (min-width: 1200px)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const readingHeader = document.querySelector(".sticky-head");
  const closeSidebarBtn = document.getElementById("closeSidebarBtn");
  const crumbTocBtn = document.getElementById("crumbTocBtn");
  const themeBtn = document.getElementById("themeBtn");
  const refreshBtn = document.getElementById("refreshBtn");
  const refreshError = document.getElementById("refreshError");
  const refreshNotice = document.getElementById("refreshNotice");
  const assetQuery = new URL(document.currentScript.src).search;
  const pageURL = new URL(location.href);
  const refreshStamp = pageURL.searchParams.get("_refresh");
  let refreshing = /^\d{13}$/.test(refreshStamp);
  if (refreshing) {
    pageURL.searchParams.delete("_refresh");
    history.replaceState(history.state, "", pageURL);
  }
  const metaTheme = document.getElementById("metaThemeColor");
  const topFab = document.getElementById("topFab");
  const progressBar = document.getElementById("progressBar");
  const readingProgress = document.getElementById("readingProgress");
  const setReadingProgress = (percent) => {
    const value = String(Math.floor(percent));
    if (readingProgress.getAttribute("aria-valuenow") === value) return;
    readingProgress.textContent = value + "%";
    readingProgress.setAttribute("aria-valuenow", value);
  };

  // 1. Wrap every diagram SVG in a touch-scrollable zoomable viewport + mobile hint
  const prepareDiagrams = (article) => article.querySelectorAll(".diagram-card").forEach((card) => {
    const svg = card.querySelector("svg.diagram-svg");
    if (!svg) return;
    const vp = document.createElement("div");
    vp.className = "diagram-viewport";
    svg.parentNode.insertBefore(vp, svg);
    vp.appendChild(svg);
    const width = svg.viewBox.baseVal.width || 720;
    const sizes = Array.from(svg.querySelectorAll("text[font-size]"), t => parseFloat(t.getAttribute("font-size"))).filter(Boolean).sort((a,b) => a-b);
    const size = sizes[Math.floor(sizes.length * 0.25)] || 10;
    svg.style.setProperty("--diagram-width", Math.round(width * Math.min(1.45, 12 / size)) + "px");
    svg.style.setProperty("--zoom-width", Math.round(width * Math.min(2.1, 17 / size)) + "px");
    const hint = document.createElement("div");
    hint.className = "diagram-hint";
    hint.textContent = "点按查看大图，放大后可滑动";
    card.appendChild(hint);

    const title = card.querySelector(".diagram-title")?.textContent || "流程图";
    vp.tabIndex = 0;
    vp.setAttribute("role", "button");
    vp.setAttribute("aria-label", "放大查看" + title);
    vp.addEventListener("click", () => openLightbox(title, svg));
    vp.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(title, svg); }
    });
  });

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lbTitle = document.getElementById("lbTitle");
  const lbStage = document.getElementById("lbStage");
  const openLightbox = (title, svg) => {
    lbTitle.textContent = title;
    const copy = svg.cloneNode(true);
    const source = svg.parentElement;
    const fraction = source.scrollLeft / Math.max(1, source.scrollWidth - source.clientWidth);
    const ids = new Map(Array.from(copy.querySelectorAll("[id]"), (node) => [node.id, `zoom-${node.id}`]));
    copy.querySelectorAll("*").forEach((node) => {
      for (const { name, value } of Array.from(node.attributes)) {
        if (name === "id") node.id = ids.get(value);
        else if ((name === "href" || name === "xlink:href") && ids.has(value.slice(1))) {
          node.setAttribute(name, "#" + ids.get(value.slice(1)));
        } else if (value.includes("url(#")) {
          node.setAttribute(name, value.replace(/url\(#([^)]*)\)/g, (match, id) =>
            ids.has(id) ? `url(#${ids.get(id)})` : match));
        }
      }
    });
    lbStage.replaceChildren(copy);
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
    lbStage.scrollTo({left: fraction * (lbStage.scrollWidth - lbStage.clientWidth), top: 0});
    document.getElementById("lbClose").focus({preventScroll:true});
  };
  const closeLightbox = () => {
    lightbox.classList.remove("open");
    lbStage.replaceChildren();
    document.body.style.overflow = "";
  };
  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
  });

  // 2. Three reading themes: light -> sepia -> dark
  const THEMES = [
    { id: "light", label: "浅色", color: "#f6f8fb" },
    { id: "sepia", label: "护眼", color: "#f4efe4" },
    { id: "dark",  label: "夜间", color: "#0b1220" },
  ];
  let themeIdx = Math.max(0, THEMES.findIndex((t) => t.id === get("barstudy_v2_theme")));
  const applyTheme = () => {
    const t = THEMES[themeIdx];
    root.setAttribute("data-theme", t.id);
    themeBtn.textContent = t.label;
    metaTheme.setAttribute("content", t.color);
    put("barstudy_v2_theme", t.id);
  };
  applyTheme();
  themeBtn.addEventListener("click", () => {
    themeIdx = (themeIdx + 1) % THEMES.length;
    applyTheme();
  });

  // Keep previous font choices except for the former default sizes.
  const fontKey = "barstudy_v3_font";
  const oldFont = Number(get("barstudy_v2_font"));
  const savedFont = Number(get(fontKey)) || ([15.5, 16].includes(oldFont) ? 0 : oldFont);
  if (savedFont >= 13 && savedFont <= 22) root.style.setProperty("--base-font", savedFont + "px");
  const changeFont = (step) => {
    const currentSize = parseFloat(getComputedStyle(root).fontSize);
    const size = Math.min(22, Math.max(13, currentSize + step));
    root.style.setProperty("--base-font", size + "px");
    put(fontKey, String(size));
  };
  document.getElementById("fontDown").addEventListener("click", () => changeFont(-1));
  document.getElementById("fontUp").addEventListener("click", () => changeFont(1));

  for (const [id, storageKey] of [
    ["readingFont", "barstudy_reading_font"],
    ["readingWidth", "barstudy_reading_width"],
  ]) {
    const select = document.getElementById(id);
    const savedValue = get(storageKey);
    if (Array.from(select.options).some((option) => option.value === savedValue)) {
      select.value = savedValue;
    }
    root.dataset[id] = select.value;
    select.addEventListener("change", () => {
      root.dataset[id] = select.value;
      put(storageKey, select.value);
      requestAnimationFrame(updateScrollState);
    });
  }

  const updateTocButton = () => {
    if (wideLayout.matches) {
      if (tocDrawer.open) tocDrawer.close();
      crumbTocBtn.removeAttribute("aria-haspopup");
      crumbTocBtn.removeAttribute("aria-expanded");
    } else {
      crumbTocBtn.setAttribute("aria-haspopup", "dialog");
      crumbTocBtn.setAttribute("aria-expanded", String(tocDrawer.open));
    }
  };
  updateTocButton();
  wideLayout.addEventListener("change", updateTocButton);
  const openTocDrawer = () => {
    if (wideLayout.matches || tocDrawer.open) return;
    updateScrollState();
    tocDrawer.append(sidebar);
    tocDrawer.showModal();
    centerDirectory();
    requestAnimationFrame(() => { if (tocDrawer.open) centerDirectory(); });
    updateTocButton();
  };
  let drawerExit = null;
  const closeTocDrawer = () => {
    if (!tocDrawer.open || drawerExit) return;
    if (reducedMotion.matches) {
      tocDrawer.close();
      return;
    }
    drawerExit = tocDrawer.animate(
      [{ transform: getComputedStyle(tocDrawer).transform }, { transform: "translateX(-100%)" }],
      { duration: 160, easing: "ease-in", fill: "forwards" },
    );
    drawerExit.onfinish = () => tocDrawer.close();
  };
  crumbTocBtn.addEventListener("click", () => {
    if (wideLayout.matches) {
      updateScrollState();
      const link = navMap.get(activeId) || sidebar.querySelector("[data-subject][aria-current]");
      link?.focus({ preventScroll: true });
      showDirectoryLink(link);
      return;
    }
    openTocDrawer();
  });
  tocDrawer.addEventListener("close", () => {
    drawerExit?.cancel();
    drawerExit = null;
    if (tocDrawer.open) return;
    readingLayout.prepend(sidebar);
    updateTocButton();
  });
  closeSidebarBtn.addEventListener("click", closeTocDrawer);
  tocDrawer.addEventListener("click", (e) => {
    if (e.target === tocDrawer && e.clientX >= tocDrawer.getBoundingClientRect().right) {
      tocDrawer.close();
    }
  });

  // Reserve edge swipes for the drawer and leave scrolling inside figures and tables to the browser.
  let drawerSwipe = null;
  document.addEventListener("touchstart", (event) => {
    drawerSwipe = null;
    if (wideLayout.matches || event.touches.length !== 1 || lightbox.classList.contains("open")) return;
    if (!(event.target instanceof Element) || event.target.closest("input, select")) return;
    const touch = event.touches[0];
    const inDrawer = sidebar.contains(event.target);
    const startingAtEdge = touch.clientX <= 32 && !event.target.closest(".table-wrap, .diagram-viewport");
    const opening = !tocDrawer.open;
    if (opening ? !startingAtEdge : !inDrawer) return;
    drawerSwipe = { id: touch.identifier, x: touch.clientX, y: touch.clientY, opening };
  }, { passive: true });
  document.addEventListener("touchend", (event) => {
    const start = drawerSwipe;
    drawerSwipe = null;
    if (!start || event.touches.length || wideLayout.matches) return;
    const touch = Array.from(event.changedTouches).find((point) => point.identifier === start.id);
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 56 || Math.abs(dx) < 1.4 * Math.abs(dy)) return;
    if (start.opening && dx > 0) openTocDrawer();
    if (!start.opening && dx < 0) closeTocDrawer();
  }, { passive: true });
  document.addEventListener("touchcancel", () => { drawerSwipe = null; }, { passive: true });

  const subjects = new Map([
    ["civpro", { name: "民事诉讼法", short: "民诉", path: "civil-procedure-notes" }],
    ["conlaw", { name: "宪法", short: "宪法", path: "constitutional-law-notes" }],
    ["contracts", { name: "合同法", short: "合同", path: "contracts-notes" }],
    ["criminal", { name: "刑法与刑事诉讼法", short: "刑法刑诉", path: "criminal-law-procedure-notes" }],
    ["evidence", { name: "证据法", short: "证据", path: "evidence-notes" }],
    ["property", { name: "不动产法", short: "不动产", path: "real-property-notes" }],
    ["torts", { name: "侵权法", short: "侵权", path: "torts-notes" }],
  ]);
  const subjectForAnchor = (id) => {
    const key = id?.split("-", 1)[0];
    return subjects.has(key) ? key : null;
  };

  const tocNav = document.getElementById("tocNav");
  const article = document.getElementById("articleBody");
  const crumbBar = document.getElementById("crumbBar");
  const crumbBadge = document.getElementById("crumbBadge");
  const crumbCh = document.getElementById("crumbCh");
  const crumbSec = document.getElementById("crumbSec");
  const crumbSubject = document.getElementById("crumbSubject");
  const subjectLinks = sidebar.querySelectorAll("[data-subject]");

  const readerMessage = document.getElementById("readerMessage");
  const readerRetry = document.getElementById("readerRetry");
  const readerStandalone = document.getElementById("readerStandalone");
  let currentCourse = null;
  let targets = [];
  let navMap = new Map();
  let activeId = null;
  let pinnedTarget = null;
  let pinnedScrollY = -1;
  let navigation = 0;
  let saveTimer;
  const lastCourseKey = "barstudy_last_course";
  const bookmarkKey = (key) => `barstudy_bookmark_${key}`;

  const positionKey = key => 'barstudy_place_1_' + key;
  let blocks = [];
  let folds = [];
  let settled = false;
  const showDirectoryLink = (link, follow = false) => {
    if (!link || !tocNav.clientHeight) return;
    const rect = link.getBoundingClientRect();
    const offset = rect.top - tocNav.getBoundingClientRect().top;
    if (follow && offset >= 8 && offset + rect.height <= tocNav.clientHeight - 8) return;
    tocNav.scrollTop += offset - (tocNav.clientHeight - rect.height) / 2;
  };
  const centerDirectory = () => showDirectoryLink(navMap.get(activeId));
  const readPlace = key => {
    try {
      const p = JSON.parse(get(positionKey(key)) || 'null');
      if (typeof p?.id === "string" && subjectForAnchor(p.id) === key) return p;
    } catch {}
    const id = get(bookmarkKey(key)) || get("barstudy_v2_last_id");
    return {id: subjectForAnchor(id) === key ? id : null};
  };

  // Course headings and their sibling blocks appear in document order.
  // Store a position within a block so a different font or screen width can reflow it.
  const locate = (list, y) => {
    let lo = 0, hi = list.length;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (list[mid].el.getBoundingClientRect().top <= y) lo = mid + 1;
      else hi = mid;
    }
    return list[Math.max(0, lo - 1)];
  };
  const lineY = () => readingHeader.getBoundingClientRect().bottom + 12;
  const savePlace = () => {
    clearTimeout(saveTimer);
    saveTimer = null;
    if (!settled || !currentCourse || !blocks.length) return;
    const line = lineY();
    const block = locate(blocks, line + 1);
    const rect = block.el.getBoundingClientRect();
    const key = currentCourse.key;
    const y = Math.max(0, scrollY);
    // Store coordinates in the default (California comparisons closed) layout.
    // A reader inside a disclosure returns to its summary, even inside a long list.
    let yWithin = line - rect.top, baseHeight = rect.height;
    for (const panel of block.el.querySelectorAll("details.ca-fold[open]")) {
      const frame = panel.getBoundingClientRect(), bar = panel.firstElementChild.getBoundingClientRect();
      const extra = Math.max(0, frame.height - bar.height - 2);
      baseHeight -= extra;
      if (line >= frame.bottom) yWithin -= extra;
      else if (line >= frame.top) yWithin -= line - frame.top;
    }
    const p = {
      layout: 9, id: block.id, n: block.n, offset: block.el.matches(".ca-fold[open]") ? 0 : yWithin / Math.max(1,baseHeight),
      top: y === 0, end: y > 0 && document.documentElement.scrollHeight - innerHeight - y <= 1,
      open: folds.flatMap((el, i) => el.open ? [i] : []),
      hash: location.hash
    };
    put(positionKey(key), JSON.stringify(p));
    put(bookmarkKey(key), activeId || p.id);
    put(lastCourseKey, key);
  };
  const scheduleSave = () => {
    if (!settled || document.hidden) return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(savePlace, 160);
  };
  const restorePlace = place => {
    if (!place?.id) return false;
    if (Array.isArray(place.open)) folds.forEach((el,i) => { el.open = place.open.includes(i); });
    const ordinal = place.n || 0;
    const row = blocks.filter(b => b.id === place.id);
    const legacyOrigin = !place.layout && row.find(b => b.el.dataset.origin === String(ordinal));
    const exact = legacyOrigin ||
      row.find(b => b.n === ordinal);
    const block = exact || blocks.find(b => b.id === place.id);
    if (!block) return false;
    const box = block.el.getBoundingClientRect();
    const dy = exact && Number.isFinite(place.offset) ? place.offset * box.height : 0;
    const top = place.top ? 0 : place.end ? document.documentElement.scrollHeight :
      scrollY + box.top + dy - lineY();
    window.scrollTo({top, behavior: 'instant'});
    return true;
  };

  const requestInFlight = new Map();
  const loadCourse = (key) => {
    if (currentCourse?.key === key) return Promise.resolve(currentCourse);
    if (!requestInFlight.has(key)) {
      const request = fetch(`subjects/${key}.html${assetQuery}`)
        .then((response) => {
          if (!response.ok) throw new Error(`Course load failed (${response.status})`);
          return response.text();
        })
        .then((html) => {
          const doc = new DOMParser().parseFromString(html, "text/html");
          const toc = doc.getElementById("courseToc");
          const content = doc.getElementById("courseContent");
          const meta = JSON.parse(doc.getElementById("courseMeta")?.textContent ?? "null");
          if (!toc || !content || meta?.items?.[0]?.id !== `${key}-overview`) {
            throw new Error("Invalid course content");
          }
          return { key, toc, content, meta };
        })
        .finally(() => requestInFlight.delete(key));
      requestInFlight.set(key, request);
    }
    return requestInFlight.get(key);
  };

  const applyActiveTarget = cur => {
    if (!cur || cur.meta.id === activeId) return;

    const previousLink = navMap.get(activeId);
    previousLink?.classList.remove("nav-active");
    previousLink?.removeAttribute("aria-current");
    const m = cur.meta;
    activeId = m.id;
    const link = navMap.get(activeId);
    link?.classList.add("nav-active");
    link?.setAttribute("aria-current", "location");

    const subject = subjects.get(currentCourse.key);
    crumbSubject.textContent = subject.short;
    crumbSubject.hidden = m.kind === "book";
    if (m.kind === "book" || m.kind === "intro") {
      delete crumbBar.dataset.chapter;
      crumbBadge.textContent = "导";
      crumbCh.textContent = m.kind === "book" ? subject.name : "全书导航";
      crumbSec.textContent = m.kind === "book" ? "科目概览" : m.title;
    } else {
      crumbBar.dataset.chapter = m.theme;
      crumbBadge.textContent = m.theme.startsWith("PRE") ? "序" : m.theme;
      crumbCh.textContent = currentCourse.meta.chapters[m.ch] || m.theme;
      crumbSec.textContent = m.lvl === 1 ? "本章概览" : `${m.code} ${m.title}`;
    }
    crumbSec.title = crumbSec.textContent;

    if (wideLayout.matches) showDirectoryLink(link, true);
  };

  const updateScrollState = () => {
    const scrollTop = Math.max(0, window.scrollY);
    const viewport = document.documentElement;
    const maxScroll = viewport.scrollHeight - viewport.clientHeight;
    let progress = 0;
    if (maxScroll > 0) {
      progress = Math.min(100, (scrollTop / maxScroll) * 100);
      if (scrollTop > 0 && maxScroll - scrollTop <= 1) progress = 100;
    }
    progressBar.style.width = progress.toFixed(1) + "%";
    setReadingProgress(progress);
    topFab.classList.toggle("hidden", scrollTop < 420);

    if (!currentCourse || !targets.length) return;
    if (pinnedTarget && Math.abs(scrollTop - pinnedScrollY) <= 4) {
      applyActiveTarget(pinnedTarget);
      return;
    }
    pinnedTarget = null;
    const cur = maxScroll - scrollTop <= 1 ? targets.at(-1) : locate(targets, lineY() + 8);
    applyActiveTarget(cur);
  };

  const showCourseSelection = (key) => {
    subjectLinks.forEach((link) => {
      if (link.dataset.subject === key) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };

  const clearCourse = (subject) => {
    clearTimeout(saveTimer);
    settled = false;
    blocks = [];
    folds = [];
    currentCourse = null;
    targets = [];
    navMap.clear();
    activeId = null;
    pinnedTarget = null;
    pinnedScrollY = -1;
    closeLightbox();
    article.replaceChildren();
    article.setAttribute("aria-busy", "true");
    tocNav.replaceChildren();
    tocNav.scrollTop = 0;
    delete crumbBar.dataset.chapter;
    crumbSubject.hidden = true;
    crumbBadge.textContent = "导";
    crumbCh.textContent = subject.name;
    crumbSec.textContent = "";
    crumbSec.title = "";
    progressBar.style.width = "0%";
    setReadingProgress(0);
    topFab.classList.add("hidden");
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const mountCourse = (course) => {
    currentCourse = course;
    const content = document.importNode(course.content, true);
    // Preserve each example's original anchor and keep its disclosure independent
    // from the horizontal scroll area of the comparison table.
    for (const panel of content.querySelectorAll(".rule-example-row > td > .ca-fold")) {
      const tr = panel.closest("tr");
      const table = tr.closest(".table-wrap");
      if (!table || tr.children.length !== 1 || panel.parentElement.children.length !== 1) continue;
      const holder = document.createElement("div");
      if (table.hasAttribute("data-origin")) holder.dataset.origin = table.dataset.origin;
      table.replaceWith(holder);
      holder.append(table, panel);
      tr.remove();
    }
    prepareDiagrams(content);
    article.replaceChildren(...content.childNodes);
    tocNav.replaceChildren(...document.importNode(course.toc, true).childNodes);
    targets = course.meta.items
      .map((meta) => ({ meta, el: document.getElementById(meta.id) }))
      .filter((x) => x.el);
    navMap = new Map(Array.from(tocNav.querySelectorAll("a[data-id]"), (a) => [a.dataset.id, a]));
    article.removeAttribute("aria-busy");
    folds = Array.from(article.querySelectorAll("details.lowfreq-body"));
    let id = "", n = 0;
    blocks = Array.from(article.children, el => {
      if (navMap.has(el.id)) { id = el.id; n = 0; }
      return {id, n: n++, el};
    });
  };

  const navigate = async (mode = "link") => {
    const version = ++navigation;
    const id = location.hash.slice(1);
    const savedKey = get(lastCourseKey);
    const key = subjectForAnchor(id) || (subjects.has(savedKey) ? savedKey : null) ||
      subjectForAnchor(get("barstudy_v2_last_id")) || "civpro";
    const subject = subjects.get(key);
    const place = readPlace(key);
    const reload = performance.getEntriesByType('navigation')[0]?.type === 'reload';
    const resume = !id || mode === "subject" || (mode === "start" &&
      (refreshing || reload || history.state?.reader) && place.hash === location.hash);
    clearTimeout(saveTimer);
    if (currentCourse && currentCourse.key !== key && settled && mode !== "link") savePlace();
    settled = false;

    if (currentCourse?.key !== key) {
      clearCourse(subject);
      showCourseSelection(key);
      readerMessage.textContent = `正在加载${subject.name}…`;
      readerRetry.hidden = true;
      readerStandalone.hidden = true;
      try {
        const course = await loadCourse(key);
        if (version !== navigation) return;
        mountCourse(course);
        readerMessage.textContent = "";
      } catch {
        if (version !== navigation) return;
        readerMessage.textContent = `${subject.name}加载失败，请重试。`;
        readerRetry.hidden = false;
        readerStandalone.href = `../${subject.path}/`;
        readerStandalone.hidden = false;
        article.removeAttribute("aria-busy");
        return;
      }
    }

    pinnedTarget = null;
    const target = document.getElementById(id);
    if (!(resume && restorePlace(place))) {
      if (target && article.contains(target) && id !== key + "-overview") {
        for (let d = target.closest("details"); d; d = d.parentElement?.closest("details")) d.open = true;
        target.scrollIntoView({ block: "start", behavior: "instant" });
        pinnedTarget = targets.find(t => t.meta.id === id) || null;
        pinnedScrollY = Math.max(0, scrollY);
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    }
    updateScrollState();
    centerDirectory();
    settled = true;
    savePlace();
    if (refreshing) {
      refreshing = false;
      put("barstudy_refresh", refreshStamp);
      refreshNotice.textContent = "笔记已刷新";
      setTimeout(() => { refreshNotice.textContent = ""; }, 2000);
    }
  };

  const stepSection = (delta) => {
    if (!currentCourse || !targets.length) return;
    let idx = targets.findIndex((t) => t.meta.id === activeId);
    if (idx < 0) idx = 0;
    const nextIdx = idx + delta;
    if (nextIdx < 0 || nextIdx >= targets.length) return;
    const next = targets[nextIdx];
    if (nextIdx === 0) window.scrollTo({ top: 0, behavior: "instant" });
    else next.el.scrollIntoView({ block: "start", behavior: "instant" });
    pinnedTarget = next;
    pinnedScrollY = Math.max(0, window.scrollY);
    history.replaceState({reader:true}, "", "#" + next.meta.id);
    updateScrollState();
    centerDirectory();
    savePlace();
  };

  document.addEventListener("keydown", (e) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    if (lightbox.classList.contains("open") || tocDrawer.open) return;
    if (e.target instanceof Element && e.target.closest("input, textarea, select, [contenteditable='true']")) return;
    e.preventDefault();
    stepSection(e.key === "ArrowRight" ? 1 : -1);
  });

  // Disable horizontal trackpad/mouse swipe navigation (browser Back/Forward) while keeping horizontal scroll inside wide tables/diagrams.
  window.addEventListener("wheel", (e) => {
    if (e.ctrlKey || e.metaKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    let el = e.target instanceof Element ? e.target : null;
    while (el && el !== document.documentElement && el !== document.body) {
      if (el.scrollWidth > el.clientWidth + 1) {
        const ox = getComputedStyle(el).overflowX;
        if (ox === "auto" || ox === "scroll") {
          const canScroll = e.deltaX < 0 ? el.scrollLeft > 0 : el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
          if (canScroll) return;
        }
      }
      el = el.parentElement;
    }
    e.preventDefault();
  }, { passive: false });

  document.addEventListener("click", event => {
    if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest?.("a[href^='#']");
    if (!link || (!sidebar.contains(link) && !article.contains(link))) return;
    if (!subjectForAnchor(link.hash.slice(1)) && !document.getElementById(link.hash.slice(1))) return;
    event.preventDefault();
    savePlace();
    settled = false;
    if (tocDrawer.open) tocDrawer.close();
    if (location.hash !== link.hash) history.pushState({reader:true}, "", link.hash);
    navigate(link.hasAttribute("data-subject") ? "subject" : "link");
  });
  refreshBtn.addEventListener("click", async () => {
    if (refreshBtn.disabled) return;
    refreshBtn.disabled = true;
    refreshError.textContent = "";
    const url = new URL(location.href);
    url.searchParams.set("_refresh", String(Date.now()));
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    try {
      // Keep the current notes usable if the site cannot be reached.
      const response = await fetch(url, { cache: "reload", signal: controller.signal });
      if (!response.ok || !(await response.text()).includes('id="articleBody"')) {
        throw new Error("Reader unavailable");
      }
      savePlace();
      url.hash = location.hash;
      location.replace(url.href);
    } catch {
      refreshBtn.disabled = false;
      refreshError.textContent = "刷新失败，已保留当前页面。请检查网络后重试。";
    } finally {
      clearTimeout(timeout);
    }
  });
  readerRetry.addEventListener("click", () => navigate("start"));
  window.addEventListener("scroll", () => { updateScrollState(); scheduleSave(); }, { passive: true });
  article.addEventListener("toggle", scheduleSave, true);
  window.addEventListener("resize", () => { updateScrollState(); if (wideLayout.matches) centerDirectory(); });
  new ResizeObserver(updateScrollState).observe(document.querySelector(".main-inner"));
  window.addEventListener("hashchange", () => navigate());
  document.addEventListener("visibilitychange", () => { if (document.hidden) savePlace(); });
  window.addEventListener("pagehide", () => { if (!document.hidden || saveTimer) savePlace(); });
  topFab.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  history.scrollRestoration = "manual";
  navigate("start");
})();
