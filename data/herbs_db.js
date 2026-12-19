// 台灣健保核可常見科學中藥速查資料庫（24 複方 ＋ 16 單方 ＝ 40 項）
// 依衛福部中醫藥司核可之常見濃縮製劑整理，僅供民眾看懂藥袋與衛教參考，不可取代醫師處方。
window.TCM_HERBS_DB = [
  // =========================================================================
  // 一、健保常見複方濃縮製劑（24 方）
  // =========================================================================

  // --- 🤧 感冒呼吸 ---
  {
    id: "F-01",
    kind: "formula",
    category: "resp",
    categoryLabel: "🤧 感冒呼吸",
    nhiType: "健保複方",
    name: "葛根湯",
    alias: "《傷寒論》名方",
    property: "辛溫解表・生津舒筋",
    plainEffect: "感冒初期「怕冷、無汗、後頸僵硬緊繃」與落枕肩頸痠緊最常開立的經典方！",
    composition: "葛根、麻黃、桂枝、白芍、生薑、大棗、炙甘草",
    targets: ["風寒感冒初期（怕冷、無汗、微發熱）", "後頸僵硬緊繃、落枕、肩背痠痛", "初期過敏性鼻炎伴畏寒流清涕"],
    caution: "內含麻黃：高血壓、心臟病、甲狀腺亢進、攝護腺肥大或易心悸失眠者須由醫師謹慎評估；若已流大汗或喉嚨劇痛發炎（風熱）多不適用。",
    relatedLinks: [
      { label: "👆 風池穴", href: "acupoints.html#A1/A1-02" },
      { label: "👆 落枕穴", href: "acupoints.html#A5/A5-02" }
    ]
  },
  {
    id: "F-02",
    kind: "formula",
    category: "resp",
    categoryLabel: "🤧 感冒呼吸",
    nhiType: "健保複方",
    name: "銀翹散",
    alias: "《溫病條辨》名方",
    property: "辛涼透表・清熱解毒",
    plainEffect: "「喉嚨痛、口乾微發燒、黃痰」等風熱型感冒初期最常見的退火解表方。",
    composition: "金銀花、連翹、桔梗、薄荷、淡竹葉、荊芥穗、淡豆豉、牛蒡子、蘆根、生甘草",
    targets: ["感冒初期喉嚨腫痛、咽乾口渴", "發熱較重、微怕風、咳黃痰或流黃稠涕", "扁桃腺微發炎、病毒性上呼吸道感染初期"],
    caution: "藥性偏涼，若屬「怕冷無汗、流清鼻水」的風寒感冒誤服容易拖延病程；脾胃虛寒易腹瀉者飯後溫服。",
    relatedLinks: [
      { label: "👆 合谷穴", href: "acupoints.html#A3/A3-01" },
      { label: "👆 列缺穴", href: "acupoints.html#A3/A3-05" }
    ]
  },
  {
    id: "F-03",
    kind: "formula",
    category: "resp",
    categoryLabel: "🤧 感冒呼吸",
    nhiType: "健保複方",
    name: "小青龍湯",
    alias: "寒飲喘咳專方",
    property: "解表散寒・溫肺化飲",
    plainEffect: "專治「吹冷氣／換季狂打噴嚏、流透明清鼻水像水龍頭、白稀痰咳嗽」的寒性過敏與氣管方。",
    composition: "麻黃、桂枝、乾薑、細辛、半夏、五味子、白芍、炙甘草",
    targets: ["過敏性鼻炎狂打噴嚏、流大量清鼻水", "受寒咳嗽、痰色白稀多泡沫、夜間咳重", "冷空氣誘發之氣管敏感喘鳴"],
    caution: "含麻黃與溫燥藥材：陰虛乾咳無痰、口乾舌燥、高血壓或心律不整者慎用，不宜長期自行服用。",
    relatedLinks: [
      { label: "🌿 特稟質", href: "index.html#T4/T4-01" },
      { label: "👆 迎香穴", href: "acupoints.html#A1/A1-03" }
    ]
  },
  {
    id: "F-04",
    kind: "formula",
    category: "resp",
    categoryLabel: "🤧 感冒呼吸",
    nhiType: "健保複方",
    name: "辛夷清肺湯",
    alias: "鼻竇炎熱症常用方",
    property: "清肺熱・通鼻竅",
    plainEffect: "針對「鼻塞嚴重、流黃濃鼻涕、鼻腔燥熱感」的鼻竇炎或偏熱型鼻過敏方。",
    composition: "辛夷、黃芩、梔子、麥門冬、百合、石膏、知母、枇杷葉、升麻、甘草",
    targets: ["鼻竇炎、鼻涕黃稠難擤、眉心悶脹", "偏熱型鼻過敏（鼻乾、鼻塞、口乾）", "嗅覺暫時減退伴鼻腔發炎"],
    caution: "整體藥性偏寒涼清熱，若為晨起受涼流清鼻水（偏寒）者長期服用易傷胃氣或腹瀉。",
    relatedLinks: [
      { label: "👆 迎香穴", href: "acupoints.html#A1/A1-03" },
      { label: "👆 印堂穴", href: "acupoints.html#A1/A1-05" }
    ]
  },
  {
    id: "F-05",
    kind: "formula",
    category: "resp",
    categoryLabel: "🤧 感冒呼吸",
    nhiType: "健保複方",
    name: "玉屏風散",
    alias: "中醫天然防護牆",
    property: "益氣固表・止虛汗",
    plainEffect: "專為「一吹風就感冒、換季鼻過敏、動不動出虛汗」打造的平時打底免疫強化方！",
    composition: "黃耆、白朮、防風（僅三味藥，精簡有力）",
    targets: ["氣虛容易反覆感冒、免疫力偏低", "特稟質鼻過敏「緩解期」體質打底", "白天沒動也容易出虛汗（自汗）"],
    caution: "屬於「平時保養固表方」，若正在發燒、重感冒急性發炎期通常須先暫停，以免「閉門留寇」把邪氣關在體內。",
    relatedLinks: [
      { label: "🌿 氣虛質", href: "index.html#T2/T2-01" },
      { label: "🌿 特稟質", href: "index.html#T4/T4-01" }
    ]
  },
  {
    id: "F-06",
    kind: "formula",
    category: "resp",
    categoryLabel: "🤧 感冒呼吸",
    nhiType: "健保複方",
    name: "麥門冬湯",
    alias: "潤肺止乾咳名方",
    property: "滋陰潤肺・益胃生津",
    plainEffect: "專治「感冒後期喉嚨乾癢、一直乾咳沒什麼痰、講話沙啞」的滋潤護喉方。",
    composition: "麥門冬、半夏、人參、炙甘草、粳米、大棗",
    targets: ["秋燥或感冒收尾期乾咳少痰、喉癢難耐", "老師／客服用嗓過度導致聲音沙啞口乾", "陰虛胃燥引起的咽乾微逆"],
    caution: "痰多濕重、咳白稀痰像淹水（寒飲）者不適用滋潤方，以免越吃痰越黏。",
    relatedLinks: [
      { label: "🗓️ 秋養肺", href: "index.html#T5/T5-04" },
      { label: "🌿 陰虛質", href: "index.html#T2/T2-03" }
    ]
  },

  // --- 🥣 腸胃消化 ---
  {
    id: "F-07",
    kind: "formula",
    category: "gut",
    categoryLabel: "🥣 腸胃消化",
    nhiType: "健保複方",
    name: "半夏瀉心湯",
    alias: "胃食道逆流與中焦名方",
    property: "寒熱平調・消痞散結",
    plainEffect: "現代人胃鏡常開的第一名！專治「胃脹堵住、打嗝反酸、胃食道逆流、上熱下寒腸胃不適」。",
    composition: "半夏、黃芩、黃連、乾薑、人參、炙甘草、大棗",
    targets: ["胃脹氣、心窩處堵悶不適（痞滿）", "胃食道逆流、打嗝反酸、輕微噁心", "腸鳴腹瀉與口腔潰瘍反覆（上熱下寒）"],
    caution: "方中寒熱並用（黃連黃芩配乾薑）以疏通中焦，服藥期間務必戒咖啡、甜食、辛辣與宵夜，否則效果打折。",
    relatedLinks: [
      { label: "🌿 上熱下寒", href: "index.html#T4/T4-02" },
      { label: "👆 中脘穴", href: "acupoints.html#A2/A2-02" }
    ]
  },
  {
    id: "F-08",
    kind: "formula",
    category: "gut",
    categoryLabel: "🥣 腸胃消化",
    nhiType: "健保複方",
    name: "平胃散",
    alias: "燥濕運脾基礎方",
    property: "燥濕運脾・行氣和胃",
    plainEffect: "吃太油太撐或濕氣重導致「胃口差、胃脹打嗝、口中黏膩、舌苔白厚」的腸胃除濕方。",
    composition: "蒼朮、厚朴、陳皮、炙甘草（常配生薑、大棗）",
    targets: ["脾胃濕滯引起的腹脹、噯氣、沒胃口", "飯後沉重犯睏、舌苔白厚膩", "吃太飽或外食油膩後的消化不良"],
    caution: "藥性偏溫燥化濕，陰虛口乾舌紅少苔或孕婦須由醫師調整配伍，不宜久服。",
    relatedLinks: [
      { label: "🌿 痰濕質", href: "index.html#T3/T3-01" },
      { label: "👆 足三里", href: "acupoints.html#A4/A4-01" }
    ]
  },
  {
    id: "F-09",
    kind: "formula",
    category: "gut",
    categoryLabel: "🥣 腸胃消化",
    nhiType: "健保複方",
    name: "香砂六君子湯",
    alias: "健脾理氣養胃大補方",
    property: "益氣健脾・行氣化痰",
    plainEffect: "比四君子湯多了理氣化濕！專治「脾胃虛弱、吃一點就脹、容易拉軟便、沒元氣」。",
    composition: "人參、白朮、茯苓、炙甘草、陳皮、半夏、木香、砂仁",
    targets: ["脾虛濕盛、長期胃脹氣與消化力弱", "飯後想睡、大便軟爛不成形", "氣虛乏力伴隨胃口不佳"],
    caution: "偏溫補理氣，若屬實熱便祕、口苦嘴破或急性胃發炎期須由醫師辨證加減。",
    relatedLinks: [
      { label: "🌿 脾虛濕盛", href: "index.html#T4/T4-05" },
      { label: "👆 足三里", href: "acupoints.html#A4/A4-01" }
    ]
  },
  {
    id: "F-10",
    kind: "formula",
    category: "gut",
    categoryLabel: "🥣 腸胃消化",
    nhiType: "健保複方",
    name: "藿香正氣散",
    alias: "夏日冷氣病與腸胃型感冒方",
    property: "解表化濕・理氣和中",
    plainEffect: "夏天吹冷氣中「陰暑」或水土不服導致「頭重噁心、上吐下瀉、胃脹畏寒」的國民常備方！",
    composition: "藿香、紫蘇、白芷、大腹皮、茯苓、白朮、陳皮、半夏、厚朴、桔梗、甘草",
    targets: ["夏季吹冷氣吃冰引發的「陰暑」（頭暈噁心無汗）", "輕度腸胃型感冒、水土不服、腹脹腹瀉", "梅雨季濕重沒胃口、身體沉重"],
    caution: "適合「外感風寒＋內傷濕滯」，若為高燒脫水、細菌性血便或熱中暑（體溫飆高無汗）須立即就醫。",
    relatedLinks: [
      { label: "🗓️ 夏養心", href: "index.html#T5/T5-02" },
      { label: "👆 內關穴", href: "acupoints.html#A3/A3-02" }
    ]
  },
  {
    id: "F-11",
    kind: "formula",
    category: "gut",
    categoryLabel: "🥣 腸胃消化",
    nhiType: "健保複方",
    name: "參苓白朮散",
    alias: "健脾止瀉養身名方",
    property: "益氣健脾・滲濕止瀉",
    plainEffect: "溫和平補版本的健脾除濕方（內含四神湯核心結構），專治「長期軟便腹瀉、四肢乏力、吸收不良」。",
    composition: "人參、茯苓、白朮、山藥、蓮子、白扁豆、薏苡仁、砂仁、桔梗、炙甘草",
    targets: ["脾虛濕盛、長期大便稀軟或慢性腹瀉", "吃不多卻易水腫、四肢無力疲倦", "腸胃敏弱、病後或兒童脾虛調養"],
    caution: "藥性溫和平緩，唯感冒發燒急性期建議暫停補益方；便祕燥結者不適用。",
    relatedLinks: [
      { label: "🌿 脾虛濕盛", href: "index.html#T4/T4-05" },
      { label: "🗓️ 長夏健脾", href: "index.html#T5/T5-03" }
    ]
  },

  // --- 💆 疏肝壓力 ---
  {
    id: "F-12",
    kind: "formula",
    category: "mood",
    categoryLabel: "💆 疏肝壓力",
    nhiType: "健保複方",
    name: "加味逍遙散",
    alias: "丹梔逍遙散（台灣健保最常開方劑之一）",
    property: "疏肝解鬱・健脾養血・清輕微虛熱",
    plainEffect: "上班族與女性的「全方位舒壓調理方」！解壓力胸悶、改善經前煩躁胸脹、兼顧脾胃與輕微燥熱。",
    composition: "柴胡、當歸、白芍、白朮、茯苓、炙甘草、牡丹皮、梔子、薄荷、生薑",
    targets: ["氣鬱質／肝鬱脾虛：胸悶嘆氣、壓力胃脹", "女性經前症候群（乳房脹痛、情緒煩躁、冒痘）", "更年期微潮熱、淺眠多夢、肩頸緊繃"],
    caution: "比原版逍遙散多了清熱的牡丹皮與梔子，若屬於「極度怕冷、吃一點涼就拉肚子」的純陽虛體質須由醫師調整。",
    relatedLinks: [
      { label: "🌿 氣鬱質", href: "index.html#T3/T3-04" },
      { label: "🌿 肝鬱脾虛", href: "index.html#T4/T4-03" }
    ]
  },
  {
    id: "F-13",
    kind: "formula",
    category: "mood",
    categoryLabel: "💆 疏肝壓力",
    nhiType: "健保複方",
    name: "柴胡疏肝湯",
    alias: "疏肝行氣止痛專方",
    property: "疏肝理氣・活血止痛",
    plainEffect: "專解「生氣壓力大就兩側肋骨脹痛、胃痛打嗝、喉頭梅核氣與肩頸僵痛」的強力行氣方。",
    composition: "柴胡、陳皮、川芎、香附、枳殼、白芍、炙甘草",
    targets: ["壓力引發的胃脹胃痛、打嗝嘆氣", "胸悶、兩脇肋脹痛、經前乳房脹痛", "氣鬱血滯型偏頭痛與自律神經緊繃"],
    caution: "行氣力量較強，陰虛火旺口乾舌紅或氣血極虛者不宜單獨久服；孕婦慎用。",
    relatedLinks: [
      { label: "🌿 氣鬱質", href: "index.html#T3/T3-04" },
      { label: "👆 太衝穴", href: "acupoints.html#A4/A4-03" }
    ]
  },

  // --- 🌙 失眠安神 ---
  {
    id: "F-14",
    kind: "formula",
    category: "sleep",
    categoryLabel: "🌙 失眠安神",
    nhiType: "健保複方",
    name: "酸棗仁湯",
    alias: "《金匱要略》助眠第一名方",
    property: "養血安神・清熱除煩",
    plainEffect: "中醫失眠門診最常開立的經典方！專治「明明很累卻翻來覆去睡不著、淺眠多夢、心煩頭暈」。",
    composition: "酸棗仁、甘草、知母、茯苓、川芎",
    targets: ["肝血不足、虛煩不得眠（累卻睡不著）", "淺眠易醒、整晚做夢、心悸健忘", "更年期或熬夜過勞引起的睡眠障礙"],
    caution: "屬養血安神調理（非西藥鎮靜安眠藥），需配合規律作息與睡前遠離藍光，通常連續調理數日至數週漸入佳境。",
    relatedLinks: [
      { label: "🌿 陰虛質", href: "index.html#T2/T2-03" },
      { label: "👆 神門穴", href: "acupoints.html#A3/A3-03" }
    ]
  },
  {
    id: "F-15",
    kind: "formula",
    category: "sleep",
    categoryLabel: "🌙 失眠安神",
    nhiType: "健保複方",
    name: "天王補心丹",
    alias: "滋陰清熱安神方",
    property: "滋陰養血・補心安神",
    plainEffect: "針對「長期熬夜陰虛火旺、心悸健忘、反覆口破、手心發熱失眠」的深層滋陰安神方。",
    composition: "生地黃、人參、丹參、玄參、茯苓、五味子、遠志、桔梗、當歸、天冬、麥冬、柏子仁、酸棗仁",
    targets: ["陰虛血少型失眠、多夢易醒、心悸", "熬夜用腦過度導致健忘、注意力不集中", "反覆口腔潰瘍、口乾手心熱、大便偏乾"],
    caution: "方中滋陰藥材較多略滋膩，脾胃虛寒、舌苔白厚膩或容易腹瀉者不宜長期單獨服用。",
    relatedLinks: [
      { label: "🌿 陰虛質", href: "index.html#T2/T2-03" },
      { label: "👆 三陰交", href: "acupoints.html#A4/A4-02" }
    ]
  },
  {
    id: "F-16",
    kind: "formula",
    category: "sleep",
    categoryLabel: "🌙 失眠安神",
    nhiType: "健保複方",
    name: "甘麥大棗湯",
    alias: "舒緩焦慮與情緒波動名方",
    property: "養心安神・和中緩急",
    plainEffect: "藥食同源超溫和的情緒安撫方！專治「壓力大莫名想哭、焦慮煩躁、更年期情緒起伏與淺眠」。",
    composition: "甘草、浮小麥、大棗（僅三味溫和平實食材）",
    targets: ["情緒緊繃、莫名悲傷煩躁或焦慮不安", "自律神經失調伴隨淺眠、愛打哈欠", "更年期情緒波動、小朋友夜啼安撫"],
    caution: "藥性非常溫和，但內含甘草與大棗偏甘甜，高血壓水腫（甘草）、糖尿病患（大棗）或痰濕苔厚者須留意劑量。",
    relatedLinks: [
      { label: "👆 耳神門", href: "acupoints.html#A5/A5-04" },
      { label: "👆 安眠穴", href: "acupoints.html#A5/A5-01" }
    ]
  },

  // --- ☀️ 補氣養血 ---
  {
    id: "F-17",
    kind: "formula",
    category: "tonic",
    categoryLabel: "☀️ 補氣養血",
    nhiType: "健保複方",
    name: "補中益氣湯",
    alias: "甘溫除熱・升陽補氣名方",
    property: "補中益氣・升陽舉陷",
    plainEffect: "氣虛族最強充電方！專治「極度疲倦講話沒力、容易頭暈低血壓、飯後超想睡、內臟下墜感」。",
    composition: "黃耆、人參、白朮、炙甘草、當歸、陳皮、升麻、柴胡",
    targets: ["氣虛質：神疲乏力、聲音低微、動輒自汗", "久站頭暈、胃下垂／脫肛等中氣下陷感", "長期過勞後的體力恢復與反覆感冒打底"],
    caution: "具有升提溫補作用：高血壓控制不穩、陰虛火旺（紅舌少苔）、實熱發炎或正在感冒發燒者忌服。",
    relatedLinks: [
      { label: "🌿 氣虛質", href: "index.html#T2/T2-01" },
      { label: "👆 氣海穴", href: "acupoints.html#A2/A2-04" }
    ]
  },
  {
    id: "F-18",
    kind: "formula",
    category: "tonic",
    categoryLabel: "☀️ 補氣養血",
    nhiType: "健保複方",
    name: "歸脾湯",
    alias: "心脾兩虛・補血安神方",
    property: "益氣補血・健脾養心",
    plainEffect: "專治「思慮過度把心血與脾胃都耗乾」：同時出現頭暈貧血、健忘失眠、胃口差與氣短乏力。",
    composition: "黃耆、龍眼肉、人參、白朮、茯神、酸棗仁、當歸、遠志、木香、炙甘草",
    targets: ["血虛＋氣虛：面色萎黃、起立頭暈、心悸", "用腦過度導致健忘失眠、多夢易驚", "脾不統血型經血偏淡或淋漓不止"],
    caution: "偏溫補甘甜，體內有濕熱（舌苔黃膩、長紅腫痘）或陰虛火旺者不適合自行服用。",
    relatedLinks: [
      { label: "🌿 血虛質", href: "index.html#T2/T2-04" },
      { label: "👆 血海穴", href: "acupoints.html#A4/A4-07" }
    ]
  },
  {
    id: "F-19",
    kind: "formula",
    category: "tonic",
    categoryLabel: "☀️ 補氣養血",
    nhiType: "健保複方",
    name: "六味地黃丸",
    alias: "補腎陰基礎總方",
    property: "滋補腎陰・三補三瀉",
    plainEffect: "最經典的「滋補腎陰」基礎方！針對熬夜陰虛造成的腰膝痠軟、口乾眼澀、耳鳴盜汗與手心發熱。",
    composition: "熟地黃、山茱萸、山藥（三補）＋ 澤瀉、茯苓、牡丹皮（三瀉）",
    targets: ["陰虛質：口咽乾燥、手足心熱、夜間盜汗", "腰膝痠軟無力、頭暈耳鳴、眼睛乾澀", "更年期陰虛潮熱、熬夜腎陰虧虛保養"],
    caution: "專補「腎陰」而非腎陽！若怕冷手腳冰涼（陽虛）或舌苔白厚易腹瀉（脾虛痰濕）者誤服容易消化不良更怕冷。",
    relatedLinks: [
      { label: "🌿 陰虛質", href: "index.html#T2/T2-03" },
      { label: "👆 湧泉穴", href: "acupoints.html#A4/A4-05" }
    ]
  },
  {
    id: "F-20",
    kind: "formula",
    category: "tonic",
    categoryLabel: "☀️ 補氣養血",
    nhiType: "健保複方",
    name: "生脈飲",
    alias: "益氣生津抗暑疲勞方",
    property: "益氣生津・斂陰止汗",
    plainEffect: "氣陰兩虛與夏日爆汗族首選！三味藥精準「邊補電（益氣）邊加水（生津）」，清補不上火。",
    composition: "人參（或西洋參）、麥門冬、五味子",
    targets: ["氣陰兩虛：疲勞氣短、口乾咽燥、心悸", "夏季流汗過多虛脫感、講話久聲音無力", "熬夜加班族既累又口乾的溫和清補"],
    caution: "內含五味子收斂之性，感冒發燒初期或體內濕氣極重（苔厚膩）時暫停使用。",
    relatedLinks: [
      { label: "🌿 氣陰兩虛", href: "index.html#T4/T4-04" },
      { label: "🗓️ 夏養心", href: "index.html#T5/T5-02" }
    ]
  },

  // --- 💧 祛濕清熱 ---
  {
    id: "F-21",
    kind: "formula",
    category: "damp",
    categoryLabel: "💧 祛濕清熱",
    nhiType: "健保複方",
    name: "五苓散",
    alias: "利水滲濕・消水腫名方",
    property: "利水滲濕・溫陽化氣",
    plainEffect: "中醫「人體排水幫浦」！專治下半身水腫、頭暈目眩（耳水不平衡感）、口渴卻喝不下多水、大便稀軟。",
    composition: "豬苓、茯苓、澤瀉、白朮、桂枝",
    targets: ["水濕內停導致的下肢浮腫、排尿不暢", "頭昏頭重、暈車或濕重型暈眩", "水瀉腹瀉（利小便以實大便）"],
    caution: "屬利水之方，陰虛津液虧少（口乾舌紅無苔）者不宜久服；心腎衰竭嚴重水腫須配合西醫診治。",
    relatedLinks: [
      { label: "🌿 痰濕質", href: "index.html#T3/T3-01" },
      { label: "👆 陰陵泉", href: "acupoints.html#A4/A4-04" }
    ]
  },
  {
    id: "F-22",
    kind: "formula",
    category: "damp",
    categoryLabel: "💧 祛濕清熱",
    nhiType: "健保複方",
    name: "龍膽瀉肝湯",
    alias: "清肝膽實火濕熱專方",
    property: "瀉肝膽實火・清下焦濕熱",
    plainEffect: "強效清瀉肝膽濕熱！用於「口苦口臭、目赤腫痛、急躁爆痘、泌尿道濕熱或帶狀皰疹初期實熱」。",
    composition: "龍膽草、黃芩、梔子、澤瀉、木通、車前子、當歸、生地黃、柴胡、甘草",
    targets: ["肝膽實火：口苦咽乾、眼紅脹痛、偏頭脹痛", "下焦濕熱：小便黃赤灼熱、濕疹或帶下黃濁", "濕熱質熬夜爆紅腫痘、舌紅苔黃膩"],
    caution: "苦寒清熱力道很強，屬於「中病即止」的治標急方！脾胃虛寒易腹瀉者、孕婦與一般日常保養絕不可長期自行服用。",
    relatedLinks: [
      { label: "🌿 濕熱質", href: "index.html#T3/T3-02" },
      { label: "👆 曲池穴", href: "acupoints.html#A3/A3-04" }
    ]
  },

  // --- 🌸 婦科活血 & 🦴 筋骨止痛 ---
  {
    id: "F-23",
    kind: "formula",
    category: "blood",
    categoryLabel: "🌸 婦科活血",
    nhiType: "健保複方",
    name: "當歸芍藥散",
    alias: "婦科養血利濕經典方",
    property: "養血調肝・健脾利濕",
    plainEffect: "女性最溫和實用的「調經消水腫方」！專治血虛又兼水濕導致的經期腹痛、下肢浮腫與頭暈怕冷。",
    composition: "當歸、白芍、川芎、茯苓、白朮、澤瀉",
    targets: ["女性血虛伴水腫：經痛隱隱、經期腳腫臉腫", "頭暈眼花、手腳偏涼、分泌物偏多清稀", "經期不順與孕期安胎水腫（須由中醫師處方）"],
    caution: "相對溫和平穩，但內含活血藥材（當歸、川芎），經血量過大、有凝血異常或服抗凝血劑者須告知醫師。",
    relatedLinks: [
      { label: "🌿 血虛質", href: "index.html#T2/T2-04" },
      { label: "👆 三陰交", href: "acupoints.html#A4/A4-02" }
    ]
  },
  {
    id: "F-24",
    kind: "formula",
    category: "pain",
    categoryLabel: "🦴 筋骨止痛",
    nhiType: "健保複方",
    name: "疏經活血湯",
    alias: "傷科筋骨痠痛最常開名方",
    property: "疏風活血・通絡止痛",
    plainEffect: "中醫傷科與復健最常見的處方！專治「久坐腰背痛、坐骨神經痠痛、關節僵硬、跌打舊傷遇雨痠痛」。",
    composition: "當歸、地黃、白芍、川芎、桃仁、牛膝、威靈仙、防己、羌活、防風、龍膽、白芷、茯苓、蒼朮、陳皮、甘草",
    targets: ["久坐下背痛、腰腿痠麻、關節緊繃痠痛", "跌打損傷、運動拉傷後期氣血瘀滯", "風濕寒濕遇變天加重的筋骨痠楚"],
    caution: "活血通絡力強！孕婦忌服；正在服用阿斯匹靈、Warfarin 等西藥抗凝血劑或手術前 1–2 週務必主動告知醫師。",
    relatedLinks: [
      { label: "🌿 血瘀質", href: "index.html#T3/T3-03" },
      { label: "👆 腰痛點", href: "acupoints.html#A5/A5-03" }
    ]
  },

  // =========================================================================
  // 二、健保常見單方濃縮製劑（16 味）
  // =========================================================================
  {
    id: "S-01",
    kind: "single",
    category: "tonic",
    categoryLabel: "☀️ 補氣養血",
    nhiType: "健保單方",
    name: "黃耆",
    alias: "北耆（補氣諸藥之長）",
    property: "甘、微溫｜歸肺、脾經",
    plainEffect: "補肺脾元氣第一單味藥！提升體力與免疫力、止虛汗、利水消浮腫。",
    composition: "豆科植物膜莢黃耆或蒙古黃耆之乾燥根",
    targets: ["氣虛疲勞、說話沒氣力、動輒出虛汗", "反覆感冒打底、氣虛型下肢微腫"],
    caution: "實熱發炎、感冒發燒喉痛、高血壓控制不良或陰虛火旺者不宜過量，易引發燥熱口破。",
    relatedLinks: [{ label: "🌿 氣虛質", href: "index.html#T2/T2-01" }]
  },
  {
    id: "S-02",
    kind: "single",
    category: "blood",
    categoryLabel: "🌸 婦科活血",
    nhiType: "健保單方",
    name: "當歸",
    alias: "血中聖藥",
    property: "甘、辛、溫｜歸肝、心、脾經",
    plainEffect: "補血又活血！改善女性面黃頭暈、經痛血塊，也能潤腸通血虛型便祕。",
    composition: "傘形科植物當歸之乾燥根（歸身補血、歸尾活血）",
    targets: ["血虛萎黃、頭暈心悸、經期不調經痛", "血瘀微痛、老人或產後血虛腸燥便祕"],
    caution: "與西藥抗凝血劑（如 Warfarin、阿斯匹靈）併用可能增加出血風險；濕盛腹瀉或經血量過大者慎用。",
    relatedLinks: [{ label: "🌿 血虛質", href: "index.html#T2/T2-04" }]
  },
  {
    id: "S-03",
    kind: "single",
    category: "gut",
    categoryLabel: "🥣 腸胃消化",
    nhiType: "健保單方",
    name: "陳皮",
    alias: "橘皮（越陳越香）",
    property: "辛、苦、溫｜歸脾、肺經",
    plainEffect: "最親民的「理氣消脹＋燥濕化痰」藥！讓腸胃氣體順暢排出、化解黏膩痰濕。",
    composition: "芸香科橘及其栽培變種之乾燥成熟果皮",
    targets: ["吃太飽胃脹氣、打嗝噁心、沒食慾", "痰濕質舌苔白膩、咳嗽痰多黏白"],
    caution: "性味偏溫燥，舌紅少苔、陰虛乾咳無痰者不宜大量單獨使用。",
    relatedLinks: [{ label: "🌿 痰濕質", href: "index.html#T3/T3-01" }]
  },
  {
    id: "S-04",
    kind: "single",
    category: "damp",
    categoryLabel: "💧 祛濕清熱",
    nhiType: "健保單方",
    name: "茯苓",
    alias: "四時神藥（不寒不燥）",
    property: "甘、淡、平｜歸心、肺、脾、腎經",
    plainEffect: "最平和的「健脾利水＋寧心安神」單方！幫身體溫和排水腫、顧腸胃又不傷正氣。",
    composition: "多孔菌科真菌茯苓之乾燥菌核（抱松根者為茯神，偏安神）",
    targets: ["脾虛濕盛、下肢水腫、大便軟黏", "心悸淺眠、痰飲頭暈（四神湯核心）"],
    caution: "藥性極平和，幾乎所有體質皆適用；僅陰虛津液嚴重枯竭且小便過多者酌量。",
    relatedLinks: [{ label: "🌿 脾虛濕盛", href: "index.html#T4/T4-05" }]
  },
  {
    id: "S-05",
    kind: "single",
    category: "damp",
    categoryLabel: "💧 祛濕清熱",
    nhiType: "健保單方",
    name: "黃芩",
    alias: "清上焦肺火與濕熱要藥",
    property: "苦、寒｜歸肺、膽、脾、大腸經",
    plainEffect: "常見於感冒喉痛、鼻竇炎黃涕與濕熱長痘處方中的「清熱消炎滅火器」。",
    composition: "唇形科植物黃芩之乾燥根",
    targets: ["喉嚨腫痛、黃痰咳嗽、黃濃鼻涕", "濕熱口苦、臉部紅腫痘痘與胃腸濕熱"],
    caution: "苦寒之品，脾胃虛寒怕冷、易拉肚子者不可自行長期服用。",
    relatedLinks: [{ label: "🌿 濕熱質", href: "index.html#T3/T3-02" }]
  },
  {
    id: "S-06",
    kind: "single",
    category: "resp",
    categoryLabel: "🤧 感冒呼吸",
    nhiType: "健保單方",
    name: "桔梗",
    alias: "諸藥舟楫（引藥上行）",
    property: "苦、辛、平｜歸肺經",
    plainEffect: "宣肺利咽、祛痰排膿！喉嚨痛、聲音沙啞、咳嗽卡痰處方中極常出現的引經要藥。",
    composition: "桔梗科植物桔梗之乾燥根",
    targets: ["咽喉腫痛、聲音沙啞、胸悶不暢", "咳嗽痰多難咳出（無論寒熱皆常配伍）"],
    caution: "藥性升散，有咳血傾向或氣逆嚴重嘔吐者須由醫師斟酌使用。",
    relatedLinks: [{ label: "👆 列缺穴", href: "acupoints.html#A3/A3-05" }]
  },
  {
    id: "S-07",
    kind: "single",
    category: "resp",
    categoryLabel: "🤧 感冒呼吸",
    nhiType: "健保單方",
    name: "魚腥草",
    alias: "清肺解毒草（清冠一號成分之一）",
    property: "辛、微寒｜歸肺經",
    plainEffect: "天然清熱解毒抗發炎藥草！常見於上呼吸道感染、濃黃痰咳嗽與皮膚紅腫發炎處方。",
    composition: "三白草科植物蕺菜之乾燥地上部分",
    targets: ["肺熱咳嗽、黃稠痰、急性上呼吸道發炎", "濕熱型皮膚紅腫膿包痘與泌尿道熱痛"],
    caution: "性質微寒，受寒流清鼻水、陽虛畏寒或脾虛易腹瀉者不宜久服。",
    relatedLinks: [{ label: "🌿 濕熱質", href: "index.html#T3/T3-02" }]
  },
  {
    id: "S-08",
    kind: "single",
    category: "pain",
    categoryLabel: "🦴 筋骨止痛",
    nhiType: "健保單方",
    name: "延胡索",
    alias: "玄胡索（中醫天然止痛第一藥）",
    property: "辛、苦、溫｜歸肝、脾經",
    plainEffect: "中醫界最強「活血行氣止痛藥」！從胃痛、經痛、偏頭痛到筋骨痠痛都常在藥袋見到它。",
    composition: "罌粟科植物延胡索之乾燥塊莖（非成癮鴉片類，安全合規）",
    targets: ["氣滯血瘀型胃痛、痛經、胸脇刺痛", "偏頭痛、跌打損傷與久坐腰背痛"],
    caution: "具行氣活血作用，孕婦禁用；經血量過大或氣血極虛無瘀者慎用。",
    relatedLinks: [{ label: "🌿 血瘀質", href: "index.html#T3/T3-03" }]
  },
  {
    id: "S-09",
    kind: "single",
    category: "blood",
    categoryLabel: "🌸 婦科活血",
    nhiType: "健保單方",
    name: "丹參",
    alias: "一味丹參，功同四物",
    property: "苦、微寒｜歸心、肝經",
    plainEffect: "活血化瘀又不燥熱！常開立於血瘀經痛、胸悶微循環不佳、膚色暗沉與心煩失眠。",
    composition: "唇形科植物丹參之乾燥根及根莖",
    targets: ["血瘀體質：唇暗舌紫、經痛夾血塊", "循環不佳、胸悶心煩與壓力失眠"],
    caution: "【重要中西藥交互】丹參會加強 Warfarin、阿斯匹靈等抗凝血藥效果，服心血管抗凝血藥者務必告知醫師！孕婦慎用。",
    relatedLinks: [{ label: "🌿 血瘀質", href: "index.html#T3/T3-03" }]
  },
  {
    id: "S-10",
    kind: "single",
    category: "sleep",
    categoryLabel: "🌙 失眠安神",
    nhiType: "健保單方",
    name: "夜交藤",
    alias: "首烏藤（養血安神草）",
    property: "甘、平｜歸心、肝經",
    plainEffect: "何首烏的藤莖，專司「養血安神、祛風通絡」，是失眠藥袋裡最常見的溫和助眠單方！",
    composition: "蓼科植物何首烏之乾燥藤莖（溫和無生首烏瀉下刺激）",
    targets: ["血虛失眠、淺眠多夢、心神不寧", "血虛引起的四肢微麻與皮膚風癢"],
    caution: "藥性平和安全，但仍應依醫師處方劑量使用，不宜自行高劑量長期煮水。",
    relatedLinks: [{ label: "👆 安眠穴", href: "acupoints.html#A5/A5-01" }]
  },
  {
    id: "S-11",
    kind: "single",
    category: "gut",
    categoryLabel: "🥣 腸胃消化",
    nhiType: "健保單方",
    name: "海螵蛸",
    alias: "烏賊骨（中醫天然制酸劑）",
    property: "鹹、澀、微溫｜歸脾、腎經",
    plainEffect: "中醫胃食道逆流與胃酸過多的王牌單方！富含碳酸鈣可中和胃酸、保護受損胃黏膜。",
    composition: "烏賊科動物無針烏賊或金烏賊之乾燥內殼",
    targets: ["胃酸過多、火燒心、胃食道逆流", "胃部隱痛嘈雜、保護胃壁黏膜"],
    caution: "具收斂制酸作用，長期大量服用可能稍微增加便祕傾向；對海鮮嚴重過敏者請先詢問醫師。",
    relatedLinks: [{ label: "👆 中脘穴", href: "acupoints.html#A2/A2-02" }]
  },
  {
    id: "S-12",
    kind: "single",
    category: "gut",
    categoryLabel: "🥣 腸胃消化",
    nhiType: "健保單方",
    name: "神麴",
    alias: "六神麴（消食化積發酵藥）",
    property: "甘、辛、溫｜歸脾、胃經",
    plainEffect: "中醫天然消化酵素！專消「吃太多米飯麵食、油膩大餐後的胃脹積食與消化不良」。",
    composition: "麵粉與杏仁、赤小豆、青蒿等發酵製成之麴劑",
    targets: ["大餐過後腹脹消化慢、食積不化", "脾胃虛弱食慾差、常配山楂麥芽（焦三仙）"],
    caution: "藥性溫和，胃酸過多伴隨明顯灼熱反酸時，醫師常會搭配制酸藥材同用。",
    relatedLinks: [{ label: "👆 足三里", href: "acupoints.html#A4/A4-01" }]
  },
  {
    id: "S-13",
    kind: "single",
    category: "pain",
    categoryLabel: "🦴 筋骨止痛",
    nhiType: "健保單方",
    name: "葛根",
    alias: "解頸項僵硬第一單方",
    property: "甘、辛、涼｜歸脾、胃經",
    plainEffect: "專攻「後頸僵硬、肩背緊繃、落枕與偏頭痛」，同時能生津止渴、改善脾虛水瀉！",
    composition: "豆科植物野葛之乾燥根",
    targets: ["低頭族後頸發緊、落枕肩背痠痛", "感冒發熱項背強緊、口渴生津"],
    caution: "性偏微涼升散，胃寒嘔吐者醫師會搭配生薑等溫胃藥使用。",
    relatedLinks: [{ label: "👆 風池穴", href: "acupoints.html#A1/A1-02" }]
  },
  {
    id: "S-14",
    kind: "single",
    category: "mood",
    categoryLabel: "💆 疏肝壓力",
    nhiType: "健保單方",
    name: "柴胡",
    alias: "疏肝解鬱、和解少陽要藥",
    property: "苦、辛、微寒｜歸肝、膽經",
    plainEffect: "把打結的壓力肝氣疏通開來！常見於胸悶嘆氣、經前不適、忽冷忽熱感冒與壓力型腸胃方。",
    composition: "傘形科植物柴胡或狹葉柴胡之乾燥根",
    targets: ["氣鬱胸悶、壓力大情緒緊繃、脇肋脹痛", "經期不調、感冒忽冷忽熱口苦"],
    caution: "具升散條達之性，肝陽上亢嚴重頭暈高血壓或陰虛火旺者須由醫師控制劑量。",
    relatedLinks: [{ label: "🌿 氣鬱質", href: "index.html#T3/T3-04" }]
  },
  {
    id: "S-15",
    kind: "single",
    category: "sleep",
    categoryLabel: "🌙 失眠安神",
    nhiType: "健保單方",
    name: "麥門冬",
    alias: "麥冬（滋陰潤肺清心）",
    property: "甘、微苦、微寒｜歸心、肺、胃經",
    plainEffect: "幫乾枯的呼吸道與心肺「補水降虛火」！改善口乾舌燥、秋燥乾咳、熬夜心煩失眠。",
    composition: "百合科植物麥冬之乾燥塊根",
    targets: ["陰虛口乾、眼澀喉乾、乾咳少痰", "熬夜心煩淺眠、氣陰兩虛口渴"],
    caution: "性味微寒滋潤，脾胃虛寒容易腹瀉或舌苔白厚膩（痰濕重）者不宜多服。",
    relatedLinks: [{ label: "🌿 陰虛質", href: "index.html#T2/T2-03" }]
  },
  {
    id: "S-16",
    kind: "single",
    category: "blood",
    categoryLabel: "🌸 婦科活血",
    nhiType: "健保單方",
    name: "益母草",
    alias: "女性活血調經草",
    property: "苦、辛、微寒｜歸肝、心包、膀胱經",
    plainEffect: "專助子宮收縮排淨瘀血、緩解血瘀型經痛，也具溫和利水消腫作用。",
    composition: "唇形科植物益母草之乾燥地上部分",
    targets: ["經血偏暗夾血塊、經行不暢小腹悶痛", "產後惡露不盡輔助調理、微水腫"],
    caution: "【孕婦絕對禁用！】具活血促宮縮作用；經血量原本很大或無血瘀的單純血虛者不適用。",
    relatedLinks: [{ label: "🌿 血瘀質", href: "index.html#T3/T3-03" }]
  }
];
