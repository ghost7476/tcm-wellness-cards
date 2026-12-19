// 共用輕量 SVG 視覺化學習元件庫（完整支援 8 大元件）
// 1. slots（語序槽位條）
// 2. collocations（搭配詞膠囊列）
// 3. matrix（動詞變形矩陣）
// 4. timeline（時態／體貌時間軸）
// 5. scale（語氣／禮貌度光譜尺）
// 6. venn（交集韋恩圖／替換邊界）
// 7. arrows（視角箭頭圖：空間＋授受人物方向）
// 8. accent（自他動詞／高低音標記分頁）

(() => {
  let uidSeq = 1;

  function nextUid(prefix) {
    return `${prefix}_${uidSeq++}`;
  }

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

  /**
   * 1. 語序槽位條（Slot Bar / 句型積木）
   */
  function renderSlotBar(slotData) {
    if (!slotData || !slotData.blocks) return "";

    const blocksHtml = slotData.blocks
      .map((b, idx) => {
        const block = `
          <div class="slot-block slot-${escapeHtml(b.kind || "core")}">
            <span class="slot-block-main">${escapeHtml(b.text)}</span>
            ${b.role ? `<span class="slot-block-role">${escapeHtml(b.role)}</span>` : ""}
          </div>
        `;
        return idx < slotData.blocks.length - 1
          ? `${block}<span class="slot-plus">＋</span>`
          : block;
      })
      .join("");

    const exampleHtml =
      slotData.exampleChips && slotData.exampleChips.length
        ? `
        <div class="slot-example-strip">
          <span>例句套入：</span>
          ${slotData.exampleChips
            .map(
              (c) =>
                `<span class="slot-ex-chip slot-${escapeHtml(c.kind || "core")}">${escapeHtml(c.text)}</span>`
            )
            .join("")}
          ${
            slotData.exampleSpeak
              ? `<button class="speak-btn" type="button" title="點擊朗讀例句" data-speak="${escapeHtml(
                  slotData.exampleSpeak
                )}">🔊</button>`
              : ""
          }
          ${slotData.exampleZh ? `<span class="zh-text">${escapeHtml(slotData.exampleZh)}</span>` : ""}
        </div>
      `
        : "";

    return `
      <section class="slot-bar-box" aria-label="語序槽位積木">
        <div class="slot-bar-head">
          <span class="slot-bar-label">🧱 ${escapeHtml(slotData.label || "語序積木條（接續規則）")}</span>
          ${slotData.hint ? `<span class="slot-bar-hint">${escapeHtml(slotData.hint)}</span>` : ""}
        </div>
        <div class="slot-track">${blocksHtml}</div>
        ${exampleHtml}
      </section>
    `;
  }

  /**
   * 2. 動詞變形矩陣（Conjugation Matrix）
   */
  function renderMatrix(matrix, helpers) {
    if (!matrix || !matrix.rows) return "";
    const formatKana = helpers && helpers.formatKana ? helpers.formatKana : (_, k) => escapeHtml(k);

    const rowsHtml = matrix.rows
      .map((r) => {
        const groupClass =
          r.groupType === "ex"
            ? "mg-ex"
            : r.groupType === "g2"
              ? "mg-g2"
              : r.groupType === "g3"
                ? "mg-g3"
                : "mg-g1";
        const rawSpeak = r.noSpeak
          ? ""
          : r.kana
            ? String(r.kana).replace(/[・／/]/g, "、")
            : r.speak || "";
        const plainSpeak = rawSpeak.trim();
        const exText = r.before
          ? `${escapeHtml(r.before)} → ${formatHighlight(r.after)}`
          : formatHighlight(r.after || "");
        return `
          <tr class="${r.isException ? "is-exception" : ""}">
            <td><span class="matrix-group-pill ${groupClass}">${escapeHtml(r.group)}</span></td>
            <td class="matrix-ending">${escapeHtml(r.ending)}</td>
            <td class="matrix-rule">${escapeHtml(r.rule)}</td>
            <td>
              <div class="matrix-ex-cell">
                <div>
                  <div class="matrix-ex-jp">${exText}</div>
                  ${r.kana ? `<div class="kana-text">${formatKana(stripMarkers(r.after), r.kana)}</div>` : ""}
                </div>
                ${
                  plainSpeak
                    ? `<button class="speak-btn" type="button" title="點擊朗讀" data-speak="${escapeHtml(
                        plainSpeak
                      )}">🔊</button>`
                    : ""
                }
              </div>
            </td>
            <td class="zh-text" title="點擊顯示/隱藏解析">${escapeHtml(r.zh || "")}</td>
          </tr>
        `;
      })
      .join("");

    const noteHtml = matrix.exceptionNote
      ? `<div class="matrix-note-bar">⚠️ <strong>安全與防雷提醒：</strong>${escapeHtml(matrix.exceptionNote)}</div>`
      : "";

    const hdrs = Array.isArray(matrix.headers) && matrix.headers.length === 5
      ? matrix.headers
      : ["分級", "項目 / 條件", "機轉 / 規則", "表現與影響", "處置重點"];

    return `
      <section class="visual-panel-card">
        <div class="visual-panel-title">📊 ${escapeHtml(matrix.title)}</div>
        <p class="visual-panel-sub">${escapeHtml(matrix.subtitle || "")}</p>
        <div class="matrix-table-wrap">
          <table class="matrix-table">
            <thead>
              <tr>
                <th>${escapeHtml(hdrs[0])}</th>
                <th>${escapeHtml(hdrs[1])}</th>
                <th>${escapeHtml(hdrs[2])}</th>
                <th>${escapeHtml(hdrs[3])}</th>
                <th>${escapeHtml(hdrs[4])}</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
        ${noteHtml}
      </section>
    `;
  }

  /**
   * 3. 時態／體貌時間軸（Timeline / Duration Track）
   */
  function renderTimeline(timeline, helpers) {
    if (!timeline || !timeline.tracks) return "";
    const formatKana = helpers && helpers.formatKana ? helpers.formatKana : (_, k) => escapeHtml(k);

    function drawTrackSvg(tr) {
      const color = tr.color || "#248A53";
      const nowX = tr.nowX ?? 300; // 0..600 axis, default center=300
      const segs = [];

      // Base horizontal time axis (x=40..560, y=46)
      segs.push(
        `<line x1="40" y1="46" x2="554" y2="46" stroke="#CBD5E1" stroke-width="3" stroke-linecap="round" />`
      );
      segs.push(`<polygon points="562,46 550,40 550,52" fill="#94A3B8" />`);
      segs.push(`<text x="42" y="72" font-size="11" font-weight="700" fill="#94A3B8">過去</text>`);
      segs.push(`<text x="558" y="72" text-anchor="end" font-size="11" font-weight="700" fill="#94A3B8">未來</text>`);

      // Optional duration highlight band (x1..x2)
      if (tr.band) {
        const bx = tr.band.x1;
        const bw = Math.max(8, tr.band.x2 - tr.band.x1);
        segs.push(
          `<rect x="${bx}" y="34" width="${bw}" height="24" rx="12" fill="${color}" fill-opacity="0.22" stroke="${color}" stroke-width="1.6" ${
            tr.band.dashed ? 'stroke-dasharray="5 3"' : ""
          } />`
        );
        if (tr.band.label) {
          segs.push(
            `<text x="${bx + bw / 2}" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="${color}">${escapeHtml(
              tr.band.label
            )}</text>`
          );
        }
      }

      // Optional forward/prep arrow (x1 -> x2)
      if (tr.arrow) {
        const ax1 = tr.arrow.x1;
        const ax2 = tr.arrow.x2;
        segs.push(
          `<path d="M ${ax1} 36 Q ${(ax1 + ax2) / 2} 10 ${ax2 - 6} 34" fill="none" stroke="${color}" stroke-width="2.4" ${
            tr.arrow.dashed ? 'stroke-dasharray="5 3"' : ""
          } stroke-linecap="round" />`
        );
        segs.push(`<polygon points="${ax2},36 ${ax2 - 10},29 ${ax2 - 8},40" fill="${color}" />`);
        if (tr.arrow.label) {
          segs.push(
            `<text x="${(ax1 + ax2) / 2}" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="${color}">${escapeHtml(
              tr.arrow.label
            )}</text>`
          );
        }
      }

      // Event dot(s)
      (tr.points || []).forEach((pt) => {
        const px = pt.x;
        const fill = pt.hollow ? "#FFFFFF" : color;
        segs.push(`<circle cx="${px}" cy="46" r="7" fill="${fill}" stroke="${color}" stroke-width="2.8" />`);
        if (pt.label) {
          segs.push(
            `<text x="${px}" y="${pt.below ? 72 : 27}" text-anchor="middle" font-size="11.5" font-weight="800" fill="${color}">${escapeHtml(
              pt.label
            )}</text>`
          );
        }
      });

      // Vertical NOW marker
      segs.push(
        `<line x1="${nowX}" y1="22" x2="${nowX}" y2="62" stroke="#0F172A" stroke-width="1.8" stroke-dasharray="3 3" />`
      );
      segs.push(`<circle cx="${nowX}" cy="46" r="4" fill="#0F172A" />`);
      segs.push(
        `<text x="${nowX}" y="76" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0F172A">▲ 現在</text>`
      );

      return `<svg viewBox="0 0 600 84" role="img" aria-label="${escapeHtml(tr.tag)}">${segs.join("")}</svg>`;
    }

    const tracksHtml = timeline.tracks
      .map((tr) => {
        const plain = stripMarkers(tr.jp);
        return `
          <div class="timeline-track-card">
            <div class="timeline-track-head">
              <span class="timeline-tag" style="background:${escapeHtml(tr.color || "#248A53")}">${escapeHtml(tr.tag)}</span>
              <span class="timeline-nuance">${escapeHtml(tr.nuance)}</span>
            </div>
            <div class="timeline-svg-box">${drawTrackSvg(tr)}</div>
            <div class="timeline-ex-row">
              <div class="venn-ex-top">
                <div class="venn-ex-jp">${formatHighlight(tr.jp)}</div>
              </div>
              ${tr.kana ? `<div class="kana-text">${formatKana(plain, tr.kana)}</div>` : ""}
              ${tr.zh ? `<div class="zh-text" title="點擊顯示/隱藏翻譯">${escapeHtml(tr.zh)}</div>` : ""}
            </div>
          </div>
        `;
      })
      .join("");

    return `
      <section class="visual-panel-card">
        <div class="visual-panel-title">⏱ ${escapeHtml(timeline.title)}</div>
        <p class="visual-panel-sub">${escapeHtml(timeline.subtitle || "")}</p>
        <div class="timeline-list">${tracksHtml}</div>
      </section>
    `;
  }

  /**
   * 4. 語氣／禮貌度光譜尺（Politeness & Nuance Scale）
   */
  function renderScale(scale, helpers) {
    if (!scale || !scale.steps) return "";
    const formatKana = helpers && helpers.formatKana ? helpers.formatKana : (_, k) => escapeHtml(k);
    const gradId = nextUid("scaleGrad");

    const count = scale.steps.length;
    const minX = 58;
    const maxX = 542;
    const stepSpan = count > 1 ? (maxX - minX) / (count - 1) : 0;

    const nodesSvg = scale.steps
      .map((st, idx) => {
        const x = count > 1 ? minX + idx * stepSpan : 300;
        const c = st.color || "#7B3FA0";
        return `
          <circle cx="${x.toFixed(1)}" cy="46" r="10" fill="#FFFFFF" stroke="${c}" stroke-width="3.2" />
          <text x="${x.toFixed(1)}" y="50" text-anchor="middle" font-size="11" font-weight="900" fill="${c}">${idx + 1}</text>
          <text x="${x.toFixed(1)}" y="74" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1E293B">${escapeHtml(st.shortLabel)}</text>
        `;
      })
      .join("");

    const scaleSvg = `
      <div class="scale-svg-wrap">
        <svg viewBox="0 0 600 88" role="img" aria-label="${escapeHtml(scale.title)}">
          <defs>
            <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#10B981" />
              <stop offset="50%" stop-color="#F59E0B" />
              <stop offset="100%" stop-color="#DC2626" />
            </linearGradient>
          </defs>
          <text x="20" y="20" font-size="11.5" font-weight="800" fill="#059669">← ${escapeHtml(scale.leftLabel || "口語隨意")}</text>
          <text x="300" y="20" text-anchor="middle" font-size="11.5" font-weight="800" fill="#2563EB">${escapeHtml(scale.midLabel || "一般丁寧")}</text>
          <text x="580" y="20" text-anchor="end" font-size="11.5" font-weight="800" fill="#6D28D9">${escapeHtml(scale.rightLabel || "商務／最高敬語")} →</text>
          <rect x="44" y="41" width="512" height="10" rx="5" fill="url(#${gradId})" opacity="0.88" />
          ${nodesSvg}
        </svg>
      </div>
    `;

    const listHtml = scale.steps
      .map((st, idx) => {
        const plain = stripMarkers(st.jp);
        return `
          <div class="scale-item">
            <div class="scale-rank-badge" style="background:${escapeHtml(st.color || "#7B3FA0")}">
              Lv.${idx + 1}<br>${escapeHtml(st.levelTag)}
            </div>
            <div class="scale-item-body">
              <div class="scale-item-top">
                <div class="scale-item-jp">${formatHighlight(st.jp)}</div>
              </div>
              ${st.kana ? `<div class="kana-text">${formatKana(plain, st.kana)}</div>` : ""}
              ${st.zh ? `<div class="zh-text" title="點擊顯示/隱藏解析">${formatHighlight(st.zh)}</div>` : ""}
              ${st.scene ? `<span class="scale-scene-tag">🎯 建議處置：${escapeHtml(st.scene)}</span>` : ""}
            </div>
          </div>
        `;
      })
      .join("");

    return `
      <section class="visual-panel-card">
        <div class="visual-panel-title">🎚 ${escapeHtml(scale.title)}</div>
        <p class="visual-panel-sub">${escapeHtml(scale.subtitle || "")}</p>
        ${scaleSvg}
        <div class="scale-cards-list">${listHtml}</div>
      </section>
    `;
  }

  /**
   * 5. 交集韋恩圖 / 替換邊界卡（Overlap / Swap Diagram）
   */
  function renderVenn(venn, helpers) {
    if (!venn) return "";
    const formatKana = helpers && helpers.formatKana ? helpers.formatKana : (_, k) => escapeHtml(k);
    const leftGrad = nextUid("vennL");
    const rightGrad = nextUid("vennR");
    const leftClip = nextUid("vennC");

    const svgDiagram = `
      <div class="venn-svg-wrap">
        <svg viewBox="0 0 600 196" role="img" aria-label="${escapeHtml(venn.title)}">
          <defs>
            <linearGradient id="${leftGrad}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#DBEAFE" stop-opacity="0.88" />
              <stop offset="100%" stop-color="#BFDBFE" stop-opacity="0.72" />
            </linearGradient>
            <linearGradient id="${rightGrad}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#D1FAE5" stop-opacity="0.88" />
              <stop offset="100%" stop-color="#A7F3D0" stop-opacity="0.72" />
            </linearGradient>
            <clipPath id="${leftClip}">
              <ellipse cx="216" cy="98" rx="136" ry="86" />
            </clipPath>
          </defs>

          <ellipse cx="216" cy="98" rx="136" ry="86" fill="url(#${leftGrad})" stroke="#3B82F6" stroke-width="2.2" />
          <ellipse cx="384" cy="98" rx="136" ry="86" fill="url(#${rightGrad})" stroke="#10B981" stroke-width="2.2" />
          <ellipse cx="384" cy="98" rx="136" ry="86" clip-path="url(#${leftClip})" fill="#EDE9FE" fill-opacity="0.92" />
          <ellipse cx="216" cy="98" rx="136" ry="86" fill="none" stroke="#3B82F6" stroke-width="2.2" />
          <ellipse cx="384" cy="98" rx="136" ry="86" fill="none" stroke="#10B981" stroke-width="2.2" />

          <text x="164" y="76" text-anchor="middle" font-size="24" font-weight="900" fill="#1D4ED8">${escapeHtml(venn.left.symbol)}</text>
          <text x="164" y="104" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1E3A8A">${escapeHtml(venn.left.label)}</text>
          <text x="164" y="125" text-anchor="middle" font-size="11.5" font-weight="600" fill="#2563EB">${escapeHtml(venn.left.sub || "")}</text>

          <text x="300" y="92" text-anchor="middle" font-size="13.5" font-weight="900" fill="#6D28D9">${escapeHtml(venn.overlap.label)}</text>
          <text x="300" y="113" text-anchor="middle" font-size="11" font-weight="700" fill="#7C3AED">${escapeHtml(venn.overlap.sub || "")}</text>

          <text x="436" y="76" text-anchor="middle" font-size="24" font-weight="900" fill="#047857">${escapeHtml(venn.right.symbol)}</text>
          <text x="436" y="104" text-anchor="middle" font-size="13.5" font-weight="800" fill="#064E3B">${escapeHtml(venn.right.label)}</text>
          <text x="436" y="125" text-anchor="middle" font-size="11.5" font-weight="600" fill="#059669">${escapeHtml(venn.right.sub || "")}</text>
        </svg>
      </div>
    `;

    function renderZoneItems(items, isOverlap) {
      return (items || [])
        .map((it) => {
          const plain = stripMarkers(it.jp);
          return `
            <div class="venn-ex-card">
              <div class="venn-ex-top">
                <div class="venn-ex-jp">${formatHighlight(it.jp)}</div>
              </div>
              ${it.kana ? `<div class="kana-text">${formatKana(plain, it.kana)}</div>` : ""}
              ${it.zh ? `<div class="zh-text" title="點擊顯示/隱藏翻譯">${escapeHtml(it.zh)}</div>` : ""}
              ${it.bad ? `<div class="venn-ex-bad">✕ 翻車：${escapeHtml(it.bad)}</div>` : ""}
              ${isOverlap && it.tip ? `<div class="venn-ex-tip">💡 ${escapeHtml(it.tip)}</div>` : ""}
            </div>
          `;
        })
        .join("");
    }

    return `
      <section class="visual-panel-card">
        <div class="visual-panel-title">⚖️ ${escapeHtml(venn.title)}</div>
        <p class="visual-panel-sub">${escapeHtml(venn.subtitle || "")}</p>
        ${svgDiagram}
        <div class="venn-zones-grid">
          <div class="venn-zone zone-left">
            <div class="venn-zone-head">🔵 ${escapeHtml(venn.left.zoneTitle)}</div>
            ${renderZoneItems(venn.left.items, false)}
          </div>
          <div class="venn-zone zone-mid">
            <div class="venn-zone-head">🟣 ${escapeHtml(venn.overlap.zoneTitle)}</div>
            ${renderZoneItems(venn.overlap.items, true)}
          </div>
          <div class="venn-zone zone-right">
            <div class="venn-zone-head">🟢 ${escapeHtml(venn.right.zoneTitle)}</div>
            ${renderZoneItems(venn.right.items, false)}
          </div>
        </div>
      </section>
    `;
  }

  /**
   * 6. 視角箭頭圖（Direction / Spatial / Give-Receive Actor Arrows）
   */
  function renderArrows(arrowsData, helpers) {
    if (!arrowsData || !arrowsData.cards) return "";
    const formatKana = helpers && helpers.formatKana ? helpers.formatKana : (_, k) => escapeHtml(k);

    function drawMiniSvg(card) {
      const color = card.color || "#248A53";

      // Give/Receive actor perspective arrows:
      // pattern: "actor-right" (Left -> Right), "actor-left" (Right -> Left)
      if (card.pattern === "actor-right" || card.pattern === "actor-left") {
        const isRight = card.pattern === "actor-right";
        const leftHighlight = card.subjectSide === "left";
        const rightHighlight = card.subjectSide === "right";
        return `
          <svg viewBox="0 0 250 92" role="img" aria-label="${escapeHtml(card.title)}">
            <!-- Left Actor Box (我方 / 内) -->
            <rect x="8" y="16" width="76" height="54" rx="11"
              fill="${leftHighlight ? color : "#F1F5F9"}"
              fill-opacity="${leftHighlight ? "0.16" : "1"}"
              stroke="${leftHighlight ? color : "#94A3B8"}"
              stroke-width="${leftHighlight ? "2.4" : "1.5"}" />
            <text x="46" y="38" text-anchor="middle" font-size="13" font-weight="900" fill="${leftHighlight ? color : "#334155"}">${escapeHtml(card.leftActor || "私（内）")}</text>
            <text x="46" y="56" text-anchor="middle" font-size="10.5" font-weight="700" fill="${leftHighlight ? color : "#64748B"}">${escapeHtml(card.leftRole || "")}</text>

            <!-- Arrow in center -->
            ${
              isRight
                ? `<line x1="90" y1="43" x2="152" y2="43" stroke="${color}" stroke-width="3.2" stroke-linecap="round" />
                   <polygon points="160,43 148,36 148,50" fill="${color}" />`
                : `<line x1="160" y1="43" x2="98" y2="43" stroke="${color}" stroke-width="3.2" stroke-linecap="round" />
                   <polygon points="90,43 102,36 102,50" fill="${color}" />`
            }
            <text x="125" y="31" text-anchor="middle" font-size="11" font-weight="900" fill="${color}">${escapeHtml(card.arrowText)}</text>
            <text x="125" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="#64748B">${escapeHtml(card.arrowSub || "")}</text>

            <!-- Right Actor Box (對方 / 外) -->
            <rect x="166" y="16" width="76" height="54" rx="11"
              fill="${rightHighlight ? color : "#F1F5F9"}"
              fill-opacity="${rightHighlight ? "0.16" : "1"}"
              stroke="${rightHighlight ? color : "#94A3B8"}"
              stroke-width="${rightHighlight ? "2.4" : "1.5"}" />
            <text x="204" y="38" text-anchor="middle" font-size="13" font-weight="900" fill="${rightHighlight ? color : "#334155"}">${escapeHtml(card.rightActor || "相手（外）")}</text>
            <text x="204" y="56" text-anchor="middle" font-size="10.5" font-weight="700" fill="${rightHighlight ? color : "#64748B"}">${escapeHtml(card.rightRole || "")}</text>

            <text x="125" y="86" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">${escapeHtml(card.caption || "")}</text>
          </svg>
        `;
      }

      if (card.pattern === "point") {
        return `
          <svg viewBox="0 0 240 84" role="img" aria-label="${escapeHtml(card.title)}">
            <rect x="14" y="16" width="68" height="52" rx="10" fill="#F1F5F9" stroke="#94A3B8" stroke-width="1.6" />
            <text x="48" y="40" text-anchor="middle" font-size="13" font-weight="800" fill="#334155">${escapeHtml(card.fromLabel)}</text>
            <text x="48" y="56" text-anchor="middle" font-size="10" fill="#64748B">${escapeHtml(card.fromSub || "")}</text>

            <line x1="88" y1="42" x2="146" y2="42" stroke="${color}" stroke-width="3" stroke-linecap="round" />
            <polygon points="154,42 143,35 143,49" fill="${color}" />
            <text x="118" y="32" text-anchor="middle" font-size="11.5" font-weight="900" fill="${color}">${escapeHtml(card.arrowText)}</text>

            <circle cx="192" cy="42" r="26" fill="${color}" fill-opacity="0.14" stroke="${color}" stroke-width="2.2" />
            <circle cx="192" cy="42" r="6" fill="${color}" />
            <text x="192" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="${color}">${escapeHtml(card.toLabel)}</text>
          </svg>
        `;
      }

      if (card.pattern === "stage") {
        return `
          <svg viewBox="0 0 240 84" role="img" aria-label="${escapeHtml(card.title)}">
            <rect x="26" y="12" width="188" height="58" rx="12" fill="${color}" fill-opacity="0.1" stroke="${color}" stroke-width="2" stroke-dasharray="6 3" />
            <text x="120" y="34" text-anchor="middle" font-size="13" font-weight="900" fill="${color}">${escapeHtml(card.arrowText)}</text>
            <text x="120" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">${escapeHtml(card.toLabel)}</text>
            <text x="120" y="80" text-anchor="middle" font-size="10.5" fill="#64748B">${escapeHtml(card.fromLabel)}</text>
          </svg>
        `;
      }

      return `
        <svg viewBox="0 0 240 84" role="img" aria-label="${escapeHtml(card.title)}">
          <rect x="74" y="14" width="92" height="50" rx="10" fill="${color}" fill-opacity="0.12" stroke="${color}" stroke-width="1.8" />
          <text x="120" y="36" text-anchor="middle" font-size="12" font-weight="800" fill="${color}">${escapeHtml(card.toLabel)}</text>
          <text x="120" y="54" text-anchor="middle" font-size="10.5" fill="#475569">${escapeHtml(card.fromSub || "")}</text>

          <path d="M 18 42 Q 120 10 212 42" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" />
          <polygon points="222,45 209,36 212,50" fill="${color}" />
          <text x="120" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="${color}">${escapeHtml(card.arrowText)}</text>
        </svg>
      `;
    }

    const cardsHtml = arrowsData.cards
      .map((c) => {
        const plain = stripMarkers(c.jp);
        return `
          <div class="arrow-card">
            <div class="arrow-card-head">
              <span class="arrow-badge" style="background:${escapeHtml(c.color || "#248A53")}">${escapeHtml(c.badge)}</span>
              <span style="font-size:12px;font-weight:700;color:#475569;">${escapeHtml(c.title)}</span>
            </div>
            <div class="arrow-svg-box">${drawMiniSvg(c)}</div>
            <div class="arrow-ex-box">
              <div class="venn-ex-top">
                <div class="venn-ex-jp">${formatHighlight(c.jp)}</div>
              </div>
              ${c.kana ? `<div class="kana-text">${formatKana(plain, c.kana)}</div>` : ""}
              ${c.zh ? `<div class="zh-text" title="點擊顯示/隱藏翻譯">${escapeHtml(c.zh)}</div>` : ""}
            </div>
          </div>
        `;
      })
      .join("");

    return `
      <section class="visual-panel-card">
        <div class="visual-panel-title">🧭 ${escapeHtml(arrowsData.title)}</div>
        <p class="visual-panel-sub">${escapeHtml(arrowsData.subtitle || "")}</p>
        <div class="arrows-grid">${cardsHtml}</div>
      </section>
    `;
  }

  /**
   * 1B. 搭配詞膠囊列（Collocation Strip：名詞+動詞 / 副詞+形容詞）
   */
  function renderCollocations(colData) {
    if (!colData || !colData.items || !colData.items.length) return "";

    const chipsHtml = colData.items
      .map((it) => {
        const leftKind = escapeHtml(it.leftKind || "noun");
        const rightKind = escapeHtml(it.rightKind || "verb");
        const speakText = it.speak || `${it.left || ""}${it.right || ""}`;
        return `
          <div class="colloc-card">
            <div class="colloc-pill-row">
              <span class="colloc-pill">
                <span class="colloc-part colloc-${leftKind}">${escapeHtml(it.left)}</span>
                <span class="colloc-join">＋</span>
                <span class="colloc-part colloc-${rightKind}">${escapeHtml(it.right)}</span>
              </span>
              ${
                speakText
                  ? `<button class="speak-btn" type="button" title="點擊朗讀搭配詞" data-speak="${escapeHtml(
                      speakText
                    )}">🔊</button>`
                  : ""
              }
            </div>
            ${it.kana ? `<div class="colloc-kana">${escapeHtml(it.kana)}</div>` : ""}
            ${it.zh ? `<div class="colloc-zh zh-text" title="點擊顯示/隱藏翻譯">${escapeHtml(it.zh)}</div>` : ""}
          </div>
        `;
      })
      .join("");

    return `
      <section class="colloc-strip-box" aria-label="高頻搭配詞膠囊">
        <div class="colloc-strip-head">
          <span class="colloc-strip-label">💊 ${escapeHtml(colData.label || "高頻搭配詞膠囊（直接套用造句）")}</span>
          ${colData.hint ? `<span class="colloc-strip-hint">${escapeHtml(colData.hint)}</span>` : ""}
        </div>
        <div class="colloc-grid">${chipsHtml}</div>
      </section>
    `;
  }

  /**
   * 7. 自他動詞／高低音（アクセント）標記分頁
   */
  function getPitchBadgeMeta(pitch, moraCount) {
    if (pitch === 0) return { label: "平板型 [0]", cls: "pt-heiban", color: "#0E7C86" };
    if (pitch === 1) return { label: "頭高型 [1]", cls: "pt-atamadaka", color: "#C93B3B" };
    if (pitch === moraCount) return { label: `尾高型 [${pitch}]`, cls: "pt-odaka", color: "#D97724" };
    return { label: `中高型 [${pitch}]`, cls: "pt-nakadaka", color: "#7B3FA0" };
  }

  function drawPitchSvg(morae, pitch, particle, accentColor) {
    const list = Array.isArray(morae) ? morae : [];
    if (!list.length) return "";
    const color = accentColor || "#7B3FA0";
    const yHigh = 14;
    const yLow = 34;
    const yText = 54;

    const nodes = [];
    let curX = 14;
    list.forEach((m, idx) => {
      const w = m.length > 1 ? 34 : 25;
      const cx = curX + w / 2;
      let isHigh = false;
      if (pitch === 0) {
        isHigh = idx >= 1;
      } else if (pitch === 1) {
        isHigh = idx === 0;
      } else {
        isHigh = idx >= 1 && idx <= pitch - 1;
      }
      const isDrop = pitch > 0 && idx === pitch - 1;
      nodes.push({ text: m, cx, y: isHigh ? yHigh : yLow, isHigh, isDrop, isParticle: false });
      curX += w;
    });

    if (particle) {
      const w = 30;
      const cx = curX + w / 2;
      const pHigh = pitch === 0;
      nodes.push({ text: particle, cx, y: pHigh ? yHigh : yLow, isHigh: pHigh, isDrop: false, isParticle: true });
      curX += w;
    }

    const totalW = Math.max(curX + 12, 110);
    const segs = [];

    // Subtle baseline guide
    segs.push(`<line x1="8" y1="${yLow}" x2="${totalW - 8}" y2="${yLow}" stroke="#E2E8F0" stroke-width="1" stroke-dasharray="3 3" />`);
    segs.push(`<line x1="8" y1="${yHigh}" x2="${totalW - 8}" y2="${yHigh}" stroke="#E2E8F0" stroke-width="1" stroke-dasharray="3 3" />`);

    // Connector lines
    for (let i = 0; i < nodes.length - 1; i++) {
      const a = nodes[i];
      const b = nodes[i + 1];
      const dashed = b.isParticle ? 'stroke-dasharray="4 3"' : "";
      const strokeC = a.isDrop ? "#DC2626" : color;
      segs.push(
        `<line x1="${a.cx}" y1="${a.y}" x2="${b.cx}" y2="${b.y}" stroke="${strokeC}" stroke-width="2.6" stroke-linecap="round" ${dashed} />`
      );
    }

    // Nodes + mora labels
    nodes.forEach((n) => {
      if (n.isParticle) {
        segs.push(`<circle cx="${n.cx}" cy="${n.y}" r="4.5" fill="#FFFFFF" stroke="${color}" stroke-width="2" />`);
        segs.push(
          `<text x="${n.cx}" y="${yText}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#64748B">(${escapeHtml(
            n.text
          )})</text>`
        );
      } else if (n.isDrop) {
        segs.push(`<circle cx="${n.cx}" cy="${n.y}" r="5.5" fill="#DC2626" stroke="#FFFFFF" stroke-width="1.5" />`);
        segs.push(
          `<text x="${n.cx}" y="${yText}" text-anchor="middle" font-size="13.5" font-weight="900" fill="#B91C1C">${escapeHtml(
            n.text
          )}</text>`
        );
      } else {
        segs.push(`<circle cx="${n.cx}" cy="${n.y}" r="4.5" fill="${color}" />`);
        segs.push(
          `<text x="${n.cx}" y="${yText}" text-anchor="middle" font-size="13" font-weight="700" fill="#1E293B">${escapeHtml(
            n.text
          )}</text>`
        );
      }
    });

    return `<svg class="pitch-svg" viewBox="0 0 ${totalW} 64" width="${totalW}" height="64" role="img" aria-label="高低音走勢">${segs.join("")}</svg>`;
  }

  function renderAccentSideCard(side, roleBadge, roleCls, helpers) {
    const formatKana = helpers && helpers.formatKana ? helpers.formatKana : (_, k) => escapeHtml(k);
    const meta = getPitchBadgeMeta(side.pitch, (side.morae || []).length);
    const speakWord = side.speak || (side.morae ? side.morae.join("") : side.word);
    const plainEx = side.ex ? stripMarkers(side.ex) : "";

    return `
      <div class="accent-side ${roleCls}">
        <div class="accent-side-head">
          <div class="accent-word-group">
            ${roleBadge ? `<span class="accent-role-pill ${roleCls}">${escapeHtml(roleBadge)}</span>` : ""}
            <span class="accent-word">${escapeHtml(side.word)}</span>
            <button class="speak-btn" type="button" title="點擊朗讀單字" data-speak="${escapeHtml(speakWord)}">🔊</button>
          </div>
          <span class="pitch-type-pill ${meta.cls}">${escapeHtml(side.pitchType || meta.label)}</span>
        </div>
        <div class="pitch-svg-wrap">
          ${drawPitchSvg(side.morae, side.pitch, side.particle, meta.color)}
        </div>
        ${side.zh ? `<div class="accent-zh zh-text" title="點擊顯示/隱藏翻譯">${escapeHtml(side.zh)}</div>` : ""}
        ${
          side.ex
            ? `
          <div class="accent-ex-box">
            <div class="venn-ex-top">
              <div class="accent-ex-jp">${formatHighlight(side.ex)}</div>
              <button class="speak-btn" type="button" title="點擊朗讀例句" data-speak="${escapeHtml(plainEx)}">🔊</button>
            </div>
            ${side.exKana ? `<div class="kana-text">${formatKana(plainEx, side.exKana)}</div>` : ""}
            ${side.exZh ? `<div class="zh-text" title="點擊顯示/隱藏翻譯">${escapeHtml(side.exZh)}</div>` : ""}
          </div>
        `
            : ""
        }
        ${side.note ? `<div class="accent-note">💡 ${escapeHtml(side.note)}</div>` : ""}
      </div>
    `;
  }

  function renderAccent(accentData, helpers) {
    if (!accentData) return "";

    const legendHtml = `
      <div class="accent-legend">
        <span><strong>紅點 ●</strong>＝重音核（該拍唸完後音高驟降 ↘）</span>
        <span><strong>(助詞)</strong>＝接助詞後的音高走向</span>
      </div>
    `;

    let bodyHtml = "";

    if (accentData.pairs && accentData.pairs.length) {
      bodyHtml += `
        <div class="accent-pairs-list">
          ${accentData.pairs
            .map(
              (p) => `
            <div class="accent-pair-row">
              ${p.concept ? `<div class="accent-pair-concept">${escapeHtml(p.concept)}</div>` : ""}
              <div class="accent-pair-grid">
                ${renderAccentSideCard(p.vi, "自動詞 · が", "role-vi", helpers)}
                ${renderAccentSideCard(p.vt, "他動詞 · を", "role-vt", helpers)}
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    }

    if (accentData.items && accentData.items.length) {
      bodyHtml += `
        <div class="accent-items-grid">
          ${accentData.items
            .map((it) => renderAccentSideCard(it, it.badge || "", it.badgeCls || "role-neutral", helpers))
            .join("")}
        </div>
      `;
    }

    const tipHtml = accentData.tip
      ? `<div class="accent-tip-bar">🎯 <strong>聲調記憶訣竅：</strong>${escapeHtml(accentData.tip)}</div>`
      : "";

    return `
      <section class="visual-panel-card">
        <div class="visual-panel-title">🎵 ${escapeHtml(accentData.title)}</div>
        <p class="visual-panel-sub">${escapeHtml(accentData.subtitle || "")}</p>
        ${legendHtml}
        ${bodyHtml}
        ${tipHtml}
      </section>
    `;
  }

  /**
   * 9. 臨床參考與醫病溝通分頁（Clinical Reference & Vet Discussion Panel）
   */
  function renderClinicalPanel(c) {
    if (!c) return "";

    const ddxHtml = (c.ddx || [])
      .map((d) => `<span class="clinical-ddx-chip">${escapeHtml(d)}</span>`)
      .join("");

    const workupHtml = (c.workup || [])
      .map(
        (w) => `
        <tr>
          <td><strong>${escapeHtml(w.test)}</strong></td>
          <td>${escapeHtml(w.purpose)}</td>
        </tr>
      `
      )
      .join("");

    const treatmentHtml = (c.treatments || [])
      .map((t) => `<li><strong>${escapeHtml(t.phase)}：</strong>${escapeHtml(t.detail)}</li>`)
      .join("");

    const questionsHtml = (c.vetDiscussion || [])
      .map((q) => `<li>${escapeHtml(q)}</li>`)
      .join("");

    const contraHtml = (c.contraindications || [])
      .map((x) => `<li>${escapeHtml(x)}</li>`)
      .join("");

    const refsHtml = (c.references || []).map((r) => escapeHtml(r)).join(" ｜ ");

    return `
      <section class="visual-panel-card clinical-panel">
        <div class="clinical-header-box">
          <div class="clinical-title">🩺 ${escapeHtml(c.title || "臨床參考與醫病溝通指引")}</div>
          ${c.staging ? `<div class="clinical-staging"><strong>標準分期 / 量表：</strong>${escapeHtml(c.staging)}</div>` : ""}
          ${c.homeMetrics ? `<div class="clinical-staging" style="margin-top:4px;"><strong>建議帶給獸醫的居家量化數據：</strong>${escapeHtml(c.homeMetrics)}</div>` : ""}
        </div>

        <div class="clinical-grid">
          ${
            ddxHtml
              ? `<div class="clinical-box">
                  <div class="clinical-box-title">🔎 常見鑑別診斷（DDx）</div>
                  <div class="clinical-ddx-list">${ddxHtml}</div>
                </div>`
              : ""
          }
          ${
            treatmentHtml
              ? `<div class="clinical-box">
                  <div class="clinical-box-title">💊 常見臨床處置方向與照護取捨</div>
                  <ul class="clinical-list">${treatmentHtml}</ul>
                </div>`
              : ""
          }
        </div>

        ${
          workupHtml
            ? `<div class="clinical-box">
                <div class="clinical-box-title">🧪 常見建議檢查項目與目的（Diagnostic Workup）</div>
                <table class="clinical-workup-table">
                  <thead>
                    <tr><th style="width:32%;">檢查項目</th><th>臨床目的（為什麼要做）</th></tr>
                  </thead>
                  <tbody>${workupHtml}</tbody>
                </table>
              </div>`
            : ""
        }

        ${
          questionsHtml
            ? `<div class="clinical-box">
                <div class="clinical-box-title">💬 建議與獸醫討論的關鍵問題（Shared Decision-Making）</div>
                <ul class="clinical-list">${questionsHtml}</ul>
              </div>`
            : ""
        }

        ${
          contraHtml
            ? `<div class="clinical-contra-box">
                <div class="clinical-box-title">🚫 臨床禁忌與絕對禁止事項</div>
                <ul class="clinical-list">${contraHtml}</ul>
              </div>`
            : ""
        }

        <div class="clinical-ref-bar">
          ${refsHtml ? `<div><strong>📚 參考指引來源：</strong>${refsHtml}</div>` : ""}
          <div>⚠️ 本分頁供飼主看診溝通與臨床觀察參考，不提供居家自行用藥劑量，所有診斷與處方須由執業獸醫師評估決定。</div>
        </div>
      </section>
    `;
  }

  function renderTabPanel(tab, helpers) {
    if (!tab) return "";
    if (tab.type === "matrix") return renderMatrix(tab.data, helpers);
    if (tab.type === "timeline") return renderTimeline(tab.data, helpers);
    if (tab.type === "scale") return renderScale(tab.data, helpers);
    if (tab.type === "venn") return renderVenn(tab.data, helpers);
    if (tab.type === "arrows") return renderArrows(tab.data, helpers);
    if (tab.type === "accent") return renderAccent(tab.data, helpers);
    if (tab.type === "clinical") return renderClinicalPanel(tab.data);
    return "";
  }

  window.VisualComponents = {
    renderSlotBar,
    renderCollocations,
    renderMatrix,
    renderTimeline,
    renderScale,
    renderVenn,
    renderArrows,
    renderAccent,
    renderClinicalPanel,
    renderTabPanel
  };
})();
