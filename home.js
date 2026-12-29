// 首頁：今日精選體質卡、接著看／新手路線、五大體質分類
(() => {
  const GROUPS = [
    { id: "T1", icon: "🌿", label: "平和基礎", count: 8, first: "T1-01", hint: "平和質守成、舌象觀察與基礎飲食起居" },
    { id: "T2", icon: "☀️", label: "虛證補益", count: 4, first: "T2-01", hint: "氣虛、陽虛、陰虛、血虛的辨識與溫補" },
    { id: "T3", icon: "🔥", label: "實證疏泄", count: 4, first: "T3-01", hint: "痰濕、濕熱、氣鬱、血瘀的化濕疏肝" },
    { id: "T4", icon: "🍃", label: "特稟與兼夾", count: 5, first: "T4-01", hint: "過敏特稟質與常見寒熱錯雜、虛實兼夾" },
    { id: "T5", icon: "🗓️", label: "四季五臟", count: 5, first: "T5-01", hint: "春夏秋冬節氣調養與肝心脾肺腎保養" },
    { id: "T6", icon: "🧓", label: "銀髮慢病防癌", count: 12, first: "T6-01", hint: "長輩常見癌症輔助減毒、素食指南與三高、腎病、骨肌、失智養護" }
  ];

  const GROUP_MAP = Object.fromEntries(GROUPS.map((g) => [g.id, g]));
  const $ = (id) => document.getElementById(id);

  function readJson(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || "{}") || {};
    } catch {
      return {};
    }
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripMarks(str) {
    return String(str || "").replace(/\[\[|\]\]/g, "");
  }

  function todayKey() {
    const d = new Date();
    return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
  }

  function hashStr(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  const cards = window.CONSTITUTION_CARDS || [];

  /* ---- 今日精選 ---- */
  function renderFeature(card, isToday) {
    const box = $("homeFeature");
    const grp = GROUP_MAP[card.group];
    box.className = `home-feature theme-${card.group}`;
    box.innerHTML = `
      <p class="home-meta"><b>${esc(grp ? `${grp.icon} ${grp.label}` : card.group)}</b>${isToday ? "今日精選" : "隨機一張"}・${esc(card.id)}</p>
      <h2>${esc(card.title)}</h2>
      ${card.stage ? `<p class="home-feature-sub">${esc(card.stage)}</p>` : ""}
      <p class="home-feature-core">${esc(stripMarks(card.core))}</p>
      <div class="home-actions">
        <a class="home-btn is-main" href="constitution.html#${card.group}/${card.id}">打開這張圖卡</a>
        <button class="home-btn" id="homeReroll" type="button">換一張看看</button>
      </div>`;
    $("homeReroll").addEventListener("click", () => {
      if (!cards.length) return;
      const next = cards[Math.floor(Math.random() * cards.length)];
      renderFeature(next, false);
      $("homeReroll").focus({ preventScroll: true });
    });
  }

  function initFeature() {
    if (!cards.length) {
      $("homeFeature").hidden = true;
      return;
    }
    const card = cards[hashStr("tcm-daily-card-" + todayKey()) % cards.length];
    renderFeature(card, true);
  }

  /* ---- 接著看 ／ 新手路線 ---- */
  function initNext() {
    const box = $("homeNext");
    const lastCon = readJson("tcm_cards_state_constitution_v1");
    const lastAcu = readJson("tcm_cards_state_acupoints_v1");
    const rows = [];

    if (lastCon.cardId) {
      const card = cards.find((c) => c.id === lastCon.cardId);
      if (card) {
        rows.push([`constitution.html#${card.group}/${card.id}`, card.title, `上次看到的體質圖卡・${card.id}`]);
      }
    }

    if (lastAcu.cardId) {
      rows.push([`acupoints.html#${lastAcu.level || "ALL"}/${lastAcu.cardId}`, `回到日常穴位圖卡（${lastAcu.cardId}）`, "接續上次閱讀的取穴與按壓方式"]);
    }

    const isNew = rows.length === 0;
    if (isNew) {
      rows.push(
        ["reference.html", "先做九大體質快速自測", "找出自己的主要體質與當前時辰保養重點"],
        ["constitution.html#T1/T1-01", "看對應體質的食療與起居", "避開越補越燥、越清越虛的常見地雷"],
        ["acupoints.html", "學幾個日常紓壓穴位", "搭配圖解定位，通勤或睡前就能按"]
      );
    }

    box.innerHTML = `
      <h2 id="homeNextTitle">${isNew ? "第一次逛養生圖鑑？" : "接著看"}</h2>
      <${isNew ? "ol" : "ul"} class="home-steps${isNew ? " is-new" : ""}">
        ${rows.map(([href, title, sub]) => `<li><a href="${href}"><strong>${esc(title)}</strong><span>${esc(sub)}</span></a></li>`).join("")}
      </${isNew ? "ol" : "ul"}>`;
  }

  /* ---- 體質分類 ---- */
  function initGrid() {
    $("homeGrid").innerHTML = GROUPS.map((g) => `
      <li class="theme-${g.id}">
        <a href="constitution.html#${g.id}/${g.first}">
          <span class="home-grid-icon" aria-hidden="true">${g.icon}</span>
          <h3>${esc(g.label)}</h3>
          <p class="home-grid-hint">${esc(g.hint)}</p>
          <span class="home-grid-count">${g.count} 張圖卡 →</span>
        </a>
      </li>`).join("");
  }

  initGrid();
  initNext();
  initFeature();
})();
