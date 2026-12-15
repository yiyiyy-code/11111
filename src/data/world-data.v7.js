/* 《女帝·男色经济模拟器》V7.0.0 — 严格对齐设计稿 01–07 全量世界数据 (8大区 / 60建筑 / 240位点 / 60偶遇剧本 / 32业态 / M29商城 / 5证照 / 8结局) */
export const DISTRICTS = [
  {
    "id": "d01",
    "name": "城西老城区",
    "unlockFame": 0,
    "rentRange": "¥3,000–8,000",
    "flow": 1,
    "power": 0.85,
    "dayMap": "d01_oldtown_day",
    "nightMap": "d01_oldtown_night",
    "xPct": 18,
    "yPct": 44,
    "desc": "普通市民与市井烟火，含临川市消防局。"
  },
  {
    "id": "d02",
    "name": "大学城",
    "unlockFame": 0,
    "rentRange": "¥8,000–2万",
    "flow": 1.4,
    "power": 1,
    "dayMap": "d02_university_day",
    "nightMap": "d02_university_night",
    "xPct": 24,
    "yPct": 22,
    "desc": "18–25岁年轻客群，含市一医院与人社局。"
  },
  {
    "id": "d03",
    "name": "滨江商圈",
    "unlockFame": 60,
    "rentRange": "¥2万–5万",
    "flow": 1.8,
    "power": 1.35,
    "dayMap": "d03_riverside_day",
    "nightMap": "d03_riverside_night",
    "xPct": 46,
    "yPct": 58,
    "desc": "都市白领与时尚客群，含行政服务中心与商会。"
  },
  {
    "id": "d04",
    "name": "城东副中心",
    "unlockFame": 120,
    "rentRange": "¥3万–6万",
    "flow": 1.5,
    "power": 1.5,
    "dayMap": "d04_eastsub_day",
    "nightMap": "d04_eastsub_night",
    "xPct": 76,
    "yPct": 36,
    "desc": "新中产女性，含劳动仲裁中心。"
  },
  {
    "id": "d05",
    "name": "产业园",
    "unlockFame": 160,
    "rentRange": "¥2万–4万",
    "flow": 1.3,
    "power": 1.45,
    "dayMap": "d05_park_day",
    "nightMap": "d05_park_night",
    "xPct": 48,
    "yPct": 34,
    "desc": "主播、MCN老板与文创从业者，含直播产业园。"
  },
  {
    "id": "d06",
    "name": "CBD中央商务区",
    "unlockFame": 260,
    "rentRange": "¥5万–15万",
    "flow": 2.2,
    "power": 2.1,
    "dayMap": "d06_cbd_day",
    "nightMap": "d06_cbd_night",
    "xPct": 58,
    "yPct": 48,
    "desc": "高管白领与高净值富婆，含银行总部/税务局/公安局。"
  },
  {
    "id": "d07",
    "name": "度假湾区",
    "unlockFame": 380,
    "rentRange": "¥10万–25万",
    "flow": 1.7,
    "power": 2.6,
    "dayMap": "d07_bay_day",
    "nightMap": "d07_bay_night",
    "xPct": 82,
    "yPct": 74,
    "desc": "高净值度假名流，含出入境管理局与游艇俱乐部。"
  },
  {
    "id": "d08",
    "name": "顶级街区",
    "unlockFame": 550,
    "rentRange": "¥15万–40万",
    "flow": 1.6,
    "power": 3.5,
    "dayMap": "d08_luxury_day",
    "nightMap": "d08_luxury_night",
    "xPct": 30,
    "yPct": 76,
    "desc": "顶级富婆与名媛圈层，含审计师事务所与顶级会所。"
  }
];

export const LOCATIONS = [
  {
    "id": "LOC_01",
    "num": 1,
    "districtId": "d01",
    "name": "老城文化中心",
    "category": "文化地标",
    "hoursText": "08:00–22:00",
    "openHours": [
      8,
      22
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_01.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "社区公告栏",
        "icon": "ph-clipboard-text",
        "xPct": 22,
        "yPct": 65,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "公告栏：抽屉列近期国风市集排期（范式 D）",
        "paradigm": "D"
      },
      {
        "id": "hs_2",
        "label": "非遗茶室",
        "icon": "ph-leaf",
        "xPct": 48,
        "yPct": 58,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "非遗茶室：选私宠品茗约会（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_3",
        "label": "文创市集",
        "icon": "ph-storefront",
        "xPct": 74,
        "yPct": 68,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "文创市集：租摊位快闪引流表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "后台排练厅",
        "icon": "ph-microphone-stage",
        "xPct": 62,
        "yPct": 35,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "后台排练厅：星探发掘国风才艺男模（范式 B）。",
        "paradigm": "B"
      }
    ],
    "logicSummary": "商业线：低成本招募国风才艺男模、租场地办快闪引流（M13/M23）；情感线：约伴品茗听评弹、偶遇儒雅文艺男（M24 亲密+8）。",
    "stateFeedback": "快闪引流扣费并弹 L2 战报（区域客流 +10%）；品茗约会飘字 亲密 +8、隐秘 +5。",
    "encounter": {
      "title": "偶遇·清冷笛箫才子",
      "tagsText": "1:1 肖像 + B/A 级国风词条",
      "choices": [
        "递星探名片入 M13 候选池",
        "邀约茶室深聊入 M24 初识",
        "鼓掌离开。"
      ]
    }
  },
  {
    "id": "LOC_02",
    "num": 2,
    "districtId": "d01",
    "name": "老城区菜市场",
    "category": "市井地标",
    "hoursText": "08:00–18:00",
    "openHours": [
      8,
      18
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_02.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "网红鲜花摊",
        "icon": "ph-flower",
        "xPct": 20,
        "yPct": 62,
        "energyCost": 10,
        "estimatedHours": 2,
        "detail": "网红鲜花摊：勾选门店开业花篮/每日鲜花采购单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "老字号早点",
        "icon": "ph-coffee",
        "xPct": 45,
        "yPct": 65,
        "energyCost": 10,
        "estimatedHours": 2,
        "detail": "早点铺：单人/双人烟火早餐回精（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_3",
        "label": "果蔬采购档",
        "icon": "ph-shopping-bag-open",
        "xPct": 70,
        "yPct": 60,
        "energyCost": 10,
        "estimatedHours": 2,
        "detail": "果蔬档：签员工茶歇直采协议降月耗 -5%（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "市场管理处",
        "icon": "ph-buildings",
        "xPct": 85,
        "yPct": 38,
        "energyCost": 10,
        "estimatedHours": 2,
        "detail": "管理处：打听老城铺位转租内幕（范式 D）。",
        "paradigm": "D"
      }
    ],
    "logicSummary": "商业线：低价批量采购开业花篮与门店茶歇（月成本 -5%，M15）；情感线：烟火气日常约会、偶遇高颜值花艺素人（M13 线索）。",
    "stateFeedback": "直采协议生效弹 L2 战报（M15 月耗下降）；早餐飘字 精力 +10、亲密 +5。",
    "encounter": {
      "title": "偶遇·阳光花店型男主理人",
      "tagsText": "1:1 肖像 + 亲和力词条",
      "choices": [
        "签为门店长期花艺合作兼星探邀约",
        "买一束香槟玫瑰加微信入 M24",
        "付款离开。"
      ]
    }
  },
  {
    "id": "LOC_03",
    "num": 3,
    "districtId": "d01",
    "name": "城西公园",
    "category": "休闲地标",
    "hoursText": "全天 24h",
    "openHours": [
      0,
      24
    ],
    "nightBonus": true,
    "is24h": true,
    "defaultImage": "assets/locations/loc_03.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "湖心凉亭",
        "icon": "ph-house-line",
        "xPct": 25,
        "yPct": 55,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "湖心凉亭：私密散步约会（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_2",
        "label": "环湖慢跑道",
        "icon": "ph-lightning",
        "xPct": 52,
        "yPct": 72,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "环湖慢跑道：个人晨跑提体能或偶遇运动帅哥（范式 B）",
        "paradigm": "B"
      },
      {
        "id": "hs_3",
        "label": "银杏长椅",
        "icon": "ph-armchair",
        "xPct": 72,
        "yPct": 58,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "银杏长椅：安抚低落私宠（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_4",
        "label": "街头驻唱角",
        "icon": "ph-music-notes",
        "xPct": 82,
        "yPct": 45,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "街头驻唱角：星探物色民谣歌手或打赏点歌（范式 B）。",
        "paradigm": "B"
      }
    ],
    "logicSummary": "商业线：星探发掘运动系/民谣驻唱素人（M13）；情感线：晨跑提升体能或傍晚听歌散步，触发低成本约会（M24 亲密+6，隐秘+5）。",
    "stateFeedback": "晨跑飘字 精力上限微涨；安抚约会飘字 醋意 -10、安全感 +8。",
    "encounter": {
      "title": "偶遇·忧郁民谣驻唱少年",
      "tagsText": "1:1 肖像 + A 级声乐词条",
      "choices": [
        "递星探名片邀约试镜入 M13",
        "豪掷 ¥500 点歌加微信入 M24",
        "听完微笑离开。"
      ]
    }
  },
  {
    "id": "LOC_04",
    "num": 4,
    "districtId": "d01",
    "name": "老城墙遗址",
    "category": "历史夜景",
    "hoursText": "08:00–24:00",
    "openHours": [
      8,
      24
    ],
    "nightBonus": true,
    "is24h": false,
    "defaultImage": "assets/locations/loc_04.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "登高石阶",
        "icon": "ph-navigation-arrow",
        "xPct": 24,
        "yPct": 68,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "登高石阶：俯瞰老城拍照（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_2",
        "label": "玻璃观景台",
        "icon": "ph-eye",
        "xPct": 50,
        "yPct": 38,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "玻璃观景台：免费拍品牌复古宣传大片表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "城墙根露台吧",
        "icon": "ph-wine",
        "xPct": 74,
        "yPct": 55,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "城墙根露台吧：18:00 后微醺约会享 +30% 亲密加成（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_4",
        "label": "碑刻长廊",
        "icon": "ph-scroll",
        "xPct": 36,
        "yPct": 48,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "碑刻长廊：偶遇历史系文艺青年（范式 B）。",
        "paradigm": "B"
      }
    ],
    "logicSummary": "商业线：免费外景拍摄品牌复古宣传硬照（省拍摄费，M23 曝光+10）；情感线：18:00 后微醺约会亲密收益 +30%（M24）。",
    "stateFeedback": "硬照拍摄完成弹 L2 战报（M23 曝光 +10）；夜间露台约会飘字 亲密 +12。",
    "encounter": {
      "title": "偶遇·温润文博修复师",
      "tagsText": "1:1 肖像 + 高智词条",
      "choices": [
        "邀约担任品牌复古美学顾问入 M03",
        "露台小酌一杯入 M24",
        "礼貌道别。"
      ]
    }
  },
  {
    "id": "LOC_05",
    "num": 5,
    "districtId": "d01",
    "name": "临川市消防局",
    "category": "10 行政）（市政合规",
    "hoursText": "08:00–18:00",
    "openHours": [
      8,
      18
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_05.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "消防审批窗口",
        "icon": "ph-stamp",
        "xPct": 26,
        "yPct": 60,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "消防审批窗口：抽屉列出未持证门店清单与规费，勾选一键申办/年审（范式 A，18:00 后闭馆弹阻断 Modal）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "安全培训室",
        "icon": "ph-graduation-cap",
        "xPct": 52,
        "yPct": 52,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "安全培训室：全店安检降事故率（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "消防器材展区",
        "icon": "ph-fire-extinguisher",
        "xPct": 75,
        "yPct": 65,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "器材展区：公益体验偶遇（范式 B）",
        "paradigm": "B"
      },
      {
        "id": "hs_4",
        "label": "应急指挥墙",
        "icon": "ph-shield-check",
        "xPct": 68,
        "yPct": 30,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "应急指挥墙：查询全城隐患预警（范式 D）。",
        "paradigm": "D"
      }
    ],
    "logicSummary": "【核心必办】办理/年审门店消防安全验收证（M17 证照+1，未办将被勒令停业）；情感线：参加公益开放日结识硬朗消防员人脉（M03）。",
    "stateFeedback": "核发消防验收证弹 L2 战报（M17 合规率上升，M01 缺证红警自动消失）。",
    "encounter": {
      "title": "偶遇·硬朗消防特勤队长",
      "tagsText": "1:1 肖像 + 安全感满格词条",
      "choices": [
        "结交安防人脉入 M03（年审加速特权）",
        "递水闲聊互留联络",
        "致敬离开。"
      ]
    }
  },
  {
    "id": "LOC_06",
    "num": 6,
    "districtId": "d01",
    "name": "老城车行",
    "category": "交通车行",
    "hoursText": "09:00–20:00",
    "openHours": [
      9,
      20
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_06.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "经济代步区",
        "icon": "ph-car-profile",
        "xPct": 22,
        "yPct": 64,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "经济代步区：选车规格卡+全款/分期购车表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "二手轻奢角",
        "icon": "ph-key",
        "xPct": 50,
        "yPct": 60,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "二手轻奢角：捡漏高性价比二手豪车（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "维保接待台",
        "icon": "ph-wrench",
        "xPct": 75,
        "yPct": 62,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "维保接待台：车辆保养恢复耐久（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "试驾登记处",
        "icon": "ph-clipboard-text",
        "xPct": 84,
        "yPct": 40,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "试驾登记处：免费试驾体验排面（范式 D）。",
        "paradigm": "D"
      }
    ],
    "logicSummary": "商业线：购置入门商务通勤车；个人线：提走首台代步车写入 玩家角色.资产.座驾列表，跨区移动精力减耗 -20%（M02）。",
    "stateFeedback": "购车成功弹 L2 战报，写入 玩家角色.资产.座驾列表，顶栏现金飘红字，跨区能耗 -20%。",
    "encounter": {
      "title": "偶遇·酷拽汽修改装帅哥",
      "tagsText": "1:1 肖像 + 机车机械词条",
      "choices": [
        "签为私人车库维保兼星探试探入 M13",
        "邀约兜风试驾入 M24",
        "拿钥匙离开。"
      ]
    }
  },
  {
    "id": "LOC_07",
    "num": 7,
    "districtId": "d01",
    "name": "城西复古洋房置业中心",
    "category": "住宅置业(5)",
    "hoursText": "09:00–20:00",
    "openHours": [
      9,
      20
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_07.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "沙盘模型台",
        "icon": "ph-buildings",
        "xPct": 25,
        "yPct": 58,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "沙盘模型台：总览 5 大老城小区租金/售价对比抽屉（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "梧桐里/石库门展墙",
        "icon": "ph-house-line",
        "xPct": 52,
        "yPct": 52,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "梧桐里/石库门展墙：一键签约租购自住或配给私宠（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "签约洽谈区",
        "icon": "ph-file-text",
        "xPct": 76,
        "yPct": 62,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "签约洽谈区：办理房产抵押/挂牌出租（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "租售挂牌屏",
        "icon": "ph-wallet",
        "xPct": 85,
        "yPct": 36,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "租售挂牌屏：捡漏法拍老洋房（范式 D）。",
        "paradigm": "D"
      }
    ],
    "logicSummary": "聚合 01梧桐里/02老城厢苑/03石库门公馆/04南市新村/05滨河弄堂 5 大住区；租购后入 资产.房产列表，提升回精速度或用作员工宿舍/初级私宠公寓（M02/M24）。",
    "stateFeedback": "置业成功弹 L2 战报，写入 资产.房产列表，每日回精提升并在 M24 解锁该私宅约会点。",
    "encounter": {
      "title": "偶遇·金牌置业顾问/落魄洋房少爷",
      "tagsText": "1:1 肖像",
      "choices": [
        "结交房产内线入 M03（享捡漏预警）",
        "顺路邀约下午茶入 M24",
        "签完合同离开。"
      ]
    }
  },
  {
    "id": "LOC_08",
    "num": 8,
    "districtId": "d02",
    "name": "临川大学主教学楼",
    "category": "校园地标",
    "hoursText": "08:00–21:00",
    "openHours": [
      8,
      21
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_08.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "阶梯报告厅",
        "icon": "ph-graduation-cap",
        "xPct": 24,
        "yPct": 55,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "阶梯报告厅：旁听经管名师课提属性（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "樱花林荫道",
        "icon": "ph-flower",
        "xPct": 48,
        "yPct": 70,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "樱花林荫道：校园偶遇高智男大（范式 B）",
        "paradigm": "B"
      },
      {
        "id": "hs_3",
        "label": "社团招新帐篷",
        "icon": "ph-user-plus",
        "xPct": 72,
        "yPct": 64,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "社团招新帐篷：委托校园大使批量招募兼职男模表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "教务公告栏",
        "icon": "ph-info",
        "xPct": 84,
        "yPct": 42,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "教务公告栏：查本周学术沙龙排期（范式 D）。",
        "paradigm": "D"
      }
    ],
    "logicSummary": "商业线：通过校园大使低成本招募高颜值兼职男大（M13）；个人线：旁听经管公开课提升 商业头脑 +2（M02）。",
    "stateFeedback": "听课飘字 商业头脑 +2；校园招聘弹 L2 战报（M13 候选池新增 2–3 名青春系男大）。",
    "encounter": {
      "title": "偶遇·清冷金融系学霸男大",
      "tagsText": "1:1 肖像 + 高智商词条",
      "choices": [
        "邀请兼职品牌数据分析",
        "男模入 M13",
        "借笔记约图书馆入 M24"
      ]
    }
  },
  {
    "id": "LOC_09",
    "num": 9,
    "districtId": "d02",
    "name": "大学城图书馆",
    "category": "文化地标",
    "hoursText": "08:00–22:00",
    "openHours": [
      8,
      22
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_09.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "经管商业书架",
        "icon": "ph-compass",
        "xPct": 22,
        "yPct": 52,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "经管书架区：研读消费心理学（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "靠窗自习长桌",
        "icon": "ph-sun",
        "xPct": 48,
        "yPct": 64,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "靠窗自习长桌：静谧偶遇学霸或携私宠安静陪伴（范式 B/C）",
        "paradigm": "B/C"
      },
      {
        "id": "hs_3",
        "label": "咖啡读书角",
        "icon": "ph-coffee",
        "xPct": 72,
        "yPct": 68,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "咖啡读书角：买双人拿铁小憩回精（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_4",
        "label": "数字检索台",
        "icon": "ph-magnifying-glass",
        "xPct": 84,
        "yPct": 44,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "数字检索台：免费检索基础行业白皮书（范式 D）。",
        "paradigm": "D"
      }
    ],
    "logicSummary": "商业线：研读消费心理学永久提升全店客单微加成（M09）；情感线：邂逅清冷学霸型男模，高隐秘低消费约会（M24 安全感+10）。",
    "stateFeedback": "研读完成弹 L2 战报（全店客单价微增）；图书馆陪伴飘字 安全感 +10、狗仔风险 -8。",
    "encounter": {
      "title": "偶遇·戴金丝眼镜文学系助教",
      "tagsText": "1:1 肖像 + 斯文败类词条",
      "choices": [
        "邀约担任礼仪学院讲师入 M13",
        "递手写书签邀约晚间咖啡入 M24",
        "安静离开。"
      ]
    }
  },
  {
    "id": "LOC_10",
    "num": 10,
    "districtId": "d02",
    "name": "学生活动中心",
    "category": "文娱地标",
    "hoursText": "09:00–23:00",
    "openHours": [
      9,
      23
    ],
    "nightBonus": true,
    "is24h": false,
    "defaultImage": "assets/locations/loc_10.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "街舞镜像排练室",
        "icon": "ph-music-notes",
        "xPct": 20,
        "yPct": 60,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "街舞镜像排练室：星探发掘舞台感男模（范式 B）",
        "paradigm": "B"
      },
      {
        "id": "hs_2",
        "label": "校园电竞对战台",
        "icon": "ph-game-controller",
        "xPct": 46,
        "yPct": 62,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "校园电竞对战台：陪私宠开黑降醋意或挖电竞陪玩（范式 B/C）",
        "paradigm": "B/C"
      },
      {
        "id": "hs_3",
        "label": "轻食奶茶吧",
        "icon": "ph-cake",
        "xPct": 70,
        "yPct": 66,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "轻食奶茶吧：团建放松（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_4",
        "label": "活动海报墙",
        "icon": "ph-megaphone",
        "xPct": 85,
        "yPct": 38,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "活动海报墙：赞助校际晚会打品牌广告表单（范式 A）。",
        "paradigm": "A"
      }
    ],
    "logicSummary": "商业线：定向发掘街舞/电竞高镜头感小生，直供陪玩屋与直播公会（M13）；情感线：组局开黑解压，快速压降私宠醋意（M24 醋意-12）。",
    "stateFeedback": "开黑约会飘字 醋意 -12、亲密 +8；赞助晚会弹 L2 战报（大学城客流 +15%）。",
    "encounter": {
      "title": "偶遇·野性街舞社长/电竞野王",
      "tagsText": "1:1 肖像 + A/S 级镜头感词条",
      "choices": [
        "递星探卡邀约直播公会",
        "陪玩屋入 M13",
        "组队双排加好友入 M24"
      ]
    }
  },
  {
    "id": "LOC_11",
    "num": 11,
    "districtId": "d02",
    "name": "大学城体育场",
    "category": "运动地标",
    "hoursText": "08:00–22:00",
    "openHours": [
      8,
      22
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_11.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "绿茵场休息区",
        "icon": "ph-barbell",
        "xPct": 26,
        "yPct": 66,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "绿茵场休息区：星探招募体院肌肉型男（范式 B）",
        "paradigm": "B"
      },
      {
        "id": "hs_2",
        "label": "健身体测角",
        "icon": "ph-lightning",
        "xPct": 50,
        "yPct": 58,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "健身体测角：女帝塑形特训表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "看台 VIP 座",
        "icon": "ph-trophy",
        "xPct": 74,
        "yPct": 40,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "看台 VIP 座：邀私宠看夕阳球赛（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_4",
        "label": "运动补给站",
        "icon": "ph-drop",
        "xPct": 86,
        "yPct": 68,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "运动补给站：投喂冰水触发互动（范式 B）。",
        "paradigm": "B"
      }
    ],
    "logicSummary": "商业线：招募体院高体力肌肉系男模（翻台率加成，M13）；个人线：塑形锻炼提升 魅力 +2 与精力上限（M02）。",
    "stateFeedback": "特训完成飘字 魅力 +2、基础精力上限 +2（上限 120）；星探发掘弹 L2 战报。",
    "encounter": {
      "title": "偶遇·八块腹肌体院篮球队长",
      "tagsText": "1:1 肖像 + 体力满格词条",
      "choices": [
        "签约健身陪练馆头牌入 M13",
        "递冰水擦汗加微信入 M24",
        "挥手离开。"
      ]
    }
  },
  {
    "id": "LOC_12",
    "num": 12,
    "districtId": "d02",
    "name": "市第一人民医院",
    "category": "04 行政）（市政医疗",
    "hoursText": "全天（急诊24h）",
    "openHours": [
      0,
      24
    ],
    "nightBonus": true,
    "is24h": true,
    "defaultImage": "assets/locations/loc_12.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "VIP 体检中心",
        "icon": "ph-first-aid-kit",
        "xPct": 22,
        "yPct": 58,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "VIP 体检中心：勾选新员工批量办理健康证表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "门诊药房",
        "icon": "ph-flask",
        "xPct": 48,
        "yPct": 64,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "门诊药房：购置恢复药剂/消除员工病假（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "心理减压室",
        "icon": "ph-heart",
        "xPct": 72,
        "yPct": 54,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "心理减压室：深度疗愈消除熬夜透支（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "专家名医墙",
        "icon": "ph-identification-badge",
        "xPct": 85,
        "yPct": 38,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "专家名医墙：结识医疗人脉（范式 B）。",
        "paradigm": "B"
      }
    ],
    "logicSummary": "【合规必办】办理员工健康证与卫生合规体检（M17）；急救机制：连续熬夜强制休养扣费点，也可消除员工疲惫与邂逅禁欲系医生人脉（M03）。",
    "stateFeedback": "健康证核发弹 L2 战报（M17 卫生合规亮绿）；心理减压飘字 精力回满、熬夜天数清零。",
    "encounter": {
      "title": "偶遇·禁欲系白大褂外科主治",
      "tagsText": "1:1 肖像 + 禁欲高冷词条",
      "choices": [
        "结交私家医疗人脉入 M03（免排队急救）",
        "借复诊邀约晚餐入 M24",
        "道谢离开。"
      ]
    }
  },
  {
    "id": "LOC_13",
    "num": 13,
    "districtId": "d02",
    "name": "临川市人社局",
    "category": "11 行政）（市政合规",
    "hoursText": "08:00–18:00",
    "openHours": [
      8,
      18
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_13.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "劳动合同备案窗",
        "icon": "ph-file-text",
        "xPct": 24,
        "yPct": 60,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "劳动合同备案窗：一键规范全员合同降仲裁风险（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "创业补贴申报台",
        "icon": "ph-coins",
        "xPct": 50,
        "yPct": 56,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "创业补贴申报台：核验资格申领补贴表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "人才招聘大屏",
        "icon": "ph-users-three",
        "xPct": 74,
        "yPct": 44,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "人才招聘大屏：查看低薪稳健运营人才（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "政策自助机",
        "icon": "ph-info",
        "xPct": 86,
        "yPct": 66,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "政策自助机：0 店急救入口，接「合规协理」兼职（范式 D）。",
        "paradigm": "D"
      }
    ],
    "logicSummary": "商业线：申领创业/吸纳就业补贴（单次 ¥15,000–¥50,000）、规范五险一金降稽查风险（M14/M17）；0 店兜底：接取「企业合规协理」兼职稳赚现金。",
    "stateFeedback": "补贴到账现金飘绿字 +¥30,000 并弹 L2 战报；兼职完成稳定入账 +¥4,500。",
    "encounter": {
      "title": "偶遇·干练人力资源女科长",
      "tagsText": "1:1 肖像",
      "choices": [
        "结交人社盟友入 M03（社保补贴加成）",
        "请教用工政策获商业名望 +5",
        "办完离开。"
      ]
    }
  },
  {
    "id": "LOC_14",
    "num": 14,
    "districtId": "d02",
    "name": "青春车行",
    "category": "交通车行",
    "hoursText": "09:00–20:00",
    "openHours": [
      9,
      20
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_14.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "新能源轿跑区",
        "icon": "ph-car-profile",
        "xPct": 24,
        "yPct": 62,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "新能源轿跑区：选购亮色轿跑表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "个性改色贴膜间",
        "icon": "ph-palette",
        "xPct": 52,
        "yPct": 58,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "个性改色贴膜间：定制黑金/香槟涂装（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "分期金融咨询台",
        "icon": "ph-credit-card",
        "xPct": 76,
        "yPct": 64,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "分期咨询台：低首付购车方案（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "试驾发车道",
        "icon": "ph-navigation-arrow",
        "xPct": 84,
        "yPct": 40,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "试驾发车道：携私宠试驾兜风（范式 C）。",
        "paradigm": "C"
      }
    ],
    "logicSummary": "购入高颜值新能源轿跑或定制车身改色（M02 魅力+4），适合配发给大学城年轻系私宠（M24 亲密+15）。",
    "stateFeedback": "提车入 资产.座驾列表 并弹 L2 战报；配车给年轻系私宠飘字 亲密 +15、忠诚 +8。",
    "encounter": {
      "title": "偶遇·海归潮牌车行少东",
      "tagsText": "1:1 肖像",
      "choices": [
        "谈成集团员工购车折扣入 M03",
        "一起试驾兜风入 M24",
        "礼貌告别。"
      ]
    }
  },
  {
    "id": "LOC_15",
    "num": 15,
    "districtId": "d02",
    "name": "大学城人文公寓置业中心",
    "category": "住宅置业(5)",
    "hoursText": "09:00–20:00",
    "openHours": [
      9,
      20
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_15.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "校圈沙盘台",
        "icon": "ph-buildings",
        "xPct": 26,
        "yPct": 58,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "校圈沙盘台：对比学府雅苑等 5 大社区（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "样板间 VR 屏",
        "icon": "ph-eye",
        "xPct": 50,
        "yPct": 54,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "样板间 VR 屏：预览挑高复式舒适度（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "物业管家台",
        "icon": "ph-key",
        "xPct": 74,
        "yPct": 62,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "物业管家台：办理安保升级降狗仔风险（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "合约签署室",
        "icon": "ph-file-text",
        "xPct": 86,
        "yPct": 42,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "合约签署室：签约购置/分配私宠（范式 A）。",
        "paradigm": "A"
      }
    ],
    "logicSummary": "聚合学府雅苑/书香名邸/青春里/文苑公寓/翰林居 5 大社区；购置挑高复式安置高智/年轻系私宠，每日回精 +15%（M02/M24）。",
    "stateFeedback": "置业成功入 资产.房产列表，弹 L2 战报，每日回精 +15%。",
    "encounter": {
      "title": "偶遇·建筑系年轻空间设计师",
      "tagsText": "1:1 肖像",
      "choices": [
        "聘为门店空间顾问入 M03（装修费 -10%）",
        "邀约看样板间喝咖啡入 M24",
        "离开。"
      ]
    }
  },
  {
    "id": "LOC_16",
    "num": 16,
    "districtId": "d03",
    "name": "滨江购物中心",
    "category": "商业地标",
    "hoursText": "10:00–22:00",
    "openHours": [
      10,
      22
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_16.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "高定奢品中庭",
        "icon": "ph-dress",
        "xPct": 22,
        "yPct": 58,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "高定奢品中庭：直连 M29 穿搭/赠礼橱窗（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "巨幕 3D 广告屏",
        "icon": "ph-megaphone",
        "xPct": 50,
        "yPct": 30,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "巨幕 3D 广告屏：选周期投放全区大屏广告表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "网红下午茶区",
        "icon": "ph-coffee",
        "xPct": 72,
        "yPct": 66,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "网红下午茶区：社交偶遇名媛（范式 B）",
        "paradigm": "B"
      },
      {
        "id": "hs_4",
        "label": "黑卡 VIP 休息室",
        "icon": "ph-crown",
        "xPct": 86,
        "yPct": 50,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "黑卡 VIP 休息室：免费回精+结识富婆（范式 B）。",
        "paradigm": "B"
      }
    ],
    "logicSummary": "商业线：投放裸眼 3D 巨幕广告拉升全区客流 +20%（M23）；个人线：直达 M29 选购战袍或与私宠逛街（注意高曝光增加狗仔风险）。",
    "stateFeedback": "大屏广告上线弹 L2 战报（滨江客流 +20%，M23 热度涨）；注意携私宠逛街可能触发狗仔风险飘字 +15。",
    "encounter": {
      "title": "偶遇·出手阔绰的黑金名媛富婆",
      "tagsText": "1:1 女客肖像",
      "choices": [
        "发展为旗舰店黑金 VIP 入 M18",
        "交换时尚圈八卦获 M22 情报",
        "微笑告别。"
      ]
    }
  },
  {
    "id": "LOC_17",
    "num": 17,
    "districtId": "d03",
    "name": "临川大剧院",
    "category": "文化地标",
    "hoursText": "10:00–23:00",
    "openHours": [
      10,
      23
    ],
    "nightBonus": true,
    "is24h": false,
    "defaultImage": "assets/locations/loc_17.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "金色歌剧主厅",
        "icon": "ph-music-notes",
        "xPct": 26,
        "yPct": 56,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "金色歌剧主厅：携私宠穿礼服观剧（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_2",
        "label": "红毯酒会廊",
        "icon": "ph-champagne",
        "xPct": 52,
        "yPct": 68,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "红毯酒会廊：高端社交结识政商名流（范式 B）",
        "paradigm": "B"
      },
      {
        "id": "hs_3",
        "label": "后台化妆间",
        "icon": "ph-sparkle",
        "xPct": 76,
        "yPct": 54,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "后台化妆间：挖角顶尖舞台男演员/舞者（范式 B）",
        "paradigm": "B"
      },
      {
        "id": "hs_4",
        "label": "贵宾包厢售票",
        "icon": "ph-credit-card",
        "xPct": 86,
        "yPct": 38,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "贵宾包厢售票：包场答谢黑金 VIP 表单（范式 A）。",
        "paradigm": "A"
      }
    ],
    "logicSummary": "商业线：包场答谢黑金 VIP 客户大幅提升复购（M18）；情感线：穿高定礼服携私宠观剧，提升 行业声望 +3 与私宠归属感（M24）。",
    "stateFeedback": "包场答谢弹 L2 战报（全黑金 VIP 复购 +15%）；红毯观剧飘字 行业声望 +3、亲密 +12。",
    "encounter": {
      "title": "偶遇·混血首席芭蕾/歌剧男主演",
      "tagsText": "1:1 肖像 + S 级优雅词条",
      "choices": [
        "抛橄榄枝签约高定沙龙入 M13",
        "红毯酒会共饮香槟入 M24",
        "致意离开。"
      ]
    }
  },
  {
    "id": "LOC_18",
    "num": 18,
    "districtId": "d03",
    "name": "江畔五星级酒店",
    "category": "顶奢酒店",
    "hoursText": "全天 24h",
    "openHours": [
      0,
      24
    ],
    "nightBonus": true,
    "is24h": true,
    "defaultImage": "assets/locations/loc_18.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "高空行政酒廊",
        "icon": "ph-martini",
        "xPct": 24,
        "yPct": 42,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "高空行政酒廊：商务宴请投资人/盟友（范式 D）",
        "paradigm": "D"
      },
      {
        "id": "hs_2",
        "label": "270°江景套房",
        "icon": "ph-bed",
        "xPct": 52,
        "yPct": 56,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "270°江景套房：高隐秘度私密约会兼高效回精（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_3",
        "label": "大宴会厅",
        "icon": "ph-handshake",
        "xPct": 76,
        "yPct": 64,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "大宴会厅：举办品牌发布会表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "礼宾部",
        "icon": "ph-bell-ringing",
        "xPct": 86,
        "yPct": 38,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "礼宾部：查询今夜入驻大人物情报（范式 D）。",
        "paradigm": "D"
      }
    ],
    "logicSummary": "商业线：举办行业私宴与投融资路演（M03/M16）；情感线：高隐秘度江景房私会（隐秘度 +20，亲密 +15，同时恢复精力 +25，M24）。",
    "stateFeedback": "江景套房私会飘字 精力 +25、亲密 +15、隐秘度 +20；发布会弹 L2 战报。",
    "encounter": {
      "title": "偶遇·跨国投行冷峻合伙人",
      "tagsText": "1:1 肖像 + 精英词条",
      "choices": [
        "递商业计划书入 M03（融资渠道）",
        "行政酒廊深夜对酌入 M24",
        "礼貌错身。"
      ]
    }
  },
  {
    "id": "LOC_19",
    "num": 19,
    "districtId": "d03",
    "name": "滨江公园",
    "category": "休闲夜景",
    "hoursText": "全天 24h",
    "openHours": [
      0,
      24
    ],
    "nightBonus": true,
    "is24h": true,
    "defaultImage": "assets/locations/loc_19.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "亲水观景木栈道",
        "icon": "ph-bridge",
        "xPct": 24,
        "yPct": 64,
        "energyCost": 10,
        "estimatedHours": 2,
        "detail": "亲水观景木栈道：携私宠夜风散步（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_2",
        "label": "游船登船码头",
        "icon": "ph-sailboat",
        "xPct": 50,
        "yPct": 58,
        "energyCost": 10,
        "estimatedHours": 2,
        "detail": "游船登船码头：包游船办员工团建表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "夜间江岸长椅",
        "icon": "ph-moon-stars",
        "xPct": 74,
        "yPct": 68,
        "energyCost": 10,
        "estimatedHours": 2,
        "detail": "夜间江岸长椅：深度走心对话降醋意（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_4",
        "label": "灯光芦苇带",
        "icon": "ph-sparkle",
        "xPct": 86,
        "yPct": 46,
        "energyCost": 10,
        "estimatedHours": 2,
        "detail": "灯光芦苇带：偶遇夜跑高颜值男白领（范式 B）。",
        "paradigm": "B"
      }
    ],
    "logicSummary": "商业线：组织门店团建全员忠诚度 +6（M14）；情感线：夜间江风散步触发深度走心告白对话（M24 依赖+10、醋意-10）。",
    "stateFeedback": "游船团建弹 L2 战报（全员忠诚度 +6）；江岸走心飘字 依赖 +10、醋意 -10。",
    "encounter": {
      "title": "偶遇·微醺解领带的精英男律师",
      "tagsText": "1:1 肖像",
      "choices": [
        "结交金牌法务人脉入 M03（诉讼胜率 +15%）",
        "递醒酒茶并肩散步入 M24",
        "静静走过。"
      ]
    }
  },
  {
    "id": "LOC_20",
    "num": 20,
    "districtId": "d03",
    "name": "临川之眼摩天轮",
    "category": "浪漫地标",
    "hoursText": "14:00–24:00",
    "openHours": [
      14,
      24
    ],
    "nightBonus": true,
    "is24h": false,
    "defaultImage": "assets/locations/loc_20.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "高空奢华双人轿厢",
        "icon": "ph-heart",
        "xPct": 38,
        "yPct": 32,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "高空奢华双人轿厢：18:00 后亲密 ≥ 60 可直接缔结「女帝私宠」契约（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_2",
        "label": "地面售票广场",
        "icon": "ph-receipt",
        "xPct": 22,
        "yPct": 70,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "地面售票广场：偶遇游客/网红（范式 B）",
        "paradigm": "B"
      },
      {
        "id": "hs_3",
        "label": "情侣许愿墙",
        "icon": "ph-sparkle",
        "xPct": 68,
        "yPct": 64,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "情侣许愿墙：留念提升安全感（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_4",
        "label": "灯光秀控制台",
        "icon": "ph-broadcast",
        "xPct": 84,
        "yPct": 48,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "灯光秀控制台：冠名品牌周年庆灯光秀表单（范式 A）。",
        "paradigm": "A"
      }
    ],
    "logicSummary": "商业线：冠名摩天轮灯光秀打造品牌周年庆爆款热搜（M22/M23）；情感线：18:00 后亲密 ≥ 60 可在顶舱直接缔结「女帝私宠」契约（M24）。",
    "stateFeedback": "缔约成功触发 L3 里程碑庆贺 Modal，该男模在 M24 永久激活黑金皇冠光环；灯光秀引爆 M22 热搜。",
    "encounter": {
      "title": "偶遇·顶流视觉摄影博主",
      "tagsText": "1:1 肖像",
      "choices": [
        "合作拍摄品牌宣传片入 M22",
        "同乘摩天轮聊光影入 M24",
        "礼貌离开。"
      ]
    }
  },
  {
    "id": "LOC_21",
    "num": 21,
    "districtId": "d03",
    "name": "行政服务中心",
    "category": "02 行政）（市政核心",
    "hoursText": "08:00–18:00",
    "openHours": [
      8,
      18
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_21.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "营业执照一窗通",
        "icon": "ph-stamp",
        "xPct": 22,
        "yPct": 58,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "营业执照一窗通：新店办照表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "特种行业许可窗",
        "icon": "ph-shield-check",
        "xPct": 48,
        "yPct": 56,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "特种行业许可窗：娱乐/酒类经营许可审批（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "商标与连锁注册",
        "icon": "ph-certificate",
        "xPct": 74,
        "yPct": 60,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "商标与连锁注册：注册连锁品牌资质（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "便民大厅导览",
        "icon": "ph-info",
        "xPct": 86,
        "yPct": 38,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "便民大厅导览：0 店急救，接「政务调研员」兼职（范式 D）。",
        "paradigm": "D"
      }
    ],
    "logicSummary": "【核心必办】办理营业执照、娱乐经营许可、食品酒类许可与连锁品牌注册（M17）；0 店兜底：接取「政务商业调研员」兼职赚取启动金。",
    "stateFeedback": "核心证照核发弹 L2 战报（M17 5 大证照点亮）；兼职完成现金入账 +¥5,000。",
    "encounter": {
      "title": "偶遇·精明干练的政务审批主管",
      "tagsText": "1:1 肖像",
      "choices": [
        "结交行政人脉入 M03（新店审批免排队）",
        "请教政策红利获行业声望 +3",
        "办完离开。"
      ]
    }
  },
  {
    "id": "LOC_22",
    "num": 22,
    "districtId": "d03",
    "name": "临川市商会",
    "category": "09 行政）（商业联盟",
    "hoursText": "09:00–20:00",
    "openHours": [
      9,
      20
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_22.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "会长议事厅",
        "icon": "ph-crown",
        "xPct": 24,
        "yPct": 54,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "会长议事厅：缴纳会费加入商会表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "百强企业资源墙",
        "icon": "ph-handshake",
        "xPct": 50,
        "yPct": 60,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "百强企业资源墙：对接跨界合作线索（范式 D）",
        "paradigm": "D"
      },
      {
        "id": "hs_3",
        "label": "商业纠纷调解室",
        "icon": "ph-scales",
        "xPct": 74,
        "yPct": 56,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "商业纠纷调解室：申请商会出面调解竞品抹黑（范式 D）",
        "paradigm": "D"
      },
      {
        "id": "hs_4",
        "label": "名流红木茶室",
        "icon": "ph-leaf",
        "xPct": 86,
        "yPct": 66,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "名流红木茶室：结交全城女大佬（范式 B）。",
        "paradigm": "B"
      }
    ],
    "logicSummary": "商业线：入会解锁全城黑名单客户共享与反抹黑护盾（M18/M20），并大幅加速 商业名望 获取；社交线：结识女大佬与政商盟友（M03）。",
    "stateFeedback": "入会成功触发 L3 里程碑通知，永久解锁全城黑名单客户共享与反抹黑护盾。",
    "encounter": {
      "title": "偶遇·临川百强女企业家副会长",
      "tagsText": "1:1 霸气女大佬肖像",
      "choices": [
        "结为商界盟友入 M03（商业名望 +20）",
        "邀约私宴合作",
        "敬茶告辞。"
      ]
    }
  },
  {
    "id": "LOC_23",
    "num": 23,
    "districtId": "d03",
    "name": "滨江名车汇",
    "category": "豪华车行",
    "hoursText": "09:00–21:00",
    "openHours": [
      9,
      21
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_23.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "旗舰行政轿车区",
        "icon": "ph-car-profile",
        "xPct": 24,
        "yPct": 62,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "旗舰行政轿车区：购置百万行政座驾表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "性能跑车展台",
        "icon": "ph-lightning",
        "xPct": 52,
        "yPct": 58,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "性能跑车展台：提走豪华轿跑（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "车主香槟吧台",
        "icon": "ph-champagne",
        "xPct": 76,
        "yPct": 64,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "车主香槟吧台：结交高净值车友名媛（范式 B）",
        "paradigm": "B"
      },
      {
        "id": "hs_4",
        "label": "高定选配室",
        "icon": "ph-sliders-horizontal",
        "xPct": 86,
        "yPct": 40,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "高定选配室：为商务车队定制刺绣头枕（范式 A）。",
        "paradigm": "A"
      }
    ],
    "logicSummary": "购入百万级行政座驾或商务头等舱 MPV（入 资产.座驾列表），显著提升 M21 商务谈判气场与 VIP 接送口碑。",
    "stateFeedback": "提车弹 L2 战报写入 资产.座驾列表，商务谈判成功率 +5%。",
    "encounter": {
      "title": "偶遇·豪门二世祖帅气车评人",
      "tagsText": "1:1 肖像",
      "choices": [
        "邀约免费拍店门口豪车探店视频入 M22",
        "吧台拼香槟入 M24",
        "拿合同离开。"
      ]
    }
  },
  {
    "id": "LOC_24",
    "num": 24,
    "districtId": "d03",
    "name": "滨江一线豪宅置业中心",
    "category": "住宅置业(5)",
    "hoursText": "09:00–21:00",
    "openHours": [
      9,
      21
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_24.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "江景沙盘巨幕",
        "icon": "ph-buildings",
        "xPct": 24,
        "yPct": 58,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "江景沙盘巨幕：对比滨江公馆/外滩壹号等 5 大江景豪宅（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "外滩壹号样板厅",
        "icon": "ph-armchair",
        "xPct": 50,
        "yPct": 52,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "外滩壹号样板厅：预约私密看房（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_3",
        "label": "私人银行按揭台",
        "icon": "ph-bank",
        "xPct": 75,
        "yPct": 62,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "私人银行按揭台：低息购房按揭测算（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "业主私宴体验角",
        "icon": "ph-wine",
        "xPct": 86,
        "yPct": 40,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "业主私宴体验角：举办名媛小聚（范式 D）。",
        "paradigm": "D"
      }
    ],
    "logicSummary": "聚合滨江公馆/江畔豪庭/铂金华府/外滩壹号/观澜阁 5 大江景豪宅；置业后解锁「私人派对」权限并大幅提升 M24 隐秘约会体验。",
    "stateFeedback": "置业成功弹 L2 战报，解锁「江景私人派对」宿主权限，自然回精 +25%。",
    "encounter": {
      "title": "偶遇·挑剔的顶豪建筑女主人",
      "tagsText": "1:1 富婆肖像",
      "choices": [
        "发展为顶级黑金 VIP 入 M18",
        "交流置业心得入 M03",
        "礼貌告别。"
      ]
    }
  },
  {
    "id": "LOC_25",
    "num": 25,
    "districtId": "d04",
    "name": "城东金融中心",
    "category": "金融地标",
    "hoursText": "08:00–20:00",
    "openHours": [
      8,
      20
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_25.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "投行路演大厅",
        "icon": "ph-chart-line-up",
        "xPct": 24,
        "yPct": 54,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "投行路演大厅：提交融资路演方案（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "商务咖啡角",
        "icon": "ph-coffee",
        "xPct": 50,
        "yPct": 64,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "商务咖啡角：偶遇投行精英（范式 B）",
        "paradigm": "B"
      },
      {
        "id": "hs_3",
        "label": "证券行情大屏",
        "icon": "ph-trend-up",
        "xPct": 74,
        "yPct": 38,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "证券行情大屏：研判次日 M16 股票基金涨跌风向（范式 D）",
        "paradigm": "D"
      },
      {
        "id": "hs_4",
        "label": "贵宾电梯厅",
        "icon": "ph-buildings",
        "xPct": 86,
        "yPct": 60,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "贵宾电梯厅：约见天使投资人（范式 D）。",
        "paradigm": "D"
      }
    ],
    "logicSummary": "商业线：对接天使/A 轮投资人解决多店扩张资金（M16）；个人线：研判二级市场行情，提升股票基金收益率（M16）。",
    "stateFeedback": "行情研判弹 L2 情报条（M16 股票胜率提升）；路演成功现金大额入账。",
    "encounter": {
      "title": "偶遇·西装暴徒风投总监",
      "tagsText": "1:1 肖像 + 金融精英词条",
      "choices": [
        "邀约担任集团财务顾问入 M03",
        "咖啡角深聊加微信入 M24",
        "交换名片离开。"
      ]
    }
  },
  {
    "id": "LOC_26",
    "num": 26,
    "districtId": "d04",
    "name": "城东体育中心",
    "category": "高端运动",
    "hoursText": "08:00–22:00",
    "openHours": [
      8,
      22
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_26.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "击剑与壁球馆",
        "icon": "ph-sword",
        "xPct": 22,
        "yPct": 58,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "击剑与壁球馆：女帝气质特训或双人切磋（范式 A/C）",
        "paradigm": "A/C"
      },
      {
        "id": "hs_2",
        "label": "恒温泳池",
        "icon": "ph-drop",
        "xPct": 50,
        "yPct": 64,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "恒温泳池：高荷尔蒙私教互动（范式 B/C）",
        "paradigm": "B/C"
      },
      {
        "id": "hs_3",
        "label": "私人教练台",
        "icon": "ph-barbell",
        "xPct": 74,
        "yPct": 56,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "私人教练台：星探挖角前省队退役型男（范式 B）",
        "paradigm": "B"
      },
      {
        "id": "hs_4",
        "label": "赛事 VIP 包厢",
        "icon": "ph-trophy",
        "xPct": 86,
        "yPct": 38,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "赛事 VIP 包厢：宴请客户看赛（范式 D）。",
        "paradigm": "D"
      }
    ],
    "logicSummary": "商业线：高薪挖角退役型男教练充实 S 级头牌库（M13）；情感线：预约一对一私教特训，提升 魅力 +3 并触发高荷尔蒙互动（M24）。",
    "stateFeedback": "气质特训飘字 魅力 +3；挖角成功弹 L2 战报入 M13。",
    "encounter": {
      "title": "偶遇·前国家击剑队冷冽男教练",
      "tagsText": "1:1 肖像 + S 级身材气质词条",
      "choices": [
        "高薪挖角签为顶奢私教男模入 M13",
        "预约一对一晚间特训入 M24",
        "致谢离开。"
      ]
    }
  },
  {
    "id": "LOC_27",
    "num": 27,
    "districtId": "d04",
    "name": "新天地商业广场",
    "category": "潮流夜经济",
    "hoursText": "10:00–24:00",
    "openHours": [
      10,
      24
    ],
    "nightBonus": true,
    "is24h": false,
    "defaultImage": "assets/locations/loc_27.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "露天爵士舞台",
        "icon": "ph-music-notes",
        "xPct": 24,
        "yPct": 62,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "露天爵士舞台：18:00 后微醺爵士约会 +30% 亲密（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_2",
        "label": "设计师买手店",
        "icon": "ph-handbag",
        "xPct": 50,
        "yPct": 58,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "设计师买手店：选购轻奢配饰（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "地下隐藏酒吧",
        "icon": "ph-martini",
        "xPct": 74,
        "yPct": 66,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "地下隐藏酒吧：高隐秘度密会防狗仔（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_4",
        "label": "品牌快闪亭",
        "icon": "ph-storefront",
        "xPct": 86,
        "yPct": 42,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "品牌快闪亭：低成本测试新业态表单（范式 A）。",
        "paradigm": "A"
      }
    ],
    "logicSummary": "商业线：低成本租用快闪亭测试新业态市场反馈（M10）；情感线：18:00 后微醺爵士约会，隐秘度高且极易触发暧昧剧情（M24）。",
    "stateFeedback": "隐藏酒吧私会飘字 隐秘度 +15、亲密 +10；快闪测试解锁目标业态真实回报率。",
    "encounter": {
      "title": "偶遇·颓废浪漫萨克斯爵士乐手",
      "tagsText": "1:1 肖像 + 氛围感词条",
      "choices": [
        "挖角驻场清吧",
        "爵士酒廊入 M13",
        "点一杯威士忌邀其共饮入 M24"
      ]
    }
  },
  {
    "id": "LOC_28",
    "num": 28,
    "districtId": "d04",
    "name": "临川美术馆",
    "category": "艺术地标",
    "hoursText": "09:00–19:00",
    "openHours": [
      9,
      19
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_28.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "光影雕塑主展厅",
        "icon": "ph-palette",
        "xPct": 24,
        "yPct": 54,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "光影雕塑主展厅：看展提升审美与老钱口碑（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "VIP 预展酒会厅",
        "icon": "ph-wine",
        "xPct": 52,
        "yPct": 62,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "VIP 预展酒会厅：高端社交偶遇（范式 B）",
        "paradigm": "B"
      },
      {
        "id": "hs_3",
        "label": "艺术书店",
        "icon": "ph-sparkle",
        "xPct": 76,
        "yPct": 64,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "艺术书店：买绝版画册赠予文艺系私宠（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "馆长会客厅",
        "icon": "ph-handshake",
        "xPct": 86,
        "yPct": 40,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "馆长会客厅：洽谈艺术跨界联名表单（范式 A）。",
        "paradigm": "A"
      }
    ],
    "logicSummary": "商业线：发起高雅艺术跨界联名，大幅拉升 行业声望 与品牌溢价（M23/M27）；情感线：结识高冷艺术策展人或携私宠提升审美。",
    "stateFeedback": "跨界联名落地弹 L2 战报（行业声望 +8，品牌溢价提升）。",
    "encounter": {
      "title": "偶遇·高冷海外归国策展男神",
      "tagsText": "1:1 肖像 + 欧美/混血艺术词条",
      "choices": [
        "邀约策划旗舰店空间展入 M27",
        "预展酒会低声交流入 M24",
        "优雅离开。"
      ]
    }
  },
  {
    "id": "LOC_29",
    "num": 29,
    "districtId": "d04",
    "name": "劳动仲裁中心",
    "category": "05 行政）（市政法务",
    "hoursText": "08:00–18:00",
    "openHours": [
      8,
      18
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_29.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "劳资调解室",
        "icon": "ph-scales",
        "xPct": 24,
        "yPct": 58,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "劳资调解室：一键庭外和解员工纠纷表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "合同合规审核窗",
        "icon": "ph-file-text",
        "xPct": 50,
        "yPct": 54,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "合同合规审核窗：升级全员竞业协议防挖角（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "仲裁立案台",
        "icon": "ph-gavel",
        "xPct": 74,
        "yPct": 60,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "仲裁立案台：起诉竞品恶意挖角索赔（范式 D）",
        "paradigm": "D"
      },
      {
        "id": "hs_4",
        "label": "法律援助角",
        "icon": "ph-shield",
        "xPct": 86,
        "yPct": 42,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "法律援助角：0 店急救，接「兼职法务助理」（范式 D）。",
        "paradigm": "D"
      }
    ],
    "logicSummary": "商业线：高效化解员工离职纠纷、起诉竞品恶意挖角违约赔偿（M17/M20）；0 店兜底：兼职法务助理赚薪水。",
    "stateFeedback": "竞业升级弹 L2 战报（竞品挖角成功率 -40%）；胜诉赔偿直接入账现金飘绿字。",
    "encounter": {
      "title": "偶遇·温柔护短的年轻劳资男律师",
      "tagsText": "1:1 肖像",
      "choices": [
        "聘为常年法务顾问入 M03",
        "案后请喝咖啡表示感谢入 M24",
        "拿裁决书离开。"
      ]
    }
  },
  {
    "id": "LOC_30",
    "num": 30,
    "districtId": "d04",
    "name": "城东新能源名车中心",
    "category": "智能车行",
    "hoursText": "09:00–21:00",
    "openHours": [
      9,
      21
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_30.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "智能座舱体验区",
        "icon": "ph-car-profile",
        "xPct": 24,
        "yPct": 62,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "智能座舱体验区：体验静音电车（范式 D）",
        "paradigm": "D"
      },
      {
        "id": "hs_2",
        "label": "鲜花交车礼台",
        "icon": "ph-gift",
        "xPct": 52,
        "yPct": 56,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "鲜花交车礼台：提车触发全城晒图热帖（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "尊享充电休息吧",
        "icon": "ph-lightning",
        "xPct": 76,
        "yPct": 64,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "尊享充电休息吧：升级全电接送车队降能耗表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "车友会荣誉墙",
        "icon": "ph-users-three",
        "xPct": 86,
        "yPct": 40,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "车友会荣誉墙：结交科技新贵（范式 B）。",
        "paradigm": "B"
      }
    ],
    "logicSummary": "升级静音纯电 VIP 接送车队降低长期运营油耗成本（M15）；个人提车仪式触发社交热帖，商业名望 +15（M22）。",
    "stateFeedback": "提车弹 L2 战报并飘字 商业名望 +15；车队升级后门店月运营成本降低。",
    "encounter": {
      "title": "偶遇·科技新贵年轻创始人",
      "tagsText": "1:1 肖像",
      "choices": [
        "洽谈科技",
        "健身 APP 股权投资入 M16",
        "休息吧闲聊加好友入 M24"
      ]
    }
  },
  {
    "id": "LOC_31",
    "num": 31,
    "districtId": "d04",
    "name": "城东都会大平层置业中心",
    "category": "住宅置业(5)",
    "hoursText": "09:00–20:00",
    "openHours": [
      9,
      20
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_31.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "都会沙盘厅",
        "icon": "ph-buildings",
        "xPct": 24,
        "yPct": 58,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "都会沙盘厅：对比城东国际/天悦府等 5 大平层（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "空中泳池实景窗",
        "icon": "ph-drop",
        "xPct": 50,
        "yPct": 54,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "空中泳池实景窗：预约高端居家晚宴场地（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_3",
        "label": "恒温酒窖展区",
        "icon": "ph-wine",
        "xPct": 75,
        "yPct": 62,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "恒温酒窖展区：购藏名酒提升资产（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "私人管家台",
        "icon": "ph-key",
        "xPct": 86,
        "yPct": 42,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "私人管家台：一键购置并配发私宠（范式 A）。",
        "paradigm": "A"
      }
    ],
    "logicSummary": "聚合城东国际/都会中心/新城时代/银座公馆/天悦府 5 大现代精装大平层；适合安置职场/精英系私宠并支持居家商务晚宴（M02/M24）。",
    "stateFeedback": "置业入 资产.房产列表 并弹 L2 战报，解锁都市秘密基地约会点。",
    "encounter": {
      "title": "偶遇·海归高定室内男设计师",
      "tagsText": "1:1 肖像",
      "choices": [
        "结交装修盟友入 M03",
        "探讨新宅软装约晚餐入 M24",
        "签完合同离开。"
      ]
    }
  },
  {
    "id": "LOC_32",
    "num": 32,
    "districtId": "d05",
    "name": "临川直播产业园",
    "category": "07 行政）（流量核心",
    "hoursText": "全天 24h",
    "openHours": [
      0,
      24
    ],
    "nightBonus": true,
    "is24h": true,
    "defaultImage": "assets/locations/loc_32.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "网红直播间矩阵",
        "icon": "ph-broadcast",
        "xPct": 22,
        "yPct": 56,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "网红直播间矩阵：为旗下男模开通直播带货排期表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "达人选品中心",
        "icon": "ph-shopping-bag-open",
        "xPct": 48,
        "yPct": 62,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "达人选品中心：挑选高佣金带货商品（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "爆款短视频孵化室",
        "icon": "ph-film-strip",
        "xPct": 74,
        "yPct": 54,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "短视频孵化室：投流打造千万网红男模（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "电商合规备案窗",
        "icon": "ph-stamp",
        "xPct": 86,
        "yPct": 38,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "电商备案窗：合规备案 + 0 店急救接「探店主播」兼职（范式 D）。",
        "paradigm": "D"
      }
    ],
    "logicSummary": "商业线：为旗下男模开通线上账号孵化千万级网红，反哺线下预约与 M21 直播带货；0 店兜底：接单当探店主播赚快钱。",
    "stateFeedback": "孵化成功弹 L2 战报，该男模 商业人气 +20 并反哺门店线上预订量；兼职入账 +¥6,000。",
    "encounter": {
      "title": "偶遇·自带百万粉的妖孽系男主播",
      "tagsText": "1:1 肖像 + S 级流量词条",
      "choices": [
        "高薪签约公会头牌入 M13",
        "直播间刷嘉年华加私人微信入 M24",
        "退出直播间。"
      ]
    }
  },
  {
    "id": "LOC_33",
    "num": 33,
    "districtId": "d05",
    "name": "创意设计中心",
    "category": "文创地标",
    "hoursText": "09:00–21:00",
    "openHours": [
      9,
      21
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_33.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "品牌策划工作坊",
        "icon": "ph-compass",
        "xPct": 24,
        "yPct": 56,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "品牌策划工作坊：定制门店独家剧本与玩法表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "视觉美学实验室",
        "icon": "ph-palette",
        "xPct": 50,
        "yPct": 60,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "视觉美学实验室：升级品牌视觉包装（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "路演咖啡吧",
        "icon": "ph-coffee",
        "xPct": 74,
        "yPct": 64,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "路演咖啡吧：偶遇独立设计师（范式 B）",
        "paradigm": "B"
      },
      {
        "id": "hs_4",
        "label": "版权交易角",
        "icon": "ph-certificate",
        "xPct": 86,
        "yPct": 40,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "版权交易角：买断热门 IP 联名权（范式 A）。",
        "paradigm": "A"
      }
    ],
    "logicSummary": "商业线：定制门店独家主题剧本与高定周边，提升门店复购率 +12%（M07/M23）；个人线：委托定制私宠专属纪念周边。",
    "stateFeedback": "独家剧本上线弹 L2 战报（目标门店复购率 +12%）。",
    "encounter": {
      "title": "偶遇·戴耳钉的潮流视觉主理人",
      "tagsText": "1:1 肖像",
      "choices": [
        "委托操刀品牌大片入 M23",
        "咖啡吧聊灵感加好友入 M24",
        "礼貌告别。"
      ]
    }
  },
  {
    "id": "LOC_34",
    "num": 34,
    "districtId": "d05",
    "name": "艺术家摄影工坊",
    "category": "美学地标",
    "hoursText": "09:00–22:00",
    "openHours": [
      9,
      22
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_34.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "商业高定影棚",
        "icon": "ph-camera",
        "xPct": 24,
        "yPct": 58,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "商业高定影棚：给男模拍定妆海报提升转化表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "造型妆发镜台",
        "icon": "ph-sparkle",
        "xPct": 50,
        "yPct": 62,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "造型妆发镜台：女帝个人高定造型（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "复古暗房洗印室",
        "icon": "ph-images",
        "xPct": 74,
        "yPct": 54,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "复古暗房洗印室：携私宠合拍绝密私房艺术照（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_4",
        "label": "肖像作品墙",
        "icon": "ph-identification-badge",
        "xPct": 86,
        "yPct": 40,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "肖像作品墙：发掘未签约素人模特（范式 B）。",
        "paradigm": "B"
      }
    ],
    "logicSummary": "商业线：为旗下男模拍摄高定定妆海报，直接拉升线上点击转化（M11/M21）；情感线：携私宠合拍绝密艺术写真（M24 亲密+12）。",
    "stateFeedback": "暗房合影飘字 亲密 +12、占有欲 +8；海报上线后线上客流 +15%。",
    "encounter": {
      "title": "偶遇·慵懒神秘胶片男摄影师",
      "tagsText": "1:1 肖像 + 艺术氛围词条",
      "choices": [
        "签为御用视觉总监入 M03",
        "预约私密单人写真体验贴身指导入 M24",
        "离开。"
      ]
    }
  },
  {
    "id": "LOC_35",
    "num": 35,
    "districtId": "d05",
    "name": "产业园潮流广场",
    "category": "潮玩地标",
    "hoursText": "10:00–23:00",
    "openHours": [
      10,
      23
    ],
    "nightBonus": true,
    "is24h": false,
    "defaultImage": "assets/locations/loc_35.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "集装箱潮玩市集",
        "icon": "ph-storefront",
        "xPct": 22,
        "yPct": 64,
        "energyCost": 10,
        "estimatedHours": 2,
        "detail": "集装箱潮玩市集：淘限定潮玩送年轻系私宠（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "滑板 U 型池",
        "icon": "ph-lightning",
        "xPct": 48,
        "yPct": 68,
        "energyCost": 10,
        "estimatedHours": 2,
        "detail": "滑板 U 型池：偶遇酷炫滑板少年（范式 B）",
        "paradigm": "B"
      },
      {
        "id": "hs_3",
        "label": "精酿露营车",
        "icon": "ph-wine",
        "xPct": 72,
        "yPct": 62,
        "energyCost": 10,
        "estimatedHours": 2,
        "detail": "精酿露营车：下班松弛微醺（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_4",
        "label": "户外巨幕投影",
        "icon": "ph-television",
        "xPct": 85,
        "yPct": 38,
        "energyCost": 10,
        "estimatedHours": 2,
        "detail": "户外巨幕投影：举办男神线下见面会表单（范式 A）。",
        "paradigm": "A"
      }
    ],
    "logicSummary": "商业线：举办潮流男神线下见面会低成本拉新（M18）；情感线：逛市集邂逅酷炫滑板/Coser 少年或轻松解压（M13 线索）。",
    "stateFeedback": "见面会弹 L2 战报（年轻女性客群大涨）；微醺解压飘字 精力恢复 +15。",
    "encounter": {
      "title": "偶遇·银发狼尾人气 Coser/滑板少年",
      "tagsText": "1:1 肖像 + 混血/日系潮酷词条",
      "choices": [
        "邀约主题店特邀嘉宾入 M13",
        "请喝精酿加微信入 M24",
        "挥手离开。"
      ]
    }
  },
  {
    "id": "LOC_36",
    "num": 36,
    "districtId": "d05",
    "name": "数字媒体与舆情中心",
    "category": "情报公关",
    "hoursText": "全天 24h",
    "openHours": [
      0,
      24
    ],
    "nightBonus": true,
    "is24h": true,
    "defaultImage": "assets/locations/loc_36.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "全城舆情监控大屏",
        "icon": "ph-chart-bar",
        "xPct": 26,
        "yPct": 44,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "全城舆情监控大屏：免费查看全城热搜倾向（范式 D）",
        "paradigm": "D"
      },
      {
        "id": "hs_2",
        "label": "危机公关响应室",
        "icon": "ph-eraser",
        "xPct": 52,
        "yPct": 58,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "危机公关响应室：打折 25% 撤热搜封口表单（范式 D）",
        "paradigm": "D"
      },
      {
        "id": "hs_3",
        "label": "媒体发稿矩阵",
        "icon": "ph-newspaper",
        "xPct": 74,
        "yPct": 62,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "媒体发稿矩阵：买通稿造势（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "匿名口碑数据库",
        "icon": "ph-magnifying-glass",
        "xPct": 86,
        "yPct": 40,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "匿名口碑数据库：刺探三大竞品差评漏洞（范式 D）。",
        "paradigm": "D"
      }
    ],
    "logicSummary": "商业线：提前预警黑稿、打折撤热搜封口（直接降低 M22/M24 狗仔危机公关费 -25%）；情报线：刺探三大竞品真实客流漏洞（M20）。",
    "stateFeedback": "撤热搜成功弹 L2 战报，M22 负面词条加删除线消退，M24 狗仔风险骤降。",
    "encounter": {
      "title": "偶遇·手眼通天的娱乐狗仔主编",
      "tagsText": "1:1 肖像",
      "choices": [
        "重金结交媒体盟友入 M03（封口费永久折扣）",
        "买断竞品黑料入 M20",
        "谨慎离开。"
      ]
    }
  },
  {
    "id": "LOC_37",
    "num": 37,
    "districtId": "d05",
    "name": "创意定制车工坊",
    "category": "改装车行",
    "hoursText": "10:00–21:00",
    "openHours": [
      10,
      21
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_37.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "高定涂装工位",
        "icon": "ph-palette",
        "xPct": 24,
        "yPct": 62,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "高定涂装工位：打造品牌巡游宣传车表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "复古机车与敞篷区",
        "icon": "ph-car-profile",
        "xPct": 50,
        "yPct": 58,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "复古机车与敞篷区：购置复古机车/敞篷（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "声浪调校台",
        "icon": "ph-sliders-horizontal",
        "xPct": 75,
        "yPct": 64,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "声浪调校台：车辆性能微调（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "设计师吧台",
        "icon": "ph-coffee",
        "xPct": 86,
        "yPct": 42,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "设计师吧台：结识机车圈型男（范式 B）。",
        "paradigm": "B"
      }
    ],
    "logicSummary": "商业线：打造品牌专属巡游宣传车提升曝光（M23）；个人线：定制独一无二的跨界涂装座驾（M02）。",
    "stateFeedback": "巡游车上路弹 L2 战报（全城品牌曝光 +15%）。",
    "encounter": {
      "title": "偶遇·穿皮衣的冷峻复古机车手",
      "tagsText": "1:1 肖像 + 野性荷尔蒙词条",
      "choices": [
        "邀约拍机车主题广告入 M13",
        "坐后座兜风一圈入 M24",
        "告别。"
      ]
    }
  },
  {
    "id": "LOC_38",
    "num": 38,
    "districtId": "d05",
    "name": "产业园 Loft 置业中心",
    "category": "住宅置业(5)",
    "hoursText": "09:00–20:00",
    "openHours": [
      9,
      20
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_38.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "挑高 Loft 沙盘",
        "icon": "ph-buildings",
        "xPct": 24,
        "yPct": 58,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "挑高 Loft 沙盘：对比红砖里等 5 大创意住区（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "家庭影院样板角",
        "icon": "ph-film-strip",
        "xPct": 50,
        "yPct": 54,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "家庭影院样板角：预览私密观影房（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_3",
        "label": "露台花园模型",
        "icon": "ph-flower",
        "xPct": 75,
        "yPct": 62,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "露台花园模型：选购带露台顶复（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "签约洽谈台",
        "icon": "ph-file-text",
        "xPct": 86,
        "yPct": 42,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "签约洽谈台：购置并配给主播/艺术系私宠（范式 A）。",
        "paradigm": "A"
      }
    ],
    "logicSummary": "聚合创意工坊/红砖里/数字公社/灵感Loft/艺术港湾 5 大创意住区；安置网红主播/艺术系私宠可获额外好感与隐秘度加成（M24）。",
    "stateFeedback": "置业成功入 资产.房产列表，主播/艺术系私宠入住额外 亲密 +10、隐秘度 +15。",
    "encounter": {
      "title": "偶遇·独立音乐人邻居",
      "tagsText": "1:1 肖像",
      "choices": [
        "邀约为门店定制专属 BGM 入 M03",
        "约露台听黑胶入 M24",
        "礼貌点头离开。"
      ]
    }
  },
  {
    "id": "LOC_39",
    "num": 39,
    "districtId": "d06",
    "name": "临川国际金融中心",
    "category": "顶流地标",
    "hoursText": "08:00–24:00",
    "openHours": [
      8,
      24
    ],
    "nightBonus": true,
    "is24h": false,
    "defaultImage": "assets/locations/loc_39.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "78层云端停机坪",
        "icon": "ph-airplane-tilt",
        "xPct": 24,
        "yPct": 28,
        "energyCost": 25,
        "estimatedHours": 2,
        "detail": "78层云端停机坪：极致排面打卡与跨城筹备（范式 D）",
        "paradigm": "D"
      },
      {
        "id": "hs_2",
        "label": "跨国财团会议室",
        "icon": "ph-globe-hemisphere-east",
        "xPct": 50,
        "yPct": 48,
        "energyCost": 25,
        "estimatedHours": 2,
        "detail": "跨国财团会议室：洽谈家族办公室融资（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "顶层米其林餐厅",
        "icon": "ph-champagne",
        "xPct": 74,
        "yPct": 58,
        "energyCost": 25,
        "estimatedHours": 2,
        "detail": "顶层米其林餐厅：18:00 后云端烛光私会 +30% 亲密（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_4",
        "label": "私人银行贵宾厅",
        "icon": "ph-crown",
        "xPct": 86,
        "yPct": 68,
        "energyCost": 25,
        "estimatedHours": 2,
        "detail": "私人银行贵宾厅：高净值社交（范式 B）。",
        "paradigm": "B"
      }
    ],
    "logicSummary": "商业线：对接家族办公室资本与全国扩张前置（M26/M27）；情感线：云端米其林烛光私宴，18:00 后亲密收益 +30%（M24）。",
    "stateFeedback": "云端私宴飘字 亲密 +18、安全感 +12；财团洽谈成功解锁全国扩张前置。",
    "encounter": {
      "title": "偶遇·气场全开的财阀继承人",
      "tagsText": "1:1 肖像 + SSS 级老钱贵公子词条",
      "choices": [
        "洽谈跨国集团战略联名入 M27",
        "顶层香槟对饮开启高智商拉扯入 M24",
        "颔首离开。"
      ]
    }
  },
  {
    "id": "LOC_40",
    "num": 40,
    "districtId": "d06",
    "name": "临川银行总部",
    "category": "03 行政）（金融核心",
    "hoursText": "08:00–18:00",
    "openHours": [
      8,
      18
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_40.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "企业信贷审批窗",
        "icon": "ph-bank",
        "xPct": 22,
        "yPct": 58,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "企业信贷审批窗：选额度和期数申请低息商业贷表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "黑卡私人银行厅",
        "icon": "ph-credit-card",
        "xPct": 48,
        "yPct": 54,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "黑卡私人银行厅：净资产破千万验资开通黑卡（利率 -1.5%，范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "大额稳健理财台",
        "icon": "ph-wallet",
        "xPct": 74,
        "yPct": 60,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "大额稳健理财台：购入保本高息理财（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "征信与流水自助机",
        "icon": "ph-receipt",
        "xPct": 86,
        "yPct": 40,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "征信自助机：查负债率（范式 D）。",
        "paradigm": "D"
      }
    ],
    "logicSummary": "【融资核心】申请低息扩张贷、提前还贷、购买稳健大额理财（M15/M16）；净资产破千万解锁黑卡专属通道，贷款利率直降 -1.5%。",
    "stateFeedback": "贷款/黑卡生效弹 L2 战报，顶栏现金即时到账飘绿字并同步 M15 负债台账。",
    "encounter": {
      "title": "偶遇·斯文冷峻的私行副总裁",
      "tagsText": "1:1 肖像",
      "choices": [
        "结交金融盟友入 M03（授信额度翻倍）",
        "借理财咨询约共进晚餐入 M24",
        "持卡离开。"
      ]
    }
  },
  {
    "id": "LOC_41",
    "num": 41,
    "districtId": "d06",
    "name": "CBD 中央下沉广场",
    "category": "都市地标",
    "hoursText": "全天 24h",
    "openHours": [
      0,
      24
    ],
    "nightBonus": true,
    "is24h": true,
    "defaultImage": "assets/locations/loc_41.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "下沉精品咖啡座",
        "icon": "ph-coffee",
        "xPct": 22,
        "yPct": 64,
        "energyCost": 10,
        "estimatedHours": 2,
        "detail": "下沉精品咖啡座：观察 CBD 金领消费习惯（范式 D）",
        "paradigm": "D"
      },
      {
        "id": "hs_2",
        "label": "金融街雕塑广场",
        "icon": "ph-compass",
        "xPct": 48,
        "yPct": 56,
        "energyCost": 10,
        "estimatedHours": 2,
        "detail": "金融街雕塑广场：偶遇精英帅哥（范式 B）",
        "paradigm": "B"
      },
      {
        "id": "hs_3",
        "label": "地下奢品连廊",
        "icon": "ph-shopping-bag-open",
        "xPct": 74,
        "yPct": 66,
        "energyCost": 10,
        "estimatedHours": 2,
        "detail": "地下奢品连廊：快捷跳转 M29（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "摩天楼观景阶梯",
        "icon": "ph-buildings",
        "xPct": 86,
        "yPct": 44,
        "energyCost": 10,
        "estimatedHours": 2,
        "detail": "摩天楼观景阶梯：傍晚小憩（范式 C）。",
        "paradigm": "C"
      }
    ],
    "logicSummary": "商业线：免费调研 CBD 金领女性消费习惯，提升旗舰店套餐转化（M10）；情感线：偶遇高颜值精英男秘书/律师（M03/M13）。",
    "stateFeedback": "调研完成弹 L2 战报（CBD 门店套餐转化率 +8%）。",
    "encounter": {
      "title": "偶遇·西装革履的疲惫投行帅气秘书",
      "tagsText": "1:1 肖像",
      "choices": [
        "高薪挖角当运营总助入 M13",
        "递一杯热美式加微信入 M24",
        "微笑离开。"
      ]
    }
  },
  {
    "id": "LOC_42",
    "num": 42,
    "districtId": "d06",
    "name": "临川市税务局",
    "category": "01 行政）（市政生命线",
    "hoursText": "08:00–18:00",
    "openHours": [
      8,
      18
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_42.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "纳税申报抵扣窗",
        "icon": "ph-receipt",
        "xPct": 24,
        "yPct": 58,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "纳税申报抵扣窗：本月应缴税额明细 + 盟友减免勾选 + 一键申报表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "税收优惠政策台",
        "icon": "ph-coins",
        "xPct": 50,
        "yPct": 56,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "税收优惠政策台：核查高新/文创减税资格并偶遇专员（范式 A/B）",
        "paradigm": "A/B"
      },
      {
        "id": "hs_3",
        "label": "合规自查室",
        "icon": "ph-shield-check",
        "xPct": 74,
        "yPct": 60,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "合规自查室：一键排雷降稽查概率至 0%（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "完税证明自助机",
        "icon": "ph-stamp",
        "xPct": 86,
        "yPct": 40,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "完税证明机：打印黑卡/豪宅验资凭证（范式 A）。",
        "paradigm": "A"
      }
    ],
    "logicSummary": "【经营生命线】按月依法申报纳税（M15）、申领合法合规减免；按期完税提升 行业声望 并解锁黑卡/豪宅验资凭证，逾期触发重罚。",
    "stateFeedback": "完税后现金扣款飘红字、行业声望 +2，顶部弹 L2 战报（M15 本月已缴税亮绿灯）。",
    "encounter": {
      "title": "偶遇·禁欲系大企业税务专员",
      "tagsText": "1:1 肖像 + 严谨禁欲词条",
      "choices": [
        "递黑金名片结交人脉入 M03（稽查预警特权）",
        "借请教税务筹划约晚间咖啡入 M24",
        "礼貌道别。"
      ]
    }
  },
  {
    "id": "LOC_43",
    "num": 43,
    "districtId": "d06",
    "name": "临川市公安局",
    "category": "06 行政）（治安合规",
    "hoursText": "全天（备案日间）",
    "openHours": [
      0,
      24
    ],
    "nightBonus": true,
    "is24h": true,
    "defaultImage": "assets/locations/loc_43.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "特种行业治安备案",
        "icon": "ph-shield-check",
        "xPct": 24,
        "yPct": 58,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "特种行业治安备案：夜场/会所合规备案表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "监控联网核验台",
        "icon": "ph-eye",
        "xPct": 50,
        "yPct": 54,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "监控联网核验台：完成安防联网验收（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "纠纷与维权受理",
        "icon": "ph-gavel",
        "xPct": 74,
        "yPct": 62,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "纠纷维权受理：对恶意闹事/商业勒索立案反击（范式 D）",
        "paradigm": "D"
      },
      {
        "id": "hs_4",
        "label": "反偷拍报案窗",
        "icon": "ph-lock-key",
        "xPct": 86,
        "yPct": 40,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "反偷拍报案窗：针对越界狗仔强力立案降风险 -40%（范式 D）。",
        "paradigm": "D"
      }
    ],
    "logicSummary": "【合规必办】夜间娱乐/会所必须完成治安备案与监控联网（M17）；遭遇恶意闹事、商业勒索或极端狗仔越界偷拍时报警强力反制（M22/M24）。",
    "stateFeedback": "治安备案完成弹 L2 战报（M17 合规度满格）；反偷拍报案强力压降 M24 狗仔风险。",
    "encounter": {
      "title": "偶遇·冷峻锐利的经侦帅气警官",
      "tagsText": "1:1 肖像 + 正义压迫感词条",
      "choices": [
        "建立合规安防沟通渠道入 M03",
        "办完手续闲聊两句",
        "致谢离开。"
      ]
    }
  },
  {
    "id": "LOC_44",
    "num": 44,
    "districtId": "d06",
    "name": "中央超跑名车荟",
    "category": "顶奢车行",
    "hoursText": "10:00–22:00",
    "openHours": [
      10,
      22
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_44.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "限量超跑聚光展台",
        "icon": "ph-car-profile",
        "xPct": 24,
        "yPct": 62,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "限量超跑展台：全款提千万级黑曜石超跑表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "防弹礼宾迈巴赫区",
        "icon": "ph-crown",
        "xPct": 52,
        "yPct": 58,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "防弹礼宾迈巴赫区：配置门店 VIP 专车队（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "定制漆面皮革墙",
        "icon": "ph-palette",
        "xPct": 76,
        "yPct": 64,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "定制漆面皮革墙：专属刻字定制（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "隐秘签单室",
        "icon": "ph-key",
        "xPct": 86,
        "yPct": 40,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "隐秘签单室：结交顶级神豪（范式 B）。",
        "paradigm": "B"
      }
    ],
    "logicSummary": "购置千万级超跑与防弹礼宾车（入 资产.座驾列表），配置门店尊享接送后 CBD 门店客单价上限 +25%，并触发顶流排面加成。",
    "stateFeedback": "提车触发 L3 奢品典藏战报，CBD 门店客单价上限 +25%，写入 资产.座驾列表。",
    "encounter": {
      "title": "偶遇·海外归来的超跑俱乐部男会长",
      "tagsText": "1:1 肖像",
      "choices": [
        "联合举办超跑男模派对入 M27",
        "签单室香槟共庆入 M24",
        "驾车离开。"
      ]
    }
  },
  {
    "id": "LOC_45",
    "num": 45,
    "districtId": "d06",
    "name": "CBD 云端天际置业中心",
    "category": "住宅置业(5)",
    "hoursText": "10:00–21:00",
    "openHours": [
      10,
      21
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_45.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "360°天际沙盘",
        "icon": "ph-buildings",
        "xPct": 24,
        "yPct": 54,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "360°天际沙盘：对比国金公馆/天玺壹号等 5 大云端大平层（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "云端大平层实景厅",
        "icon": "ph-armchair",
        "xPct": 50,
        "yPct": 50,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "云端实景厅：携私宠俯瞰夜景看房（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_3",
        "label": "私人雪茄酒廊",
        "icon": "ph-wine",
        "xPct": 75,
        "yPct": 62,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "私人雪茄酒廊：高端商务洽谈（范式 D）",
        "paradigm": "D"
      },
      {
        "id": "hs_4",
        "label": "黑卡验资签约室",
        "icon": "ph-lock-key",
        "xPct": 86,
        "yPct": 40,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "黑卡验资签约室：验资购置顶级天际行馆（范式 A）。",
        "paradigm": "A"
      }
    ],
    "logicSummary": "聚合国金公馆/天玺壹号/云端名邸/金茂府/中央御庭 5 大云端豪宅；购置后精力恢复大幅提升，成为女帝加班密会顶级行馆（M02/M24）。",
    "stateFeedback": "置业成功弹 L2 战报，解锁 80 层云端私密行馆，自然回精 +35%。",
    "encounter": {
      "title": "偶遇·优雅知性的顶豪资产女掌舵",
      "tagsText": "1:1 富婆肖像",
      "choices": [
        "发展为最高级黑金 VIP 入 M18",
        "互通顶层房产资源入 M03",
        "告别。"
      ]
    }
  },
  {
    "id": "LOC_46",
    "num": 46,
    "districtId": "d07",
    "name": "临川悬崖度假酒店",
    "category": "疗愈地标",
    "hoursText": "全天 24h",
    "openHours": [
      0,
      24
    ],
    "nightBonus": true,
    "is24h": true,
    "defaultImage": "assets/locations/loc_46.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "悬崖无边泳池",
        "icon": "ph-drop",
        "xPct": 24,
        "yPct": 58,
        "energyCost": 0,
        "estimatedHours": 2,
        "detail": "悬崖无边泳池：放松回精或偶遇阳光泳池型男（范式 B/C）",
        "paradigm": "B/C"
      },
      {
        "id": "hs_2",
        "label": "海景芳疗 SPA 馆",
        "icon": "ph-flower-lotus",
        "xPct": 50,
        "yPct": 54,
        "energyCost": 0,
        "estimatedHours": 2,
        "detail": "海景芳疗 SPA 馆：女帝/双人极致疗愈回精 +40（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_3",
        "label": "沙滩落日酒吧",
        "icon": "ph-sun-horizon",
        "xPct": 74,
        "yPct": 64,
        "energyCost": 0,
        "estimatedHours": 2,
        "detail": "沙滩落日酒吧：18:00 后落日微醺约会（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_4",
        "label": "独栋悬崖套房",
        "icon": "ph-bed",
        "xPct": 86,
        "yPct": 40,
        "energyCost": 0,
        "estimatedHours": 2,
        "detail": "独栋悬崖套房：高隐秘度过夜私会（范式 C）。",
        "paradigm": "C"
      }
    ],
    "logicSummary": "商业线：观摩顶级疗愈流程提升高端门店服务溢价（M07）；个人/情感线：高效回满精力（+40）与消除疲劳，携私宠包栋度假隐秘度极高（M24）。",
    "stateFeedback": "SPA 疗愈飘字 精力 +40、熬夜疲劳清空；悬崖私会飘字 亲密 +16、隐秘度 +25。",
    "encounter": {
      "title": "偶遇·小麦色肌肤泰国/混血驻店调酒师",
      "tagsText": "1:1 肖像 + 热带荷尔蒙词条",
      "choices": [
        "挖角至度假湾旗舰酒吧入 M13",
        "落日吧台点特调互留微信入 M24",
        "微笑离开。"
      ]
    }
  },
  {
    "id": "LOC_47",
    "num": 47,
    "districtId": "d07",
    "name": "私人游艇俱乐部",
    "category": "名流地标",
    "hoursText": "09:00–24:00",
    "openHours": [
      9,
      24
    ],
    "nightBonus": true,
    "is24h": false,
    "defaultImage": "assets/locations/loc_47.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "游艇泊位租赁处",
        "icon": "ph-sailboat",
        "xPct": 22,
        "yPct": 60,
        "energyCost": 25,
        "estimatedHours": 2,
        "detail": "游艇泊位租赁处：租艇/购艇表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "甲板香槟派对区",
        "icon": "ph-champagne",
        "xPct": 50,
        "yPct": 56,
        "energyCost": 25,
        "estimatedHours": 2,
        "detail": "甲板香槟派对区：举办「女王海上 VIP 派对」收割大额充值表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "海钓潜水装备库",
        "icon": "ph-compass",
        "xPct": 74,
        "yPct": 64,
        "energyCost": 25,
        "estimatedHours": 2,
        "detail": "海钓潜水库：携私宠出海独处（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_4",
        "label": "船长会员会所",
        "icon": "ph-crown",
        "xPct": 86,
        "yPct": 40,
        "energyCost": 25,
        "estimatedHours": 2,
        "detail": "船长会员会所：结识跨国名流（范式 B）。",
        "paradigm": "B"
      }
    ],
    "logicSummary": "商业线：包艇举办「女王海上 VIP 派对」一次性收割大额黑金充值（M18/M15）；情感线：出海私密伴游，零狗仔干扰（M24 隐秘+25）。",
    "stateFeedback": "海上派对结束触发 L3 丰收战报，一次性入账巨额黑金会员充值；出海私会零狗仔干扰。",
    "encounter": {
      "title": "偶遇·深邃蓝眼欧美私人游艇船长",
      "tagsText": "1:1 肖像 + 欧美硬汉绅士词条",
      "choices": [
        "聘为私人游艇御用船长兼星探邀约入 M13",
        "甲板迎海风共饮香槟入 M24",
        "登岸离开。"
      ]
    }
  },
  {
    "id": "LOC_48",
    "num": 48,
    "districtId": "d07",
    "name": "滨海免税购物中心",
    "category": "度假商圈",
    "hoursText": "10:00–22:00",
    "openHours": [
      10,
      22
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_48.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "度假高定买手店",
        "icon": "ph-dress",
        "xPct": 24,
        "yPct": 58,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "度假高定买手店：免税购入 M29 穿搭享额外 9 折（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "腕表珠宝免税厅",
        "icon": "ph-watch",
        "xPct": 50,
        "yPct": 56,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "腕表珠宝免税厅：免税买陀飞轮/珠宝赠私宠（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "海景法式甜品屋",
        "icon": "ph-cake",
        "xPct": 74,
        "yPct": 64,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "海景法式甜品屋：携私宠悠闲下午茶（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_4",
        "label": "棕榈艺术中庭",
        "icon": "ph-sparkle",
        "xPct": 86,
        "yPct": 42,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "棕榈艺术中庭：偶遇外籍游客（范式 B）。",
        "paradigm": "B"
      }
    ],
    "logicSummary": "商业线：免税采购高端伴手礼降本；个人线：享免税折扣购置 M29 腕表珠宝赠予私宠（叠享黑金折扣）。",
    "stateFeedback": "免税购礼省钱飘字并同步更新 M24 赠礼账单与亲密暴涨。",
    "encounter": {
      "title": "偶遇·中东皇室背景的异域贵公子",
      "tagsText": "1:1 肖像 + 中东异域王室词条",
      "choices": [
        "邀约体验黑卡私人俱乐部入 M18",
        "M27",
        "珠宝厅偶遇搭讪入 M24"
      ]
    }
  },
  {
    "id": "LOC_49",
    "num": 49,
    "districtId": "d07",
    "name": "湾区海岸音乐广场",
    "category": "海岸夜景",
    "hoursText": "14:00–24:00",
    "openHours": [
      14,
      24
    ],
    "nightBonus": true,
    "is24h": false,
    "defaultImage": "assets/locations/loc_49.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "海岸篝火舞台",
        "icon": "ph-flame",
        "xPct": 24,
        "yPct": 60,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "海岸篝火舞台：联名海滨音乐节推广表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "海风手作市集",
        "icon": "ph-gift",
        "xPct": 50,
        "yPct": 64,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "海风手作市集：买定制手链安抚私宠（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_3",
        "label": "观海木长廊",
        "icon": "ph-moon-stars",
        "xPct": 74,
        "yPct": 56,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "观海木长廊：深夜听浪散步降醋意（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_4",
        "label": "沙滩露天影幕",
        "icon": "ph-film-strip",
        "xPct": 86,
        "yPct": 40,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "沙滩露天影幕：零压力浪漫约会（范式 C）。",
        "paradigm": "C"
      }
    ],
    "logicSummary": "商业线：联名海滨音乐节收割跨城游客客流（M23/M27）；情感线：夜间看海边露天电影，轻松缓解多人修罗场紧绷氛围（M24 醋意-15）。",
    "stateFeedback": "音乐节弹 L2 战报（全城跨城客流 +20%）；沙滩约会飘字 醋意 -15、亲密 +10。",
    "encounter": {
      "title": "偶遇·阳光治愈系吉他弹唱海归",
      "tagsText": "1:1 肖像",
      "choices": [
        "邀约度假酒店驻唱入 M13",
        "并肩坐沙滩看露天电影入 M24",
        "挥手离开。"
      ]
    }
  },
  {
    "id": "LOC_50",
    "num": 50,
    "districtId": "d07",
    "name": "海上玻璃景观餐厅",
    "category": "顶奢约会",
    "hoursText": "11:00–24:00",
    "openHours": [
      11,
      24
    ],
    "nightBonus": true,
    "is24h": false,
    "defaultImage": "assets/locations/loc_50.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "海底玻璃包厢",
        "icon": "ph-diamond",
        "xPct": 24,
        "yPct": 62,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "海底玻璃包厢：顶级私密告白/续约圣地（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_2",
        "label": "星空露台座",
        "icon": "ph-moon-stars",
        "xPct": 52,
        "yPct": 48,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "星空露台座：18:00 后浪漫度拉满 +30%（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_3",
        "label": "顶级侍酒师台",
        "icon": "ph-wine",
        "xPct": 76,
        "yPct": 58,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "顶级侍酒师台：商务宴请跨国合作方表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "水上钢琴区",
        "icon": "ph-music-notes",
        "xPct": 86,
        "yPct": 42,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "水上钢琴区：点曲制造惊喜（范式 C）。",
        "paradigm": "C"
      }
    ],
    "logicSummary": "商业线：宴请跨国合作方与顶级 VIP，商业谈判成功率 +20%（M21/M27）；情感线：全城最高浪漫度约会/告白圣地（M24 亲密+18）。",
    "stateFeedback": "商务宴请弹 L2 战报（下一次 M21/M27 谈判成功率 +20%）；海底包厢飘字 亲密 +18。",
    "encounter": {
      "title": "偶遇·法式优雅首席侍酒师",
      "tagsText": "1:1 肖像 + 欧美绅士词条",
      "choices": [
        "重金挖角至顶奢会所入 M13",
        "品鉴年份红酒互留联络入 M24",
        "致谢离开。"
      ]
    }
  },
  {
    "id": "LOC_51",
    "num": 51,
    "districtId": "d07",
    "name": "出入境管理局",
    "category": "12 行政）（涉外合规",
    "hoursText": "08:00–18:00",
    "openHours": [
      8,
      18
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_51.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "外籍人才工签窗",
        "icon": "ph-passport",
        "xPct": 24,
        "yPct": 58,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "外籍人才工签窗：勾选韩/日/泰/欧美/混血/中东男模批量办工签表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "跨境商务备案台",
        "icon": "ph-globe",
        "xPct": 50,
        "yPct": 56,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "跨境商务备案台：解锁海外品牌跨界资质（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "护照加急专窗",
        "icon": "ph-airplane-tilt",
        "xPct": 74,
        "yPct": 60,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "护照加急专窗：解锁海外旅拍/采购特权（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "涉外合规咨询",
        "icon": "ph-shield-check",
        "xPct": 86,
        "yPct": 40,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "涉外合规咨询：查外籍用工风控（范式 D）。",
        "paradigm": "D"
      }
    ],
    "logicSummary": "【跨国解锁】为韩国/日本/泰国/欧美/混血/中东外籍男模办理合法工签（M13/M17，未办录用触发停业罚单）；解锁海外跨界联名通道（M27）。",
    "stateFeedback": "工签核发弹 L2 战报（外籍 S/SSS 男模合法上岗，解除停业风险）。",
    "encounter": {
      "title": "偶遇·流利五语的涉外女翻译官",
      "tagsText": "1:1 肖像",
      "choices": [
        "结交涉外人脉入 M03（外籍工签免排队）",
        "聘为外籍男模语言培训顾问",
        "办完离开。"
      ]
    }
  },
  {
    "id": "LOC_52",
    "num": 52,
    "districtId": "d07",
    "name": "湾区敞篷名车行",
    "category": "度假车行",
    "hoursText": "09:00–21:00",
    "openHours": [
      9,
      21
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_52.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "海风敞篷跑车区",
        "icon": "ph-car-profile",
        "xPct": 24,
        "yPct": 62,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "海风敞篷跑车区：提珍珠白双门敞篷表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "豪华越野房车区",
        "icon": "ph-suitcase-rolling",
        "xPct": 50,
        "yPct": 58,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "豪华越野房车区：购外拍专用房车（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "游艇拖车定制角",
        "icon": "ph-sailboat",
        "xPct": 75,
        "yPct": 64,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "游艇拖车配件角：配套游艇出行装备（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "沿海试驾发车道",
        "icon": "ph-sun",
        "xPct": 86,
        "yPct": 40,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "沿海试驾发车道：携私宠沿海兜风（范式 C）。",
        "paradigm": "C"
      }
    ],
    "logicSummary": "购置珍珠白双门敞篷跑车与海滨外拍房车（入 资产.座驾列表），在度假湾区出行魅力与社交曝光拉满。",
    "stateFeedback": "提车入 资产.座驾列表 并弹 L2 战报，度假湾区出行魅力加成。",
    "encounter": {
      "title": "偶遇·热爱冲浪的混血帅气试驾师",
      "tagsText": "1:1 肖像",
      "choices": [
        "邀约拍海滨度假广告片入 M13",
        "沿着海岸线并肩兜风入 M24",
        "告别。"
      ]
    }
  },
  {
    "id": "LOC_53",
    "num": 53,
    "districtId": "d07",
    "name": "湾区海景墅区置业中心",
    "category": "住宅置业(5)",
    "hoursText": "09:00–20:00",
    "openHours": [
      9,
      20
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_53.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "半岛海岸沙盘",
        "icon": "ph-buildings",
        "xPct": 24,
        "yPct": 58,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "半岛海岸沙盘：对比棕榈湾/浪琴墅等 5 大海景独栋（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "私人海滩实景窗",
        "icon": "ph-sun-horizon",
        "xPct": 50,
        "yPct": 52,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "私人海滩实景窗：体验私家海滩隐秘性（范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_3",
        "label": "游艇泊位配售台",
        "icon": "ph-sailboat",
        "xPct": 75,
        "yPct": 62,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "游艇泊位配售台：买房赠游艇泊位优惠（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "独栋置业签约室",
        "icon": "ph-key",
        "xPct": 86,
        "yPct": 40,
        "energyCost": 15,
        "estimatedHours": 2,
        "detail": "独栋置业签约室：购置海岛别墅（范式 A）。",
        "paradigm": "A"
      }
    ],
    "logicSummary": "聚合棕榈湾/海月湾/蓝湾度假村/御海公馆/浪琴墅 5 大海景独栋；购置后解锁「海岛私人度假邀约」并显著提升自然回精（M02/M24）。",
    "stateFeedback": "置业成功触发 L3 典藏战报，解锁「海岛私人度假邀约」，每日回精拉满。",
    "encounter": {
      "title": "偶遇·神秘低调的湾区岛主继承人",
      "tagsText": "1:1 肖像",
      "choices": [
        "结交顶层湾区盟友入 M03",
        "邀约私家海滩落日酒会入 M24",
        "离开。"
      ]
    }
  },
  {
    "id": "LOC_54",
    "num": 54,
    "districtId": "d08",
    "name": "临川名品中心",
    "category": "顶奢殿堂",
    "hoursText": "10:00–22:00",
    "openHours": [
      10,
      22
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_54.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "全球限量高定厅",
        "icon": "ph-dress",
        "xPct": 24,
        "yPct": 56,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "全球限量高定厅：闭门选购镇店战袍/高定礼服表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "私人珠宝鉴赏室",
        "icon": "ph-diamond",
        "xPct": 50,
        "yPct": 58,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "私人珠宝鉴赏室：定制绝版珠宝赠私宠（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "专属造型顾问间",
        "icon": "ph-sparkle",
        "xPct": 74,
        "yPct": 60,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "专属造型顾问间：女帝形象大升级（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "闭门下午茶室",
        "icon": "ph-champagne",
        "xPct": 86,
        "yPct": 42,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "闭门下午茶室：老钱名媛隐秘社交（范式 B）。",
        "paradigm": "B"
      }
    ],
    "logicSummary": "商业线：采购镇店高定礼服赋予头牌永久客单加成（M07/M12）；个人线：闭门清场尊享购物，大幅提升老钱圈层认可度（M23）。",
    "stateFeedback": "镇店战袍装配弹 L2 战报（指定头牌单客上限突破）；下午茶拉升老钱声望。",
    "encounter": {
      "title": "偶遇·全球顶奢品牌亚太区帅气总裁",
      "tagsText": "1:1 肖像 + 顶级贵族词条",
      "choices": [
        "敲定高奢品牌联名入 M27",
        "闭门茶室私密对谈入 M24",
        "优雅告别。"
      ]
    }
  },
  {
    "id": "LOC_55",
    "num": 55,
    "districtId": "d08",
    "name": "品牌总部大厦",
    "category": "08 行政）（集团中枢",
    "hoursText": "08:00–21:00",
    "openHours": [
      8,
      21
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_55.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "集团注册审批厅",
        "icon": "ph-building-office",
        "xPct": 24,
        "yPct": 58,
        "energyCost": 25,
        "estimatedHours": 2,
        "detail": "集团注册审批厅：满足门槛一键晋升控股集团表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "顶层董事长办公室",
        "icon": "ph-crown",
        "xPct": 50,
        "yPct": 40,
        "energyCost": 25,
        "estimatedHours": 2,
        "detail": "顶层董事长办公室：召开季度董事会分红（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "品牌荣誉博物馆",
        "icon": "ph-trophy",
        "xPct": 74,
        "yPct": 56,
        "energyCost": 25,
        "estimatedHours": 2,
        "detail": "品牌荣誉博物馆：陈列成就勋章（范式 D）",
        "paradigm": "D"
      },
      {
        "id": "hs_4",
        "label": "全城连锁调度屏",
        "icon": "ph-squares-four",
        "xPct": 86,
        "yPct": 64,
        "energyCost": 25,
        "estimatedHours": 2,
        "detail": "全城连锁调度屏：一键跨区调拨全城王牌员工（范式 A）。",
        "paradigm": "A"
      }
    ],
    "logicSummary": "【终局跃迁】办理企业集团升级（阶段 3→4）、注册子公司、启用全 8 区跨店一键调度王牌员工（M26 核心据点）。",
    "stateFeedback": "集团晋升触发 L3 商业帝国跃迁全屏庆贺 Modal，解锁阶段 4 控股帝国特权。",
    "encounter": {
      "title": "偶遇·商界传奇女董事长前辈",
      "tagsText": "1:1 霸气女性肖像",
      "choices": [
        "获授行业顶层背书入 M03（商业名望 +50）",
        "探讨并购大局",
        "致敬离开。"
      ]
    }
  },
  {
    "id": "LOC_56",
    "num": 56,
    "districtId": "d08",
    "name": "临川艺术馆",
    "category": "传世收藏",
    "hoursText": "10:00–20:00",
    "openHours": [
      10,
      20
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_56.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "珍品拍卖预展厅",
        "icon": "ph-gavel",
        "xPct": 24,
        "yPct": 56,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "珍品拍卖预展厅：竞拍稀世藏品陈列旗舰店表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "私人藏家沙龙",
        "icon": "ph-wine",
        "xPct": 50,
        "yPct": 60,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "私人藏家沙龙：老钱阶层隐秘社交（范式 B）",
        "paradigm": "B"
      },
      {
        "id": "hs_3",
        "label": "古董修复鉴赏室",
        "icon": "ph-magnifying-glass",
        "xPct": 74,
        "yPct": 58,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "古董修复鉴赏室：鉴定古董提升估值（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "银杏庭院雕塑廊",
        "icon": "ph-flower",
        "xPct": 86,
        "yPct": 42,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "银杏庭院雕塑廊：私密静谧约会（范式 C）。",
        "paradigm": "C"
      }
    ],
    "logicSummary": "商业线：竞拍稀世艺术品陈列旗舰会所，永久提升品牌估值与老钱声望（M23/M26）；情感线：偶遇神秘顶级藏家触发高智商博弈。",
    "stateFeedback": "拍得稀世藏品弹 L2 战报（品牌估值大涨，老钱美誉度满级）。",
    "encounter": {
      "title": "偶遇·深不可测的神秘古董男藏家",
      "tagsText": "1:1 肖像 + 儒雅老钱词条",
      "choices": [
        "结交拍卖行内线入 M03",
        "庭院对弈开启高智商博弈入 M24",
        "颔首离开。"
      ]
    }
  },
  {
    "id": "LOC_57",
    "num": 57,
    "districtId": "d08",
    "name": "顶级私密会所",
    "category": "行业天花板",
    "hoursText": "16:00–24:00",
    "openHours": [
      16,
      24
    ],
    "nightBonus": true,
    "is24h": false,
    "defaultImage": "assets/locations/loc_57.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "雪茄威士忌厅",
        "icon": "ph-wine",
        "xPct": 24,
        "yPct": 58,
        "energyCost": 25,
        "estimatedHours": 2,
        "detail": "雪茄威士忌厅：验资入场体验行业天花板服务（范式 D）",
        "paradigm": "D"
      },
      {
        "id": "hs_2",
        "label": "地下恒温红酒窖",
        "icon": "ph-key",
        "xPct": 50,
        "yPct": 64,
        "energyCost": 25,
        "estimatedHours": 2,
        "detail": "地下恒温红酒窖：存酒建立顶级社交局（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "名流私密牌室",
        "icon": "ph-chess-knight",
        "xPct": 74,
        "yPct": 54,
        "energyCost": 25,
        "estimatedHours": 2,
        "detail": "名流私密牌室：暗访偷师顶级标准或谈收购（范式 D）",
        "paradigm": "D"
      },
      {
        "id": "hs_4",
        "label": "隐秘百年花园亭",
        "icon": "ph-lock-key",
        "xPct": 86,
        "yPct": 40,
        "energyCost": 25,
        "estimatedHours": 2,
        "detail": "隐秘百年花园亭：最高级别零狗仔密会（范式 C）。",
        "paradigm": "C"
      }
    ],
    "logicSummary": "商业线：暗访行业天花板级标杆偷师顶级服务标准，声望达标后可在 M16 发起收购；社交线：结交全城最高阶层权贵与名媛（M03/M18）。",
    "stateFeedback": "暗访偷师解锁旗舰店终极服务标准；收购意向直接同步至 M16 并购竞品。",
    "encounter": {
      "title": "偶遇·手握半城脉络的会所神秘掌权人",
      "tagsText": "1:1 肖像 + SSS 级大佬词条",
      "choices": [
        "谈判强强联合",
        "并购入 M16",
        "M20"
      ]
    }
  },
  {
    "id": "LOC_58",
    "num": 58,
    "districtId": "d08",
    "name": "审计师事务所",
    "category": "13 行政）（上市合规",
    "hoursText": "08:00–19:00",
    "openHours": [
      8,
      19
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_58.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "IPO 上市辅导室",
        "icon": "ph-trend-up",
        "xPct": 24,
        "yPct": 56,
        "energyCost": 25,
        "estimatedHours": 2,
        "detail": "IPO 上市辅导室：启动集团上市敲钟终局流程表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "财务内控审计窗",
        "icon": "ph-clipboard-text",
        "xPct": 50,
        "yPct": 58,
        "energyCost": 25,
        "estimatedHours": 2,
        "detail": "财务内控审计窗：出具权威审计报告清零财务隐患（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "集团估值评估台",
        "icon": "ph-scales",
        "xPct": 74,
        "yPct": 60,
        "energyCost": 25,
        "estimatedHours": 2,
        "detail": "集团估值评估台：生成官方估值翻倍报告（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "尽职调查档案室",
        "icon": "ph-file-text",
        "xPct": 86,
        "yPct": 40,
        "energyCost": 25,
        "estimatedHours": 2,
        "detail": "尽职调查档案室：对并购对手或联姻对象做背景尽调（范式 D）。",
        "paradigm": "D"
      }
    ],
    "logicSummary": "【上市终局必备】出具权威年度审计报告彻底清除财务隐雷、完成集团 IPO 敲钟（触发 8 大终局之巅峰霸业，M26/M28）；支持对联姻/并购对象尽调。",
    "stateFeedback": "IPO 敲钟达成触发 L3 终局典藏 Modal（巅峰霸业结局）；尽调完成揭示对手隐藏负债。",
    "encounter": {
      "title": "偶遇·四大国际所冷面金牌男合伙人",
      "tagsText": "1:1 肖像 + 禁欲精英词条",
      "choices": [
        "聘为集团上市保荐顾问入 M03",
        "深夜加班审计室共饮手冲咖啡入 M24",
        "签字离开。"
      ]
    }
  },
  {
    "id": "LOC_59",
    "num": 59,
    "districtId": "d08",
    "name": "皇室御用车行",
    "category": "顶级定制",
    "hoursText": "10:00–20:00",
    "openHours": [
      10,
      20
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_59.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "手工皮革定制工坊",
        "icon": "ph-wrench",
        "xPct": 24,
        "yPct": 60,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "手工皮革定制工坊：定制「女帝号」专属徽标内饰表单（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "皇室礼宾车展位",
        "icon": "ph-crown",
        "xPct": 52,
        "yPct": 56,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "皇室礼宾车展位：提走全球限量级座驾（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "私人车库管家台",
        "icon": "ph-key",
        "xPct": 76,
        "yPct": 62,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "私人车库管家台：一键管理全城豪车配车归属（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_4",
        "label": "绝密交付厅",
        "icon": "ph-lock-key",
        "xPct": 86,
        "yPct": 40,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "绝密交付厅：隐秘交车仪式（范式 C）。",
        "paradigm": "C"
      }
    ],
    "logicSummary": "定制全球唯一「女帝号」涂装座驾（入 资产.座驾列表），驾临全城任意高端街区与会所均免验资直通黑卡通道。",
    "stateFeedback": "「女帝号」交付触发 L3 典藏通知，全城任意高端街区与会所免验资直通 VIP。",
    "encounter": {
      "title": "偶遇·欧洲皇室御用老牌工匠继承人",
      "tagsText": "1:1 肖像 + 欧美老钱词条",
      "choices": [
        "达成跨界高定联名入 M27",
        "绝密交付厅共品香槟入 M24",
        "驾车驶离。"
      ]
    }
  },
  {
    "id": "LOC_60",
    "num": 60,
    "districtId": "d08",
    "name": "顶级庄园置业中心",
    "category": "传世庄园(5)",
    "hoursText": "10:00–20:00",
    "openHours": [
      10,
      20
    ],
    "nightBonus": false,
    "is24h": false,
    "defaultImage": "assets/locations/loc_60.webp",
    "hotspots": [
      {
        "id": "hs_1",
        "label": "百年庄园雕花铁门",
        "icon": "ph-house-line",
        "xPct": 24,
        "yPct": 56,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "百年庄园雕花铁门：验资预览檀宫/御翠园等 5 大传世庄园（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_2",
        "label": "私人马场高尔夫沙盘",
        "icon": "ph-horse",
        "xPct": 50,
        "yPct": 54,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "私人马场高尔夫沙盘：定制庄园私享设施（范式 A）",
        "paradigm": "A"
      },
      {
        "id": "hs_3",
        "label": "传世宴会舞厅",
        "icon": "ph-champagne",
        "xPct": 74,
        "yPct": 60,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "传世宴会舞厅：筹办「全城名流年度盛典」（可同时邀全部私宠同席，范式 C）",
        "paradigm": "C"
      },
      {
        "id": "hs_4",
        "label": "家族信托签约室",
        "icon": "ph-certificate",
        "xPct": 86,
        "yPct": 40,
        "energyCost": 20,
        "estimatedHours": 2,
        "detail": "家族信托签约室：设立永续家族信托（范式 A）。",
        "paradigm": "A"
      }
    ],
    "logicSummary": "聚合檀宫/御翠园/爵仕庄园/翡翠湖/林荫道壹号 5 大传世私家园林庄园；购置后可举办「全城名流年度盛典」，邀请全部私宠同席（终局大圆满或终极修罗场触发点，M24/M28）。",
    "stateFeedback": "购入传世庄园并举办年度盛典触发 L3 终局盛典 Modal（依据 M24 醋意与安全感判定「后宫大圆满」或「终极修罗场」大结局）。",
    "encounter": {
      "title": "偶遇·百年庄园优雅英伦男大管家",
      "tagsText": "1:1 肖像 + 老钱管家词条",
      "choices": [
        "聘为庄园总管入 M13（全私宠安全感月 +10）",
        "漫步庄园玫瑰园深谈入 M24",
        "签下地契。"
      ]
    }
  }
];

export const BUSINESS_FORMATS = [
  {
    "id": "fmt_01",
    "name": "执事主题咖啡馆",
    "sector": "萌系餐饮与打卡引流",
    "icon": "coffee",
    "baseTicket": 280,
    "minDecor": 1,
    "unlockFame": 0,
    "synergy": "二次元街区"
  },
  {
    "id": "fmt_02",
    "name": "制茶男团茶饮铺",
    "sector": "萌系餐饮与打卡引流",
    "icon": "leaf",
    "baseTicket": 240,
    "minDecor": 1,
    "unlockFame": 0,
    "synergy": "步行商圈"
  },
  {
    "id": "fmt_03",
    "name": "男仆甜品下午茶沙龙",
    "sector": "萌系餐饮与打卡引流",
    "icon": "cake",
    "baseTicket": 320,
    "minDecor": 1,
    "unlockFame": 0,
    "synergy": "购物中心"
  },
  {
    "id": "fmt_04",
    "name": "肌肉男烤肉居酒屋",
    "sector": "萌系餐饮与打卡引流",
    "icon": "fire",
    "baseTicket": 460,
    "minDecor": 1,
    "unlockFame": 0,
    "synergy": "美食夜市"
  },
  {
    "id": "fmt_05",
    "name": "治愈系猫咖男模馆",
    "sector": "萌系餐饮与打卡引流",
    "icon": "cat",
    "baseTicket": 340,
    "minDecor": 1,
    "unlockFame": 0,
    "synergy": "文创街区"
  },
  {
    "id": "fmt_06",
    "name": "男子概念主题餐厅",
    "sector": "萌系餐饮与打卡引流",
    "icon": "sparkle",
    "baseTicket": 520,
    "minDecor": 2,
    "unlockFame": 30,
    "synergy": "动漫圣地"
  },
  {
    "id": "fmt_07",
    "name": "男模花艺微醺餐吧",
    "sector": "萌系餐饮与打卡引流",
    "icon": "flower-lotus",
    "baseTicket": 560,
    "minDecor": 2,
    "unlockFame": 30,
    "synergy": "艺术街区"
  },
  {
    "id": "fmt_08",
    "name": "帅哥DJ夜宵精酿铺",
    "sector": "萌系餐饮与打卡引流",
    "icon": "wine",
    "baseTicket": 480,
    "minDecor": 1,
    "unlockFame": 20,
    "synergy": "夜宵广场"
  },
  {
    "id": "fmt_09",
    "name": "恋陪本剧本杀馆",
    "sector": "沉浸陪玩与伴游体验",
    "icon": "book-open",
    "baseTicket": 1200,
    "minDecor": 2,
    "unlockFame": 40,
    "synergy": "大学城"
  },
  {
    "id": "fmt_10",
    "name": "男模护卫沉浸密室",
    "sector": "沉浸陪玩与伴游体验",
    "icon": "compass",
    "baseTicket": 1400,
    "minDecor": 2,
    "unlockFame": 60,
    "synergy": "潮玩中心"
  },
  {
    "id": "fmt_11",
    "name": "线下电竞陪练包厢馆",
    "sector": "沉浸陪玩与伴游体验",
    "icon": "lightning",
    "baseTicket": 880,
    "minDecor": 1,
    "unlockFame": 30,
    "synergy": "电竞街区"
  },
  {
    "id": "fmt_12",
    "name": "声控采耳与树洞助眠馆",
    "sector": "沉浸陪玩与伴游体验",
    "icon": "moon",
    "baseTicket": 1100,
    "minDecor": 2,
    "unlockFame": 50,
    "synergy": "白领CBD"
  },
  {
    "id": "fmt_13",
    "name": "男友视角高定陪拍馆",
    "sector": "沉浸陪玩与伴游体验",
    "icon": "camera",
    "baseTicket": 2200,
    "minDecor": 2,
    "unlockFame": 70,
    "synergy": "网红地标"
  },
  {
    "id": "fmt_14",
    "name": "文旅景区帅哥伴游社",
    "sector": "沉浸陪玩与伴游体验",
    "icon": "map-pin",
    "baseTicket": 2600,
    "minDecor": 2,
    "unlockFame": 90,
    "synergy": "度假景区"
  },
  {
    "id": "fmt_15",
    "name": "“一日男友”租借事务所",
    "sector": "沉浸陪玩与伴游体验",
    "icon": "heart",
    "baseTicket": 3000,
    "minDecor": 3,
    "unlockFame": 110,
    "synergy": "繁华商圈"
  },
  {
    "id": "fmt_16",
    "name": "私教男神塑形普拉提馆",
    "sector": "沉浸陪玩与伴游体验",
    "icon": "barbell",
    "baseTicket": 1600,
    "minDecor": 2,
    "unlockFame": 50,
    "synergy": "高端社区"
  },
  {
    "id": "fmt_17",
    "name": "地下男团 Livehouse",
    "sector": "夜场公关与偶像演艺",
    "icon": "microphone-stage",
    "baseTicket": 1800,
    "minDecor": 2,
    "unlockFame": 80,
    "synergy": "演艺街区"
  },
  {
    "id": "fmt_18",
    "name": "男团直播演播基地",
    "sector": "夜场公关与偶像演艺",
    "icon": "broadcast",
    "baseTicket": 2400,
    "minDecor": 2,
    "unlockFame": 100,
    "synergy": "直播产业园"
  },
  {
    "id": "fmt_19",
    "name": "国风美男沉浸剧场",
    "sector": "夜场公关与偶像演艺",
    "icon": "palette",
    "baseTicket": 2600,
    "minDecor": 2,
    "unlockFame": 110,
    "synergy": "古风街区"
  },
  {
    "id": "fmt_20",
    "name": "帅哥芳香 SPA 精油馆",
    "sector": "夜场公关与偶像演艺",
    "icon": "drop",
    "baseTicket": 3200,
    "minDecor": 2,
    "unlockFame": 120,
    "synergy": "金融CBD"
  },
  {
    "id": "fmt_21",
    "name": "微醺爵士男模清吧",
    "sector": "夜场公关与偶像演艺",
    "icon": "music-notes",
    "baseTicket": 3600,
    "minDecor": 2,
    "unlockFame": 130,
    "synergy": "使馆外滩区"
  },
  {
    "id": "fmt_22",
    "name": "VIP 私密男模 KTV",
    "sector": "夜场公关与偶像演艺",
    "icon": "film-strip",
    "baseTicket": 5200,
    "minDecor": 3,
    "unlockFame": 160,
    "synergy": "娱乐核心区"
  },
  {
    "id": "fmt_23",
    "name": "日式男公关俱乐部",
    "sector": "夜场公关与偶像演艺",
    "icon": "martini",
    "baseTicket": 7800,
    "minDecor": 3,
    "unlockFame": 200,
    "synergy": "不夜城中心"
  },
  {
    "id": "fmt_24",
    "name": "高定燕尾服侍酒廊",
    "sector": "夜场公关与偶像演艺",
    "icon": "champagne",
    "baseTicket": 6400,
    "minDecor": 3,
    "unlockFame": 180,
    "synergy": "奢侈品街区"
  },
  {
    "id": "fmt_25",
    "name": "会员制私密公关会所",
    "sector": "高净值私人俱乐部与娱乐集团",
    "icon": "crown",
    "baseTicket": 18000,
    "minDecor": 3,
    "unlockFame": 260,
    "synergy": "CBD高管客群"
  },
  {
    "id": "fmt_26",
    "name": "私人管家与礼仪陪同事务所",
    "sector": "高净值私人俱乐部与娱乐集团",
    "icon": "t-shirt",
    "baseTicket": 15000,
    "minDecor": 3,
    "unlockFame": 280,
    "synergy": "顶奢商圈"
  },
  {
    "id": "fmt_27",
    "name": "雪茄威士忌私密沙龙",
    "sector": "高净值私人俱乐部与娱乐集团",
    "icon": "medal",
    "baseTicket": 22000,
    "minDecor": 3,
    "unlockFame": 320,
    "synergy": "私人银行客群"
  },
  {
    "id": "fmt_28",
    "name": "海上游艇定制派对公司",
    "sector": "高净值私人俱乐部与娱乐集团",
    "icon": "anchor",
    "baseTicket": 32000,
    "minDecor": 4,
    "unlockFame": 380,
    "synergy": "度假湾区游艇"
  },
  {
    "id": "fmt_29",
    "name": "偶像练习生造星经纪公司",
    "sector": "高净值私人俱乐部与娱乐集团",
    "icon": "users",
    "baseTicket": 28000,
    "minDecor": 4,
    "unlockFame": 420,
    "synergy": "影视基地"
  },
  {
    "id": "fmt_30",
    "name": "高奢品牌秀场公关策划社",
    "sector": "高净值私人俱乐部与娱乐集团",
    "icon": "handbag",
    "baseTicket": 36000,
    "minDecor": 4,
    "unlockFame": 480,
    "synergy": "艺术中心"
  },
  {
    "id": "fmt_31",
    "name": "国际男模跨国经纪总部",
    "sector": "高净值私人俱乐部与娱乐集团",
    "icon": "globe",
    "baseTicket": 48000,
    "minDecor": 4,
    "unlockFame": 580,
    "synergy": "国际港区"
  },
  {
    "id": "fmt_32",
    "name": "全城旗舰娱乐综合体大厦",
    "sector": "高净值私人俱乐部与娱乐集团",
    "icon": "crown-fill",
    "baseTicket": 88000,
    "minDecor": 4,
    "unlockFame": 800,
    "synergy": "全城控股巅峰"
  }
];

export const FORMAT_TIER_FORMS = {
  "fmt_01": [
    {
      "tier": 1,
      "formName": "街角执事咖啡屋",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "欧式洋馆执事沙龙",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "贵族庄园执事别院",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "皇家宫廷执事总馆",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_02": [
    {
      "tier": 1,
      "formName": "校园男团手摇茶档",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "霓虹快闪制茶吧",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "国风联名男团茶室",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "全城旗舰偶像制茶馆",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_03": [
    {
      "tier": 1,
      "formName": "甜蜜男仆烘焙坊",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "法式花园下午茶厅",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "黑金高定甜品沙龙",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "顶奢云端玫瑰茶宫",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_04": [
    {
      "tier": 1,
      "formName": "街头猛男烧鸟摊",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "型男围裙烤肉酒屋",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "黑金碳火秀场餐吧",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "不夜城极限荷尔蒙旗舰店",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_05": [
    {
      "tier": 1,
      "formName": "暖阳撸猫少年屋",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "森林系双层猫咖馆",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "奢华布偶猫与男模别院",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "顶奢空中花园猫岛会所",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_06": [
    {
      "tier": 1,
      "formName": "学长物语小餐馆",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "伯爵与吸血鬼主题厅",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "多世界观沉浸概念餐厅",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "全息奇幻男模主题总馆",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_07": [
    {
      "tier": 1,
      "formName": "巷弄花房轻食吧",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "烛光花艺微醺餐吧",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "玻璃温室高定花宴厅",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "空中植物园旗舰餐酒馆",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_08": [
    {
      "tier": 1,
      "formName": "夜市帅哥精酿摊",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "电音打碟夜宵小馆",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "霓虹潮流精酿秀场",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "跨夜派对DJ旗舰酒吧",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_09": [
    {
      "tier": 1,
      "formName": "温馨恋陪小剧场",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "双人实景恋爱推理社",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "全实景古风/民国恋陪馆",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "顶级明星DM沉浸演绎总馆",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_10": [
    {
      "tier": 1,
      "formName": "双人护卫小密室",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "机关迷城男模NPC馆",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "千平米实景悬疑庄园",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "全城最大男模护卫实景城",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_11": [
    {
      "tier": 1,
      "formName": "双人开黑电竞房",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "声优级男神陪练俱乐部",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "黑金VIP私人电竞会所",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "职业青训联名电竞旗舰馆",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_12": [
    {
      "tier": 1,
      "formName": "静音树洞采耳室",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "低音炮ASMR助眠工坊",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "黑金禅意私人疗愈馆",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "云端星级声控哄睡总馆",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_13": [
    {
      "tier": 1,
      "formName": "街拍男友跟拍工作室",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "电影感约会陪拍基地",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "高定置景大片摄影公馆",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "全城明星御用陪拍总棚",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_14": [
    {
      "tier": 1,
      "formName": "景区登山陪爬小队",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "汉服/乐园专属地陪社",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "定制自驾与游艇伴游中心",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "跨城顶奢私人文旅管家社",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_15": [
    {
      "tier": 1,
      "formName": "周末逛街陪伴预约室",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "精致约会“一日男友”社",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "高净值社交撑场定制所",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "顶奢私人完美恋人事务所",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_16": [
    {
      "tier": 1,
      "formName": "阳光型男私教工作室",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "一对一贴身普拉提馆",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "黑金VIP形体雕塑中心",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "明星御用康体塑形旗舰馆",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_17": [
    {
      "tier": 1,
      "formName": "百人地下偶像小舞台",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "特效灯海男团剧场",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "双层环绕特典切拍馆",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "千人顶流男团Live旗舰厅",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_18": [
    {
      "tier": 1,
      "formName": "热舞团播小演播室",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "多机位偶像PK直播间",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "千平米MCN造星直播基地",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "全网头部男团直播总港",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_19": [
    {
      "tier": 1,
      "formName": "古巷国风游园小馆",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "华服美男巡游壁咚阁",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "实景园林夜宴剧场",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "皇家御苑级国风演艺总宫",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_20": [
    {
      "tier": 1,
      "formName": "白领肩颈男技师馆",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "日式汤泉芳香SPA阁",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "黑金私密精油理疗公馆",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "顶奢五星级水疗男模会所",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_21": [
    {
      "tier": 1,
      "formName": "街头爵士驻唱小酒馆",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "黑胶微醺男模陪饮吧",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "全景落地窗高空清吧",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "外滩地标级爵士公关酒廊",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_22": [
    {
      "tier": 1,
      "formName": "精品主题欢唱包厢",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "黑金隔音派对KTV",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "特许合规顶奢量贩总店",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "全城名流私密歌王会所",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_23": [
    {
      "tier": 1,
      "formName": "霓虹初夜男公关吧",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "银座风精致指名公关廊",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "黑金香槟塔 Host Club",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "不夜城传奇红牌公关总馆",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_24": [
    {
      "tier": 1,
      "formName": "复古绅士侍酒吧",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "私人藏酒柜燕尾服酒廊",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "米其林级私密品鉴公馆",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "全球限量名酒侍应总廊",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_25": [
    {
      "tier": 1,
      "formName": "预约制高管减压会所",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "半山私密会员俱乐部",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "黑卡邀请制顶级公关公馆",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "临川首富圈层专属私密总馆",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_26": [
    {
      "tier": 1,
      "formName": "双语商务随行小站",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "高定晚宴男伴礼仪社",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "私人飞机与峰会管家团",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "国际政商顶级随行总署",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_27": [
    {
      "tier": 1,
      "formName": "老钱风雪茄品鉴室",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "稀有单桶威士忌公馆",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "顶层隐蔽政商雪茄沙龙",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "百年庄园级传世酒窖会所",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_28": [
    {
      "tier": 1,
      "formName": "近海双体游艇派对站",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "私人码头香槟出海社",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "百尺超豪华游艇会总部",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "跨海私人岛屿派对帝国",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_29": [
    {
      "tier": 1,
      "formName": "练习生训练排练室",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "新生代男团孵化厂牌",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "全产业链造星经纪大楼",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "亚洲顶流偶像造星总部",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_30": [
    {
      "tier": 1,
      "formName": "新品闭门预展策划社",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "顶奢看秀礼宾公关部",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "高定周御用秀场统筹局",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "国际四大时装周合作总社",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_31": [
    {
      "tier": 1,
      "formName": "海内外男模选角分部",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "一线时尚大刊经纪社",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "全球顶级超模签约总部",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "跨国全栖男色时尚集团",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ],
  "fmt_32": [
    {
      "tier": 1,
      "formName": "核心区多层男色文娱楼",
      "archStyle": "基础潮流门面 · 轻投入快启动",
      "seatCap": 12,
      "maxStaff": 4,
      "mapBadge": "基础招牌",
      "pinClass": "tier-1"
    },
    {
      "tier": 2,
      "formName": "CBD跨业态联名商业体",
      "archStyle": "精致霓虹主题 · 打卡复购升级",
      "seatCap": 24,
      "maxStaff": 8,
      "mapBadge": "霓虹灯箱",
      "pinClass": "tier-2"
    },
    {
      "tier": 3,
      "formName": "临川不夜城地标双子塔",
      "archStyle": "黑金高定包厢 · 圈层高客单爆发",
      "seatCap": 42,
      "maxStaff": 14,
      "mapBadge": "黑金立面",
      "pinClass": "tier-3"
    },
    {
      "tier": 4,
      "formName": "全城旗舰娱乐综合体总部",
      "archStyle": "全城地标旗舰 · 顶奢帝国枢纽",
      "seatCap": 80,
      "maxStaff": 24,
      "mapBadge": "流金地标",
      "pinClass": "tier-4"
    }
  ]
};

export function getShopTierForm(formatNameOrId, tier = 1) {
  const t = Math.max(1, Math.min(4, Number(tier) || 1));
  const fmt = BUSINESS_FORMATS.find(f => f.id === formatNameOrId || f.name === formatNameOrId) || BUSINESS_FORMATS[0];
  const forms = FORMAT_TIER_FORMS[fmt.id] || [];
  return forms[t - 1] || forms[0];
}

export const MALL_CATALOG = [
  {
    "id": "mall_fashion_couture",
    "tab": "fashion",
    "name": "黑金丝绒女帝战袍",
    "rarity": "限量典藏",
    "price": 88000,
    "charmBonus": 12,
    "negBonus": 5,
    "imgKey": "mall_fashion_couture",
    "desc": "穿戴后魅力 +12，商务谈判成功率 +5%（全站仅当前穿戴1套生效）。"
  },
  {
    "id": "fash_02",
    "tab": "fashion",
    "name": "象牙白真丝权势西装",
    "rarity": "高定",
    "price": 56000,
    "charmBonus": 9,
    "negBonus": 4,
    "imgKey": "mall_fashion_couture",
    "desc": "CBD 商务会议与路演专属权势西装，魅力 +9。"
  },
  {
    "id": "fash_03",
    "tab": "fashion",
    "name": "勃艮第红丝绒晚宴战袍",
    "rarity": "高定",
    "price": 72000,
    "charmBonus": 11,
    "negBonus": 3,
    "imgKey": "mall_fashion_couture",
    "desc": "剧院与慈善晚宴焦点礼服，魅力 +11。"
  },
  {
    "id": "mall_gift_tourbillon_watch",
    "tab": "gift",
    "name": "玫瑰金镂空陀飞轮腕表",
    "rarity": "限量典藏",
    "price": 188000,
    "intimacy": 18,
    "security": 12,
    "jealousy": -15,
    "imgKey": "mall_gift_tourbillon_watch",
    "desc": "赠予私宠：亲密 +18、安全感 +12、醋意 -15。"
  },
  {
    "id": "gift_02",
    "tab": "gift",
    "name": "铂金黑钻定制袖扣礼盒",
    "rarity": "高定",
    "price": 48000,
    "intimacy": 10,
    "security": 8,
    "jealousy": -10,
    "imgKey": "mall_gift_tourbillon_watch",
    "desc": "赠予私宠：亲密 +10、安全感 +8、醋意 -10。"
  },
  {
    "id": "gift_03",
    "tab": "gift",
    "name": "乌木沉香黑金限量男香",
    "rarity": "轻奢",
    "price": 16800,
    "intimacy": 6,
    "security": 4,
    "jealousy": -6,
    "imgKey": "mall_gift_tourbillon_watch",
    "desc": "赠予私宠：亲密 +6、安全感 +4、醋意 -6。"
  },
  {
    "id": "mall_asset_obsidian_hypercar",
    "tab": "car",
    "name": "黑曜石鎏金限量超跑",
    "rarity": "限量典藏",
    "price": 1680000,
    "fameBonus": 35,
    "charmBonus": 15,
    "imgKey": "mall_asset_obsidian_hypercar",
    "desc": "可自用或配发私宠，全城排面拉满，商业名望 +35。"
  },
  {
    "id": "car_02",
    "tab": "car",
    "name": "哑光黑金加长防弹迈巴赫",
    "rarity": "高定",
    "price": 2400000,
    "fameBonus": 45,
    "charmBonus": 12,
    "imgKey": "mall_asset_obsidian_hypercar",
    "desc": "顶级商务出行座驾，配车后大幅提升商业谈判气场。"
  },
  {
    "id": "mall_asset_sky_penthouse",
    "tab": "estate",
    "name": "临川云端无边泳池大平层",
    "rarity": "限量典藏",
    "price": 5800000,
    "fameBonus": 80,
    "energyRegen": 15,
    "secrecy": 25,
    "imgKey": "mall_asset_sky_penthouse",
    "desc": "每日恢复精力 +15，金屋藏娇隐秘度 +25，商业名望 +80。"
  },
  {
    "id": "est_02",
    "tab": "estate",
    "name": "顶级街区法式古堡庄园",
    "rarity": "传世",
    "price": 18000000,
    "fameBonus": 150,
    "energyRegen": 25,
    "secrecy": 35,
    "imgKey": "mall_asset_sky_penthouse",
    "desc": "传世级家族庄园，可举办全城名流盛典，隐秘度 +35。"
  },
  {
    "id": "srv_birdnest",
    "tab": "service",
    "name": "高奢血燕窝精力礼盒",
    "rarity": "消耗品",
    "price": 6800,
    "icon": "flower-lotus",
    "desc": "立即恢复女帝精力 +40 点，缓解疲劳状态。"
  },
  {
    "id": "srv_bodyguard",
    "tab": "service",
    "name": "私人安保反偷拍团队",
    "rarity": "特权服务",
    "price": 35000,
    "icon": "shield-check",
    "desc": "立即压降全员私宠狗仔曝光风险 -35 点。"
  },
  {
    "id": "srv_pr_urgent",
    "tab": "service",
    "name": "热搜公关加急撤榜包",
    "rarity": "特权服务",
    "price": 58000,
    "icon": "eraser",
    "desc": "立即清除 1 条负面热搜并恢复行业声望 +5。"
  }
];

export const CORE_LICENSES = [
  {
    "id": "lic_biz",
    "name": "营业执照",
    "bureau": "行政服务中心（LOC_21）",
    "scope": "全部门店开业必备",
    "penalty": "停业整顿 7 日 + 罚款 ¥5 万",
    "fee": 5000
  },
  {
    "id": "lic_fire",
    "name": "消防安全验收",
    "bureau": "临川市消防局（LOC_05）",
    "scope": "全部实体门店必备",
    "penalty": "责令闭店 + 罚款 ¥8 万 + 声望 -10",
    "fee": 8000
  },
  {
    "id": "lic_hygiene",
    "name": "卫生许可证",
    "bureau": "市第一人民医院/行政中心",
    "scope": "饮品/沙龙/护理/会所类",
    "penalty": "罚款 ¥3 万 + 健康度 -20",
    "fee": 4000
  },
  {
    "id": "lic_food",
    "name": "食品酒类流通许可",
    "bureau": "行政服务中心（LOC_21）",
    "scope": "含酒水/咖啡/甜品业态",
    "penalty": "没收当日流水 + 罚款 ¥4 万",
    "fee": 6000
  },
  {
    "id": "lic_special",
    "name": "特种行业/娱乐经营许可",
    "bureau": "临川市公安局（LOC_43）",
    "scope": "夜经济/KTV/私人会所类",
    "penalty": "罚款 ¥15 万 + 声望 -15 + 负面热搜",
    "fee": 18000
  }
];

export const SHOP_TIERS = [
  {
    "tier": 1,
    "name": "一档·简约现代",
    "upgradeCost": 50000,
    "coeff": 1,
    "imgKey": "shop_tier1_modern",
    "grad": "linear-gradient(135deg, #241f1c 0%, #3d3124 100%)"
  },
  {
    "tier": 2,
    "name": "二档·精致轻奢",
    "upgradeCost": 220000,
    "coeff": 1.25,
    "imgKey": "shop_tier2_refined",
    "grad": "linear-gradient(135deg, #25252b 0%, #4b4231 100%)"
  },
  {
    "tier": 3,
    "name": "三档·黑金高定",
    "upgradeCost": 800000,
    "coeff": 1.6,
    "imgKey": "shop_tier3_luxury",
    "grad": "linear-gradient(135deg, #121016 0%, #5c4518 100%)"
  },
  {
    "tier": 4,
    "name": "四档·集团旗舰",
    "upgradeCost": 2800000,
    "coeff": 2.15,
    "imgKey": "shop_tier4_imperial",
    "grad": "linear-gradient(135deg, #0b090e 0%, #8a6416 60%, #d4af37 100%)"
  }
];

export const ACHIEVEMENTS = [
  {
    "id": "ach_first_shop",
    "title": "帝国基石",
    "desc": "拥有第 1 家正式开业的门店",
    "reward": "商业名望 +20"
  },
  {
    "id": "ach_first_emp",
    "title": "慧眼识珠",
    "desc": "招募第 1 位签约员工",
    "reward": "现金 +¥10,000"
  },
  {
    "id": "ach_millionaire",
    "title": "百万现金流",
    "desc": "可用现金突破 ¥1,000,000",
    "reward": "行业声望 +5"
  },
  {
    "id": "ach_private_pet",
    "title": "金屋藏娇",
    "desc": "缔结第 1 位女帝专属私宠",
    "reward": "商业名望 +15"
  },
  {
    "id": "ach_stage2",
    "title": "精品品牌",
    "desc": "商业名望 ≥ 120 且拥有 ≥ 2 家门店",
    "reward": "解锁商单与广告投放"
  },
  {
    "id": "ach_stage4",
    "title": "控股帝国",
    "desc": "商业名望 ≥ 800 且拥有 ≥ 9 家门店",
    "reward": "开启终局殿堂判定"
  }
];

export const ENDINGS = [
  {
    "id": "end_empress",
    "name": "临川男色女帝（真结局）",
    "type": "巅峰霸业",
    "cond": "阶段4 + 净资产≥¥3亿 + 行业声望≥95 + 吞并≥2家竞品 + ≥2名传奇男模"
  },
  {
    "id": "end_both",
    "name": "江山美人双全",
    "type": "帝王情感",
    "cond": "阶段4 + ≥3名私宠亲密≥95 且全员醋意<30"
  },
  {
    "id": "end_pure",
    "name": "唯一偏爱·退隐云端",
    "type": "纯爱专一",
    "cond": "净资产≥¥8,000万 + 仅1名私宠(亲密100/忠诚100)"
  },
  {
    "id": "end_capital",
    "name": "资本巨鳄·泛娱乐女王",
    "type": "商业金融",
    "cond": "投资股权占比≥60% + 净资产≥¥5亿 + ≥5项顶级联名"
  },
  {
    "id": "end_drama",
    "name": "修罗场焚城",
    "type": "情感失控",
    "cond": "≥3名高亲密私宠醋意≥90 引发连环曝光且声望<15"
  },
  {
    "id": "end_legal",
    "name": "合规风暴·铁窗惊梦",
    "type": "法务崩盘",
    "cond": "累计≥3次重大税务稽查违约或无证拒不整改"
  },
  {
    "id": "end_bankrupt",
    "name": "黯然退场",
    "type": "商业破产",
    "cond": "7日资金链急救期结束仍资不抵债"
  },
  {
    "id": "end_chill",
    "name": "安稳富婆·小富即安",
    "type": "悠闲结局",
    "cond": "经营满365日，净资产¥1,000万–5,000万且零重大纠纷"
  }
];

export function getLocationsByDistrict(districtId) {
  return LOCATIONS.filter(l => l.districtId === districtId);
}

export function getLocationById(locId) {
  const up = String(locId || '').toUpperCase();
  return LOCATIONS.find(l => l.id === up) || LOCATIONS[0];
}

export const RESIDENCES_CATALOG = [
  {
    "id": "res_d01_t1",
    "districtId": "d01",
    "districtName": "城西老城区",
    "tier": 1,
    "typeName": "文创阁楼",
    "name": "老城青砖文创阁楼",
    "price": 0,
    "rentEquivalent": 3500,
    "comfort": 65,
    "privacy": 60,
    "energyBonus": 4,
    "desc": "青砖拱窗与实木横梁改造的暖灯小筑，窗外即是老城瓦顶暮色。"
  },
  {
    "id": "res_d01_t2",
    "districtId": "d01",
    "districtName": "城西老城区",
    "tier": 2,
    "typeName": "花园洋房",
    "name": "梧桐洋房花园寓所",
    "price": 3200000,
    "comfort": 76,
    "privacy": 72,
    "energyBonus": 8,
    "desc": "法式双开木门直通静谧砖墙小院，红木书房与老唱片机相伴。"
  },
  {
    "id": "res_d01_t3",
    "districtId": "d01",
    "districtName": "城西老城区",
    "tier": 3,
    "typeName": "民国公馆",
    "name": "民国风情私家公馆",
    "price": 8800000,
    "comfort": 86,
    "privacy": 84,
    "energyBonus": 12,
    "desc": "彩绘玻璃花窗、雕花旋转木梯与铜质吊灯，尽显老钱名门气韵。"
  },
  {
    "id": "res_d01_t4",
    "districtId": "d01",
    "districtName": "城西老城区",
    "tier": 4,
    "typeName": "传世合院",
    "name": "护城河畔传世合院",
    "price": 24000000,
    "comfort": 96,
    "privacy": 95,
    "energyBonus": 18,
    "desc": "青瓦白墙临水而建，庭院锦鲤池与水上凉亭夜灯映月。"
  },
  {
    "id": "res_d02_t1",
    "districtId": "d02",
    "districtName": "大学城",
    "tier": 1,
    "typeName": "极简公寓",
    "name": "学院派极简单身公寓",
    "price": 1200000,
    "comfort": 68,
    "privacy": 62,
    "energyBonus": 5,
    "desc": "整面实木书墙与落地飘窗，远眺大学城灯火与操场夜色。"
  },
  {
    "id": "res_d02_t2",
    "districtId": "d02",
    "districtName": "大学城",
    "tier": 2,
    "typeName": "湖畔复式",
    "name": "湖畔书香复式Loft",
    "price": 3800000,
    "comfort": 78,
    "privacy": 74,
    "energyBonus": 9,
    "desc": "挑高双层玻璃幕墙直面校园湖景，黑色旋转铁梯极具格调。"
  },
  {
    "id": "res_d02_t3",
    "districtId": "d02",
    "districtName": "大学城",
    "tier": 3,
    "typeName": "玻璃艺墅",
    "name": "艺文设计师独栋玻璃屋",
    "price": 9600000,
    "comfort": 87,
    "privacy": 85,
    "energyBonus": 13,
    "desc": "翠竹红枫掩映下的极简艺廊客厅，雕塑感流金吊灯点亮日落。"
  },
  {
    "id": "res_d02_t4",
    "districtId": "d02",
    "districtName": "大学城",
    "tier": 4,
    "typeName": "山顶林墅",
    "name": "学府山顶林间静谧别墅",
    "price": 26000000,
    "comfort": 95,
    "privacy": 96,
    "energyBonus": 18,
    "desc": "半山林海间的黑金玻璃官邸，无边镜面泳池俯瞰大学城万家灯火。"
  },
  {
    "id": "res_d03_t1",
    "districtId": "d03",
    "districtName": "滨江商圈",
    "tier": 1,
    "typeName": "高区江景",
    "name": "江景高区精品公寓",
    "price": 2200000,
    "comfort": 72,
    "privacy": 66,
    "energyBonus": 6,
    "desc": "高空宽幅落地窗直面璀璨江桥霓虹与游轮夜色，都市感十足。"
  },
  {
    "id": "res_d03_t2",
    "districtId": "d03",
    "districtName": "滨江商圈",
    "tier": 2,
    "typeName": "落日平层",
    "name": "一线江景落日大平层",
    "price": 6500000,
    "comfort": 82,
    "privacy": 78,
    "energyBonus": 10,
    "desc": "鎏金大理石吧台连接超大观景露台，独享整片跨江大桥金色日落。"
  },
  {
    "id": "res_d03_t3",
    "districtId": "d03",
    "districtName": "滨江商圈",
    "tier": 3,
    "typeName": "码头复式",
    "name": "滨江私人游艇码头复式",
    "price": 16800000,
    "comfort": 91,
    "privacy": 88,
    "energyBonus": 15,
    "desc": "双层挑高水晶吊灯客厅，窗外即是专属游艇泊位与对岸天际线。"
  },
  {
    "id": "res_d03_t4",
    "districtId": "d03",
    "districtName": "滨江商圈",
    "tier": 4,
    "typeName": "天际顶复",
    "name": "临川湾天际线顶层复式",
    "price": 38000000,
    "comfort": 98,
    "privacy": 96,
    "energyBonus": 20,
    "desc": "双面环湾落地玻璃幕墙与室内恒温玻璃泳池，俯瞰全城水岸夜色。"
  },
  {
    "id": "res_d04_t1",
    "districtId": "d04",
    "districtName": "城东副中心",
    "tier": 1,
    "typeName": "轻奢寓所",
    "name": "新锐精装轻奢寓所",
    "price": 1800000,
    "comfort": 70,
    "privacy": 65,
    "energyBonus": 6,
    "desc": "洞石肌理背景墙配暖光灯带，窗外是城东副中心繁华高架车流。"
  },
  {
    "id": "res_d04_t2",
    "districtId": "d04",
    "districtName": "城东副中心",
    "tier": 2,
    "typeName": "空中花园",
    "name": "空中花园挑高大宅",
    "price": 5200000,
    "comfort": 81,
    "privacy": 77,
    "energyBonus": 10,
    "desc": "双层挑高室内热带植物水景露台与悬浮壁炉，兼具野趣与奢华。"
  },
  {
    "id": "res_d04_t3",
    "districtId": "d04",
    "districtName": "城东副中心",
    "tier": 3,
    "typeName": "艺术藏馆",
    "name": "城东私人艺术藏馆宅邸",
    "price": 13500000,
    "comfort": 89,
    "privacy": 87,
    "energyBonus": 14,
    "desc": "美术馆级射灯陈列当代雕塑与名画，人字拼黑胡桃木地板温润内敛。"
  },
  {
    "id": "res_d04_t4",
    "districtId": "d04",
    "districtName": "城东副中心",
    "tier": 4,
    "typeName": "智能庄园",
    "name": "东区黑金智能科技庄园",
    "price": 32000000,
    "comfort": 97,
    "privacy": 95,
    "energyBonus": 19,
    "desc": "悬挑式流金屋檐与全智能玻璃幕墙别墅，私享灯光庭院泳池。"
  },
  {
    "id": "res_d05_t1",
    "districtId": "d05",
    "districtName": "产业园",
    "tier": 1,
    "typeName": "极客Loft",
    "name": "极客工业风智能公寓",
    "price": 1500000,
    "comfort": 69,
    "privacy": 68,
    "energyBonus": 6,
    "desc": "清水混凝土与暖色灯带碰撞，双屏工作台正对科技园水岸夜景。"
  },
  {
    "id": "res_d05_t2",
    "districtId": "d05",
    "districtName": "产业园",
    "tier": 2,
    "typeName": "数字复式",
    "name": "数字艺术长廊复式宅",
    "price": 4600000,
    "comfort": 79,
    "privacy": 78,
    "energyBonus": 10,
    "desc": "悬浮木梯搭配流线型极简光环吊灯，科技感与居家温度并存。"
  },
  {
    "id": "res_d05_t3",
    "districtId": "d05",
    "districtName": "产业园",
    "tier": 3,
    "typeName": "泳池别墅",
    "name": "科技新贵恒温泳池别墅",
    "price": 12800000,
    "comfort": 88,
    "privacy": 89,
    "energyBonus": 14,
    "desc": "黑曜石壁炉下沉客厅与室内恒温玻璃泳池一墙之隔，私密性极强。"
  },
  {
    "id": "res_d05_t4",
    "districtId": "d05",
    "districtName": "产业园",
    "tier": 4,
    "typeName": "山谷隐邸",
    "name": "未来主义山谷隐世宅邸",
    "price": 30000000,
    "comfort": 96,
    "privacy": 98,
    "energyBonus": 19,
    "desc": "三层错落悬挑玻璃建筑隐于雾霭群山，水上步石直通私密茶室。"
  },
  {
    "id": "res_d06_t1",
    "districtId": "d06",
    "districtName": "CBD中央商务区",
    "tier": 1,
    "typeName": "高空套房",
    "name": "金融街高空商务套房",
    "price": 3500000,
    "comfort": 75,
    "privacy": 72,
    "energyBonus": 7,
    "desc": "置身摩天楼群霓虹峡谷之中，炭黑丝绒沙发与黄铜落地灯质感卓然。"
  },
  {
    "id": "res_d06_t2",
    "districtId": "d06",
    "districtName": "CBD中央商务区",
    "tier": 2,
    "typeName": "云端平层",
    "name": "摩天大楼云端大平层",
    "price": 9800000,
    "comfort": 85,
    "privacy": 83,
    "energyBonus": 12,
    "desc": "270度全景俯瞰金融中心天际线与江湾，意式雪花白大理石中岛奢阔大气。"
  },
  {
    "id": "res_d06_t3",
    "districtId": "d06",
    "districtName": "CBD中央商务区",
    "tier": 3,
    "typeName": "公园公馆",
    "name": "中央公园全景黑金公馆",
    "price": 22000000,
    "comfort": 93,
    "privacy": 91,
    "energyBonus": 16,
    "desc": "正对中央公园湖景与CBD双子塔，深木护墙板配璀璨水晶吊灯。"
  },
  {
    "id": "res_d06_t4",
    "districtId": "d06",
    "districtName": "CBD中央商务区",
    "tier": 4,
    "typeName": "停机坪顶层",
    "name": "CBD金融之巅停机坪顶层",
    "price": 58000000,
    "comfort": 99,
    "privacy": 97,
    "energyBonus": 22,
    "desc": "临川第一高楼皇冠顶层，自带黑金私人停机坪与云端露天酒廊。"
  },
  {
    "id": "res_d07_t1",
    "districtId": "d07",
    "districtName": "度假湾区",
    "tier": 1,
    "typeName": "海风白屋",
    "name": "海风白墙观海度假屋",
    "price": 2400000,
    "comfort": 74,
    "privacy": 76,
    "energyBonus": 8,
    "desc": "原木横梁与亚麻布艺沙发，推开木门即是金色落日下的蔚蓝海湾。"
  },
  {
    "id": "res_d07_t2",
    "districtId": "d07",
    "districtName": "度假湾区",
    "tier": 2,
    "typeName": "悬崖别墅",
    "name": "悬崖无边泳池海景别墅",
    "price": 7800000,
    "comfort": 84,
    "privacy": 86,
    "energyBonus": 12,
    "desc": "悬崖木质露台连接无边海景泳池，暮色灯笼摇曳，海天一色。"
  },
  {
    "id": "res_d07_t3",
    "districtId": "d07",
    "districtName": "度假湾区",
    "tier": 3,
    "typeName": "沙滩庄园",
    "name": "私人沙滩热带庄园",
    "price": 19500000,
    "comfort": 92,
    "privacy": 94,
    "energyBonus": 16,
    "desc": "椰林掩映的石板小径直通月色私人海滩，独享一整片宁静海湾。"
  },
  {
    "id": "res_d07_t4",
    "districtId": "d07",
    "districtName": "度假湾区",
    "tier": 4,
    "typeName": "孤岛行宫",
    "name": "湾心孤岛玻璃海景行宫",
    "price": 45000000,
    "comfort": 99,
    "privacy": 99,
    "energyBonus": 21,
    "desc": "四面环海的湾心私密行宫，鎏金下沉式环形客厅与海上荧光水池相映。"
  },
  {
    "id": "res_d08_t1",
    "districtId": "d08",
    "districtName": "顶级街区",
    "tier": 1,
    "typeName": "使馆洋房",
    "name": "大使馆区私密花园洋房",
    "price": 5500000,
    "comfort": 80,
    "privacy": 85,
    "energyBonus": 10,
    "desc": "绿树掩映的铁艺雕花阳台与人字拼木地板，低调而绝对私密。"
  },
  {
    "id": "res_d08_t2",
    "districtId": "d08",
    "districtName": "顶级街区",
    "tier": 2,
    "typeName": "法式独栋",
    "name": "鎏金法式新古典独栋宅",
    "price": 15800000,
    "comfort": 89,
    "privacy": 92,
    "energyBonus": 14,
    "desc": "大理石雕花壁炉、三角钢琴与金箔护墙板，法式沙龙烛光摇曳。"
  },
  {
    "id": "res_d08_t3",
    "districtId": "d08",
    "districtName": "顶级街区",
    "tier": 3,
    "typeName": "千坪庄园",
    "name": "半山私密安保千坪庄园",
    "price": 36000000,
    "comfort": 96,
    "privacy": 98,
    "energyBonus": 18,
    "desc": "铁艺大门与柏树环抱的对称石材庄园，中央喷泉庭院安保森严。"
  },
  {
    "id": "res_d08_t4",
    "districtId": "d08",
    "districtName": "顶级街区",
    "tier": 4,
    "typeName": "传世宫殿",
    "name": "临川之巅传世私人宫殿",
    "price": 88000000,
    "comfort": 100,
    "privacy": 100,
    "energyBonus": 25,
    "desc": "立于临川最高峰的黑金大理石柱廊宫殿，镜面水池倒映整座不夜之城。"
  }
];

export function getResidenceById(resId) {
  return RESIDENCES_CATALOG.find(r => r.id === resId) || RESIDENCES_CATALOG[0];
}

export function getResidencesByDistrict(districtId) {
  return RESIDENCES_CATALOG.filter(r => r.districtId === districtId);
}
