// 【外掛層】全 25 張穴位定位極簡 SVG 示意圖資料（依 card.id 動態掛載，不動主資料）
window.TCM_ACUPOINT_MAPS = {
  // ================= A1 頭面頸肩 =================
  "A1-01": {
    template: "head_top",
    title: "百會穴定位示意圖",
    meridian: "督脈・諸陽之會",
    landmark: "兩耳尖直上連線與頭頂正中線交點",
    cun: "雙拇指按耳尖，中指頭頂合攏即得",
    technique: "中指指腹輕緩點揉 1–2 分鐘，或輕叩 30 下",
    caution: "高血壓急性期禁溫灸與重擊；嬰兒鹵門未閉禁按",
    points: [{ x: 130, y: 78, label: "百會穴", labelX: 162, labelY: 50, anchor: "start" }],
    imgPoints: [{ x: 200, y: 168, label: "百會穴", labelX: 292, labelY: 118, anchor: "start" }]
  },
  "A1-02": {
    template: "head_back",
    title: "風池穴定位示意圖",
    meridian: "足少陽膽經・祛風要穴",
    landmark: "枕骨下緣，後頸兩條大筋外側凹陷處（平耳垂）",
    cun: "雙拇指沿後頸往上推至顱骨下緣凹窩",
    technique: "雙手托後腦，拇指朝對側眼睛方向斜上頂揉",
    caution: "禁用筋膜槍直接震打後腦凹窩與頸椎上段",
    points: [
      { x: 108, y: 96, label: "左風池", labelX: 74, labelY: 112, anchor: "end" },
      { x: 152, y: 96, label: "右風池", labelX: 186, labelY: 112, anchor: "start" }
    ],
    imgPoints: [
      { x: 176, y: 160, label: "左風池", labelX: 112, labelY: 174, anchor: "end" },
      { x: 224, y: 160, label: "右風池", labelX: 288, labelY: 174, anchor: "start" }
    ]
  },
  "A1-03": {
    template: "face_front",
    title: "迎香穴定位示意圖",
    meridian: "手陽明大腸經・通鼻第一穴",
    landmark: "鼻翼外緣中點旁開 0.5 寸，法令紋凹陷處",
    cun: "微笑時鼻翼緊貼法令紋處",
    technique: "雙手掌搓熱後，食指點揉 30 圈＋上下搓鼻樑",
    caution: "流鼻血或鼻翼發炎破皮時暫停局部按壓",
    points: [
      { x: 115, y: 95, label: "迎香", labelX: 78, labelY: 100, anchor: "end" },
      { x: 145, y: 95, label: "迎香", labelX: 182, labelY: 100, anchor: "start" }
    ],
    imgPoints: [
      { x: 180, y: 162, label: "迎香", labelX: 116, labelY: 168, anchor: "end" },
      { x: 220, y: 162, label: "迎香", labelX: 284, labelY: 168, anchor: "start" }
    ]
  },
  "A1-04": {
    template: "face_front",
    title: "太陽穴定位示意圖",
    meridian: "經外奇穴・明目止偏痛",
    landmark: "眉梢與外眼角連線中點，向後約 1 橫指凹陷",
    cun: "約 1 寸（大拇指寬），咬牙時顳肌前凹窩",
    technique: "中指指腹極輕柔順逆時針各打圈揉 30 圈",
    caution: "太陽穴骨薄血管近，嚴禁重按敲打或用筋膜槍",
    points: [
      { x: 92, y: 66, label: "太陽", labelX: 58, labelY: 56, anchor: "end" },
      { x: 168, y: 66, label: "太陽", labelX: 202, labelY: 56, anchor: "start" }
    ],
    imgPoints: [
      { x: 144, y: 120, label: "太陽", labelX: 90, labelY: 102, anchor: "end" },
      { x: 256, y: 120, label: "太陽", labelX: 310, labelY: 102, anchor: "start" }
    ]
  },
  "A1-05": {
    template: "face_front",
    title: "印堂穴定位示意圖",
    meridian: "督脈／經外奇穴・定神通鼻",
    landmark: "額部正中，左右兩眉頭連線正中點",
    cun: "眉心正中，一指即中",
    technique: "中指由印堂往上輕推至髮際（開天門）30–50 下",
    caution: "勿用指甲揪痧刮破微血管留紫痕",
    points: [{ x: 130, y: 58, label: "印堂穴", labelX: 174, labelY: 42, anchor: "start" }],
    imgPoints: [{ x: 200, y: 108, label: "印堂穴", labelX: 274, labelY: 74, anchor: "start" }],
    measure: { x1: 130, y1: 52, x2: 130, y2: 28, tx: 136, ty: 38, text: "↑ 開天門上推" }
  },

  // ================= A2 胸腹軀幹 =================
  "A2-01": {
    template: "torso_front",
    title: "膻中穴定位示意圖",
    meridian: "任脈・八會之氣會",
    landmark: "胸部正中線上，兩乳頭連線正中點",
    cun: "第四肋間隙胸骨正中",
    technique: "掌根由上往下輕緩推擦 30–50 下，配合深吐氣",
    caution: "禁止猛搥胸口；突發壓榨性胸痛冒冷汗須立即 119",
    points: [{ x: 130, y: 48, label: "膻中穴", labelX: 82, labelY: 36, anchor: "end" }],
    imgPoints: [{ x: 200, y: 118, label: "膻中穴", labelX: 110, labelY: 94, anchor: "end" }],
    measure: { x1: 130, y1: 54, x2: 130, y2: 72, tx: 136, ty: 68, text: "↓ 由上往下推" }
  },
  "A2-02": {
    template: "torso_front",
    title: "中脘穴定位示意圖",
    meridian: "任脈・胃募穴／腑會",
    landmark: "肚臍直上 4 寸（胸骨下端劍突與肚臍中點）",
    cun: "劍突至肚臍折半取正中",
    technique: "掌心疊放順時針溫和摩腹 3–5 分鐘（可溫敷）",
    caution: "飯後 30 分鐘內勿重壓；孕婦避免腹部重按溫灸",
    points: [{ x: 130, y: 82, label: "中脘穴", labelX: 80, labelY: 82, anchor: "end" }],
    imgPoints: [{ x: 200, y: 178, label: "中脘穴", labelX: 112, labelY: 178, anchor: "end" }],
    measure: { x1: 118, y1: 82, x2: 118, y2: 100, tx: 112, ty: 95, anchor: "end", text: "臍上 4 寸" }
  },
  "A2-03": {
    template: "torso_front",
    title: "關元穴定位示意圖",
    meridian: "任脈・下丹田培元要穴",
    landmark: "下腹正中線上，肚臍直下 3 寸處",
    cun: "四橫指（一夫法）：食指貼臍下，小指下緣即是",
    technique: "搓熱掌心順時針溫摩 3 分鐘，或暖暖包隔衣熱敷",
    caution: "孕婦嚴禁按壓與艾灸！陰虛火旺者勿過度溫灸",
    points: [{ x: 130, y: 126, label: "關元穴", labelX: 82, labelY: 128, anchor: "end" }],
    imgPoints: [{ x: 200, y: 260, label: "關元穴", labelX: 112, labelY: 262, anchor: "end" }],
    measure: { x1: 142, y1: 102, x2: 142, y2: 126, tx: 148, ty: 118, text: "臍下 3 寸(四指)" }
  },
  "A2-04": {
    template: "torso_front",
    title: "氣海穴定位示意圖",
    meridian: "任脈・生氣之海",
    landmark: "下腹正中線上，肚臍直下 1.5 寸處",
    cun: "食指＋中指併攏兩橫指（肚臍與關元正中）",
    technique: "掌心搓熱疊放順時針輕摩＋腹式深呼吸 3–5 分鐘",
    caution: "孕婦嚴禁按壓與艾灸；飽食後 30 分鐘內勿深壓",
    points: [{ x: 130, y: 114, label: "氣海穴", labelX: 82, labelY: 116, anchor: "end" }],
    imgPoints: [{ x: 200, y: 240, label: "氣海穴", labelX: 112, labelY: 242, anchor: "end" }],
    measure: { x1: 142, y1: 101, x2: 142, y2: 114, tx: 148, ty: 113, text: "臍下 1.5 寸(兩指)" }
  },
  "A2-05": {
    template: "torso_front",
    title: "天樞穴定位示意圖",
    meridian: "足陽明胃經・大腸募穴",
    landmark: "肚臍左右兩側各旁開 2 寸處（雙側對稱）",
    cun: "食中無名三橫指寬（2 寸）",
    technique: "仰躺屈膝，便祕順時針揉按 3 分鐘；腹瀉改溫敷",
    caution: "孕婦嚴禁按壓腹部；急性劇烈腹痛或血便須就醫",
    points: [
      { x: 108, y: 100, label: "左天樞", labelX: 74, labelY: 102, anchor: "end" },
      { x: 152, y: 100, label: "右天樞", labelX: 184, labelY: 120, anchor: "start" }
    ],
    imgPoints: [
      { x: 168, y: 221, label: "左天樞", labelX: 104, labelY: 224, anchor: "end" },
      { x: 232, y: 221, label: "右天樞", labelX: 296, labelY: 224, anchor: "start" }
    ],
    measure: { x1: 108, y1: 110, x2: 130, y2: 110, tx: 119, ty: 122, anchor: "middle", text: "旁開 2 寸" }
  },

  // ================= A3 上肢手部 =================
  "A3-01": {
    template: "hand_back",
    title: "合谷穴定位示意圖",
    meridian: "手陽明大腸經原穴・面口合谷收",
    landmark: "手背虎口第一、二掌骨間，偏食指掌骨中點靠拇指側（橈側）",
    cun: "拇指朝「食指掌骨側邊」往內斜壓，酸脹感最強",
    technique: "對側拇指深按骨側點揉 2–3 分鐘（非捏虎口軟肉）",
    caution: "孕婦絕對禁止按壓合谷穴！",
    points: [{ x: 101, y: 94, label: "合谷穴", labelX: 60, labelY: 104, anchor: "end" }],
    imgPoints: [{ x: 166, y: 168, label: "合谷穴", labelX: 100, labelY: 186, anchor: "end" }],
    measure: { x1: 88, y1: 96, x2: 106, y2: 92, tx: 54, ty: 120, anchor: "start", text: "→ 朝食指骨側壓" }
  },
  "A3-02": {
    template: "forearm_inner",
    title: "內關穴定位示意圖",
    meridian: "手厥陰心包經絡穴・心胸胃總管",
    landmark: "前臂掌側腕橫紋正中直上 2 寸，兩條明顯肌腱之間",
    cun: "食中無名三橫指（2 寸）量自腕橫紋",
    technique: "握拳微屈腕浮出兩筋，拇指深緩點揉 2–3 分鐘",
    caution: "腕隧道症候群者輕柔施作；心臟急症胸痛須立即就醫",
    points: [{ x: 129, y: 114, label: "內關穴", labelX: 170, labelY: 116, anchor: "start" }],
    imgPoints: [{ x: 198, y: 224, label: "內關穴", labelX: 274, labelY: 226, anchor: "start" }],
    measure: { x1: 114, y1: 86, x2: 114, y2: 114, tx: 108, ty: 104, anchor: "end", text: "腕上 2 寸(三指)" }
  },
  "A3-03": {
    template: "forearm_inner",
    title: "神門穴定位示意圖",
    meridian: "手少陰心經原穴・安神第一穴",
    landmark: "掌心向上，腕橫紋小指側端肌腱內側凹陷處",
    cun: "順小指往下摸到腕橫紋硬筋內側凹窩",
    technique: "睡前 15 分鐘慢節奏極輕柔按揉 2–3 分鐘配深呼吸",
    caution: "切忌用力按痛反而刺激清醒；力道宜輕、慢、柔",
    points: [{ x: 150, y: 86, label: "神門穴", labelX: 182, labelY: 86, anchor: "start" }],
    imgPoints: [{ x: 224, y: 188, label: "神門穴", labelX: 288, labelY: 186, anchor: "start" }]
  },
  "A3-04": {
    template: "arm_outer",
    title: "曲池穴定位示意圖",
    meridian: "手陽明大腸經合穴・清熱瀉火",
    landmark: "屈肘 90 度，肘彎橫紋外側盡頭骨邊凹陷處",
    cun: "手臂彎起肘紋外側端一按即酸脹處",
    technique: "拇指垂直有力點揉 2–3 分鐘（實熱體質免艾灸）",
    caution: "陽虛怕冷者勿過度清瀉；孕婦避免強刺激",
    points: [{ x: 74, y: 104, label: "曲池穴", labelX: 106, labelY: 134, anchor: "start" }],
    imgPoints: [{ x: 126, y: 206, label: "曲池穴", labelX: 190, labelY: 174, anchor: "start" }]
  },
  "A3-05": {
    template: "arm_outer",
    title: "列缺穴定位示意圖",
    meridian: "手太陰肺經絡穴・頭項尋列缺",
    landmark: "腕橫紋上方 1.5 寸，拇指側橈骨莖突上方骨縫凹陷",
    cun: "雙手虎口自然交叉，食指尖落於骨縫處即中",
    technique: "指尖輕緩掐揉骨縫 2 分鐘，治落枕可配慢轉脖子",
    caution: "媽媽手急性紅腫發炎期暫停重壓，勿用指甲掐破皮",
    points: [{ x: 150, y: 92, label: "列缺穴", labelX: 146, labelY: 58, anchor: "middle" }],
    imgPoints: [{ x: 232, y: 214, label: "列缺穴", labelX: 226, labelY: 156, anchor: "middle" }],
    measure: { x1: 150, y1: 122, x2: 168, y2: 122, tx: 159, ty: 136, anchor: "middle", text: "腕上 1.5 寸" }
  },
  "A3-06": {
    template: "forearm_inner",
    title: "勞宮穴定位示意圖",
    meridian: "手厥陰心包經滎穴・清心解躁",
    landmark: "手掌正中，半握拳時中指指尖點到之凹陷處",
    cun: "握拳中指點掌心，一秒定位",
    technique: "拇指點揉 1–2 分鐘，或雙掌搓熱輕罩眼眶／搓湧泉",
    caution: "搓熱捂眼時掌心微拱罩眼眶即可，絕勿壓迫眼球",
    points: [{ x: 129, y: 66, label: "勞宮穴", labelX: 174, labelY: 64, anchor: "start" }],
    imgPoints: [{ x: 198, y: 138, label: "勞宮穴", labelX: 282, labelY: 134, anchor: "start" }]
  },

  // ================= A4 下肢足部 =================
  "A4-01": {
    template: "leg_outer",
    title: "足三里定位示意圖",
    meridian: "足陽明胃經合穴・長壽第一穴",
    landmark: "屈膝外膝眼直下 3 寸，脛骨前緣外開一橫指",
    cun: "四橫指（一夫法 3 寸）＋ 旁開一指寬",
    technique: "拇指深按點揉 3–5 分鐘至酸麻脹；氣陽虛宜溫敷",
    caution: "飯後 30 分鐘內勿重壓；勿敲打至皮膚瘀青",
    points: [{ x: 126, y: 74, label: "足三里", labelX: 164, labelY: 74, anchor: "start" }],
    imgPoints: [{ x: 196, y: 116, label: "足三里", labelX: 276, labelY: 116, anchor: "start" }],
    measure: { x1: 150, y1: 48, x2: 150, y2: 74, tx: 156, ty: 63, text: "下 3 寸(四指)" }
  },
  "A4-02": {
    template: "leg_inner",
    title: "三陰交定位示意圖",
    meridian: "足太陰脾經・肝脾腎三陰交會",
    landmark: "小腿內側，內踝尖直上 3 寸，脛骨內側後緣",
    cun: "四橫指（一夫法 3 寸）量自內踝最高點",
    technique: "晚間或睡前貼緊脛骨後緣輕緩點揉 3 分鐘",
    caution: "孕婦絕對禁止按壓與艾灸三陰交！經量過大期暫停",
    points: [{ x: 122, y: 98, label: "三陰交", labelX: 82, labelY: 102, anchor: "end" }],
    imgPoints: [{ x: 206, y: 198, label: "三陰交", labelX: 278, labelY: 198, anchor: "start" }],
    measure: { x1: 138, y1: 98, x2: 138, y2: 124, tx: 144, ty: 114, text: "上 3 寸(四指)" }
  },
  "A4-03": {
    template: "foot_top",
    title: "太衝穴定位示意圖",
    meridian: "足厥陰肝經原穴・消氣第一穴",
    landmark: "足背第一、二跖骨結合部前方的明顯凹陷處",
    cun: "沿大腳趾與二腳趾縫往上推至骨頭卡住的凹窩",
    technique: "拇指由太衝往腳趾縫方向順推 30–50 下洩肝火",
    caution: "痛風急性發作紅腫或孕期避免強刺激足背",
    points: [{ x: 123, y: 94, label: "太衝穴", labelX: 74, labelY: 96, anchor: "end" }],
    imgPoints: [{ x: 184, y: 116, label: "太衝穴", labelX: 104, labelY: 116, anchor: "end" }],
    measure: { x1: 123, y1: 86, x2: 121, y2: 64, tx: 146, ty: 78, text: "↑ 往趾縫順推" }
  },
  "A4-04": {
    template: "leg_inner",
    title: "陰陵泉定位示意圖",
    meridian: "足太陰脾經合穴・祛濕第一穴",
    landmark: "小腿內側沿脛骨內緣上推，膝下骨頭轉彎凹陷處",
    cun: "拇指沿脛骨內邊往上滑，卡住滑不動的凹窩",
    technique: "拇指抵凹窩點揉 3–5 分鐘，順向下刮至三陰交",
    caution: "心腎性水腫伴喘或單腳突發紅腫劇痛須立即就醫",
    points: [{ x: 122, y: 58, label: "陰陵泉", labelX: 82, labelY: 58, anchor: "end" }],
    imgPoints: [{ x: 198, y: 102, label: "陰陵泉", labelX: 276, labelY: 102, anchor: "start" }]
  },
  "A4-05": {
    template: "foot_sole",
    title: "湧泉穴定位示意圖",
    meridian: "足少陰腎經井穴・引火歸元",
    landmark: "捲起腳趾時，足底前 1/3 人字紋正中凹陷處",
    cun: "五趾向下彎，前掌肉墊後方最明顯凹窩",
    technique: "睡前 40°C 溫泡腳擦乾後，用勞宮掌心搓熱 50 下",
    caution: "糖尿病足嚴防燙傷（水溫 ≤ 40°C）；孕婦忌重壓",
    points: [{ x: 128, y: 60, label: "湧泉穴", labelX: 84, labelY: 76, anchor: "end" }],
    imgPoints: [{ x: 196, y: 116, label: "湧泉穴", labelX: 284, labelY: 116, anchor: "start" }]
  },
  "A4-06": {
    template: "leg_outer",
    title: "豐隆穴定位示意圖",
    meridian: "足陽明胃經絡穴・化痰第一穴",
    landmark: "外膝眼與外踝尖連線正中點，脛骨外開兩橫指（約 1.5 寸）",
    cun: "小腿外側中段正中（約外踝上 8 寸），肌肉最豐滿處",
    technique: "指關節或掌根深沉點揉 3–5 分鐘，配溫陳皮水",
    caution: "靜脈曲張嚴重團塊處避開，勿敲打至紅腫瘀青",
    points: [{ x: 118, y: 92, label: "豐隆穴", labelX: 164, labelY: 96, anchor: "start" }],
    imgPoints: [{ x: 206, y: 162, label: "豐隆穴", labelX: 282, labelY: 164, anchor: "start" }],
    measure: { x1: 146, y1: 48, x2: 140, y2: 124, tx: 158, ty: 114, text: "膝踝正中點" }
  },
  "A4-07": {
    template: "leg_inner",
    title: "血海穴定位示意圖",
    meridian: "足太陰脾經・活血養血之海",
    landmark: "屈膝髕骨內上緣直上 2 寸，大腿內側股四頭肌隆起處",
    cun: "對側掌心罩膝蓋骨，五指上張大拇指尖落處即中",
    technique: "雙拇指順時針溫揉 3 分鐘，或空心掌輕拍 30 下",
    caution: "孕婦、經血量過大或服抗凝血藥者勿強力活血按壓",
    points: [{ x: 122, y: 26, label: "血海穴", labelX: 80, labelY: 26, anchor: "end" }],
    imgPoints: [{ x: 198, y: 42, label: "血海穴", labelX: 276, labelY: 42, anchor: "start" }],
    measure: { x1: 136, y1: 26, x2: 136, y2: 42, tx: 144, ty: 36, text: "膝上 2 寸" }
  },

  // ================= A5 速效奇穴 =================
  "A5-01": {
    template: "head_back",
    title: "安眠穴定位示意圖",
    meridian: "頭頸經外奇穴・助眠特效",
    landmark: "耳垂後骨頭突起（乳突）下緣與風池連線中點",
    cun: "耳後乳突後下方邊緣凹陷，介於耳後與風池之間",
    technique: "睡前放慢節奏，指腹極輕緩打圈輕揉兩側 2–3 分鐘",
    caution: "力道忌太痛刺激清醒；耳後淋巴發炎腫痛時暫停",
    points: [
      { x: 94, y: 94, label: "安眠", labelX: 68, labelY: 112, anchor: "end" },
      { x: 166, y: 94, label: "安眠", labelX: 192, labelY: 112, anchor: "start" }
    ],
    imgPoints: [
      { x: 160, y: 152, label: "安眠穴", labelX: 100, labelY: 156, anchor: "end" },
      { x: 240, y: 152, label: "安眠穴", labelX: 300, labelY: 156, anchor: "start" }
    ]
  },
  "A5-02": {
    template: "hand_back",
    title: "落枕穴定位示意圖",
    meridian: "手背經外奇穴・遠端解落枕",
    landmark: "手背第二、三掌骨（食指與中指骨）間，掌指關節後 0.5 寸",
    cun: "食指與中指指根骨頭後方一指內凹陷（對側勞宮）",
    technique: "深按患側手背出酸脹感，同時極緩慢小幅左右轉頭",
    caution: "伴手臂電擊麻木無力須立即就醫；勿硬扳發炎脖子",
    points: [{ x: 119, y: 80, label: "落枕穴", labelX: 170, labelY: 82, anchor: "start" }],
    imgPoints: [{ x: 186, y: 148, label: "落枕穴", labelX: 274, labelY: 150, anchor: "start" }]
  },
  "A1-06": {
    template: "shoulder_back",
    title: "肩井穴定位示意圖",
    meridian: "足少陽膽經・肩頸解緊要穴",
    landmark: "大椎（後頸最凸骨）與肩峰（肩外側骨端）連線正中點",
    cun: "對側手搭肩最高處，一捏最厚最痠的上斜方肌中點",
    technique: "五指溫和拿捏揉提 2–3 分鐘（熱敷後效果更佳）",
    caution: "孕婦絕對禁止按壓肩井！切忌手肘重壓防頭暈",
    points: [
      { x: 93, y: 72, label: "左肩井", labelX: 66, labelY: 42, anchor: "end" },
      { x: 167, y: 72, label: "右肩井", labelX: 194, labelY: 42, anchor: "start" }
    ],
    imgPoints: [
      { x: 136, y: 232, label: "左肩井", labelX: 84, labelY: 204, anchor: "end" },
      { x: 264, y: 232, label: "右肩井", labelX: 316, labelY: 204, anchor: "start" }
    ]
  },
  "A5-03": {
    template: "hand_back",
    title: "腰痛點定位示意圖（一手兩穴）",
    meridian: "手背經外奇穴・遠端解閃腰",
    landmark: "手背二三掌骨間＆四五掌骨間，腕橫紋與指根中點凹陷",
    cun: "順食中指縫與無名小指縫往手腕推至骨交會凹窩",
    technique: "拇指深按兩點至強烈酸脹，同時極緩慢小幅活動腰部",
    caution: "伴坐骨神經放射麻痛或腳掌無力須立即就醫",
    points: [
      { x: 120, y: 98, label: "腰痛點(內)", labelX: 70, labelY: 112, anchor: "end" },
      { x: 146, y: 98, label: "腰痛點(外)", labelX: 186, labelY: 112, anchor: "start" }
    ],
    imgPoints: [
      { x: 190, y: 178, label: "腰痛點(內)", labelX: 116, labelY: 196, anchor: "end" },
      { x: 224, y: 180, label: "腰痛點(外)", labelX: 294, labelY: 196, anchor: "start" }
    ]
  },
  "A5-04": {
    template: "ear_pinna",
    title: "耳神門定位示意圖",
    meridian: "耳穴全息系統・鎮靜止痛第一點",
    landmark: "外耳廓上方「三角窩」內，偏向後上方 1/3 處",
    cun: "食指放進耳朵上方小三角凹槽，拇指置耳背對捏",
    technique: "睡前放慢節奏輕柔對捏揉按 1–2 分鐘至耳朵微熱",
    caution: "指甲修平整勿刮破耳皮防軟骨膜炎；孕婦勿久貼耳豆",
    points: [{ x: 132, y: 54, label: "耳神門", labelX: 176, labelY: 34, anchor: "start" }],
    imgPoints: [{ x: 196, y: 92, label: "耳神門", labelX: 286, labelY: 72, anchor: "start" }]
  }
};
