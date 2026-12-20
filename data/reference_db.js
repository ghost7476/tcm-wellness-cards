// 基礎速查互動資料庫：30 秒體質自測題庫 ＋ 十二時辰子午流注養生表
window.TCM_SELF_CHECK = {
  questions: [
    { id: "q1", text: "容易疲倦乏力、說話聲音偏小、稍微活動就出虛汗", weights: { "T2-01": 3 } },
    { id: "q2", text: "手腳常年冰涼、特別怕冷怕吹風、吃一點涼食就腹瀉", weights: { "T2-02": 3, "T4-02": 1 } },
    { id: "q3", text: "常覺得口乾眼澀、手心腳心發熱、熬夜後容易嘴破盜汗", weights: { "T2-03": 3, "T4-02": 1 } },
    { id: "q4", text: "身體沉重午後嗜睡、腹部鬆軟、舌胖有齒痕、大便黏馬桶", weights: { "T3-01": 3 } },
    { id: "q5", text: "滿臉出油易長紅腫痘、口苦口氣重、小便偏黃、舌苔黃膩", weights: { "T3-02": 3 } },
    { id: "q6", text: "膚色暗沉易有黑眼圈、身上莫名瘀青、或女性經血夾暗紅血塊", weights: { "T3-03": 3 } },
    { id: "q7", text: "常覺得胸悶愛嘆氣、喉嚨像卡異物、壓力大就失眠或乳房脹痛", weights: { "T3-04": 3, "T4-03": 1 } },
    { id: "q8", text: "換季或早上起床連打噴嚏流清涕、或皮膚反覆乾癢過敏", weights: { "T4-01": 3 } },
    { id: "q9", text: "上半身常嘴破長痘咽乾，但下半身手腳冰涼（吃補上火、喝涼腹瀉）", weights: { "T4-02": 3 } },
    { id: "q10", text: "一緊張、開會或生氣就立刻胃脹氣、腹痛想跑廁所", weights: { "T4-03": 3, "T3-04": 1 } },
    { id: "q11", text: "冬天或冷氣房容易腰膝冷痛，熱敷小腹或腰部會覺得特別舒服", weights: { "T2-02": 2 } },
    { id: "q12", text: "吃飽飯特別容易犯睏，常覺得四肢沒力氣、動不動就感冒", weights: { "T2-01": 2, "T3-01": 1 } },
    { id: "q13", text: "面色淡白或萎黃、蹲下站起易頭暈眼花、嘴唇指甲偏淡且易多夢", weights: { "T2-04": 3 } },
    { id: "q14", text: "熬夜過勞後又極度疲累沒電、又口乾咽燥心煩淺眠（吃燥補就嘴破）", weights: { "T4-04": 3, "T2-01": 1, "T2-03": 1 } },
    { id: "q15", text: "吃不多卻容易早晨眼皮浮腫、傍晚小腿腫脹、舌邊齒痕極深且大便軟爛", weights: { "T4-05": 3, "T3-01": 1 } }
  ],
  profiles: {
    "T1-01": {
      id: "T1-01",
      name: "平和質（陰陽調和）",
      href: "index.html#T1/T1-01",
      summary: "你勾選的偏頗症狀極少，目前氣血與陰陽偏向平衡！日常維持順時作息、七分飽與微汗運動即可，不需盲目大補。",
      acupoints: [{ label: "👆 足三里", href: "acupoints.html#A4/A4-01" }]
    },
    "T2-01": {
      id: "T2-01",
      name: "氣虛質（肺脾氣弱）",
      href: "index.html#T2/T2-01",
      summary: "元氣偏低易累自汗，建議從「黃耆山藥紅棗」溫和緩補脾肺，搭配快走八段錦（微汗不爆汗）。",
      acupoints: [
        { label: "👆 足三里", href: "acupoints.html#A4/A4-01" },
        { label: "👆 關元穴", href: "acupoints.html#A2/A2-03" }
      ]
    },
    "T2-02": {
      id: "T2-02",
      name: "陽虛質（畏寒怕冷）",
      href: "index.html#T2/T2-02",
      summary: "體內火力偏弱，重點在「斷冰飲、護腰腹腳踝、晨飲生薑茶」，並多在上午曬後背與溫水泡腳。",
      acupoints: [
        { label: "👆 關元穴", href: "acupoints.html#A2/A2-03" },
        { label: "👆 足三里", href: "acupoints.html#A4/A4-01" }
      ]
    },
    "T2-03": {
      id: "T2-03",
      name: "陰虛質（津液虧少）",
      href: "index.html#T2/T2-03",
      summary: "屬於「水少而非火大」，首要戒熬夜與辛辣燒烤，改以銀耳、百合、麥冬滋陰潤燥。",
      acupoints: [
        { label: "👆 三陰交", href: "acupoints.html#A4/A4-02" },
        { label: "👆 神門穴", href: "acupoints.html#A3/A3-03" }
      ]
    },
    "T2-04": {
      id: "T2-04",
      name: "血虛質（營血虧虛）",
      href: "index.html#T2/T2-04",
      summary: "營血濡養不足，重點在「健脾生血＋23:00 前熟睡養肝血」，日常多吃紅棗、黑芝麻、菠菜與優質蛋白。",
      acupoints: [
        { label: "👆 血海穴", href: "acupoints.html#A4/A4-07" },
        { label: "👆 三陰交", href: "acupoints.html#A4/A4-02" }
      ]
    },
    "T3-01": {
      id: "T3-01",
      name: "痰濕質（水濕停聚）",
      href: "index.html#T3/T3-01",
      summary: "先健脾化濕、暫不盲目滋補！戒除冰品與含糖手搖，常飲陳皮炒薏仁茯苓水並規律有氧微出汗。",
      acupoints: [
        { label: "👆 陰陵泉", href: "acupoints.html#A4/A4-04" },
        { label: "👆 足三里", href: "acupoints.html#A4/A4-01" }
      ]
    },
    "T3-02": {
      id: "T3-02",
      name: "濕熱質（濕鬱化熱）",
      href: "index.html#T3/T3-02",
      summary: "清熱利濕為主，忌酒、麻辣油炸與熬夜，多吃綠豆、冬瓜、赤小豆並保持二便通暢。",
      acupoints: [
        { label: "👆 陰陵泉", href: "acupoints.html#A4/A4-04" },
        { label: "👆 太衝穴", href: "acupoints.html#A4/A4-03" }
      ]
    },
    "T3-03": {
      id: "T3-03",
      name: "血瘀質（血行不暢）",
      href: "index.html#T3/T3-03",
      summary: "活血行氣防久坐受寒！日常可吃黑木耳、山楂玫瑰茶，規律快走促進微循環（孕婦避開活血穴）。",
      acupoints: [
        { label: "👆 合谷穴", href: "acupoints.html#A3/A3-01" },
        { label: "👆 太衝穴", href: "acupoints.html#A4/A4-03" }
      ]
    },
    "T3-04": {
      id: "T3-04",
      name: "氣鬱質（肝氣鬱結）",
      href: "index.html#T3/T3-04",
      summary: "疏肝理氣是關鍵！多泡玫瑰陳皮茶、做擴胸伸展與戶外活動，常推膻中穴與太衝穴鬆開鬱氣。",
      acupoints: [
        { label: "👆 膻中穴", href: "acupoints.html#A2/A2-01" },
        { label: "👆 太衝穴", href: "acupoints.html#A4/A4-03" }
      ]
    },
    "T4-01": {
      id: "T4-01",
      name: "特稟質（過敏體質）",
      href: "index.html#T4/T4-01",
      summary: "控濕防塵蟎＋戒冰飲，平時緩解期吃山藥紅棗健脾固表，晨起搓熱雙手揉迎香穴預防噴嚏。",
      acupoints: [
        { label: "👆 迎香穴", href: "acupoints.html#A1/A1-03" },
        { label: "👆 風池穴", href: "acupoints.html#A1/A1-02" }
      ]
    },
    "T4-02": {
      id: "T4-02",
      name: "上熱下寒（兼夾體質）",
      href: "index.html#T4/T4-02",
      summary: "中焦不通導致「上火下冰」，切忌猛喝涼茶或大補！優先推腹中脘＋每晚溫水泡腳搓湧泉引火歸元。",
      acupoints: [
        { label: "👆 中脘穴", href: "acupoints.html#A2/A2-02" },
        { label: "👆 足三里", href: "acupoints.html#A4/A4-01" }
      ]
    },
    "T4-03": {
      id: "T4-03",
      name: "肝鬱脾虛（壓力腸胃）",
      href: "index.html#T4/T4-03",
      summary: "木克脾土型腸胃敏感！必須疏肝與健脾並行，吃飯放下手機慢嚼，緊張胃痛時先按內關與太衝。",
      acupoints: [
        { label: "👆 內關穴", href: "acupoints.html#A3/A3-02" },
        { label: "👆 太衝穴", href: "acupoints.html#A4/A4-03" }
      ]
    },
    "T4-04": {
      id: "T4-04",
      name: "氣陰兩虛（過勞耗津）",
      href: "index.html#T4/T4-04",
      summary: "沒電又缺水、忌燥補！適合西洋參＋麥門冬＋山藥銀耳「益氣生津清補」，搭配午休與溫和散步。",
      acupoints: [
        { label: "👆 足三里", href: "acupoints.html#A4/A4-01" },
        { label: "👆 三陰交", href: "acupoints.html#A4/A4-02" }
      ]
    },
    "T4-05": {
      id: "T4-05",
      name: "脾虛濕盛（幫浦無力水腫）",
      href: "index.html#T4/T4-05",
      summary: "治水先健脾土！多喝溫熱四神湯與陳皮炒薏仁水，嚴格戒冰飲與生菜沙拉，配合微汗有氧。",
      acupoints: [
        { label: "👆 足三里", href: "acupoints.html#A4/A4-01" },
        { label: "👆 陰陵泉", href: "acupoints.html#A4/A4-04" }
      ]
    }
  }
};

window.MERIDIAN_CLOCK = [
  {
    branch: "子時",
    hours: "23:00–01:00",
    startHour: 23,
    endHour: 1,
    organ: "足少陽膽經",
    icon: "🌙",
    doTip: "務必進入熟睡！子時是一陽初生、膽氣生發的黃金修復時段。",
    dontTip: "忌熬夜滑手機、吃高油宵夜（最傷膽氣與隔天專注力）。",
    acupoint: { label: "👆 風池穴（膽經）", href: "acupoints.html#A1/A1-02" }
  },
  {
    branch: "丑時",
    hours: "01:00–03:00",
    startHour: 1,
    endHour: 3,
    organ: "足厥陰肝經",
    icon: "💤",
    doTip: "深度熟睡養肝血！「人臥則血歸於肝」，此時熟睡能修補陰血與視力。",
    dontTip: "忌熬夜喝酒或生氣，易導致隔天口苦、眼乾與陰虛火旺。",
    acupoint: { label: "👆 太衝穴（肝經）", href: "acupoints.html#A4/A4-03" }
  },
  {
    branch: "寅時",
    hours: "03:00–05:00",
    startHour: 3,
    endHour: 5,
    organ: "手太陰肺經",
    icon: "🌬️",
    doTip: "肺氣重新分配全身氣血；保持室內溫暖通風，持續安穩睡眠。",
    dontTip: "忌踢被受涼，氣喘或特稟過敏者此時最易受冷空氣刺激早醒。",
    acupoint: { label: "🌿 特稟質防護", href: "index.html#T4/T4-01" }
  },
  {
    branch: "卯時",
    hours: "05:00–07:00",
    startHour: 5,
    endHour: 7,
    organ: "手陽明大腸經",
    icon: "🌅",
    doTip: "起床喝一杯 250ml 溫開水，順應大腸蠕動排空宿便。",
    dontTip: "忌起床馬上喝冰水或憋便，晨起過敏者先搓熱迎香穴再下床。",
    acupoint: { label: "👆 合谷穴（大腸經）", href: "acupoints.html#A3/A3-01" }
  },
  {
    branch: "辰時",
    hours: "07:00–09:00",
    startHour: 7,
    endHour: 9,
    organ: "足陽明胃經",
    icon: "🥣",
    doTip: "務必吃溫熱營養的早餐！此時胃經氣血最旺，消化吸收力最強。",
    dontTip: "忌空腹喝冰咖啡／冰奶茶，或不吃早餐傷胃氣。",
    acupoint: { label: "👆 足三里（胃經）", href: "acupoints.html#A4/A4-01" }
  },
  {
    branch: "巳時",
    hours: "09:00–11:00",
    startHour: 9,
    endHour: 11,
    organ: "足太陰脾經",
    icon: "☀️",
    doTip: "脾運化水穀精微、大腦效率最高；陽虛者適合此時曬背 15 分鐘。",
    dontTip: "忌久坐不動猛吃甜食零食，易生痰濕午後犯睏。",
    acupoint: { label: "👆 陰陵泉（脾經）", href: "acupoints.html#A4/A4-04" }
  },
  {
    branch: "午時",
    hours: "11:00–13:00",
    startHour: 11,
    endHour: 13,
    organ: "手少陰心經",
    icon: "❤️",
    doTip: "午餐七八分飽後小憩 15–20 分鐘（子午覺），養心安神下午更有勁。",
    dontTip: "忌暴飲暴食或剛吃飽立刻劇烈運動、重壓胃部。",
    acupoint: { label: "👆 神門穴（心經）", href: "acupoints.html#A3/A3-03" }
  },
  {
    branch: "未時",
    hours: "13:00–15:00",
    startHour: 13,
    endHour: 15,
    organ: "手太陽小腸經",
    icon: "🍵",
    doTip: "小腸分清泌濁吸收營養；適度補充溫開水或花草茶，起身伸展肩頸。",
    dontTip: "忌午餐拖到兩點後才吃，或下午連灌冰含糖飲料。",
    acupoint: { label: "👆 百會穴（提神）", href: "acupoints.html#A1/A1-01" }
  },
  {
    branch: "申時",
    hours: "15:00–17:00",
    startHour: 15,
    endHour: 17,
    organ: "足太陽膀胱經",
    icon: "💧",
    doTip: "氣血上輸頭腦、記憶與體力佳；多喝溫水促進代謝排濕，適合有氧運動。",
    dontTip: "忌憋尿或都不喝水，易使膀胱濕熱滯留。",
    acupoint: { label: "🌿 痰濕質運動", href: "index.html#T3/T3-01" }
  },
  {
    branch: "酉時",
    hours: "17:00–19:00",
    startHour: 17,
    endHour: 19,
    organ: "足少陰腎經",
    icon: "🌇",
    doTip: "腎藏精黃金時段；晚餐宜清淡溫熱少鹹，下班放鬆舒緩一天緊繃。",
    dontTip: "忌吃過鹹重口味大餐或過度操勞透支腎氣。",
    acupoint: { label: "👆 三陰交（養腎陰）", href: "acupoints.html#A4/A4-02" }
  },
  {
    branch: "戌時",
    hours: "19:00–21:00",
    startHour: 19,
    endHour: 21,
    organ: "手厥陰心包經",
    icon: "🏮",
    doTip: "心包護心、保持心情愉悅！飯後散步、泡溫水腳、輕推膻中與內關。",
    dontTip: "忌劇烈爭吵生氣或做過度高強度爆汗運動影響入睡。",
    acupoint: { label: "👆 內關穴（心包經）", href: "acupoints.html#A3/A3-02" }
  },
  {
    branch: "亥時",
    hours: "21:00–23:00",
    startHour: 21,
    endHour: 23,
    organ: "手少陽三焦經",
    icon: "🌌",
    doTip: "三焦通百脈！調暗燈光遠離藍光，輕揉神門、三陰交準備 23:00 前入眠。",
    dontTip: "忌追劇滑手機亢奮大腦，或再吃宵夜讓腸胃加班。",
    acupoint: { label: "👆 關元穴（暖腹）", href: "acupoints.html#A2/A2-03" }
  }
];
