// 【外掛層】六大 SVG 視覺化元件外掛資料（依 card.id 動態掛載，不動主資料）
window.TCM_VISUALS = {
  // 1. 氣虛質：虛證四大體質鑑別矩陣 + 調理積木條
  "T2-01": {
    slots: {
      label: "氣虛調理 SOP 積木條",
      hint: "先補脾肺・微汗不爆汗",
      blocks: [
        { text: "舌淡有齒痕", role: "辨識", kind: "core" },
        { text: "停冰飲生冷", role: "止損", kind: "accent" },
        { text: "黃耆＋山藥紅棗", role: "食養", kind: "aux" },
        { text: "足三里＋關元", role: "溫揉", kind: "core" }
      ]
    },
    tabs: [
      {
        id: "matrix",
        icon: "📊",
        label: "虛證四體質鑑別",
        badge: "對照矩陣",
        type: "matrix",
        data: {
          title: "最容易搞混：氣虛 vs 陽虛 vs 陰虛 vs 痰濕 速查對照矩陣",
          subtitle: "同樣都覺得「好累、沒精神」，但背後的寒熱與水濕截然不同，補錯方向反而越補越難受！",
          headers: ["體質", "關鍵體感", "舌象特徵", "調理重點", "避雷提醒"],
          rows: [
            {
              group: "氣虛質",
              groupType: "g1",
              ending: "易累・講話氣短・動輒自汗",
              rule: "補脾益肺・少量緩補",
              after: "[[黃耆山藥]]＋[[足三里・關元]]",
              zh: "忌暴汗劇烈運動與空腹狂喝冰美式"
            },
            {
              group: "陽虛質",
              groupType: "g2",
              ending: "極怕冷・手腳冰・吃涼腹瀉",
              rule: "溫補脾腎・護腰腹足",
              after: "[[生薑桂圓]]＋[[溫敷關元・湧泉]]",
              zh: "忌生菜沙拉、冰飲與寒性瓜果"
            },
            {
              group: "陰虛質",
              groupType: "g3",
              ending: "手心熱・口乾眼澀・盜汗失眠",
              rule: "滋陰潤燥・戒熬夜",
              after: "[[銀耳百合]]＋[[三陰交・神門]]",
              zh: "忌薑母鴨、麻辣鍋與過度艾灸"
            },
            {
              group: "痰濕質",
              groupType: "ex",
              isException: true,
              ending: "頭重嗜睡・腹部鬆軟・便黏",
              rule: "先健脾化濕・暫不滋補",
              after: "[[陳皮炒薏仁]]＋[[陰陵泉・足三里]]",
              zh: "紅旗誤區：濕氣未除先吃大補湯會「閉門留寇」！"
            }
          ],
          exceptionNote: "很多人把「痰濕的沉重嗜睡」誤當成「氣虛乏力」去喝十全大補湯，結果越補越油膩疲累；請先看舌苔是否厚膩！"
        }
      }
    ]
  },

  // 2. 陽虛質：體質與食材寒熱光譜尺
  "T2-02": {
    tabs: [
      {
        id: "scale",
        icon: "🎚",
        label: "食材寒熱光譜尺",
        badge: "光譜尺",
        type: "scale",
        data: {
          title: "中醫五性寒熱光譜尺：陽虛與陰虛怎麼挑選日常食材？",
          subtitle: "食物本身就是最溫和的日常中藥！陽虛者宜往右側（平～溫）靠攏，陰虛／濕熱者宜往左側（涼～平）調整。",
          leftLabel: "寒涼（清熱滋陰）",
          midLabel: "平性（九大體質皆宜）",
          rightLabel: "溫熱（驅寒補陽）",
          steps: [
            {
              shortLabel: "大寒・寒性",
              levelTag: "清實熱",
              color: "#0284C7",
              jp: "[[苦瓜、西瓜、螃蟹、生魚片、青草茶]]",
              zh: "清熱瀉火之力強，但極易損傷脾陽；陽虛與經期女性盡量避開。",
              scene: "僅適合濕熱質或盛夏實熱時少量食用"
            },
            {
              shortLabel: "涼性",
              levelTag: "潤燥清補",
              color: "#0D9488",
              jp: "[[綠豆、冬瓜、蓮藕、白蘿蔔、水梨、菊花、薏仁]]",
              zh: "清淡潤燥不傷胃，適合陰虛火旺、濕熱與熬夜口乾族群。",
              scene: "陰虛質、濕熱質日常首選"
            },
            {
              shortLabel: "平性",
              levelTag: "百搭守成",
              color: "#2F6F4E",
              jp: "[[山藥、小米、蓮子、茯苓、黑木耳、黑芝麻、銀耳]]",
              zh: "不寒不燥、健脾益氣，幾乎所有體質（含兼夾體質）都能安心常吃。",
              scene: "平和質、氣虛質、上熱下寒皆適用"
            },
            {
              shortLabel: "溫性",
              levelTag: "溫陽散寒",
              color: "#D97706",
              jp: "[[生薑、紅棗、桂圓、核桃、陳皮、南瓜、雞肉、玫瑰花]]",
              zh: "溫中暖胃、推動氣血，改善手腳冰涼與脾胃虛寒。",
              scene: "陽虛質、氣虛質、血瘀質首選"
            },
            {
              shortLabel: "大熱・燥熱",
              levelTag: "強溫補",
              color: "#B91C1C",
              jp: "[[肉桂、羊肉爐、薑母鴨、麻辣鍋、胡椒、烈酒]]",
              zh: "火力極強，吃過頭容易上火嘴破流鼻血；陰虛、濕熱與上熱下寒慎用！",
              scene: "僅適合嚴重陽虛畏寒於寒冬少量溫補"
            }
          ]
        }
      }
    ]
  },

  // 3. 陰虛質：共用寒熱光譜尺 + 滋陰 SOP
  "T2-03": {
    slots: {
      label: "陰虛降虛火 SOP 積木條",
      hint: "加水不滅火・早睡最滋陰",
      blocks: [
        { text: "紅舌少苔手心熱", role: "辨識", kind: "core" },
        { text: "戒熬夜辣炸", role: "止損", kind: "accent" },
        { text: "銀耳＋百合麥冬", role: "滋陰", kind: "aux" },
        { text: "三陰交＋神門", role: "安神", kind: "core" }
      ]
    }
  },

  // 4. 痰濕質 vs 濕熱質：韋恩圖
  "T3-01": {
    slots: {
      label: "痰濕除濕 SOP 積木條",
      hint: "先化濕・再健脾・不亂補",
      blocks: [
        { text: "胖舌齒痕白膩苔", role: "辨識", kind: "core" },
        { text: "斷冰飲手搖糖", role: "關水龍頭", kind: "accent" },
        { text: "陳皮＋炒薏仁茯苓", role: "化濕", kind: "aux" },
        { text: "陰陵泉＋足三里", role: "排水", kind: "core" }
      ]
    },
    tabs: [
      {
        id: "venn",
        icon: "⚖️",
        label: "痰濕 vs 濕熱鑑別",
        badge: "韋恩圖",
        type: "venn",
        data: {
          title: "交集韋恩圖：同樣濕氣重，「痰濕質」與「濕熱質」怎麼區分？",
          subtitle: "兩者都會覺得身體沉重、大便黏馬桶，差別在於「有沒有化熱」——看舌苔顏色一眼分曉！",
          left: {
            symbol: "🌧️",
            label: "痰濕質",
            sub: "偏寒濕・代謝慢",
            zoneTitle: "白膩苔・宜溫化健脾",
            items: [
              {
                jp: "[[舌苔白厚膩]]＋口淡黏膩＋四肢沉重怕冷嗜睡",
                zh: "宜用炒薏仁、陳皮、生薑、茯苓「溫化水濕」，並搭配快走微汗。"
              }
            ]
          },
          overlap: {
            label: "共同核心",
            sub: "體內水濕停滯",
            zoneTitle: "兩者共通必做原則",
            items: [
              {
                jp: "[[大便黏馬桶、頭重嗜睡]]＋必戒[[冰飲、甜食、油炸]]",
                zh: "共同王牌穴位：[[陰陵泉]]（除濕）＋規律有氧微出汗。",
                tip: "不戒糖戒冰，吃再多紅豆薏仁水也除不完！"
              }
            ]
          },
          right: {
            symbol: "🌋",
            label: "濕熱質",
            sub: "濕鬱化熱・悶燙",
            zoneTitle: "黃膩苔・宜清熱利濕",
            items: [
              {
                jp: "[[舌紅苔黃膩]]＋滿臉油光長紅腫痘＋口苦口臭小便黃",
                zh: "宜用綠豆、冬瓜、赤小豆、荷葉清利濕熱，搭配太衝＋曲池。",
                bad: "誤當寒濕狂喝薑茶或溫補，隔天立刻爆痘口苦！"
              }
            ]
          }
        }
      }
    ]
  },

  // 5. 上熱下寒：陽虛 vs 陰虛 vs 上熱下寒 交集韋恩圖
  "T4-02": {
    slots: {
      label: "上熱下寒「引火歸元」SOP",
      hint: "疏通中焦・頭涼腳暖",
      blocks: [
        { text: "嘴破長痘＋腳冰冷", role: "辨識", kind: "core" },
        { text: "禁冰火同食", role: "止損", kind: "accent" },
        { text: "推腹中脘＋足三里", role: "通中焦", kind: "aux" },
        { text: "溫水泡腳搓湧泉", role: "引火下行", kind: "core" }
      ]
    },
    tabs: [
      {
        id: "venn",
        icon: "⚖️",
        label: "陽虛 vs 陰虛 vs 上熱下寒",
        badge: "韋恩圖",
        type: "venn",
        data: {
          title: "交集韋恩圖：為什麼我又怕冷又長痘？一次看懂「上熱下寒」",
          subtitle: "許多人看中醫最困惑的體質：上半身像陰虛火旺、下半身像陽虛怕冷，關鍵卡在「中焦脾胃不通」！",
          left: {
            symbol: "❄️",
            label: "單純陽虛",
            sub: "全身偏寒",
            zoneTitle: "單向溫補即見效",
            items: [
              {
                jp: "[[全身怕冷、口不渴、不易上火]]＋舌淡白水滑",
                zh: "喝薑茶、吃溫熱飲食後會覺得非常舒服，不會嘴破長痘。"
              }
            ]
          },
          overlap: {
            label: "上熱下寒",
            sub: "中焦堵・水火不濟",
            zoneTitle: "現代人最常見交集痛點",
            items: [
              {
                jp: "[[上焦嘴破爆痘咽乾]] ＋ [[下焦腳冰腰寒易腹瀉]]",
                zh: "一吃補就上火、一喝涼茶就胃痛！必須先[[通中焦（中脘／足三里）]]＋[[泡腳搓湧泉]]引火歸元。",
                tip: "把中焦打通、雙腳暖起來，上焦虛火就會自動消退！"
              }
            ]
          },
          right: {
            symbol: "🔥",
            label: "單純陰虛",
            sub: "全身燥熱缺水",
            zoneTitle: "單向滋陰潤燥即見效",
            items: [
              {
                jp: "[[手心腳心皆發熱、盜汗口乾]]＋紅舌少苔",
                zh: "不特別怕冷，喝銀耳百合湯與早睡滋陰後症狀明顯緩解。",
                bad: "把上熱下寒誤當單純陰虛狂灌冰涼茶，會讓下焦更冰、虛火反彈更兇！"
              }
            ]
          }
        }
      }
    ]
  },

  // 6. 肝鬱脾虛：五行木克土病理箭頭圖
  "T4-03": {
    tabs: [
      {
        id: "arrows",
        icon: "🧭",
        label: "肝鬱犯脾傳導路徑",
        badge: "箭頭圖",
        type: "arrows",
        data: {
          title: "五行視角箭頭圖：壓力如何一步步把腸胃搞垮（木克脾土）？",
          subtitle: "看懂中醫「肝鬱 → 犯脾 → 生濕」的連鎖反應，就知道為什麼壓力型胃脹腹瀉必須「疏肝＋健脾」同步處理！",
          cards: [
            {
              pattern: "actor-right",
              badge: "第一步・起點",
              title: "壓力情緒引發肝氣鬱結",
              color: "#A84232",
              subjectSide: "left",
              leftActor: "長期壓力",
              leftRole: "焦慮・熬夜",
              rightActor: "肝氣鬱結",
              rightRole: "氣機打結",
              arrowText: "氣機不暢",
              arrowSub: "疏泄失常",
              caption: "胸悶愛嘆氣・肩頸緊繃",
              jp: "疏通對策：按壓[[太衝穴]]＋[[膻中穴]]，先把打結的肝氣鬆開",
              zh: "搭配玫瑰陳皮茶與深吐氣，避免肝氣進一步橫逆。"
            },
            {
              pattern: "actor-right",
              badge: "第二步・木克土",
              title: "肝氣橫逆直接敲打脾胃",
              color: "#B4711E",
              subjectSide: "right",
              leftActor: "鬱結肝氣",
              leftRole: "五行屬木",
              rightActor: "脾胃運化",
              rightRole: "五行屬土",
              arrowText: "橫逆犯脾",
              arrowSub: "木克脾土",
              caption: "一緊張就胃脹痛・跑廁所",
              jp: "保護對策：按壓[[內關穴]]（止胃痙攣）＋[[足三里]]（強脾土）",
              zh: "吃飯時放下手機慢嚼，讓副交感神經接手消化。"
            },
            {
              pattern: "actor-right",
              badge: "第三步・演變",
              title: "脾虛日久衍生痰濕與失眠",
              color: "#1E565E",
              subjectSide: "right",
              leftActor: "脾虛不運",
              leftRole: "氣血生化弱",
              rightActor: "濕重＋心神不寧",
              rightRole: "累卻睡不著",
              arrowText: "水濕停滯",
              arrowSub: "氣血不足",
              caption: "舌邊紅＋齒痕並見",
              jp: "治本對策：[[山藥小米健脾]]＋睡前[[神門／三陰交]]養血安神",
              zh: "把脾胃底氣養回來，焦慮與疲倦的惡性循環才會真正斷開。"
            }
          ]
        }
      }
    ]
  },

  // 7. 風池穴：日常頭痛分部位選穴矩陣
  "A1-02": {
    tabs: [
      {
        id: "matrix",
        icon: "📊",
        label: "頭痛分區選穴矩陣",
        badge: "對照矩陣",
        type: "matrix",
        data: {
          title: "頭痛按哪裡最有效？依疼痛部位快速對應經絡與穴位",
          subtitle: "中醫「循經取穴」：不同位置的頭痛對應不同經絡，找對主穴舒緩速度差一倍！",
          headers: ["頭痛位置", "對應經絡", "常見誘因", "首選穴位組合", "居家輔助"],
          rows: [
            {
              group: "後腦・後頸",
              groupType: "g1",
              ending: "足太陽膀胱經／膽經",
              rule: "吹風受寒・低頭久坐",
              after: "[[風池]] ＋ [[合谷]]",
              zh: "後頸熱敷 10 分鐘效果極佳"
            },
            {
              group: "兩側偏頭痛",
              groupType: "g2",
              ending: "足少陽膽經／肝經",
              rule: "壓力熬夜・情緒緊繃",
              after: "[[風池]] ＋ [[太衝]]",
              zh: "搭配深呼吸與閉眼遠離強光"
            },
            {
              group: "前額・眉稜",
              groupType: "g3",
              ending: "足陽明胃經／大腸經",
              rule: "用眼過度・鼻塞脾濕",
              after: "[[合谷]] ＋ [[迎香／足三里]]",
              zh: "同時輕揉兩眉之間的印堂穴"
            },
            {
              group: "頭頂巔頂痛",
              groupType: "ex",
              isException: true,
              ending: "足厥陰肝經／督脈",
              rule: "氣血虛或肝陽上亢",
              after: "[[百會（輕揉）]] ＋ [[太衝]]",
              zh: "注意：突發劇烈雷擊樣頭痛伴嘔吐視力模糊須立即急診！"
            }
          ],
          exceptionNote: "任何「人生最劇烈突發頭痛」、伴隨發燒頸部僵硬、單側肢體無力或口齒不清，皆屬急診紅旗，切勿僅靠按穴拖延！"
        }
      }
    ]
  },

  // 8. 內關穴 vs 神門穴：韋恩圖
  "A3-02": {
    tabs: [
      {
        id: "venn",
        icon: "⚖️",
        label: "內關 vs 神門怎麼選",
        badge: "韋恩圖",
        type: "venn",
        data: {
          title: "交集韋恩圖：同樣在手腕、都能助眠，「內關穴」與「神門穴」差在哪？",
          subtitle: "兩穴距離很近，但一個走心包經（偏胸胃理氣）、一個走心經（偏清心安神），選對更對症！",
          left: {
            symbol: "🫁",
            label: "內關穴",
            sub: "腕上三橫指・兩筋間",
            zoneTitle: "偏「心胸胃」理氣止吐",
            items: [
              {
                jp: "[[暈車反胃、胃脹打嗝、壓力胸悶心悸]]",
                zh: "吃太飽睡不著、緊張胃痙攣或搭車想吐時，優先按內關！"
              }
            ]
          },
          overlap: {
            label: "共同功效",
            sub: "寧心安神・緩解焦慮",
            zoneTitle: "睡前合用效果加乘",
            items: [
              {
                jp: "[[壓力型失眠、焦慮心跳快、考前／會前緊張]]",
                zh: "睡前輪流慢揉兩穴各 2 分鐘＋腹式呼吸，是最方便的無藥安神組。",
                tip: "口訣：胃悶暈車找內關，心煩多夢找神門！"
              }
            ]
          },
          right: {
            symbol: "🌙",
            label: "神門穴",
            sub: "腕橫紋小指側凹窩",
            zoneTitle: "偏「心神」清火助眠",
            items: [
              {
                jp: "[[思慮過度、心火旺嘴破、淺眠多夢易醒、更年期心煩]]",
                zh: "腦袋停不下來、陰虛煩熱睡不著時，優先輕揉神門配三陰交。"
              }
            ]
          }
        }
      }
    ]
  },

  // 9. 足三里：居家取穴按壓 SOP 積木條
  "A4-01": {
    slots: {
      label: "居家安全取穴按壓 4 步驟",
      hint: "酸麻脹為度・不求猛痛",
      blocks: [
        { text: "屈膝找外膝眼", role: "基準點", kind: "core" },
        { text: "直下四橫指", role: "同身寸 3 寸", kind: "aux" },
        { text: "脛骨外開一指", role: "定點", kind: "core" },
        { text: "點揉 3–5 分鐘", role: "得氣感", kind: "accent" }
      ]
    }
  }
};
