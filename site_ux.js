// Global Site UX Module for TCM Wellness & Acupressure Cards:
// 1. PWA Service Worker registration + Install App button
// 2. Dark Mode toggle (persisted in localStorage)
// 3. Font Size toggle (標準 / 大字)
// 4. Global Cross-Page Search Command Palette (Ctrl+K / Cmd+K)

(() => {
  const DARK_KEY = "tcm_dark_mode_v1";
  const FONT_KEY = "tcm_font_scale_v1";

  let isDark = false;
  let isLargeFont = false;
  try {
    isDark = localStorage.getItem(DARK_KEY) === "1";
    isLargeFont = localStorage.getItem(FONT_KEY) === "lg";
  } catch {}

  document.documentElement.classList.toggle("dark-mode", isDark);
  document.documentElement.classList.toggle("font-scale-lg", isLargeFont);

  if ("serviceWorker" in navigator && /^https?:$/.test(window.location.protocol)) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  let deferredInstallPrompt = null;
  let installBtnEl = null;

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (installBtnEl) installBtnEl.hidden = false;
  });

  const toolbarActions = document.querySelector(".toolbar-actions");
  if (toolbarActions) {
    const isStandalone =
      window.matchMedia?.("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;

    const group = document.createElement("div");
    group.className = "ux-mini-group";
    group.innerHTML = `
      <button id="uxSearchBtn" class="ux-icon-btn" type="button" aria-label="開啟全站搜尋 (Ctrl+K)" aria-haspopup="dialog" title="全站搜尋（體質・穴位・健保中藥・案例）">
        🔍 <span class="ux-kbd">Ctrl K</span>
      </button>
      <button id="uxFontBtn" class="ux-icon-btn" type="button" aria-label="切換標準／大字體" aria-pressed="${isLargeFont ? "true" : "false"}" title="切換標準／大字體">${isLargeFont ? "A-" : "A+"}</button>
      <button id="uxDarkBtn" class="ux-icon-btn" type="button" aria-label="切換深色／淺色護眼模式" aria-pressed="${isDark ? "true" : "false"}" title="切換深色／淺色護眼模式">${isDark ? "☀️" : "🌙"}</button>
      <button id="uxInstallBtn" class="ux-icon-btn ux-install-btn" type="button" aria-label="安裝為離線 App" ${isStandalone ? "hidden" : ""} title="安裝為離線 App">📲 安裝</button>
    `;
    toolbarActions.appendChild(group);

    // Clean 2-Tier Desktop Toolbar Organizer (zero-FOUC pre-rendered aware)
    const toolbarInnerEl = document.querySelector(".app-toolbar .toolbar-inner");
    const rowTopEl = toolbarInnerEl?.querySelector(".toolbar-row-top");
    const pageNavEl = rowTopEl?.querySelector(".page-nav-group");
    if (toolbarInnerEl && rowTopEl && pageNavEl) {
      toolbarInnerEl.classList.add("is-two-tier");
      rowTopEl.classList.add("toolbar-nav-row");
      pageNavEl.classList.add("nav-links-group");
      rowTopEl.appendChild(group);

      const existingSubRow = toolbarInnerEl.querySelector(".toolbar-sub-row");
      if (existingSubRow) {
        if (toolbarActions.children.length === 0) {
          toolbarActions.remove();
          if (existingSubRow.children.length === 0) existingSubRow.remove();
        }
      } else {
        const filterRowEl = toolbarInnerEl.querySelector(".species-filter-row");
        const hasPageActions = toolbarActions.children.length > 0;
        if (filterRowEl || hasPageActions) {
          const subRow = document.createElement("div");
          subRow.className = "toolbar-sub-row";
          if (filterRowEl) subRow.appendChild(filterRowEl);
          if (hasPageActions) subRow.appendChild(toolbarActions);
          else toolbarActions.remove();
          toolbarInnerEl.appendChild(subRow);
        } else {
          toolbarActions.remove();
        }
      }
    }

    installBtnEl = document.getElementById("uxInstallBtn");

    const darkBtn = document.getElementById("uxDarkBtn");
    darkBtn.addEventListener("click", () => {
      isDark = !isDark;
      document.documentElement.classList.toggle("dark-mode", isDark);
      darkBtn.textContent = isDark ? "☀️" : "🌙";
      darkBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
      try {
        localStorage.setItem(DARK_KEY, isDark ? "1" : "0");
      } catch {}
    });

    const fontBtn = document.getElementById("uxFontBtn");
    fontBtn.addEventListener("click", () => {
      isLargeFont = !isLargeFont;
      document.documentElement.classList.toggle("font-scale-lg", isLargeFont);
      fontBtn.textContent = isLargeFont ? "A-" : "A+";
      fontBtn.setAttribute("aria-pressed", isLargeFont ? "true" : "false");
      try {
        localStorage.setItem(FONT_KEY, isLargeFont ? "lg" : "md");
      } catch {}
      window.dispatchEvent(new Event("resize"));
    });

    document.getElementById("uxSearchBtn").addEventListener("click", openCmdk);

    installBtnEl.addEventListener("click", async () => {
      if (deferredInstallPrompt) {
        try {
          await deferredInstallPrompt.prompt();
          const choice = await deferredInstallPrompt.userChoice;
          if (choice && choice.outcome === "accepted") installBtnEl.hidden = true;
          deferredInstallPrompt = null;
          return;
        } catch {}
      }
      alert("📱 安裝離線 App 方式：\n點選瀏覽器選單（⋮ 或分享鈕），選擇「安裝應用程式」或「加入主畫面」，離線也能隨時查閱體質與穴位圖卡！");
    });
  }

  // Mobile Dynamic Compact Toolbar (<= 760px):
  // 1. Collapses .toolbar-actions behind a compact "🔍 工具" button by default on mobile
  // 2. Auto-shrinks .species-filter-row when scrolling down, restores when scrolling back near top
  const appToolbar = document.querySelector(".app-toolbar");
  const pageNavGroup = document.querySelector(".page-nav-group");
  if (appToolbar && pageNavGroup && toolbarActions) {
    const mobileToggleBtn = document.createElement("button");
    mobileToggleBtn.id = "mobileToolsToggle";
    mobileToggleBtn.className = "mobile-tools-toggle";
    mobileToggleBtn.type = "button";
    mobileToggleBtn.setAttribute("aria-expanded", "false");
    mobileToggleBtn.title = "展開／收合搜尋、深色模式與匯出工具";
    mobileToggleBtn.textContent = "🔍 工具";

    // Wrap pageNavGroup and mobileToggleBtn in a single flex row on mobile
    const navBarRow = document.createElement("div");
    navBarRow.className = "mobile-nav-header-row";
    pageNavGroup.parentNode.insertBefore(navBarRow, pageNavGroup);
    navBarRow.appendChild(pageNavGroup);
    navBarRow.appendChild(mobileToggleBtn);

    let toolsOpen = false;
    function setToolsOpen(open) {
      toolsOpen = open;
      appToolbar.classList.toggle("mobile-tools-open", toolsOpen);
      mobileToggleBtn.setAttribute("aria-expanded", toolsOpen ? "true" : "false");
      mobileToggleBtn.textContent = toolsOpen ? "✕ 收合" : "🔍 工具";
      if (toolsOpen) {
        appToolbar.classList.remove("mobile-scrolled");
      }
    }

    mobileToggleBtn.addEventListener("click", () => {
      setToolsOpen(!toolsOpen);
    });

    let lastY = window.scrollY || 0;
    let ticking = false;
    function handleScroll() {
      ticking = false;
      if (window.innerWidth > 760) {
        appToolbar.classList.remove("mobile-scrolled");
        return;
      }
      const y = window.scrollY || 0;
      if (toolsOpen) {
        // Auto-collapse expanded tools drawer if user scrolls down noticeably
        if (y - lastY > 60 && y > 100) {
          setToolsOpen(false);
        }
        lastY = y;
        return;
      }
      if (y > 48 && y >= lastY) {
        appToolbar.classList.add("mobile-scrolled");
      } else if (y < 24 || lastY - y > 36) {
        appToolbar.classList.remove("mobile-scrolled");
      }
      lastY = y;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(handleScroll);
        }
      },
      { passive: true }
    );
  }

  // Global Command Palette (Ctrl+K)
  let indexBuilt = false;
  let searchItems = [];
  let activeFilter = "ALL";
  let activeIdx = 0;

  function loadScriptOnce(src) {
    return new Promise((resolve) => {
      if (document.querySelector(`script[src^="${src}"]`)) {
        resolve();
        return;
      }
      const s = document.createElement("script");
      s.src = `${src}?v=20261228-1`;
      s.onload = resolve;
      s.onerror = resolve;
      document.head.appendChild(s);
    });
  }

  async function ensureAllDataLoaded() {
    if (indexBuilt) return;
    await Promise.all([
      window.CONSTITUTION_CARDS ? Promise.resolve() : loadScriptOnce("data/constitution_cards.js"),
      window.ACUPOINT_CARDS ? Promise.resolve() : loadScriptOnce("data/acupoint_cards.js"),
      window.TCM_HERBS_DB ? Promise.resolve() : loadScriptOnce("data/herbs_db.js"),
      window.TCM_TEA_RECIPES ? Promise.resolve() : loadScriptOnce("data/tea_recipes.js"),
      window.CASE_CARDS ? Promise.resolve() : loadScriptOnce("data/cases_data.js")
    ]);

    searchItems = [];
    (window.CONSTITUTION_CARDS || []).forEach((c) => {
      searchItems.push({
        type: "constitution",
        badge: `🌿 體質 · ${c.id}`,
        title: c.title,
        sub: String(c.core || "").replace(/\[\[|\]\]/g, ""),
        url: `constitution.html#${c.group}/${c.id}`,
        haystack: `${c.id} ${c.group} ${c.title} ${c.core} ${c.memory || ""}`.toLowerCase()
      });
    });
    (window.ACUPOINT_CARDS || []).forEach((c) => {
      searchItems.push({
        type: "acupoints",
        badge: `👆 穴位 · ${c.id}`,
        title: c.title,
        sub: String(c.core || "").replace(/\[\[|\]\]/g, ""),
        url: `acupoints.html#${c.group}/${c.id}`,
        haystack: `${c.id} ${c.group} ${c.title} ${c.core} ${c.memory || ""}`.toLowerCase()
      });
    });
    (window.TCM_HERBS_DB || []).forEach((h) => {
      searchItems.push({
        type: "herbs",
        badge: `💊 ${h.nhiType} · ${h.id}`,
        title: `${h.name}${h.alias ? `（${h.alias}）` : ""}`,
        sub: h.plainEffect,
        url: `herbs.html#${h.id}`,
        haystack: `${h.id} ${h.nhiType} ${h.categoryLabel} ${h.name} ${h.alias || ""} ${h.property} ${h.plainEffect} ${h.composition} ${(h.targets || []).join(" ")} ${(h.riskTags || []).join(" ")}`.toLowerCase()
      });
    });
    (window.TCM_TEA_RECIPES || []).forEach((t) => {
      searchItems.push({
        type: "herbs",
        badge: `🍵 漢方茶飲 · ${t.id}`,
        title: t.name,
        sub: `${t.bestFor}｜${t.ingredients}`,
        url: `herbs.html#${t.id}`,
        haystack: `${t.id} ${t.categoryLabel} ${t.name} ${t.bestFor} ${t.ingredients} ${t.method} ${t.caution}`.toLowerCase()
      });
    });
    (window.CASE_CARDS || []).forEach((s) => {
      searchItems.push({
        type: "cases",
        badge: `🍵 案例 · ${s.id}`,
        title: s.title,
        sub: s.verdict,
        url: `cases.html#${s.id}`,
        haystack: `${s.id} ${s.category} ${s.badge} ${s.title} ${s.verdict} ${s.summary}`.toLowerCase()
      });
    });
    indexBuilt = true;
  }

  let backdropEl = null;
  let lastFocusedEl = null;
  let inputEl = null;
  let listEl = null;

  function ensureModal() {
    if (backdropEl) return;
    backdropEl = document.createElement("div");
    backdropEl.className = "cmdk-backdrop";
    backdropEl.innerHTML = `
      <div class="cmdk-dialog" role="dialog" aria-modal="true" aria-label="全站搜尋">
        <div class="cmdk-head">
          <input id="cmdkInput" class="cmdk-input" type="search" aria-label="全站搜尋關鍵字" placeholder="搜尋體質、穴位、健保中藥（如：葛根湯、逍遙散、延胡索、足三里）..." />
          <button id="cmdkClose" class="cmdk-close" type="button" aria-label="關閉全站搜尋">Esc</button>
        </div>
        <div class="cmdk-filters">
          <button class="cmdk-filter active" data-filter="ALL" type="button">全部</button>
          <button class="cmdk-filter" data-filter="constitution" type="button">🌿 體質調理</button>
          <button class="cmdk-filter" data-filter="acupoints" type="button">👆 日常穴位</button>
          <button class="cmdk-filter" data-filter="herbs" type="button">💊 健保中藥</button>
          <button class="cmdk-filter" data-filter="cases" type="button">🍵 對症案例</button>
        </div>
        <div id="cmdkList" class="cmdk-list" role="status" aria-live="polite"></div>
      </div>
    `;
    document.body.appendChild(backdropEl);
    inputEl = backdropEl.querySelector("#cmdkInput");
    listEl = backdropEl.querySelector("#cmdkList");

    backdropEl.addEventListener("click", (e) => {
      if (e.target === backdropEl) closeCmdk();
    });
    backdropEl.querySelector("#cmdkClose").addEventListener("click", closeCmdk);
    backdropEl.querySelectorAll(".cmdk-filter").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        activeIdx = 0;
        backdropEl.querySelectorAll(".cmdk-filter").forEach((b) => b.classList.toggle("active", b === btn));
        renderResults();
      });
    });
    inputEl.addEventListener("input", () => {
      activeIdx = 0;
      renderResults();
    });
    inputEl.addEventListener("keydown", (e) => {
      const items = listEl.querySelectorAll(".cmdk-item");
      if (e.key === "Escape") {
        closeCmdk();
      } else if (e.key === "ArrowDown" && items.length) {
        e.preventDefault();
        activeIdx = (activeIdx + 1) % items.length;
        updateActive(items);
      } else if (e.key === "ArrowUp" && items.length) {
        e.preventDefault();
        activeIdx = (activeIdx - 1 + items.length) % items.length;
        updateActive(items);
      } else if (e.key === "Enter" && !e.isComposing && e.keyCode !== 229 && items[activeIdx]) {
        e.preventDefault();
        window.location.href = items[activeIdx].dataset.url;
        closeCmdk();
      }
    });
  }

  function updateActive(items) {
    items.forEach((el, idx) => {
      el.classList.toggle("active", idx === activeIdx);
      if (idx === activeIdx) el.scrollIntoView({ block: "nearest" });
    });
  }

  function escapeHtml(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

  function renderResults() {
    const q = (inputEl.value || "").trim().toLowerCase();
    const matched = searchItems
      .filter((it) => (activeFilter === "ALL" || it.type === activeFilter) && (!q || it.haystack.includes(q)))
      .slice(0, 30);

    if (!matched.length) {
      listEl.innerHTML = `<div class="cmdk-empty">找不到符合「${escapeHtml(q)}」的卡片</div>`;
      return;
    }

    listEl.innerHTML = matched
      .map(
        (it, idx) => `
        <a class="cmdk-item ${idx === activeIdx ? "active" : ""}" href="${it.url}" data-url="${it.url}">
          <div class="cmdk-item-top">
            <span class="cmdk-badge">${it.badge}</span>
            <span class="cmdk-title">${it.title}</span>
          </div>
          <div class="cmdk-sub">${it.sub}</div>
        </a>
      `
      )
      .join("");
  }

  async function openCmdk() {
    
    lastFocusedEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    ensureModal();
    backdropEl.classList.add("open");
    inputEl.value = "";
    activeIdx = 0;
    listEl.innerHTML = `<div class="cmdk-empty">載入全站索引中...</div>`;
    inputEl.focus();
    await ensureAllDataLoaded();
    renderResults();
  }

  function closeCmdk() {
    if (backdropEl) backdropEl.classList.remove("open");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") { try { lastFocusedEl.focus(); } catch {} lastFocusedEl = null; }
  }

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openCmdk();
    } else if (e.key === "Escape" && backdropEl && backdropEl.classList.contains("open")) {
      closeCmdk();
    }
  });

  // UI/UX Pro Max a11y helpers: focus trap & active tab sync
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Tab" || !backdropEl || !backdropEl.classList.contains("open")) return;
    const dlg = backdropEl.querySelector(".cmdk-dialog");
    if (!dlg) return;
    const focusable = [...dlg.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter((el) => el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  document.addEventListener("click", (e) => {
    const tab = e.target.closest?.('.level-tab[role="tab"], [role="tablist"] .level-tab');
    if (!tab) return;
    const list = tab.closest('[role="tablist"]');
    if (!list) return;
    setTimeout(() => {
      list.querySelectorAll(".level-tab").forEach((b) => {
        b.setAttribute("aria-selected", b.classList.contains("active") ? "true" : "false");
      });
    }, 0);
  });
})();
