(() => {
  const mode = window.APP_MODE || "constitution";
  const cards =
    mode === "acupoints"
      ? window.ACUPOINT_CARDS || []
      : window.CONSTITUTION_CARDS || [];

  const STORAGE_KEY = `tcm_cards_state_${mode}_v1`;
  const VALID_GROUPS =
    mode === "acupoints"
      ? ["ALL", "A1", "A2", "A3", "A4", "A5"]
      : ["ALL", "T1", "T2", "T3", "T4", "T5", "T6"];

  const GROUP_LABELS = {
    T1: "🌿 平和基礎",
    T2: "☀️ 虛證補益",
    T3: "🔥 實證疏泄",
    T4: "🍃 特稟與兼夾",
    T5: "🗓️ 四季五臟",
    T6: "🧓 銀髮慢病防癌",
    A1: "💆 頭面頸肩",
    A2: "🫁 胸腹軀幹",
    A3: "✋ 上肢手部",
    A4: "🦵 下肢足部",
    A5: "✨ 速效奇穴"
  };

  const state = {
    level: "ALL",
    query: "",
    currentIndex: 0,
    hideDetail: false,
    initialTab: ""
  };

  const BRANCH_COLORS = {
    1: "#B86B24",
    2: "#246A73",
    3: "#2F7A4D",
    4: "#6E4B8A",
    5: "#B24135"
  };

  const ICONS = {
    formula: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,
    target: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>`,
    briefcase: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`,
    spark: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/></svg>`,
    compare: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3l4 4-4 4"/><path d="M20 7H4"/><path d="M8 21l-4-4 4-4"/><path d="M4 17h16"/></svg>`,
    warning: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    pin: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
    diagram: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="12" r="3"/><circle cx="19" cy="6" r="3"/><circle cx="19" cy="18" r="3"/><path d="M7.7 10.7l8.6-3.4M7.7 13.3l8.6 3.4"/></svg>`
  };

  const DEFAULT_BRANCH_ICONS = {
    1: "formula",
    2: "target",
    3: "briefcase",
    4: "spark",
    5: "compare"
  };

  const stageEl = document.getElementById("cardStage");
  const selectEl = document.getElementById("cardSelect");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const searchInput = document.getElementById("searchInput");
  const toggleZhBtn = document.getElementById("toggleZhBtn");
  const exportPngBtn = document.getElementById("exportPngBtn");
  const exportMenu = document.getElementById("exportMenu");
  const exportQuizBadge = document.getElementById("exportQuizBadge");
  const printBtn = document.getElementById("printBtn");
  const levelTabs = document.querySelectorAll(".level-tab");

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripMarkers(str) {
    return String(str || "").replace(/\[\[|\]\]/g, "");
  }

  function formatHighlight(str) {
    return escapeHtml(str).replace(/\[\[(.+?)\]\]/g, `<mark class="grammar-hl">$1</mark>`);
  }

  function getTagClass(tag) {
    if (!tag) return "tag-info";
    if (/紅旗|孕婦|禁忌|忌口|慎用|禁灸|危險/.test(tag)) return "tag-danger";
    if (/注意|誤區|警戒|觀察|虛火|兼夾/.test(tag)) return "tag-warn";
    if (/食療|茶飲|宜吃|建議|手法|溫灸|起居|運動/.test(tag)) return "tag-ok";
    if (/穴位|配穴|取穴|歸經/.test(tag)) return "tag-clinical";
    if (/舌象|外觀|症狀|情志/.test(tag)) return "tag-senior";
    return "tag-info";
  }

  function saveState(cardId) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ level: state.level, cardId: cardId || "" }));
    } catch {}
    if (cardId) {
      const targetHash = `#${state.level}/${cardId}`;
      if (window.location.hash.split("?")[0] !== targetHash) {
        history.replaceState(null, "", targetHash);
      }
    }
  }

  function restoreState() {
    let savedLevel = "";
    let savedCardId = "";

    const rawHash = window.location.hash.replace(/^#/, "");
    const [hashPath, hashQuery] = rawHash.split("?");
    if (hashQuery) {
      const params = new URLSearchParams(hashQuery);
      state.initialTab = params.get("tab") || "";
    } else if (window.location.search) {
      const params = new URLSearchParams(window.location.search);
      state.initialTab = params.get("tab") || "";
    }

    if (hashPath) {
      const [hLevel, hCard] = hashPath.split("/");
      if (VALID_GROUPS.includes(hLevel)) {
        savedLevel = hLevel;
        savedCardId = hCard || "";
      }
    }

    if (!savedLevel) {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (VALID_GROUPS.includes(parsed.level)) {
            savedLevel = parsed.level;
            savedCardId = parsed.cardId || "";
          }
        }
      } catch {}
    }

    if (savedLevel) {
      state.level = savedLevel;
      levelTabs.forEach((t) => {
        t.classList.toggle("active", t.dataset.level === state.level);
      });
    }

    const filtered = getFilteredCards();
    if (savedCardId) {
      const foundIdx = filtered.findIndex((c) => c.id === savedCardId);
      if (foundIdx >= 0) {
        state.currentIndex = foundIdx;
      }
    }
  }

  function getFilteredCards() {
    return cards.filter((c) => {
      if (state.level !== "ALL" && c.group !== state.level) return false;
      if (!state.query.trim()) return true;
      const q = state.query.trim().toLowerCase();
      const haystack = [
        c.id,
        c.group,
        c.groupLabel,
        c.stage || "",
        c.title,
        c.core,
        c.memory,
        c.mistake?.wrong || "",
        c.mistake?.right || "",
        ...c.branches.flatMap((b) => [
          b.title,
          b.note || "",
          ...b.items.flatMap((it) => [it.tag || "", stripMarkers(it.main), it.detail || ""])
        ])
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderVisualDiagram(diagram) {
    if (!diagram) return "";
    let bodyHtml = "";

    if (diagram.type === "compare") {
      bodyHtml = `
        <div class="diagram-compare">
          <div class="diagram-box">
            <div class="diagram-box-head">${escapeHtml(diagram.left.title)}</div>
            <div class="diagram-box-sub">${escapeHtml(diagram.left.sub)}</div>
          </div>
          <div class="diagram-vs">VS</div>
          <div class="diagram-box alt">
            <div class="diagram-box-head">${escapeHtml(diagram.right.title)}</div>
            <div class="diagram-box-sub">${escapeHtml(diagram.right.sub)}</div>
          </div>
        </div>
      `;
    } else if (diagram.type === "flow") {
      bodyHtml = `
        <div class="diagram-flow">
          ${diagram.steps
            .map((step, idx) => {
              const node = `
                <div class="flow-node ${step.emphasis ? "emphasis" : ""}">
                  <div class="flow-node-title">${escapeHtml(step.title)}</div>
                  ${step.sub ? `<div class="flow-node-sub">${escapeHtml(step.sub)}</div>` : ""}
                </div>
              `;
              if (idx < diagram.steps.length - 1) {
                const arrowLabel = diagram.arrows && diagram.arrows[idx] ? diagram.arrows[idx] : "";
                return `${node}<div class="flow-arrow"><span>${escapeHtml(arrowLabel)}</span><span>━━▶</span></div>`;
              }
              return node;
            })
            .join("")}
        </div>
      `;
    } else if (diagram.type === "grid") {
      bodyHtml = `
        <div class="diagram-grid">
          ${diagram.tiles
            .map(
              (t) => `
                <div class="grid-tile">
                  <span class="grid-tile-tag">${escapeHtml(t.tag)}</span>
                  <div class="grid-tile-main">${escapeHtml(t.main)}</div>
                  <div class="grid-tile-sub">${escapeHtml(t.sub)}</div>
                </div>
              `
            )
            .join("")}
        </div>
      `;
    }

    return `
      <div class="visual-diagram">
        <div class="diagram-label">${ICONS.diagram}<span>${escapeHtml(diagram.label || "一圖看懂")}</span></div>
        ${bodyHtml}
      </div>
    `;
  }

  function renderBranchCard(branch) {
    const iconKey = branch.icon || DEFAULT_BRANCH_ICONS[branch.num] || "spark";
    const iconSvg = ICONS[iconKey] || "";

    const itemsHtml = branch.items
      .map((item) => {
        const tagHtml = item.tag
          ? `<span class="pet-tag ${getTagClass(item.tag)}">${escapeHtml(item.tag)}</span>`
          : "";
        return `
          <div class="branch-item">
            <div class="jp-row">
              <div class="jp-text">${tagHtml}${formatHighlight(item.main)}</div>
            </div>
            ${item.detail ? `<div class="zh-text" title="點擊顯示/隱藏解析">${formatHighlight(item.detail)}</div>` : ""}
          </div>
        `;
      })
      .join("");

    const noteHtml = branch.note ? `<div class="branch-note">${escapeHtml(branch.note)}</div>` : "";

    return `
      <section class="branch-card branch-${branch.num}" data-branch="${branch.num}">
        <div class="branch-head">
          <div class="branch-head-left">
            <span class="branch-num">${branch.num}</span>
            <span>${escapeHtml(branch.title)}</span>
          </div>
          ${iconSvg}
        </div>
        <div class="branch-body">
          ${itemsHtml}
          ${noteHtml}
        </div>
      </section>
    `;
  }

  function drawConnectors() {
    const wrapper = document.querySelector(".mindmap-wrapper");
    const svg = document.querySelector(".mindmap-svg");
    const hub = document.querySelector(".hub-outer");
    if (!wrapper || !svg || !hub) return;

    if (window.getComputedStyle(svg).display === "none") {
      svg.innerHTML = "";
      return;
    }

    const wrapRect = wrapper.getBoundingClientRect();
    const hubRect = hub.getBoundingClientRect();
    const hubLeftX = hubRect.left - wrapRect.left;
    const hubRightX = hubRect.right - wrapRect.left;
    const hubMidY = hubRect.top - wrapRect.top + hubRect.height / 2;

    const paths = [];
    wrapper.querySelectorAll(".branch-card").forEach((el) => {
      const num = Number(el.dataset.branch);
      const color = BRANCH_COLORS[num] || "#64748B";
      const rect = el.getBoundingClientRect();
      const headEl = el.querySelector(".branch-head");
      const headH = headEl ? headEl.getBoundingClientRect().height : 32;

      const isLeft = num <= 2;
      const startX = isLeft ? rect.right - wrapRect.left : rect.left - wrapRect.left;
      const startY = rect.top - wrapRect.top + headH * 0.55;

      let endX, endY;
      if (isLeft) {
        endX = hubLeftX;
        endY = num === 1 ? hubMidY - 12 : hubMidY + 12;
      } else {
        endX = hubRightX;
        endY = num === 3 ? hubMidY - 18 : num === 4 ? hubMidY : hubMidY + 18;
      }

      const dx = Math.abs(endX - startX);
      const ctrl1X = isLeft ? startX + dx * 0.48 : startX - dx * 0.48;
      const ctrl2X = isLeft ? endX - dx * 0.42 : endX + dx * 0.42;

      paths.push(
        `<path d="M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${ctrl1X.toFixed(1)} ${startY.toFixed(
          1
        )}, ${ctrl2X.toFixed(1)} ${endY.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(
          1
        )}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" />`
      );
    });

    svg.setAttribute("viewBox", `0 0 ${wrapRect.width} ${wrapRect.height}`);
    svg.innerHTML = paths.join("");
  }

  function render() {
    const filtered = getFilteredCards();

    selectEl.innerHTML = filtered
      .map(
        (c, idx) =>
          `<option value="${idx}" ${idx === state.currentIndex ? "selected" : ""}>[${c.id}] ${escapeHtml(
            c.title
          )}</option>`
      )
      .join("");

    if (filtered.length === 0) {
      stageEl.innerHTML = `<div class="empty-state">找不到符合條件的中醫養生圖卡，請切換「全部」或試試其他關鍵字！</div>`;
      prevBtn.disabled = true;
      nextBtn.disabled = true;
      return;
    }

    if (state.currentIndex >= filtered.length) {
      state.currentIndex = 0;
    }

    const card = filtered[state.currentIndex];
    prevBtn.disabled = state.currentIndex <= 0;
    nextBtn.disabled = state.currentIndex >= filtered.length - 1;
    saveState(card.id);

    const leftBranches = card.branches.filter((b) => b.num <= 2);
    const rightBranches = card.branches.filter((b) => b.num >= 3);

    const visual = window.TCM_VISUALS ? window.TCM_VISUALS[card.id] : null;
    const vc = window.VisualComponents;

    const combinedTabs = [];
    if (visual && visual.tabs && visual.tabs.length) {
      combinedTabs.push(...visual.tabs);
    }

    const hasTabs = Boolean(vc && combinedTabs.length > 0);
    const slotBarHtml = visual && vc && visual.slots ? vc.renderSlotBar(visual.slots) : "";
    const acupointMap = window.TCM_ACUPOINT_MAPS ? window.TCM_ACUPOINT_MAPS[card.id] : null;
    const acupointMapHtml = acupointMap && vc && vc.renderAcupointMap ? vc.renderAcupointMap(acupointMap) : "";

    const mindmapContentHtml = `
      ${acupointMapHtml}
      ${renderVisualDiagram(card.diagram)}
      <div class="mindmap-wrapper">
        <svg class="mindmap-svg" aria-hidden="true"></svg>
        <div class="mindmap-col">
          ${leftBranches.map(renderBranchCard).join("")}
        </div>
        <div class="mindmap-center">
          <div class="hub-outer">
            <div class="hub-inner">
              ${card.hubLines.map((line) => escapeHtml(line)).join("<br>")}
            </div>
          </div>
        </div>
        <div class="mindmap-col">
          ${rightBranches.map(renderBranchCard).join("")}
        </div>
      </div>
    `;

    let mainVisualAreaHtml = mindmapContentHtml;
    if (hasTabs) {
      const tabButtonsHtml = `
        <button class="card-view-tab active" data-view-tab="mindmap" type="button">
          <span>🧠 心智圖總覽</span>
        </button>
        ${combinedTabs
          .map(
            (t) => `
          <button class="card-view-tab" data-view-tab="${escapeHtml(t.id)}" type="button">
            <span>${escapeHtml(t.icon || "📐")} ${escapeHtml(t.label)}</span>
            ${t.badge ? `<span class="card-view-badge">${escapeHtml(t.badge)}</span>` : ""}
          </button>
        `
          )
          .join("")}
      `;

      const totalExportSections = 1 + combinedTabs.length;
      const extraPanelsHtml = combinedTabs
        .map(
          (t, idx) => `
        <div class="card-view-panel" data-panel="${escapeHtml(t.id)}">
          <div class="export-section-divider">
            <span class="export-divider-title">${escapeHtml(t.icon || "📐")} ${escapeHtml(t.label)}</span>
            <span class="export-divider-meta">${escapeHtml(card.id)} · ${idx + 2} / ${totalExportSections}</span>
          </div>
          ${vc.renderTabPanel(t)}
        </div>
      `
        )
        .join("");

      mainVisualAreaHtml = `
        <div class="card-view-tabs" role="tablist" aria-label="卡片視圖切換">
          <div class="card-view-tab-group">${tabButtonsHtml}</div>
        </div>
        <div class="card-view-panel active" data-panel="mindmap">
          <div class="export-section-divider">
            <span class="export-divider-title">🧠 心智圖總覽</span>
            <span class="export-divider-meta">${escapeHtml(card.id)} · 1 / ${totalExportSections}</span>
          </div>
          ${mindmapContentHtml}
        </div>
        ${extraPanelsHtml}
      `;
    }

    const mistakeHtml = card.mistake
      ? `
        <div class="callout-box mistake-box">
          <div class="callout-title">${ICONS.warning}<span>常見誤區／危險做法</span></div>
          <div class="mistake-row">
            <span class="badge-x">✕</span>
            <span class="mistake-text">${escapeHtml(card.mistake.wrong)}</span>
          </div>
          <div class="mistake-row">
            <span class="badge-ok">✓</span>
            <span class="mistake-text">${formatHighlight(card.mistake.right)}</span>
          </div>
          ${card.mistake.reason ? `<div class="mistake-reason">${escapeHtml(card.mistake.reason)}</div>` : ""}
        </div>
      `
      : "";

    const memoryHtml = card.memory
      ? `
        <div class="callout-box memory-box">
          <div class="callout-title">${ICONS.pin}<span>一句話記住</span></div>
          <div class="memory-text">${formatHighlight(card.memory)}</div>
        </div>
      `
      : "";

    stageEl.innerHTML = `
      <article class="card-sheet theme-${card.group}" id="activeCardSheet" data-has-tabs="${hasTabs ? "1" : "0"}">
        <header class="card-header">
          <div class="level-badge">${escapeHtml(GROUP_LABELS[card.group] || card.group)}</div>
          <div class="card-header-meta">
            <span class="card-id">${escapeHtml(card.id)}</span>
            ${card.stage ? `<span class="stage-badge-pill">${escapeHtml(card.stage)}</span>` : ""}
          </div>
          <h1 class="card-title">${escapeHtml(card.title)}</h1>
        </header>

        <section class="core-bar">
          <span class="core-label">核心調理</span>
          <span class="core-text">${formatHighlight(card.core)}</span>
        </section>

        ${slotBarHtml}
        ${mainVisualAreaHtml}

        <footer class="bottom-callouts">
          ${mistakeHtml}
          ${memoryHtml}
        </footer>

        <div class="card-med-footer">
          <span>🌿 本卡僅供日常中醫養生保健與體質覺察參考，不可取代合格中醫師診斷與治療。</span>
          <a href="reference.html" style="color:var(--theme-primary);font-weight:700;text-decoration:none;">🧭 30 秒體質自測 / 十二時辰養生表 →</a>
        </div>
      </article>
    `;

    applyMaskState();
    bindCardInteractions();

    if (state.initialTab && hasTabs) {
      const targetTab = stageEl.querySelector(`.card-view-tab[data-view-tab="${state.initialTab}"]`);
      if (targetTab) {
        activateTab(state.initialTab);
      }
      state.initialTab = "";
    }

    requestAnimationFrame(() => {
      drawConnectors();
    });
  }

  function activateTab(tabId) {
    const sheet = document.getElementById("activeCardSheet");
    if (!sheet) return;
    sheet.querySelectorAll(".card-view-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.viewTab === tabId);
    });
    sheet.querySelectorAll(".card-view-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.dataset.panel === tabId);
    });
    if (tabId === "mindmap") {
      requestAnimationFrame(drawConnectors);
    }
  }

  function applyMaskState() {
    const sheet = document.getElementById("activeCardSheet");
    if (!sheet) return;
    sheet.classList.toggle("hide-zh", state.hideDetail);
    if (toggleZhBtn) {
      toggleZhBtn.classList.toggle("active", state.hideDetail);
      toggleZhBtn.textContent = state.hideDetail ? "👁 顯示解析答案" : "🙈 隱藏解析自測";
    }
    if (exportQuizBadge) {
      exportQuizBadge.hidden = !state.hideDetail;
    }
  }

  function bindCardInteractions() {
    const sheet = document.getElementById("activeCardSheet");
    if (!sheet) return;

    sheet.querySelectorAll(".card-view-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activateTab(btn.dataset.viewTab);
      });
    });

    sheet.querySelectorAll(".zh-text").forEach((el) => {
      el.addEventListener("click", () => {
        if (state.hideDetail) {
          el.classList.toggle("revealed");
        }
      });
    });
  }

  // Export handlers (PNG current / full / story + Anki TSV)
  async function exportPng(exportMode) {
    const sheet = document.getElementById("activeCardSheet");
    if (!sheet) return;
    if (typeof window.html2canvas !== "function") {
      alert("PNG 匯出元件尚未載入完成（離線狀態請改用「列印 / PDF」）。");
      return;
    }

    const filtered = getFilteredCards();
    const card = filtered[state.currentIndex];
    const filename = `${card ? card.id : "tcm-card"}_${exportMode}.png`;

    if (exportMode === "full") {
      sheet.classList.add("export-full-mode");
      drawConnectors();
    } else if (exportMode === "story") {
      sheet.classList.add("export-story-mode");
      drawConnectors();
    }

    try {
      await new Promise((r) => setTimeout(r, 80));
      const canvas = await window.html2canvas(sheet, {
        scale: 2,
        useCORS: true,
        backgroundColor: document.documentElement.classList.contains("dark-mode") ? "#1A1815" : "#FFFDF9"
      });
      const link = document.createElement("a");
      link.download = filename;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (err) {
      alert("匯出 PNG 失敗，請改用「列印 / PDF」。");
    } finally {
      sheet.classList.remove("export-full-mode", "export-story-mode");
      requestAnimationFrame(drawConnectors);
    }
  }

  function exportAnki(scope) {
    const filtered = getFilteredCards();
    const list = scope === "card" ? [filtered[state.currentIndex]].filter(Boolean) : filtered;
    if (!list.length) return;

    const rows = [];
    list.forEach((c) => {
      c.branches.forEach((b) => {
        b.items.forEach((it) => {
          const front = `[${c.id} ${c.title}] ${b.title}：${stripMarkers(it.main)}`;
          const back = `${stripMarkers(it.detail || c.memory || "")}`;
          const tags = `tcm-wellness ${c.group} ${mode}`;
          rows.push(`${front.replace(/\t|\n/g, " ")}\t${back.replace(/\t|\n/g, " ")}\t${tags}`);
        });
      });
    });

    const blob = new Blob(["\uFEFF" + rows.join("\n")], { type: "text/tab-separated-values;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = scope === "card" ? `${list[0].id}_anki.tsv` : `tcm_cards_${mode}_${state.level}_anki.tsv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  // Event bindings
  levelTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      state.level = tab.dataset.level;
      state.currentIndex = 0;
      levelTabs.forEach((t) => t.classList.toggle("active", t === tab));
      render();
    });
  });

  if (selectEl) {
    selectEl.addEventListener("change", () => {
      state.currentIndex = Number(selectEl.value) || 0;
      render();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (state.currentIndex > 0) {
        state.currentIndex -= 1;
        render();
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const filtered = getFilteredCards();
      if (state.currentIndex < filtered.length - 1) {
        state.currentIndex += 1;
        render();
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      state.query = searchInput.value;
      state.currentIndex = 0;
      render();
    });
  }

  if (toggleZhBtn) {
    toggleZhBtn.addEventListener("click", () => {
      state.hideDetail = !state.hideDetail;
      applyMaskState();
    });
  }

  if (exportPngBtn && exportMenu) {
    exportPngBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      exportMenu.classList.toggle("open");
    });
    document.addEventListener("click", () => exportMenu.classList.remove("open"));
    exportMenu.querySelectorAll(".export-menu-item").forEach((item) => {
      item.addEventListener("click", () => {
        exportMenu.classList.remove("open");
        const m = item.dataset.exportMode;
        if (m === "anki-card") exportAnki("card");
        else if (m === "anki-level") exportAnki("level");
        else exportPng(m);
      });
    });
  }

  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  window.addEventListener("resize", () => requestAnimationFrame(drawConnectors));
  window.addEventListener("hashchange", () => {
    restoreState();
    render();
  });

  document.addEventListener("keydown", (e) => {
    if (document.activeElement && ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
    if (e.key === "ArrowLeft" && prevBtn && !prevBtn.disabled) prevBtn.click();
    if (e.key === "ArrowRight" && nextBtn && !nextBtn.disabled) nextBtn.click();
  });

  restoreState();
  render();
})();
