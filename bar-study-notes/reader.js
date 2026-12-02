(() => {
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
  const metaTheme = document.getElementById("metaThemeColor");
  const topFab = document.getElementById("topFab");
  const progressBar = document.getElementById("progressBar");

  // 1. Wrap every diagram SVG in a touch-scrollable zoomable viewport + mobile hint
  const prepareDiagrams = (article) => article.querySelectorAll(".diagram-card").forEach((card) => {
    const svg = card.querySelector("svg.diagram-svg");
    if (!svg) return;
    const vp = document.createElement("div");
    vp.className = "diagram-viewport";
    svg.parentNode.insertBefore(vp, svg);
    vp.appendChild(svg);
    const hint = document.createElement("div");
    hint.className = "diagram-hint";
    hint.textContent = "← 左右滑动查看 · 点击图面全屏放大 →";
    card.appendChild(hint);

    const title = card.querySelector(".diagram-title")?.textContent || "流程图";
    vp.addEventListener("click", () => openLightbox(title, svg));
  });

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lbTitle = document.getElementById("lbTitle");
  const lbStage = document.getElementById("lbStage");
  const openLightbox = (title, svg) => {
    lbTitle.textContent = title;
    const copy = svg.cloneNode(true);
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
  let themeIdx = Math.max(0, THEMES.findIndex((t) => t.id === localStorage.getItem("barstudy_v2_theme")));
  const applyTheme = () => {
    const t = THEMES[themeIdx];
    root.setAttribute("data-theme", t.id);
    themeBtn.textContent = t.label;
    metaTheme.setAttribute("content", t.color);
    localStorage.setItem("barstudy_v2_theme", t.id);
  };
  applyTheme();
  themeBtn.addEventListener("click", () => {
    themeIdx = (themeIdx + 1) % THEMES.length;
    applyTheme();
  });

  // Keep previous font choices except for the former default sizes.
  const fontKey = "barstudy_v3_font";
  const oldFont = Number(localStorage.getItem("barstudy_v2_font"));
  const savedFont = Number(localStorage.getItem(fontKey)) || ([15.5, 16].includes(oldFont) ? 0 : oldFont);
  if (savedFont >= 13 && savedFont <= 22) root.style.setProperty("--base-font", savedFont + "px");
  const changeFont = (step) => {
    const currentSize = parseFloat(getComputedStyle(root).fontSize);
    const size = Math.min(22, Math.max(13, currentSize + step));
    root.style.setProperty("--base-font", size + "px");
    localStorage.setItem(fontKey, String(size));
  };
  document.getElementById("fontDown").addEventListener("click", () => changeFont(-1));
  document.getElementById("fontUp").addEventListener("click", () => changeFont(1));

  for (const [id, storageKey] of [
    ["readingFont", "barstudy_reading_font"],
    ["readingWidth", "barstudy_reading_width"],
  ]) {
    const select = document.getElementById(id);
    const savedValue = localStorage.getItem(storageKey);
    if (Array.from(select.options).some((option) => option.value === savedValue)) {
      select.value = savedValue;
    }
    root.dataset[id] = select.value;
    select.addEventListener("change", () => {
      root.dataset[id] = select.value;
      localStorage.setItem(storageKey, select.value);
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
    tocDrawer.append(sidebar);
    tocDrawer.showModal();
    showDirectoryLink(navMap.get(activeId));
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
  const resumePill = document.getElementById("resumePill");
  const resumeLink = document.getElementById("resumeLink");

  let currentCourse = null;
  let targets = [];
  let navMap = new Map();
  let activeId = null;
  let navigation = 0;
  let saveTimer;
  const lastCourseKey = "barstudy_last_course";
  const bookmarkKey = (key) => `barstudy_bookmark_${key}`;

  const showDirectoryLink = (link) => {
    if (!link || !tocNav.contains(link) || !tocNav.clientHeight) return;
    const inset = tocNav.getBoundingClientRect();
    const linkBounds = link.getBoundingClientRect();
    if (linkBounds.top < inset.top + 8 || linkBounds.bottom > inset.bottom - 8) {
      tocNav.scrollTop += linkBounds.top - inset.top - 8;
    }
  };

  const requestInFlight = new Map();
  const loadCourse = (key) => {
    if (currentCourse?.key === key) return Promise.resolve(currentCourse);
    if (!requestInFlight.has(key)) {
      const request = fetch(`subjects/${key}.html`)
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

  const updateScrollState = () => {
    const scrollTop = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    progressBar.style.width = Math.min(100, scrollTop / maxScroll * 100).toFixed(1) + "%";
    topFab.classList.toggle("hidden", scrollTop < 420);

    if (!currentCourse) return;
    const probeY = scrollTop + readingHeader.getBoundingClientRect().bottom + 20;
    let cur = targets[0];
    for (const target of targets) {
      if (target.el.offsetTop > probeY) break;
      cur = target;
    }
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

    clearTimeout(saveTimer);
    if (scrollTop > 300 && m.kind !== "book") {
      const key = currentCourse.key;
      saveTimer = setTimeout(() => localStorage.setItem(bookmarkKey(key), m.id), 300);
    }
  };

  const showResume = (course) => {
    const legacyBookmark = localStorage.getItem("barstudy_v2_last_id");
    const bookmark = localStorage.getItem(bookmarkKey(course.key)) || legacyBookmark;
    const last = course.meta.items.find((item) => item.id === bookmark && item.kind !== "book");
    if (!last) return;
    document.getElementById("resumeText").textContent =
      `上次阅读进度：${[last.code, last.title].filter(Boolean).join(" ")}`;
    resumeLink.href = "#" + last.id;
    resumePill.classList.add("show");
  };

  const showCourseSelection = (key) => {
    subjectLinks.forEach((link) => {
      if (link.dataset.subject === key) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };

  const clearCourse = (subject) => {
    clearTimeout(saveTimer);
    if (currentCourse && activeId && window.scrollY > 300) {
      localStorage.setItem(bookmarkKey(currentCourse.key), activeId);
    }
    currentCourse = null;
    targets = [];
    navMap.clear();
    activeId = null;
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
    topFab.classList.add("hidden");
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const mountCourse = (course) => {
    currentCourse = course;
    const content = document.importNode(course.content, true);
    prepareDiagrams(content);
    article.replaceChildren(...content.childNodes);
    tocNav.replaceChildren(...document.importNode(course.toc, true).childNodes);
    targets = course.meta.items.map((meta) => ({ meta, el: document.getElementById(meta.id) }));
    navMap = new Map(Array.from(tocNav.querySelectorAll("a[data-id]"), (a) => [a.dataset.id, a]));
    article.removeAttribute("aria-busy");
    localStorage.setItem(lastCourseKey, course.key);
  };

  const navigate = async () => {
    const version = ++navigation;
    const id = location.hash.slice(1);
    const savedKey = localStorage.getItem(lastCourseKey);
    const key = subjectForAnchor(id) || (subjects.has(savedKey) ? savedKey : null) ||
      subjectForAnchor(localStorage.getItem("barstudy_v2_last_id")) || "civpro";
    const subject = subjects.get(key);
    const overview = !id || id === `${key}-overview`;
    resumePill.classList.remove("show");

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
        if (searchResults.classList.contains("open") && searchScope.value === "course") runSearch();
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

    const target = overview ? null : document.getElementById(id);
    if (target && article.contains(target)) target.scrollIntoView({ block: "start", behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
    if (overview) showResume(currentCourse);
    updateScrollState();
    showDirectoryLink(navMap.get(activeId));
  };

  const searchInput = document.getElementById("searchInput");
  const searchScope = document.getElementById("searchScope");
  const searchClear = document.getElementById("searchClear");
  const searchResults = document.getElementById("searchResults");
  let searchVersion = 0;
  let allSearchIndex;

  const courseIndex = (course) => {
    if (course.index) return course.index;
    const { name } = subjects.get(course.key);
    const itemById = new Map(course.meta.items.map((item) => [item.id, item]));
    const index = [];
    let entry;
    for (const el of course.content.children) {
      const item = itemById.get(el.id);
      if (item) {
        const caption = [item.code, item.title].filter(Boolean).join(" ");
        const title = item.kind === "book" ? name : `${name} · ${caption}`;
        entry = { id: item.id, title, text: title };
        index.push(entry);
      }
      if (entry) entry.text += " " + el.textContent.replace(/\s+/g, " ").trim();
    }
    course.index = index;
    return index;
  };

  const loadFullIndex = () => {
    if (!allSearchIndex) {
      allSearchIndex = Promise.all(Array.from(subjects.keys(), async (key) => courseIndex(await loadCourse(key))))
        .then((indexes) => indexes.flat())
        .catch((error) => {
          allSearchIndex = undefined;
          throw error;
        });
    }
    return allSearchIndex;
  };

  const searchHeading = (text) => {
    const heading = document.createElement("div");
    heading.className = "sr-head";
    heading.textContent = text;
    return heading;
  };
  const closeSearch = () => {
    searchVersion++;
    searchResults.classList.remove("open");
  };
  const runSearch = async () => {
    const version = ++searchVersion;
    const query = searchInput.value.trim();
    searchClear.style.display = query ? "block" : "none";
    searchResults.replaceChildren();
    searchResults.classList.toggle("open", Boolean(query));
    if (!query) return;

    let sections;
    if (searchScope.value === "all") {
      searchResults.append(searchHeading("正在准备七科全文搜索…"));
      try {
        sections = await loadFullIndex();
      } catch {
        if (version === searchVersion) {
          searchResults.replaceChildren(searchHeading("七科搜索加载失败，请修改或重新输入关键词。"));
        }
        return;
      }
      if (version !== searchVersion) return;
    } else {
      if (!currentCourse) {
        searchResults.append(searchHeading("请先加载当前科目。"));
        return;
      }
      sections = courseIndex(currentCourse);
    }

    const needle = query.toLowerCase();
    const hits = [];
    let matches = 0;
    for (const section of sections) {
      const offset = section.text.toLowerCase().indexOf(needle);
      if (offset < 0) continue;
      matches++;
      if (hits.length === 30) continue;

      const link = document.createElement("a");
      link.href = "#" + section.id;
      link.className = "sr-item";
      const title = document.createElement("div");
      title.className = "sr-title";
      title.textContent = section.title;
      const snippet = document.createElement("div");
      snippet.className = "sr-snippet";
      const start = Math.max(0, offset - 28);
      const endOfMatch = offset + query.length;
      const end = Math.min(section.text.length, endOfMatch + 64);
      const mark = document.createElement("mark");
      mark.textContent = section.text.slice(offset, endOfMatch);
      snippet.append((start > 0 ? "…" : "") + section.text.slice(start, offset),
        mark, section.text.slice(endOfMatch, end) + (end < section.text.length ? "…" : ""));
      link.append(title, snippet);
      hits.push(link);
    }
    const heading = matches
      ? `找到 ${matches} 处相关小节${matches > 30 ? "（显示前 30 条）" : ""}`
      : "未找到匹配考点";
    searchResults.replaceChildren(searchHeading(heading), ...hits);
  };

  searchScope.addEventListener("change", () => {
    const full = searchScope.value === "all";
    searchInput.placeholder = full ? "搜索七科考点或术语" : "搜索当前科目";
    runSearch();
  });
  searchInput.addEventListener("input", runSearch);
  searchInput.addEventListener("focus", () => {
    if (searchInput.value.trim()) runSearch();
  });
  searchClear.addEventListener("click", () => {
    searchInput.value = "";
    runSearch();
    searchInput.focus();
  });
  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    if (!event.target.closest(".search-area") || event.target.closest(".sr-item")) closeSearch();
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = event.target.closest("a[href^='#']");
    if (!anchor) return;
    if (anchor.hasAttribute("data-subject") || anchor.classList.contains("sr-item")) {
      searchInput.value = "";
      searchClear.style.display = "none";
      closeSearch();
    }
    if (sidebar.contains(anchor) && tocDrawer.open) tocDrawer.close();
  });

  resumeLink.addEventListener("click", () => resumePill.classList.remove("show"));
  document.getElementById("resumeDismiss").addEventListener("click", () => resumePill.classList.remove("show"));
  readerRetry.addEventListener("click", navigate);
  window.addEventListener("scroll", updateScrollState, { passive: true });
  window.addEventListener("resize", updateScrollState);
  window.addEventListener("hashchange", navigate);
  topFab.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  history.scrollRestoration = "manual";
  navigate();
})();
