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
  const wideLayout = window.matchMedia("screen and (min-width: 701px)");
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
    // In an outline the title is a sufficient preview. Native disclosures
    // also allow search and deep links to reveal the original chart in place.
    const caption = card.querySelector(".diagram-head");
    if (root.classList.contains("sheet-view") && caption && !card.closest(".drills")) {
      const disclosure = document.createElement("details");
      const summary = document.createElement("summary");
      disclosure.className = "outline-chart";
      summary.className = "diagram-head";
      const subtitle = caption.querySelector(".diagram-sub");
      summary.append(...caption.childNodes);
      disclosure.append(summary);
      if (subtitle) disclosure.append(subtitle);
      disclosure.append(vp, hint);
      card.replaceChildren(disclosure);
    }
    vp.tabIndex = 0;
    vp.setAttribute("role", "button");
    vp.setAttribute("aria-label", "放大查看" + title);
    vp.addEventListener("click", () => openLightbox(title, svg));
    vp.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(title, svg); }
    });
  });

  // Include full charts in print, without changing the reading layout afterwards.
  const printCharts = new Set();
  window.addEventListener("beforeprint", () => {
    for (const chart of article.querySelectorAll(".outline-chart:not([open])")) {
      printCharts.add(chart);
      chart.open = true;
    }
  });
  window.addEventListener("afterprint", () => {
    for (const chart of printCharts) chart.open = false;
    printCharts.clear();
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
    { id: "dark",  label: "夜间", color: "#000000" },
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
  if (savedFont >= 10 && savedFont <= 22) root.style.setProperty("--base-font", savedFont + "px");
  const changeFont = (step) => {
    const currentSize = parseFloat(getComputedStyle(root).fontSize);
    const size = Math.min(22, Math.max(10, currentSize + step));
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

  // Resize only the pinned sidebar. A hidden drawer has its own width.
  const divider = document.getElementById("tocResize");
  const widthKey = "barstudy_toc_width";
  const minWidth = 150;
  const maxWidth = () => {
    return Math.max(minWidth, Math.floor(Math.min(400, innerWidth * .34, readingLayout.clientWidth - 350)));
  };
  const clampWidth = px => Math.max(minWidth, Math.min(maxWidth(), Math.round(px)));
  let preferred = Number(get(widthKey)) || 0;
  let dragging = null, frame = 0;

  function sizeSidebar(px) {
    if (!wideLayout.matches) return;
    if (px) root.style.setProperty("--toc-width", clampWidth(px) + "px");
    else root.style.removeProperty("--toc-width");
    divider.setAttribute("aria-valuemax", maxWidth());
    divider.setAttribute("aria-valuenow", Math.round(sidebar.getBoundingClientRect().width));
  }

  // Follow the same reading block when a change of width rewraps the page.
  function resizeAnchor() {
    if (!settled || !blocks.length || scrollY < 1) return null;
    const line = lineY();
    const el = locate(blocks, line + 1).el;
    const box = el.getBoundingClientRect();
    return {el, offset:(line - box.top) / Math.max(1, box.height)};
  }
  function resizeReading(px, anchor) {
    sizeSidebar(px);
    alignEssayHeadings();
    if (anchor?.el.isConnected) {
      const box = anchor.el.getBoundingClientRect();
      window.scrollBy({top:box.top + anchor.offset * box.height - lineY(), behavior:"instant"});
      if (pinnedTarget) pinnedScrollY = scrollY;
    }
  }
  function finishResize(event) {
    if (!dragging || event.pointerId !== dragging.id) return;
    const drag = dragging;
    dragging = null;
    cancelAnimationFrame(frame);
    frame = 0;
    readingLayout.classList.remove("resizing-toc");
    if (divider.hasPointerCapture(drag.id)) divider.releasePointerCapture(drag.id);
    if (!wideLayout.matches) return;
    if (event.type === "pointerup" && (drag.moved || event.clientX !== drag.x)) {
      preferred = clampWidth(drag.width + event.clientX - drag.x);
      put(widthKey, String(preferred));
    }
    resizeReading(preferred, drag.anchor);
    scheduleSave();
  }
  divider.addEventListener("pointerdown", event => {
    if (!wideLayout.matches || dragging || !event.isPrimary || event.button !== 0) return;
    event.preventDefault();
    dragging = {id:event.pointerId, x:event.clientX, width:sidebar.getBoundingClientRect().width, anchor:resizeAnchor()};
    divider.setPointerCapture(event.pointerId);
    readingLayout.classList.add("resizing-toc");
  });
  divider.addEventListener("pointermove", event => {
    if (!dragging || event.pointerId !== dragging.id) return;
    dragging.moved = true;
    dragging.next = clampWidth(dragging.width + event.clientX - dragging.x);
    if (!frame) frame = requestAnimationFrame(() => {
      frame = 0;
      if (dragging && wideLayout.matches) resizeReading(dragging.next, dragging.anchor);
    });
  });
  for (const type of ["pointerup","pointercancel","lostpointercapture"]) {
    divider.addEventListener(type, finishResize);
  }
  function setWidth(px) {
    preferred = px ? clampWidth(px) : 0;
    put(widthKey, String(preferred));
    resizeReading(preferred, resizeAnchor());
    scheduleSave();
  }
  divider.addEventListener("dblclick", () => setWidth(0));
  divider.addEventListener("keydown", event => {
    const width = sidebar.getBoundingClientRect().width;
    const widths = {ArrowLeft:width-12, ArrowRight:width+12, Home:minWidth, End:maxWidth(), Enter:0};
    if (event.key in widths) {
      event.preventDefault();
      setWidth(widths[event.key]);
    }
  });
  let layoutWidth = innerWidth, lastAnchor = null;
  window.addEventListener("resize", () => {
    if (dragging) finishResize({pointerId:dragging.id});
    const reflow = layoutWidth !== innerWidth &&
      (wideLayout.matches || layoutWidth >= 701);
    layoutWidth = innerWidth;
    resizeReading(preferred, reflow ? lastAnchor : null);
  });
  sizeSidebar(preferred);

  const updateTocButton = () => {
    if (wideLayout.matches) {
      if (tocDrawer.open) tocDrawer.close();
      crumbTocBtn.removeAttribute("aria-haspopup");
      crumbTocBtn.setAttribute("aria-expanded", String(!root.classList.contains("toc-off")));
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
      const anchor = resizeAnchor();
      const closed = root.classList.toggle("toc-off");
      resizeReading(preferred, anchor);
      updateTocButton();
      if (!closed) centerDirectory();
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
    if (findDialog.open || examplePopup.open || wideLayout.matches || event.touches.length !== 1 || lightbox.classList.contains("open")) return;
    if (!(event.target instanceof Element) || event.target.closest("input, select")) return;
    const touch = event.touches[0];
    const inDrawer = sidebar.contains(event.target);
    const startingAtEdge = touch.clientX <= 32 && !event.target.closest(".table-wrap, .comparison-scroll, .diagram-viewport, .diag-table-wrap");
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
    ["essay", { name: "Essay + PT", short: "Essay + PT", path: "bar-study-notes" }],
    ["torts", { name: "侵权法", short: "侵权", path: "torts-notes" }],
  ]);
  const subjectForAnchor = (id) => {
    const key = id?.split("-", 1)[0];
    return subjects.has(key) ? key : null;
  };

  const tocNav = document.getElementById("tocNav");
  const article = document.getElementById("articleBody");
  // Halve the visible distance from a chapter band to its rule heading.
  // The two boxes can have different widths, depending on the reading preset.
  let band, ruleBox;
  const alignEssayHeadings = () => {
    if (!band?.isConnected || !ruleBox?.isConnected) return;
    const extra = (ruleBox.getBoundingClientRect().left - band.getBoundingClientRect().left) / 2;
    const offset = Math.max(0, extra) + "px";
    if (article.style.getPropertyValue("--band-offset") !== offset)
      article.style.setProperty("--band-offset", offset);
  };
  const essaySizes = new ResizeObserver(alignEssayHeadings);
  const crumbBar = document.getElementById("crumbBar");
  const crumbBadge = document.getElementById("crumbBadge");
  const crumbCh = document.getElementById("crumbCh");
  const crumbSec = document.getElementById("crumbSec");
  const crumbSubject = document.getElementById("crumbSubject");
  const subjectLinks = sidebar.querySelectorAll("[data-subject]");

  // Reuse the chapter disclosure behavior for all seven MBE subjects.
  const lessonToc = document.createElement("div");
  lessonToc.id = "lessonToc";
  sidebar.querySelector(".ctrl-group").append(closeSidebarBtn);
  sidebar.querySelector(".subject-jumps").remove();
  subjectLinks.forEach((link, i) => {
    const n = document.createElement("span");
    n.textContent = String(i + 1).padStart(2,"0");
    link.replaceChildren(n, subjects.get(link.dataset.subject).name);
    tocNav.append(link);
  });
  function chapterControls() {
    for (const list of lessonToc.querySelectorAll(".nav-group > ul.nav-sub")) {
      const group = list.parentElement;
      const link = group.querySelector(".nav-l1");
      list.id = "toc-" + link.dataset.id;
      list.classList.add("ep-sub");
      list.hidden = true;
      group.classList.add("ep-group");
      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "ep-toggle";
      toggle.setAttribute("aria-controls", list.id);
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "展开或收起" + link.textContent.trim());
      toggle.append(document.createElement("span"));
      list.before(toggle);
    }
  }
  tocNav.addEventListener("click", e => {
    const course = e.target.closest("[data-subject][aria-current]");
    if (!course || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    lessonToc.hidden = !lessonToc.hidden;
    course.setAttribute("aria-expanded", String(!lessonToc.hidden));
    if (!lessonToc.hidden) centerDirectory();
  });

  const readerMessage = document.getElementById("readerMessage");
  const readerRetry = document.getElementById("readerRetry");
  const readerStandalone = document.getElementById("readerStandalone");
  let currentCourse = null;
  let targets = [];
  let navMap = new Map();
  let activeId = null;
  let pinnedTarget = null;
  let pinnedScrollY = -1;
  let pinnedWidth = 0;
  // A tab may be resized after landing on a fragment. The original pixel
  // offset can then refer to a different rule. Follow the element until the
  // reader scrolls away, without restoring a hash over a resumed position.
  function alignPinnedEssay() {
    const el = pinnedTarget?.el;
    if (currentCourse?.key !== "essay" || !el?.isConnected ||
        !el.matches(".ep-item, .ep-branch, .ep-head")) return;
    if (pinnedWidth === innerWidth && Math.abs(scrollY - pinnedScrollY) > 4) return;
    pinnedWidth = innerWidth;
    const gap = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    if (Math.abs(el.getBoundingClientRect().top - gap) > 1) {
      el.scrollIntoView({block:"start", behavior:"instant"});
    }
    pinnedScrollY = Math.max(0, scrollY);
  }
  let navigation = 0;
  let saveTimer;
  const lastCourseKey = "barstudy_last_course";
  const bookmarkKey = (key) => `barstudy_bookmark_${key}`;

  const positionKey = key => 'barstudy_place_1_' + key;
  let blocks = [], sourceBlocks = [];
  let folds = [];
  let settled = false;
  const showDirectoryLink = (link, follow = false) => {
    if (!link || !tocNav.clientHeight || lessonToc.hidden) return;
    const rect = link.getBoundingClientRect();
    const offset = rect.top - tocNav.getBoundingClientRect().top;
    if (follow && offset >= 38 && offset + rect.height <= tocNav.clientHeight - 8) return;
    tocNav.scrollTop += offset - (tocNav.clientHeight - rect.height) / 2;
  };
  // Derive the third level from the same titles and anchors used by the lesson.
  // Keep course.meta intact for search, reading positions and keyboard navigation.
  function essayOutline(items) {
    const rules = new Map();
    let branch;
    for (const el of article.querySelectorAll(".ep-head, .ep-branch, .ep-item")) {
      if (el.matches(".ep-head")) branch = null;
      else if (el.matches(".ep-branch")) {
        branch = [];
        rules.set(el.id, branch);
      } else if (branch) branch.push(el);
    }
    const outline = [];
    for (const parent of items) {
      outline.push(parent);
      if (parent.lvl !== 2) continue;
      const children = rules.get(parent.id) || [];
      const papers = document.getElementById(parent.id)?.querySelectorAll(".ep-paper a[href]") || [];
      if (!children.length && !papers.length) continue;
      const link = navMap.get(parent.id);
      const ul = document.createElement("ul");
      ul.className = "ep-children";
      ul.id = parent.id + "-links";
      ul.hidden = true;
      link.setAttribute("aria-controls", ul.id);
      link.setAttribute("aria-expanded", "false");
      const appendLink = a => {
        const li = document.createElement("li");
        li.append(a);
        ul.append(li);
      };
      for (const rule of children) {
        const heading = rule.querySelector(".ep-heading");
        const code = heading.querySelector(".ep-label").textContent;
        const title = heading.querySelector(".ep-title-zh").textContent;
        const en = resultNode("small", heading.querySelector("[lang=en]").textContent);
        en.lang = "en";
        const label = resultNode("span", title);
        label.append(en);
        const a = document.createElement("a");
        a.className = "nav-l3";
        a.href = "#" + rule.id;
        a.dataset.id = rule.id;
        a.append(resultNode("span", code, "nav-code"), label);
        appendLink(a);
        navMap.set(rule.id, a);
        outline.push({...parent, id:rule.id, code, title, lvl:3, parentId:parent.id});
      }
      for (const source of papers) {
        const a = source.cloneNode(true);
        a.className = "nav-l3";
        a.append(resultNode("span", "↗", "nav-code"));
        appendLink(a);
      }
      link.after(ul);
    }
    return outline;
  }
  const expand = (control, open) => {
    if (!control) return;
    control.setAttribute("aria-expanded", String(open));
    document.getElementById(control.getAttribute("aria-controls")).hidden = !open;
  };
  // Follow the active subject and section, including a section heading itself.
  // A manual selection stays put until the next reading target or explicit jump.
  const revealParents = link => {
    const subject = link?.closest(".ep-group")?.querySelector(".ep-toggle");
    const section = link?.matches(".nav-l2[aria-controls]") ? link :
      link?.closest(".ep-children")?.previousElementSibling;
    for (const control of lessonToc.querySelectorAll('[aria-controls][aria-expanded="true"]')) {
      if (control !== subject && control !== section) expand(control, false);
    }
    expand(subject, true);
    expand(section, true);
  };
  tocNav.addEventListener("click", e => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    let control = e.target.closest(".ep-toggle, .ep-sub .nav-l2[aria-controls]");
    // On small screens a tap on a closed subject also reveals its sections.
    if (!control && tocDrawer.open) {
      control = e.target.closest(".ep-group > .nav-l1")?.parentElement.querySelector('.ep-toggle[aria-expanded="false"]');
    }
    if (!control) return;
    e.preventDefault();
    const opening = control.getAttribute("aria-expanded") !== "true";
    const list = document.getElementById(control.getAttribute("aria-controls"));
    if (opening) {
      const oldTop = control.getBoundingClientRect().top;
      revealParents(control);
      tocNav.scrollTop += control.getBoundingClientRect().top - oldTop;
      const pos = control.getBoundingClientRect().top - tocNav.getBoundingClientRect().top;
      const room = tocNav.clientHeight - 12;
      const bottom = list.getBoundingClientRect().bottom - tocNav.getBoundingClientRect().top;
      // Show the heading and as many choices as fit, without scrolling the article.
      tocNav.scrollTop += Math.min(pos - 36, Math.max(0, bottom - room));
    } else {
      expand(control, false);
      for (const child of list.querySelectorAll('[aria-expanded="true"]')) expand(child, false);
    }
  });
  const centerDirectory = () => {
    const link=navMap.get(activeId);
    revealParents(link);
    showDirectoryLink(link);
  };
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
  const lineY = () => readingHeader.getBoundingClientRect().bottom + (root.classList.contains("sheet-view") ? 4 : 12);
  // Mobile browsers can drop touch media queries during pagehide, shortening
  // the sticky header. Reuse its last visible baseline for the final save.
  let lastReadingLine;
  const savePlace = (line = lineY()) => {
    clearTimeout(saveTimer);
    saveTimer = null;
    if (!settled || !currentCourse || !blocks.length) return;
    lastReadingLine = line;
    const block = locate(blocks, line + 1);
    const rect = block.el.getBoundingClientRect();
    const key = currentCourse.key;
    const y = Math.max(0, scrollY);
    // Store coordinates in the default (California comparisons closed) layout.
    // A reader inside a disclosure returns to its summary, even inside a long list.
    let yWithin = line - rect.top, baseHeight = rect.height;
    for (const panel of block.el.querySelectorAll("details.ca-fold[open],details.outline-chart[open]")) {
      const frame = panel.getBoundingClientRect(), bar = panel.firstElementChild.getBoundingClientRect();
      const extra = Math.max(0, frame.height - bar.height - 2);
      baseHeight -= extra;
      if (line >= frame.bottom) yWithin -= extra;
      else if (line >= frame.top) yWithin -= line - frame.top;
    }
    const p = {
      layout: 11, outline: key === "essay" ? 4 : undefined, id: block.id, n: block.n, offset: block.el.matches(".ca-fold[open]") ? 0 : yWithin / Math.max(1,baseHeight),
      top: y === 0, end: y > 0 && document.documentElement.scrollHeight - innerHeight - y <= 1,
      open: folds.flatMap((el, i) => el.open ? [i] : []),
      hash: location.hash
    };
    // Resume at the closed practice heading, including after a refresh.
    if (block.el.matches(".drills")) p.offset = 0;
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
    if (currentCourse?.key === "essay" && place.outline !== 4) {
      // Version 3 counted each rule as a disclosure. Only restore optional references.
      if (place.outline === 3) {
        const oldSlots = article.querySelectorAll(".ep .ep-item, .ep details");
        const opened = new Set((place.open || []).map(i => oldSlots[i]));
        place = {...place, open:folds.flatMap((el,i) => opened.has(el) ? [i] : [])};
      } else {
        place = place.outline === 2 ? {...place, open:undefined} : {id:place.id};
      }
    }
    if (Array.isArray(place.open)) {
      const expanded = new Set(place.open);
      folds.forEach((el,i) => { if (el.open !== expanded.has(i)) el.open = expanded.has(i); });
    }
    for (const bar of article.querySelectorAll(".ep-actions")) {
      const shown = article.querySelector('.ep-item[data-unit="' + bar.dataset.unit + '"] .ep-meta[open]');
      bar.querySelector('[data-mode="refs"]').setAttribute("aria-pressed",String(!!shown));
    }
    const ordinal = place.n || 0;
    const row = sourceBlocks.filter(b => b.id === place.id);
    const old = currentCourse.key !== "essay" && (place.layout === 10 || place.layout === 9);
    let exact;
    if (old) {
      // Reconstruct the prior logical section without moving live DOM nodes.
      const previous = row.filter(b => !b.el.matches(".case-lesson, .example-cue[data-old-section], .drills, [data-rule-detail]") &&
        (place.layout !== 9 || !b.el.matches(".brief-rule")));
      if (place.layout === 10) {
        for (const b of sourceBlocks) {
          if (b.el.dataset.oldSection === place.id) previous.splice(Number(b.el.dataset.oldIndex),0,b);
        }
      }
      exact = previous[ordinal];
    } else {
      const legacyOrigin = !place.layout && row.find(b => b.el.dataset.origin === String(ordinal));
      exact = legacyOrigin || row.find(b => b.n === ordinal);
    }
    const block = exact || blocks.find(b => b.id === place.id);
    if (!block) return false;
    let anchor = block.el;
    if (anchor.matches(".drills")) anchor = anchor.firstElementChild;
    const box = anchor.getBoundingClientRect();
    const dy = exact && anchor === block.el && Number.isFinite(place.offset) ? place.offset * box.height : 0;
    const top = place.top ? 0 : place.end ? document.documentElement.scrollHeight :
      scrollY + box.top + dy - lineY();
    window.scrollTo({top, behavior: 'instant'});
    return true;
  };

  // Wrap only the matching text. Keep the source and live search trees identical,
  // including a deadline that spans several emphasis tags or SVG tspans.
  const dateInk = (() => {
    const digits = "(?:[0-9０-９]+(?:[.．][0-9０-９]+)?|[一二三四五六七八九十零〇两百]{1,5}|半|几|数)";
    const count = "(?:\\d+(?:、\\d+)+|"+digits+")(?:\\s*(?:[–—~～至/／+＋]|或|到|-)\\s*"+digits+")*";
    const day = "(?:[0-3]?\\d|[一二三四五六七八九十]{1,3})";
    const period = "(?:凌晨|清晨|早晨|早上|早|上午|中午|下午|傍晚|晚上|晚间|半夜|午夜|今晚|昨晚|当晚|每晚)";
    const time = "(?:[0-2]?\\d[:：][0-5]\\d(?:[:：][0-5]\\d)?(?:\\s*[ap]\\.?m\\.?)?|"+digits+"(?:点(?:半|"+digits+"分)?|时(?!效|间|期)))";
    const tail = "(?:之内|以内|以上|以下|以前|以后|之前|之后|之日起算|之日起|届满时|内|前|后|起算|起|截止|届满)?";
    const unit = "(?:个?法院工作日|个?法院日|个?法庭日|个?(?:工作|营业|日历|自然)日|个?半?小时|整(?:天|年|月)|个?月(?!饼)(?:份|初|末|底|上旬|中旬|下旬)?|个?星期|周(?![一二三四五六日天])|年(?!龄|轻|幼)|天|日(?!期|程表)|分钟|秒钟?)";
    const dates = new RegExp([
      // Slash dates in the conveyance examples are distinct from vote shares.
      "\\b(?:19|20)\\d{2}[./-](?:1[012]|0?[1-9])(?:[./-](?:3[01]|[12]\\d|0?[1-9]))?(?!\\d)",
      "\\b(?:1[012]|0?[1-9])/(?:3[01]|[12]\\d|0?[1-9])(?=\\s*(?:买|登|卖|交割|过户))",
      "(?:19|20)\\d{2}(?:[/／](?:19|20)\\d{2})?(?=\\s*(?:修订|更新|修正|新规|新增|修宪|限重罪|高教|猪肉案|[)）]))",
      "(?:每月)?"+day+"号(?=前?交租)",
      "(?:每|本|下|上)?(?:星期|周)[一二三四五六日天](?!直|次|份|个|种|条|名|项|人|笔|年|日|天)"+tail,
      "(?:Day\\s*\\d+|\\d+\\s*[- ]\\s*(?:days?|weeks?|months?|years?|hours?|minutes?))\\b",
      "(?:"+period+"\\s*"+time+"|[0-2]?\\d[:：][0-5]\\d(?:\\s*[ap]\\.?m\\.?)?)"+tail,
      "(?:第|至少|最多|最迟|最长|提前|不满|届满|满|不足|超过|不超过|不迟于|随后|连续|每隔|每)?\\s*"+count+"\\s*"+unit+"(?:半)?"+tail,
      "(?:每个|下一个|前一个|首个|最后一个)?(?:法院工作日|法庭日|工作日|法定假日|营业日|周末)",
      "(?:清晨|早晨|早上|凌晨|上午|中午|正午|下午|傍晚|晚上|晚间|深夜|半夜|午夜|今早|昨晚|昨夜|今晚|明早|明晚)",
      "(?:隔天|(?:上|下|本)个?月(?!球|饼)(?:初|底|末)?|翌日|次日|隔日|同日|当日|当天|当晚|次月|次年|当月|当年|同年(?!龄)|本周|上周|下周|明天|昨天|今天|明年|今年|去年|每月|每年|每周|每天|每日|年初|年末|月初|月底|月末|年底|最后一天|最后一日)"+tail,
      "(?:开庭|庭审|审判|听证|审前会议|判决登记|判决生效|正式送达|收到通知|提交起诉状)(?:之日|当日|之前|之后|前|后)(?:起算|起)?",
      "(?:时效|期限|上诉期|答辩期|通知期|租期)(?:届满|到期)(?:之日|日|前|后)?",
      "(?:送达|寄出|提交|发出|签发|登记|起诉|交付|送交|提出|发生|发现|收到|定罪|通知|获释|判决|交割|生效|到期|签字)(?:前|后|时)(?=\\s*(?:起算|开始计算|算起|至少|最多|须在|超过|不超过|延长|满|"+count+"\\s*"+unit+"))",
      "(?:送达完成|交房|送达|寄出|收到|签收|签字|登记|起诉|提交|发出|签发|交割|到期|届满|生效|终止|交付|起始|截止|起算|释放|定罪|付款|履行|开庭|审判|听证|归档)(?:日期|之日|日(?!期|程))(?:起算|起|前|后)?",
      "之日起算|之日起|日起算|次日起算|重新起算|届满之日|到期之日|即时生效|即日起?|翌年",
    ].join("|"),"gi");
    function decorate(nodes) {
      let raw="";
      const start=nodes.map(n=>{ const offset=raw.length;raw+=n.data;return offset; });
      const segments=[];
      let i=0;
      dates.lastIndex=0;
      let match;
      while ((match=dates.exec(raw))) {
        // “四周” can refer to the area around a place.
        if (match[0].trim()==="四周" && /^(?:私人土地|都开满|装不低于)/.test(raw.slice(dates.lastIndex))) continue;
        const first=match.index+match[0].length-match[0].trimStart().length;
        const end=dates.lastIndex;
        while(i+1<nodes.length && start[i+1]<=first) i++;
        for(let j=i; j<nodes.length && start[j]<end; ++j) {
          const left=Math.max(0,first-start[j]), right=Math.min(nodes[j].length,end-start[j]);
          if (!nodes[j].data.slice(left,right).trim()) continue;
          const parts=segments[j] || (segments[j]=[]);
          if (parts.length && parts[parts.length-1][1]===left) parts[parts.length-1][1]=right;
          else parts.push([left,right]);
        }
      }
      segments.forEach((parts,j)=>{
        const n=nodes[j],doc=n.ownerDocument,frag=doc.createDocumentFragment();
        const svg=n.parentElement.closest("svg text");
        const isLight = svg && /^(?:#fff(?:fff)?|#f[0-9a-f]{5}|white)$/i.test(n.parentElement.closest("[fill]")?.getAttribute("fill")||"");
        let left=0;
        for(const [a,b] of parts) {
          if (a>left) frag.append(n.data.slice(left,a));
          const ink=svg ? doc.createElementNS("http://www.w3.org/2000/svg","tspan") : doc.createElement("mark");
          ink.setAttribute("class","date-ink");
          if (isLight) ink.classList.add("on-dark");
          if (!svg && b-a<=6) ink.classList.add("brief");
          ink.textContent=n.data.slice(a,b);
          frag.append(ink);
          left=b;
        }
        if(left<n.length)frag.append(n.data.slice(left));
        n.replaceWith(frag);
      });
    }
    return root=>{
      const walker=root.ownerDocument.createTreeWalker(root,NodeFilter.SHOW_TEXT);
      let last,group=[];
      const groups=[];
      // Do not combine independent cells, list entries or timeline step counters.
      while (walker.nextNode()) {
        const n=walker.currentNode,p=n.parentElement;
        if (p===root || p.closest(".ep-en,.ep-zh,.ep-branch,.ep-heading,defs,style,script,.ol-code,.ol-freq,.g-no,.ch-letter,.reading-index,.ol-cnum,.diagram-badge,.ch-strip,.ol-ch-meta,.ch-kicker,.ol-legend")) continue;
        const block=p.closest("text,p,li,dt,dd,th,td,h1,h2,h3,h4,h5,h6,figcaption,caption,div,summary,section,.mini-point,.token-list > span,.inline-steps > span,.drill-title,.drill-text,.drill-takeaway,.drill-caption");
        if(block!==last || !groups.length) {
          last=block;group=[];groups.push(group);
        }
        group.push(n);
      }
      for (const nodes of groups) {
        if (nodes.some(n=>/[日天年月周期时分秒晚夜午晨点号早昏:\d：]/.test(n.data))) decorate(nodes);
      }
    };
  })();

  // Attach the quiz takeaways, tables and comparisons without importing
  // question stems, answer keys, personal history or the quiz's runtime.
  function addPractice(content, key, meta, groups) {
    const formats = {matrix:"对照表", timeline:"时间线", tree:"判断图", relation:"关系图"};
    const headings = new Set(meta.items.map(item => item.id));
    const renderer = window.MBEVisuals;
    for (const el of Array.from(content.children)) {
      if (!headings.has(el.id)) continue;
      const entries = groups[el.id];
      if (!entries?.length) continue;
      let end = el.nextElementSibling;
      while (end && !headings.has(end.id)) end = end.nextElementSibling;
      const cluster = document.createElement("details");
      cluster.className = "drills";
      cluster.id = key + "-drills-" + el.id.split("-").pop();
      const head = document.createElement("summary");
      const charts = entries.some(item => item[1]);
      const compares = entries.some(item => item[2]);
      const points = entries.some(item => item[3]);
      const prefix = points ? "刷题判断点" : "刷题";
      const suffix = charts ? "图解" : compares ? "对照" : "";
      head.textContent = prefix + (points && suffix ? "与" : "") + suffix + " · " + entries.length + " 题";
      cluster.append(head);
      cluster.open = false;
      // A reader can expand a group and its diagrams independently.
      for (const [id, chart, comparison, takeaway, heading] of entries) {
        const hasVisual = !!(chart || comparison);
        const record = document.createElement(hasVisual ? "details" : "div");
        record.className = "drill-entry";
        record.id = key + "-drill-" + id;
        const source = document.createElement("small");
        source.textContent = id;
        const summary = document.createElement(hasVisual ? "summary" : "p");
        if (takeaway) {
          const point = document.createElement("span");
          point.className = "drill-takeaway";
          const text = document.createElement("span");
          text.className = "drill-text";
          text.innerHTML = renderer.safe(takeaway);
          const line = document.createElement("span");
          line.className = "drill-heading";
          const topic = document.createElement("strong");
          topic.className = "drill-title";
          if (heading) topic.lang = "en";
          topic.textContent = heading || el.textContent.trim();
          line.append(topic, source);
          point.append(line, text);
          summary.append(point);
        }
        if (hasVisual) {
          const caption = document.createElement("span");
          caption.className = "drill-caption";
          const kind = document.createElement("span");
          kind.className = "drill-kind";
          kind.textContent = formats[chart?.kind] || "对照";
          const label = document.createElement("span");
          const title = chart?.title || comparison?.title || "关联知识点";
          label.innerHTML = renderer.safe(title.replace(/^(易混对比|关联记忆|高频对比)[：:]\s*/, ""));
          caption.append(kind, " ", label);
          if (!takeaway) caption.append(" ", source);
          summary.append(caption);
        }
        record.append(summary);
        if (hasVisual) record.insertAdjacentHTML("beforeend", renderer.diagram(chart, true) + renderer.compare(comparison, true, !!chart));
        cluster.append(record);
      }
      content.insertBefore(cluster, end);
    }
  }

  const requestInFlight = new Map();
  // Keep every anchor and the original block order. Both source formats
  // use plain outline numbering in the reading view.
  function formatOutline(content, key) {
    const heading = content.querySelector(".book-heading");
    for (const item of content.querySelectorAll(".ol-h2[data-lowfreq],.ol-h3[data-lowfreq]")) {
      item.classList.add("study-h");
    }
    const caHint = content.querySelector(".ol-legend .ol-ca-tag")?.nextSibling;
    if (caHint?.nodeType === Node.TEXT_NODE) caHint.data = caHint.data.replace("紫色标题", "加州特例");
    const course = Array.from(subjectLinks).find(link => link.dataset.subject === key);
    if (heading && course) heading.dataset.number = course.firstElementChild.textContent;
    for (const title of content.querySelectorAll(".ch-heading")) {
      if (title.firstChild?.nodeType === Node.TEXT_NODE) {
        title.firstChild.data = title.firstChild.data.replace(/^([A-Z])(?=[\u3400-\u9fff])/, "$1. ");
      }
    }
    for (const caption of content.querySelectorAll(".ch-kicker")) {
      caption.textContent = caption.textContent.replace(/^CHAPTER [A-Z] · /, "");
    }
    for (const index of content.querySelectorAll(".reading-index,.ol-cnum,.g-num")) {
      if (!index.childElementCount && !index.closest(".drills,.rule-examples,.ol-ex,.ex-list,.case-lesson")) {
        index.textContent = index.textContent.replace(/[①-⑳]/g, c => (c.codePointAt(0)-0x245f) + ")")
          .replace(/（(\d+)）/g, "$1)").replace(/^0([1-9])$/, "$1)");
      }
    }
  }

  const loadCourse = (key) => {
    if (currentCourse?.key === key) return Promise.resolve(currentCourse);
    if (!requestInFlight.has(key)) {
      const practice = key === "essay" || !window.MBEVisuals ? null :
        fetch(`visuals/${key}.json${assetQuery}`).then(r => r.ok ? r.json() : null).catch(() => null);
      const request = fetch(`subjects/${key}.html${assetQuery}`)
        .then((response) => {
          if (!response.ok) throw new Error(`Course load failed (${response.status})`);
          return response.text();
        })
        .then(async (html) => {
          const doc = new DOMParser().parseFromString(html, "text/html");
          const toc = doc.getElementById("courseToc");
          const content = doc.getElementById("courseContent");
          const meta = JSON.parse(doc.getElementById("courseMeta")?.textContent ?? "null");
          if (!toc || !content || meta?.items?.[0]?.id !== `${key}-overview`) {
            throw new Error("Invalid course content");
          }
          const groups = await practice;
          if (groups) addPractice(content, key, meta, groups);
          if (key !== "essay") formatOutline(content, key);
          dateInk(content);
          return { key, toc, content, meta };
        })
        .finally(() => requestInFlight.delete(key));
      requestInFlight.set(key, request);
    }
    return requestInFlight.get(key);
  };

  // Only the selected block is visible. Keep the original nodes mounted so
  // bookmarked IDs and the text ranges used by search remain valid.
  const examplePopup = document.getElementById("examplePopup");
  const exampleList = document.getElementById("exampleList");
  const exampleTitle = document.getElementById("exampleTitle");
  const closeExample = document.getElementById("closeExample");
  const cueTargets = new WeakMap();
  let visibleUnit = null, popupAnchor = null;

  function hideExampleUnit() {
    if (visibleUnit) {
      visibleUnit.hidden = true;
      visibleUnit.parentElement.hidden = true;
    }
    popupAnchor?.removeAttribute("aria-expanded");
    popupAnchor = visibleUnit = null;
  }
  function clearExamples() {
    if (examplePopup.open) examplePopup.close();
    hideExampleUnit();
    exampleList.replaceChildren();
  }
  // A few examples are plain paragraphs, list items or dedicated table columns.
  // Keep definitions, mixed rule cells and inline qualifiers in their context.
  function labelExamples(content) {
    for (const table of content.querySelectorAll("table")) {
      if (table.closest(".drills, .rule-examples, .case-lesson")) continue;
      const head = table.tHead?.rows[0];
      if (!head || table.querySelector("[rowspan],colgroup")) continue;
      const column = Array.from(head.cells).findIndex(th =>
        /^(典型示例|典型行为举例|典型抗辩例子|典型例子(?:与作用)?|常见例子)$/.test(th.textContent.trim()));
      if (column < 1) continue;
      const rows = Array.from(table.tBodies).flatMap(body => Array.from(body.rows));
      if (rows.some(row => !row.matches(".rule-example-row") &&
          (row.cells.length !== head.cells.length || row.cells[column].querySelector(".rule-examples")))) continue;
      const header = head.cells[column];
      for (const row of rows) {
        if (row.matches(".rule-example-row")) {
          row.cells[0].colSpan = head.cells.length - 1;
          continue;
        }
        const label = document.createElement("strong");
        label.textContent = row.cells[0].textContent.trim();
        const note = document.createElement("span");
        note.className = "ex-prose";
        if (header.hasChildNodes()) {
          const tag = document.createElement("small");
          tag.append(...header.childNodes);
          note.append(tag);
        }
        const cell = row.cells[column];
        note.append(label, ...cell.childNodes);
        cell.remove();
        row.cells[0].append(note);
      }
      header.remove();
    }
    for (const el of content.querySelectorAll("p.reading-part, p.ol-def, li")) {
      if (el.closest(".rule-examples, .case-lesson, .ol-ex, .ex-prose, .drills")) continue;
      const text = el.textContent.trim();
      if (!/^(例如|例：|举例：)/.test(text) &&
          !(el.matches(".sub-set.sub-grid > li") && /^[✓✕].+→/.test(text))) continue;
      if (el.matches("li")) {
        const part = document.createElement("span");
        part.className = "ex-prose";
        part.append(...el.childNodes);
        el.classList.add("ex-holder");
        el.append(part);
      } else el.classList.add("ex-prose");
    }
  }
  function mountExamples(content, items) {
    labelExamples(content);
    const headings = new Map(items.map(m => [m.id, m]));
    const groups = new Map();
    const fragment = document.createDocumentFragment();
    const candidates = ".rule-examples, .ol-ex, .case-lesson, .ex-prose";
    let meta = items[0];
    for (const block of Array.from(content.children)) {
      if (headings.has(block.id)) meta = headings.get(block.id);
      const nodes = block.matches(candidates) ? [block] : block.querySelectorAll(candidates);
      for (const node of nodes) {
        const parent = node.parentElement;
        const source = parent.matches(".ca-fold") && parent.children.length === 2 &&
          parent.firstElementChild.matches("summary") ? parent : node;
        let group = groups.get(meta.id);
        if (!group) {
          const el = document.createElement("section");
          el.className = "ex-group";
          el.dataset.for = meta.id;
          el.hidden = true;
          const heading = document.createElement("h3");
          heading.className = "ex-heading";
          const code = document.createElement("b");
          code.textContent = meta.code || "导读";
          heading.append(code, document.createTextNode(meta.title));
          el.append(heading);
          fragment.append(el);
          group = { el, count: 0 };
          groups.set(meta.id, group);
        }
        const unit = document.createElement("div");
        unit.className = "ex-unit";
        unit.hidden = true;
        const cue = document.createElement("button");
        cue.type = "button";
        cue.className = "example-cue";
        cue.setAttribute("aria-controls", "examplePopup");
        cue.setAttribute("aria-haspopup", "dialog");
        for (const attr of ["origin", "oldSection", "oldIndex"]) {
          if (source.dataset[attr] != null) cue.dataset[attr] = source.dataset[attr];
        }
        const examples = node.matches(".rule-examples") ? node.querySelectorAll(".ex-list > li") : [node];
        const start = group.count + 1;
        for (const entry of examples) {
          entry.dataset.exampleNo = String(++group.count);
        }
        const range = start === group.count ? start : start + "–" + group.count;
        cue.textContent = "例 " + range;
        cue.setAttribute("aria-label", (meta.code || meta.title) + "，查看例 " + range);
        cueTargets.set(cue, unit);
        source.replaceWith(cue);
        unit.append(source);
        group.el.append(unit);
      }
    }
    // Full-width example rows would otherwise leave largely empty bands.
    for (const tr of content.querySelectorAll("tr.rule-example-row")) {
      const prev = tr.previousElementSibling;
      const cue = tr.querySelector(":scope > td > button.example-cue:only-child");
      if (!cue || !prev?.cells?.length || prev.matches(".rule-example-row")) continue;
      prev.cells[prev.cells.length - 1].append(cue);
      tr.remove();
    }
    exampleList.replaceChildren(fragment);
  }

  // Each example keeps its button, search target and original place in the
  // source index. Only its position in the visible outline changes.
  function inlineExamples(article) {
    const last = (el, selector) => {
      const parts = el.querySelectorAll(selector);
      return parts[parts.length - 1];
    };
    const before = node => {
      let n = node.previousSibling;
      while (n && (n.nodeType === 8 || (n.nodeType === 3 && !n.data.trim()) ||
             n.nodeType === 1 && n.matches("details,.ex-holder,br"))) n = n.previousSibling;
      return n;
    };
    function endOf(node) {
      if (node.matches("ul,ol")) {
        const item = last(node, ":scope > li:not(.ex-holder)");
        return item ? endOf(item) : before(node);
      }
      if (node.matches(".table-wrap,.comparison-scroll")) {
        // A table-wide example belongs with the table's own short heading.
        const label = node.previousElementSibling;
        if (label?.matches(".block-label,.ol-sub") && !node.querySelector(".example-cue")) return endOf(label);
        const cell = last(node, "tbody tr:not(.rule-example-row) td,.comparison-row .comparison-part");
        if (cell) return endOf(cell);
      }
      if (node.matches(".rule-map,.map-group,.fact-split")) {
        const line = last(node, "dd,.parallel li,.map-note,.rule-map p");
        if (line) return endOf(line);
      }
      let n = node.lastChild;
      while (n && (n.nodeType === 8 || (n.nodeType === 3 && !n.data.trim()) ||
             n.nodeType === 1 && n.matches("br,details,.ex-holder"))) n = n.previousSibling;
      return n ? tail(n) : null;
    }
    function tail(n) {
      if (!n || n.nodeType !== 1 || n.matches(".cue-run")) return n;
      return n.matches("ul,ol,li,div,section,p,.tldr-text,.table-wrap,.comparison-scroll,.rule-map,.fact-split,.mini-list,.mini-point,.inline-steps")
        ? endOf(n) : n;
    }
    function attach(cue, anchor) {
      if (!anchor) return;
      if (anchor.nodeType === 1 && anchor.matches(".cue-run")) {
        anchor.append(cue);
        return;
      }
      if (anchor.nodeType === 3) anchor.data = anchor.data.trimEnd();
      const run = document.createElement("span");
      run.className = "cue-run";
      // Keep the link with the end of the rule, including after CJK punctuation.
      run.append("\u2060",cue);
      anchor.after(run);
    }
    for (const cue of article.querySelectorAll("button.example-cue")) {
      const parent = cue.parentElement;
      let anchor;
      if (parent.matches(".ex-holder")) {
        const list = parent.parentElement;
        const item = before(parent);
        anchor = tail(item || before(list));
        attach(cue,anchor);
        if (anchor) {
          parent.remove();
          if (!list.childElementCount) list.remove();
        }
        continue;
      }
      if (parent.matches(".rule-example-row td")) {
        const row = parent.parentElement, table = row.closest("table");
        const preceding = table?.rows[row.rowIndex-1];
        if (preceding?.cells.length && preceding.parentElement.tagName !== "THEAD") {
          anchor = endOf(preceding.cells[preceding.cells.length-1]);
          if (anchor) {
            attach(cue,anchor);
            row.remove();
            continue;
          }
        }
      }
      const previous = before(cue);
      if (!previous && parent.matches(".callout-body")) {
        attach(cue,parent.previousElementSibling);
        if (!parent.childElementCount && !parent.textContent.trim()) parent.remove();
      } else {
        anchor = tail(previous);
        if (anchor) attach(cue,anchor);
      }
    }
  }

  function outlineLabels(article) {
    for (const label of article.querySelectorAll(".block-label,.ol-sub")) {
      const text = document.createElement("span");
      text.className = "label-text";
      text.append(...label.childNodes);
      label.append(text);
    }
  }

  function positionExample() {
    if (!examplePopup.open) return;
    const view = window.visualViewport;
    const x = view?.offsetLeft || 0, y = view?.offsetTop || 0;
    const w = view?.width || document.documentElement.clientWidth;
    const h = view?.height || innerHeight;
    const pad = Math.min(14, Math.floor(w / 32));
    const top = y + pad, bottom = y + h - pad;
    // Keep the directory unobscured when the reading column has enough room.
    const main = article.getBoundingClientRect();
    let start = Math.max(x + pad, main.left), end = Math.min(x + w - pad, main.right);
    if (end - start < Math.min(340, w - pad * 2)) {
      start = x + pad;
      end = x + w - pad;
    }
    const style = examplePopup.style;
    style.maxWidth = Math.max(1, end - start) + "px";
    style.maxHeight = Math.max(1, Math.min(h - pad * 2, Math.max(300, h * .66))) + "px";
    const size = examplePopup.getBoundingClientRect();
    const anchor = popupAnchor?.getBoundingClientRect();
    let left = (start + end - size.width) / 2, above = y + (h - size.height) / 2;
    if (anchor?.width && anchor.bottom > y && anchor.top < y + h) {
      const center = (anchor.left + anchor.right) / 2;
      left = Math.max(start, Math.min(center - size.width / 2, end - size.width));
      const roomBelow = bottom - anchor.bottom - 9;
      const roomAbove = anchor.top - top - 9;
      if (roomBelow >= size.height) above = anchor.bottom + 9;
      else if (roomAbove >= size.height) above = anchor.top - 9 - size.height;
      else if (Math.max(roomBelow, roomAbove) >= 245) {
        const below = roomBelow >= roomAbove;
        style.maxHeight = Math.floor(Math.max(roomBelow, roomAbove)) + "px";
        above = below ? anchor.bottom + 9 : top;
      }
    }
    style.left = Math.round(left) + "px";
    style.top = Math.round(above) + "px";
  }

  function showExamples(target, anchor = null) {
    const unit = target?.closest(".ex-unit");
    if (!unit) return;
    hideExampleUnit();
    const group = unit.parentElement;
    visibleUnit = unit;
    popupAnchor = anchor;
    popupAnchor?.setAttribute("aria-expanded", "true");
    group.hidden = unit.hidden = false;
    exampleTitle.replaceChildren(...Array.from(group.firstElementChild.childNodes, n => n.cloneNode(true)));
    const panel = unit.querySelector("details.ca-fold");
    if (panel) panel.open = true;
    if (!examplePopup.open) examplePopup.showModal();
    positionExample();
    exampleList.scrollTop = 0;
    // An original link or a search hit can identify one item in a long list.
    if (target !== unit) {
      const offset = target.getBoundingClientRect().top - exampleList.getBoundingClientRect().top;
      exampleList.scrollTop = Math.max(0, offset - 12);
    }
  }

  closeExample.addEventListener("click", () => examplePopup.close());
  examplePopup.addEventListener("click", event => {
    if (event.target !== examplePopup) return;
    const r = examplePopup.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) {
      examplePopup.close();
    }
  });
  examplePopup.addEventListener("close", () => {
    if (examplePopup.open) return;
    const anchor = popupAnchor;
    hideExampleUnit();
    if (anchor?.isConnected && !findDialog.open && !tocDrawer.open) anchor.focus({preventScroll:true});
  });
  exampleList.addEventListener("toggle", positionExample, true);
  window.addEventListener("resize", positionExample);
  window.visualViewport?.addEventListener("resize", positionExample);
  window.visualViewport?.addEventListener("scroll", positionExample);
  article.addEventListener("click", event => {
    const cue = event.target.closest(".example-cue");
    if (!cue) return;
    event.preventDefault();
    showExamples(cueTargets.get(cue), cue);
  });

  function closePractice() {
    for (const el of article.querySelectorAll(".drills[open], .drill-entry[open]")) el.open = false;
  }
  const applyActiveTarget = cur => {
    if (!cur || cur.meta.id === activeId) return;

    const previousLink = navMap.get(activeId);
    previousLink?.classList.remove("nav-active");
    previousLink?.removeAttribute("aria-current");
    const m = cur.meta;
    activeId = m.id;
    const link = navMap.get(activeId);
    revealParents(link);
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
    if (pinnedTarget && pinnedWidth !== innerWidth) alignPinnedEssay();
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
    if (layoutWidth === innerWidth && !dragging) lastAnchor = resizeAnchor();
    if (pinnedTarget && Math.abs(scrollTop - pinnedScrollY) <= 4) {
      applyActiveTarget(pinnedTarget);
      return;
    }
    pinnedTarget = null;
    const cur = maxScroll - scrollTop <= 1 ? targets.at(-1) : locate(targets, lineY() + 8);
    applyActiveTarget(cur);
  };

  const showCourseSelection = (key) => {
    root.classList.toggle("sheet-view", key !== "essay");
    subjectLinks.forEach((link) => {
      if (link.dataset.subject === key) {
        link.setAttribute("aria-current", "true");
        link.setAttribute("aria-controls", "lessonToc");
        link.setAttribute("aria-expanded", "true");
        lessonToc.hidden = false;
        link.after(lessonToc);
      } else {
        link.removeAttribute("aria-current");
        link.removeAttribute("aria-controls");
        link.removeAttribute("aria-expanded");
      }
    });
  };

  const clearCourse = (subject) => {
    clearTimeout(saveTimer);
    settled = false;
    blocks = sourceBlocks = [];
    folds = [];
    currentCourse = null;
    targets = [];
    navMap.clear();
    activeId = null;
    pinnedTarget = null;
    pinnedScrollY = -1;
    closeLightbox();
    essaySizes.disconnect();
    band = ruleBox = null;
    article.style.removeProperty("--band-offset");
    article.replaceChildren();
    article.setAttribute("aria-busy", "true");
    clearExamples();
    lessonToc.replaceChildren();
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

  // Build per-subject plain-text indexes on demand. Text node ordinals are
  // captured before wrapping SVGs or moving example rows in the live reader.
  const findDialog = document.getElementById("findNotes");
  const findInput = document.getElementById("findQuery");
  const findScope = document.getElementById("findScope");
  const findInfo = document.getElementById("findInfo");
  const findList = document.getElementById("findResults");
  const indexes = new Map();
  let mountedText = [], findGeneration = 0, findTimer, clearMatch = () => {};
  const plainNodes = root => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) {
      const n=walker.currentNode;
      if (!n.data.trim() || n.parentElement===root ||
          n.parentElement.closest("defs,style,script,.ol-freq,.diagram-badge,.ol-code,.ca-fold > summary > b,.ch-strip,.ch-kicker,.ch-letter,.ol-ch-meta,.ol-legend,.ca-pair caption")) continue;
      nodes.push(n);
    }
    return nodes;
  };
  const normalize = value => value.normalize("NFKC").toLowerCase()
    .replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/[‐‑–—]/g,"-").replace(/\s+/g,"");
  function buildIndex(course) {
    const rows = [], sections = new Map(course.meta.items.map(m => [m.id,m]));
    const nodes = plainNodes(course.content);
    let section = course.meta.items[0], group, row, top, path, heading;
    const seen = new Set();
    nodes.forEach((node, index) => {
      const parent = node.parentElement;
      let block = parent;
      while (block.parentElement !== course.content) block = block.parentElement;
      if (top !== block) {
        top = block;
        heading = sections.has(top.dataset.section || top.id);
        if (heading) {
          section = sections.get(top.dataset.section || top.id);
          const chapter = section.lvl > 1 && course.meta.chapters[section.ch];
          path = [subjects.get(course.key).name,chapter,
            section.kind !== "book" && [section.code,section.title].filter(Boolean).join(" ")].filter(Boolean).join(" › ");
          seen.clear();
        }
        group = null;
      }
      const isTitle = heading && section.kind!=="intro" && !parent.closest(".ol-ch-thread");
      const cell=parent.closest("td,th");
      const takeaway = parent.closest(".drill-takeaway");
      const unit = isTitle ? top : takeaway || cell || parent.closest("p,li,tr,summary,caption,.map-cell,.fact-row,.mini-point,figcaption,svg,.ol-link,.ol-sub,.token-list,.block-label,.reading-part,h2,h3,h4,section,div") || top;
      if (group !== unit) {
        group = unit;
        let kind = takeaway ? "刷题判断点" : parent.closest(".drill-entry") ? "刷题图解与对照" :
          parent.closest(".drills") ? "刷题复习" : parent.closest(".ca-fold") ? "加州对照" : parent.closest(".lowfreq-body") ? "低频" :
          parent.closest(".rule-examples,.ol-ex") ? "例题" : parent.closest("figure") ? "图解" : "";
        if(cell && cell.tagName==="TD" && cell.colSpan===1) {
          const label=cell.closest("table").tHead?.rows[0]?.cells[cell.cellIndex]?.textContent.trim();
          if(label && label.length<38) kind=[kind || "表格",label].join(" › ");
        }
        const drill = parent.closest(".drill-entry");
        row = {key:course.key,id:drill?.id || section.id,path,kind,heading:isTitle,overview:section.kind==="intro",title:normalize(section.title),svg:!!parent.closest("svg"),code:isTitle ? normalize(section.code || "") : "",start:index,end:index,raw:""};
        rows.push(row);
      }
      row.raw += (row.raw && (parent.closest("svg") || parent.tagName==="DD" || isTitle || (takeaway && (row.end===row.start || parent.tagName==="SMALL" || nodes[row.end]?.parentElement.tagName==="SMALL"))) ? " " : "") + node.data;
      row.end = index;
    });
    const unique = rows.filter(r => {
      r.raw = r.raw.replace(/\s+/g," ").trim();
      r.text = normalize(r.raw);
      if (r.heading) seen.clear();
      const identity=r.id+"|"+r.kind+"|"+r.text;
      if (!r.text || seen.has(identity)) return false;
      seen.add(identity);
      return true;
    });
    for (let i=0;i<unique.length;i++) {
      const r=unique[i], next=unique[i+1];
      if (!next || next.id!==r.id || next.heading || next.kind!==r.kind || r.svg) continue;
      if (r.heading || r.raw.length<26) {
        r.after=next.raw;
        if (r.raw.length+next.raw.length<46 && unique[i+2]?.id===r.id && unique[i+2].kind===r.kind && !unique[i+2].svg) r.after+="　"+unique[i+2].raw;
      }
    }
    return unique;
  }
  async function indexFor(key) {
    if (!indexes.has(key)) {
      indexes.set(key,loadCourse(key).then(buildIndex).catch(error => {
        indexes.delete(key);
        throw error;
      }));
    }
    return indexes.get(key);
  }
  // Translate a normalized hit back to offsets in the original bilingual text.
  function positions(value) {
    const offsets = [];
    for (let i=0;i<value.length;) {
      const c = String.fromCodePoint(value.codePointAt(i));
      for (let n=normalize(c).length; n>0; n--) offsets.push(i);
      i+=c.length;
    }
    offsets.push(value.length);
    return offsets;
  }
  function resultNode(tag,text,cls) {
    const el = document.createElement(tag);
    if (cls) el.className=cls;
    el.textContent=text;
    return el;
  }
  function snippet(r,q) {
    const span = resultNode("span","","find-text");
    const map = positions(r.raw);
    const first = r.text.indexOf(q);
    const from = first < 0 ? 0 : Math.max(0,map[first]-36);
    const until = Math.min(r.raw.length,from+Math.max(118,q.length+68));
    if (from) span.append("…");
    let cursor=from;
    for (let i=first; i>=0 && map[i]<until; i=r.text.indexOf(q,i+q.length)) {
      const end=Math.min(until,map[i+q.length] ?? until);
      span.append(r.raw.slice(cursor,map[i]),resultNode("mark",r.raw.slice(map[i],end)));
      cursor=end;
    }
    span.append(r.raw.slice(cursor,until),until<r.raw.length?"…":"");
    if(r.after && until===r.raw.length && until<90) {
      const count=112-until;
      span.append("　"+r.after.slice(0,count)+(r.after.length>count?"…":""));
    }
    return span;
  }
  async function goToResult(r,q) {
    findDialog.close();
    clearMatch();
    savePlace();
    settled=false;
    if (location.hash!=="#"+r.id) history.pushState({reader:true},"","#"+r.id);
    const expected=navigation+1;
    await navigate("link");
    if (navigation!==expected || currentCourse?.key!==r.key) return;
    const nodes=mountedText.slice(r.start,r.end+1).filter(n=>n.isConnected);
    if (!nodes.length) return;
    const hits=[];
    let start=r.text.indexOf(q), limit=start+q.length, pos=0;
    if (start>=0) for (const n of nodes) {
      const count=normalize(n.data).length;
      if (count && start<pos+count && limit>pos) {
        const map=positions(n.data),range=new Range();
        range.setStart(n,map[Math.max(0,start-pos)] ?? 0);
        range.setEnd(n,map[Math.min(count,limit-pos)] ?? n.length);
        hits.push(range);
      }
      pos+=count;
      if (pos>=limit) break;
    }
    const parent=(hits[0]?.startContainer || nodes[0]).parentElement;
    for(let d=parent.closest("details");d;d=d.parentElement.closest("details")) d.open=true;
    const metadata = parent.closest(".ep-meta");
    if (metadata) {
      const unit = metadata.closest(".ep-item").dataset.unit;
      article.querySelector('.ep-actions[data-unit="' + unit + '"] [data-mode="refs"]').setAttribute("aria-pressed","true");
    }
    const focus = parent.closest("svg text,td,th,.comparison-part,li,p,summary,.ep-heading,figcaption,figure") || parent;
    const svgText=parent.closest("svg text");
    if (svgText) svgText.classList.add("find-svg");
    else if (hits.length && window.CSS?.highlights && window.Highlight) CSS.highlights.set("note-match",new Highlight(...hits));
    else focus.classList.add("find-target");
    clearMatch=()=>{
      window.CSS?.highlights?.delete("note-match");
      focus.classList.remove("find-target");
      svgText?.classList.remove("find-svg");
      clearMatch=()=>{};
    };
    // The iOS keyboard can still be dismissing when the result is tapped.
    const reveal=()=>{
      if (navigation!==expected || !focus.isConnected) return;
      if (exampleList.contains(focus)) {
        if (!examplePopup.open) showExamples(focus);
        return;
      }
      const rect = hits[0]?.getBoundingClientRect() || focus.getBoundingClientRect();
      const box=focus.closest(".table-wrap,.comparison-scroll,.diagram-viewport,.diag-table-wrap");
      if (box && box.scrollWidth>box.clientWidth) {
        const bounds=box.getBoundingClientRect();
        box.scrollLeft+=rect.left-bounds.left-(bounds.width-Math.min(bounds.width,rect.width))/2;
      }
      pinnedTarget=null;
      window.scrollBy({top:rect.top-Math.max(lineY()+52,innerHeight*.27),behavior:"instant"});
      updateScrollState();centerDirectory();savePlace();
    };
    reveal();
    const y=scrollY;
    setTimeout(()=>{if (Math.abs(scrollY-y)<3 && !findDialog.open && !exampleList.contains(focus)) reveal();},320);
  }
  function renderResults(rows,q) {
    let next=0;
    const addPage=()=>{
      const page=document.createDocumentFragment();
      const end=Math.min(rows.length,next+36);
      for (;next<end;next++) {
        const r=rows[next], item=resultNode("button","");
        item.type="button";
        item.append(resultNode("span",r.path+(r.kind?"  ·  "+r.kind:""),"find-path"),snippet(r,q));
        item.addEventListener("click",()=>goToResult(r,q));
        page.append(item);
      }
      if(next<rows.length) {
        const more=resultNode("button","显示更多结果（还剩"+(rows.length-next)+"条）","find-more");
        more.onclick=()=>{more.remove();addPage();};
        page.append(more);
      }
      findList.append(page);
    };
    addPage();
  }
  function searchNotes(immediate=false) {
    const gen=++findGeneration, q=normalize(findInput.value);
    clearTimeout(findTimer);
    findList.replaceChildren();findList.scrollTop=0;
    findInfo.textContent="";
    if(!q) {
      findList.append(resultNode("p","可搜索正文、例题、题号、判断点和图表。试试“"+(currentCourse?.key==="civpro"?"简易判决”或“Rule 12(b)(6)":"A.1")+"”。"));
      return;
    }
    const key=currentCourse.key;
    const keys=findScope.value==="here"?[key]:[key,...Array.from(subjects.keys()).filter(k=>k!==key)];
    findInfo.textContent="正在搜索…";
    findTimer=setTimeout(async()=>{
      const results=await Promise.allSettled(keys.map(indexFor));
      if(gen!==findGeneration||!findDialog.open)return;
      const groups=Array.from({length:7},()=>[]),missed=[];
      results.forEach((result,i)=>{
        if(result.status==="rejected"){missed.push(subjects.get(keys[i]).short);return;}
        for (const row of result.value) {
          const index=row.text.indexOf(q);
          if(index<0 && row.code!==q) continue;
          const priority=row.overview ? 6 : row.heading && (row.title===q || row.code===q) ? 0 :
            row.heading ? 1 : row.svg ? 5 : row.kind.startsWith("加州对照") ? 4 : index<12 && row.raw.length>12 ? 2 :
            row.raw.length>=24 ? 3 : 4;
          groups[priority].push(row);
        }
      });
      const rows=groups.flat();
      findInfo.textContent=rows.length+"条结果";
      if(missed.length) {
        const retry=resultNode("button",missed.join("、")+"加载失败，点此重试","find-more");
        retry.onclick=()=>searchNotes(true);
        findList.append(retry);
      }
      if(!rows.length&&!missed.length) findList.append(resultNode("p","没有找到相关内容。请缩短关键词"+(keys.length===1?"，或切换到“全部笔记”":"")+"。"));
      renderResults(rows,q);
    },immediate?0:120);
  }
  let previousSearchKey;
  const sizeFind=()=>{
    if(findDialog.open) findDialog.style.setProperty("--find-h",(window.visualViewport?.height||innerHeight)+"px");
  };
  function openSearch() {
    if (!currentCourse||findDialog.open||tocDrawer.open||lightbox.classList.contains("open")) return;
    if (examplePopup.open) examplePopup.close();
    findScope.value="here";
    if(previousSearchKey!==currentCourse.key) findInput.value="";
    previousSearchKey=currentCourse.key;
    findScope.options[0].textContent="当前科目 · "+subjects.get(currentCourse.key).short;
    findDialog.showModal();sizeFind();
    findInput.focus({preventScroll:true});findInput.select();
    searchNotes(true);
  }
  document.getElementById("openFind").onclick=openSearch;
  document.getElementById("findClose").onclick=()=>findDialog.close();
  findDialog.addEventListener("click",e=>{if(e.target===findDialog)findDialog.close();});
  findDialog.addEventListener("close",()=>{findGeneration++;clearTimeout(findTimer);});
  window.visualViewport?.addEventListener("resize",sizeFind);
  findInput.addEventListener("input",e=>{if(!e.isComposing)searchNotes();});
  findInput.addEventListener("compositionend",()=>searchNotes());
  findScope.addEventListener("change",()=>searchNotes(true));
  findDialog.addEventListener("keydown",e=>{
    if(e.isComposing)return;
    if(e.key==="Enter" && e.target===findInput) {
      e.preventDefault();
      const first=findList.querySelector("button:not(.find-more)");
      if(first)first.click();else searchNotes(true);
    }
    if(e.target===findScope || !["ArrowDown","ArrowUp"].includes(e.key))return;
    e.preventDefault();
    const items=Array.from(findList.querySelectorAll("button"));
    (items[items.indexOf(e.target)+(e.key==="ArrowDown"?1:-1)]||findInput).focus();
  });
  document.addEventListener("keydown",e=>{
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"&&!tocDrawer.open&&!lightbox.classList.contains("open")){e.preventDefault();openSearch();}
    if(e.key==="Escape"&&!findDialog.open)clearMatch();
  });

  // Keep the original cell boundaries for search. Build the visible comparisons
  // from those same text nodes, so links and search ranges still point to them.
  function renderComparisons(content) {
    let section = "", ordinal = 0;
    for (const table of content.querySelectorAll('[id*="-sec-"],table.ol-table')) {
      if (!table.matches("table.ol-table")) {
        section = table.id;
        ordinal = 0;
        continue;
      }
      const rows = Array.from(table.rows);
      const columns = rows[0]?.cells.length;
      // Use the native table for any future comparisons with merged cells.
      if (!columns || rows.some(r => r.cells.length !== columns ||
          Array.from(r.cells).some(c => c.colSpan !== 1 || c.rowSpan !== 1))) continue;

      const grid = document.createElement("div");
      grid.className = "rule-comparison";
      if (section) grid.id = section + "-comparison-" + (++ordinal);
      grid.setAttribute("role","table");
      grid.setAttribute("aria-colcount",columns);
      grid.style.setProperty("--fields",columns);
      for (const row of rows) {
        const line = document.createElement("div");
        line.setAttribute("role","row");
        const heading = row.parentElement === table.tHead;
        line.className = heading ? "comparison-head" : "comparison-row";
        for (const cell of row.cells) {
          const part = document.createElement("div");
          part.setAttribute("role",heading ? "columnheader" : cell.cellIndex ? "cell" : "rowheader");
          part.className = "comparison-part";
          if (cell.classList.contains("ca-state")) part.classList.add("ca-state");
          part.append(...cell.childNodes);
          line.append(part);
        }
        grid.append(line);
      }
      table.parentElement.classList.replace("table-wrap","comparison-scroll");
      table.replaceWith(grid);
    }

    // Plain cell text needs its own ink, just like strong terms and dates.
    for (const cell of content.querySelectorAll("th,td,.comparison-part")) {
      for (const n of Array.from(cell.childNodes)) {
        if (n.nodeType !== Node.TEXT_NODE || !n.data.trim()) continue;
        const span = document.createElement("span");
        span.className = "cell-copy";
        n.replaceWith(span);
        span.append(n);
      }
    }
  }

  article.addEventListener("click", event => {
    const button = event.target.closest('.ep-actions [data-mode="refs"]');
    if (!button) return;
    const unit = button.parentElement.dataset.unit;
    const show = button.getAttribute("aria-pressed") !== "true";
    for (const rule of article.querySelectorAll('.ep-item[data-unit="' + unit + '"]')) {
      rule.querySelector(".ep-meta").open = show;
    }
    button.setAttribute("aria-pressed", String(show));
    scheduleSave();
  });

  const mountCourse = (course) => {
    document.querySelector(".hero h1").textContent = course.key === "essay" ? "CA Bar Prep" : "CA Bar 七科通俗精讲笔记";
    currentCourse = course;
    const content = document.importNode(course.content, true);
    mountedText=plainNodes(content);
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
    if (course.key !== "essay") mountExamples(content, course.meta.items);
    renderComparisons(content);
    prepareDiagrams(content);
    article.replaceChildren(...content.childNodes);
    if (course.key === "essay") {
      band = article.querySelector(".ep-branch");
      ruleBox = article.querySelector(".ep-item");
      if (band && ruleBox) {
        alignEssayHeadings();
        essaySizes.observe(band);
        essaySizes.observe(ruleBox);
      }
    }
    lessonToc.replaceChildren(...document.importNode(course.toc, true).childNodes);
    if (course.key !== "essay") chapterControls();
    navMap = new Map(Array.from(tocNav.querySelectorAll("a[data-id]"), (a) => [a.dataset.id, a]));
    const outline = course.key === "essay" ? essayOutline(course.meta.items) : course.meta.items;
    targets = outline
      .map((meta) => ({ meta, el: document.getElementById(meta.id) }))
      .filter((x) => x.el);
    article.removeAttribute("aria-busy");
    folds = Array.from(article.querySelectorAll("details.lowfreq-body, .ep details"));
    let id = "", n = 0;
    sourceBlocks = Array.from(article.children, el => {
      if (!el.dataset.section && navMap.has(el.id)) { id = el.id; n = 0; }
      // Keep existing bookmark ordinals when a summary and its details split.
      if (el.matches(".drills")) return {id, n: -1, el};
      if (el.hasAttribute("data-rule-detail")) return {id, n: n - .5, el};
      return {id, n: n++, el};
    });
    // The saved ordinal still counts old standalone links. The scroll tracker
    // needs only the remaining top-level blocks, in ascending vertical order.
    if (course.key !== "essay") {
      inlineExamples(article);
      outlineLabels(article);
    }
    blocks = sourceBlocks.filter(b => b.el.parentElement === article);
  };

  const navigate = async (mode = "link") => {
    clearMatch();
    if (examplePopup.open) examplePopup.close();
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
        readerStandalone.hidden = key === "essay";
        article.removeAttribute("aria-busy");
        return;
      }
    }

    pinnedTarget = null;
    closePractice();
    const destination = document.getElementById(id);
    const example = destination?.closest(".ex-group");
    const target = example ? document.getElementById(example.dataset.for) : destination;
    const restored = resume && restorePlace(place);
    if (!restored) {
      if (target && article.contains(target) && id !== key + "-overview") {
        for (let d = target.closest("details"); d; d = d.parentElement?.closest("details")) {
          if (!(d === target && d.matches(".drills"))) d.open = true;
        }
        target.scrollIntoView({ block: "start", behavior: "instant" });
        pinnedTarget = targets.find(t => t.meta.id === target.id) || null;
        pinnedWidth = innerWidth;
        pinnedScrollY = Math.max(0, scrollY);
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    }
    updateScrollState();
    centerDirectory();
    if (example && !restored) showExamples(destination);
    settled = true;
    lastAnchor = resizeAnchor();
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
    const sections = currentCourse.key === "essay" ? targets.filter(t => !t.meta.parentId) : targets;
    const parent = targets.find(t => t.meta.id === activeId)?.meta.parentId;
    let idx = sections.findIndex((t) => t.meta.id === (parent || activeId));
    if (idx < 0) idx = 0;
    const nextIdx = idx + delta;
    if (nextIdx < 0 || nextIdx >= sections.length) return;
    closePractice();
    const next = sections[nextIdx];
    if (nextIdx === 0) window.scrollTo({ top: 0, behavior: "instant" });
    else next.el.scrollIntoView({ block: "start", behavior: "instant" });
    pinnedTarget = next;
    pinnedWidth = innerWidth;
    pinnedScrollY = Math.max(0, window.scrollY);
    history.replaceState({reader:true}, "", "#" + next.meta.id);
    updateScrollState();
    centerDirectory();
    savePlace();
  };

  document.addEventListener("keydown", (e) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    if (findDialog.open || examplePopup.open || lightbox.classList.contains("open") || tocDrawer.open) return;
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
    if (!link || (!sidebar.contains(link) && !article.contains(link) && !exampleList.contains(link))) return;
    const linked = document.getElementById(link.hash.slice(1));
    if (linked && exampleList.contains(linked)) {
      event.preventDefault();
      showExamples(linked, article.contains(link) ? link : null);
      return;
    }
    if (!subjectForAnchor(link.hash.slice(1)) && !linked) return;
    event.preventDefault();
    savePlace();
    settled = false;
    if (tocDrawer.open) tocDrawer.close();
    if (examplePopup.open) examplePopup.close();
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
  new ResizeObserver(() => {
    alignPinnedEssay();
    updateScrollState();
  }).observe(document.querySelector(".main-inner"));
  window.addEventListener("hashchange", () => navigate());
  document.addEventListener("visibilitychange", () => { if (document.hidden) savePlace(lastReadingLine); });
  window.addEventListener("pagehide", () => { if (!document.hidden || saveTimer) savePlace(lastReadingLine); });
  topFab.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  history.scrollRestoration = "manual";
  navigate("start");
})();
