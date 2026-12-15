/* 《女帝·男色经济模拟器》V7.0.0 — MVU + Zod 4 契约与 V6→V7 老存档无损迁移层 */
import { PORTRAIT_WHITELIST } from '../manifest/assets-manifest.js';

export const TOP_LEVEL_KEYS = Object.freeze([
  '玩家角色',
  '世界状态',
  '店铺',
  '员工',
  '客户',
  '竞争对手',
  '互动与通知',
]);

export const DIFFICULTY_MODES = Object.freeze(['爽文模式', '均衡标准', '硬核经营']);
export const NATIONALITIES = Object.freeze(['中国', '韩国', '日本', '泰国', '欧美', '混血', '中东·异域']);
export const RANKS = Object.freeze(['D', 'C', 'B', 'A', 'S', 'SS', 'SSS', '传奇']);
export const FOCUS_ANCHORS = Object.freeze(['top', 'center', 'bottom']);

export const DIFFICULTY_PRESETS = Object.freeze({
  爽文模式: {
    id: '爽文模式',
    label: '爽文女帝（轻松扩张）',
    initCashMult: 1.8,
    revMult: 1.35,
    costMult: 0.80,
    energyCostMult: 0.75,
    jealousyMult: 0.65,
    rivalMult: 0.70,
  },
  均衡标准: {
    id: '均衡标准',
    label: '均衡标准（推荐体验）',
    initCashMult: 1.0,
    revMult: 1.00,
    costMult: 1.00,
    energyCostMult: 1.00,
    jealousyMult: 1.00,
    rivalMult: 1.00,
  },
  硬核经营: {
    id: '硬核经营',
    label: '硬核操盘（精打细算）',
    initCashMult: 0.65,
    revMult: 0.80,
    costMult: 1.20,
    energyCostMult: 1.15,
    jealousyMult: 1.30,
    rivalMult: 1.25,
  },
});

export const ORIGIN_PRESETS = Object.freeze({
  贫民:     { id: '贫民', baseCash: 50000, fame: 0, rep: 18, attrs: { 魅力: 62, 商业头脑: 64, 领导力: 60, 社交手腕: 62 } },
  普通家庭: { id: '普通家庭', baseCash: 200000, fame: 5, rep: 25, attrs: { 魅力: 64, 商业头脑: 62, 领导力: 60, 社交手腕: 62 } },
  中产家庭: { id: '中产家庭', baseCash: 500000, fame: 15, rep: 35, attrs: { 魅力: 66, 商业头脑: 65, 领导力: 64, 社交手腕: 65 } },
  富裕家庭: { id: '富裕家庭', baseCash: 1500000, fame: 60, rep: 50, attrs: { 魅力: 74, 商业头脑: 72, 领导力: 72, 社交手腕: 74 } },
  豪门:     { id: '豪门', baseCash: 5000000, fame: 120, rep: 65, attrs: { 魅力: 82, 商业头脑: 74, 领导力: 78, 社交手腕: 82 } },
  白手起家: { id: '白手起家', baseCash: 200000, fame: 0, rep: 25, attrs: { 魅力: 60, 商业头脑: 62, 领导力: 58, 社交手腕: 60 } },
  中产优渥: { id: '中产优渥', baseCash: 500000, fame: 15, rep: 35, attrs: { 魅力: 65, 商业头脑: 60, 领导力: 60, 社交手腕: 60 } },
  行业老手: { id: '行业老手', baseCash: 800000, fame: 40, rep: 50, attrs: { 魅力: 68, 商业头脑: 72, 领导力: 68, 社交手腕: 70 } },
  商界新贵: { id: '商界新贵', baseCash: 1500000, fame: 70, rep: 55, attrs: { 魅力: 72, 商业头脑: 76, 领导力: 74, 社交手腕: 72 } },
  豪门千金: { id: '豪门千金', baseCash: 3000000, fame: 120, rep: 65, attrs: { 魅力: 80, 商业头脑: 70, 领导力: 75, 社交手腕: 80 } },
});

const FORBIDDEN_KEY_RE = /(api[_-]?key|secret|bearer|base[_-]?url|^sk-)/i;

export function stripForbiddenSecrets(obj) {
  if (Array.isArray(obj)) return obj.map(stripForbiddenSecrets);
  if (!obj || typeof obj !== 'object') return obj;
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    if (FORBIDDEN_KEY_RE.test(k)) continue;
    if (typeof v === 'string' && /^(sk-[A-Za-z0-9]{12,}|Bearer\s+)/i.test(v.trim())) continue;
    out[k] = stripForbiddenSecrets(v);
  }
  return out;
}

export function clamp(val, min, max) {
  const n = Number(val);
  if (!Number.isFinite(n)) return min;
  return Math.max(min, Math.min(max, n));
}

function asStr(v, fallback = '') {
  return typeof v === 'string' ? v : fallback;
}

function asNum(v, fallback = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

function asBool(v, fallback = false) {
  return typeof v === 'boolean' ? v : fallback;
}

function asArr(v, fallback = []) {
  return Array.isArray(v) ? v : fallback;
}

function asObj(v) {
  return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
}

export function defaultDistrictStates() {
  return {
    d01: { 已解锁: true, 已释放铺位数: 5, 市场饱和度: 28, 客流系数: 1.0 },
    d02: { 已解锁: true, 已释放铺位数: 5, 市场饱和度: 32, 客流系数: 1.4 },
    d03: { 已解锁: false, 已释放铺位数: 0, 市场饱和度: 40, 客流系数: 1.8 },
    d04: { 已解锁: false, 已释放铺位数: 0, 市场饱和度: 35, 客流系数: 1.5 },
    d05: { 已解锁: false, 已释放铺位数: 0, 市场饱和度: 30, 客流系数: 1.3 },
    d06: { 已解锁: false, 已释放铺位数: 0, 市场饱和度: 48, 客流系数: 2.2 },
    d07: { 已解锁: false, 已释放铺位数: 0, 市场饱和度: 25, 客流系数: 1.7 },
    d08: { 已解锁: false, 已释放铺位数: 0, 市场饱和度: 22, 客流系数: 1.6 },
  };
}

export function defaultRivals() {
  return [
    { 势力ID: 'rival_xingyao', 名称: '星耀娱乐集团', 门店数: 3, 主阵地: ['d03', 'd05'], 资金实力: 12000000, 敌意度: 25, 近期商战动作: '流量主播矩阵扩张', 被收购股权占比: 0 },
    { 势力ID: 'rival_huangchao', 名称: '皇朝盛世会所', 门店数: 4, 主阵地: ['d06', 'd04'], 资金实力: 35000000, 敌意度: 35, 近期商战动作: '高薪盯防头牌男模', 被收购股权占比: 0 },
    { 势力ID: 'rival_feihong', 名称: '绯红玫瑰沙龙', 门店数: 2, 主阵地: ['d07', 'd08'], 资金实力: 28000000, 敌意度: 20, 近期商战动作: '维系顶奢黑金贵妇圈', 被收购股权占比: 0 },
  ];
}

export function createDefaultStatData({
  姓名 = '苏晚',
  出身 = '中产优渥',
  难度模式 = '均衡标准',
  风格 = '铁腕冷峻',
  立绘ID = 'f_cn_05_ceo_black',
} = {}) {
  const origin = ORIGIN_PRESETS[出身] || ORIGIN_PRESETS['中产优渥'];
  const diff = DIFFICULTY_PRESETS[难度模式] || DIFFICULTY_PRESETS['均衡标准'];
  const startCash = Math.round(origin.baseCash * diff.initCashMult);
  const safePortrait = PORTRAIT_WHITELIST.has(立绘ID) ? 立绘ID : 'f_cn_05_ceo_black';

  const districts = defaultDistrictStates();
  if (origin.fame >= 60) { districts.d03.已解锁 = true; districts.d03.已释放铺位数 = 5; }
  if (origin.fame >= 120) { districts.d04.已解锁 = true; districts.d04.已释放铺位数 = 5; }

  return {
    玩家角色: {
      基本信息: {
        姓名, 年龄: 24, MBTI: 'ENTJ', 外貌关键词: '御姐气质，红唇黑发，眼波凌厉', 头像URL: '',
        座右铭: '男人可以取悦我，但不能定义我。', 最爱颜色: '黑色', 最爱美食: '法式甜点',
        兴趣爱好: ['品茶', '看展', '投资'], 性格标签: ['野心', '果敢', '精致'],
        身份类型: origin.id === '豪门' || origin.id === '豪门千金' ? '大小姐' : '创业者',
        路线: origin.id, 家世: origin.id, 经营起点: '普通起点', 主打业态: '陪聊工作室', 首店名称: '绯色公馆',
        风格, 立绘ID: safePortrait,
      },
      学历与职场: {
        当前状态: '已进入职场',
        学历层次: '本科',
        毕业或在读学校: '临川大学',
        学校档次: '重点211',
        专业方向: '工商管理/金融',
        具体专业名称: '金融学',
        职场行业: '金融投行',
        当前或原职位: '主管/项目经理',
        工作年限: 3,
        月薪副业收入: 18000,
      },
      家庭与父母: {
        家世档位: '中产家庭',
        家庭资产规模: 1200000,
        家庭起始负债: 0,
        家族支持度: 65,
        家族压力值: 35,
        家庭成员构成: ['父亲', '母亲', '表姐'],
        家族核心背景事件: '家族聚会总有人试探你的「正经生意」',
        父亲: { 姓名: '沈怀瑾', 年龄: 52, 学历: '硕士', 职业与职务: '律师事务所合伙人', 性格特点: '精明理性，给你当军师', 关系亲密度: 78, 可提供资源: '免费法律咨询与合规风控背书' },
        母亲: { 姓名: '苏婉清', 年龄: 50, 学历: '硕士', 职业与职务: '私立医院副院长', 性格特点: '优雅强势，要求你规矩经营', 关系亲密度: 82, 可提供资源: '医疗医美渠道与高端贵妇圈人脉' },
      },
      属性: {
        魅力: origin.attrs.魅力,
        商业头脑: origin.attrs.商业头脑,
        领导力: origin.attrs.领导力,
        社交手腕: origin.attrs.社交手腕,
        精力: 100,
        基础精力上限: 100,
        当日精力上限: 100,
        连续熬夜天数: 0,
      },
      资产: {
        现金: startCash,
        当前住所ID: 'res_d01_t1',
        房产列表: [{ id: 'res_d01_t1', 名称: '老城青砖文创阁楼', 地区: 'd01', 档次: 1, 购入价: 0, 舒适度: 65, 隐秘度: 60, 状态: '当前自住' }],
        座驾列表: [],
        高定穿搭与会员: { 当前穿戴ID: null, 当前配饰ID: null, 衣橱库存: [], 累计奢品消费: 0, 黑金会员折扣: 1.0 },
        投资与借贷: { 股票基金持仓: [], 天使股权: [], 银行贷款列表: [], 本月已缴税: false, 破产急救剩余天数: 0 },
      },
      声望: {
        行业声望: origin.rep,
        商业名望: origin.fame,
        当前称谓: repToTitle(origin.rep),
        身份等级: 'Lv.1 新晋主理人',
        企业阶段: 1,
      },
      偏好与雷区: { 偏爱国籍: ['中国', '欧美'], 偏爱气质: [], 雷区: [] },
      界面配置: {
        自定义图片映射: {},
        图片焦距锚点映射: {},
        新手引导已完成: false,
      },
    },
    世界状态: {
      难度模式: diff.id,
      时间: { 日期: '2026-08-18', 星期: 2, 当前槽位: 16, 昼夜: '日景', 累计天数: 1 },
      区域状态: districts,
      日程排表: [],
      行业景气与热搜: { 景气指数: 100, 热搜榜: [], 舆情危机列表: [] },
      成就与任务: { 已解锁成就ID: [], 进行中任务: [], 终局标识: null },
      集团与法务: { 子公司列表: [], 跨界合作项目: [], 法务合同与纠纷: [], 税务稽查风险: 10, 重大违约次数: 0 },
      地点位点冷却记录: {},
      历史与流水: { 近期财务流水: [], 近期履历日志: [], 月度汇总归档: [] },
    },
    店铺: [],
    员工: [],
    客户: { VIP列表: [], 工单列表: [] },
    竞争对手: { 三大势力: defaultRivals() },
    互动与通知: {
      未读通知: [],
      待处理偶遇弹窗: [],
      政商人脉: [],
      商务商单池: [],
    },
  };
}

export function repToTitle(rep) {
  const r = clamp(rep, 0, 100);
  if (r >= 95) return '临川男色女帝';
  if (r >= 85) return '传奇操盘手';
  if (r >= 70) return '都市金字招牌';
  if (r >= 50) return '临川名流';
  if (r >= 30) return '业内新秀';
  return '籍籍无名';
}

function sanitizeImageMap(rawMap) {
  const src = asObj(rawMap);
  const out = {};
  for (const [k, v] of Object.entries(src)) {
    if (typeof v !== 'string') continue;
    const trimmed = v.trim();
    if (trimmed.startsWith('https://') || (trimmed.startsWith('data:image/webp;base64,') && trimmed.length <= 165000)) {
      out[k] = trimmed;
    }
  }
  return out;
}

function sanitizeFocusMap(rawMap) {
  const src = asObj(rawMap);
  const out = {};
  for (const [k, v] of Object.entries(src)) {
    if (FOCUS_ANCHORS.includes(v)) out[k] = v;
  }
  return out;
}

/**
 * 无损迁移 V5/V6 旧存档至 V7 7 大不可变顶层键结构，并强制执行 .prefault() 兜底与密钥剥离
 */
export function migrateV6ToV7(rawInput) {
  const cleaned = stripForbiddenSecrets(asObj(rawInput));
  const base = createDefaultStatData();

  // 兼容旧版错误嵌套路径（例如 玩家角色.店铺 -> 顶层 店铺）
  const legacyPlayer = asObj(cleaned['玩家角色']);
  const legacyShops = Array.isArray(cleaned['店铺'])
    ? cleaned['店铺']
    : Array.isArray(legacyPlayer['店铺']) ? legacyPlayer['店铺'] : [];

  const legacyWorld = asObj(cleaned['世界状态']);
  const diffMode = DIFFICULTY_MODES.includes(legacyWorld['难度模式'])
    ? legacyWorld['难度模式']
    : DIFFICULTY_MODES.includes(asObj(legacyPlayer['基本信息'])['难度模式'])
      ? legacyPlayer['基本信息']['难度模式']
      : '均衡标准';

  // 合并玩家角色
  const pInfo = asObj(legacyPlayer['基本信息']);
  const pAttr = asObj(legacyPlayer['属性']);
  const pAsset = asObj(legacyPlayer['资产']);
  const pRep = asObj(legacyPlayer['声望']);
  const pPref = asObj(legacyPlayer['偏好与雷区']);
  const pUi = asObj(legacyPlayer['界面配置']);

  const customImgMap = sanitizeImageMap(pUi['自定义图片映射']);
  // 迁移旧版 店铺[].经营与装修.自定义封面 -> 唯一真相源 自定义图片映射
  const migratedShops = legacyShops.map((s, idx) => {
    const so = asObj(s);
    const bi = asObj(so['基础信息']);
    const op = asObj(so['经营与装修']);
    const fin = asObj(so['财务快照']);
    const comp = asObj(so['合规与人员']);
    const sid = asStr(bi.id, `shop_${idx + 1}`);
    if (typeof op['自定义封面'] === 'string' && op['自定义封面'].startsWith('https://') && !customImgMap[`shop:${sid}`]) {
      customImgMap[`shop:${sid}`] = op['自定义封面'];
    }
    return {
      基础信息: {
        id: sid,
        名称: asStr(bi['名称'], `临川门店 ${idx + 1}`),
        区域ID: asStr(bi['区域ID'], 'd01'),
        铺位号: asStr(bi['铺位号'], '◆01'),
        业态ID: asStr(bi['业态ID'], 'fmt_01'),
        板块: asStr(bi['板块'], '轻奢饮品与陪伴'),
        星级: clamp(asNum(bi['星级'], 1), 1, 5),
        开业日期: asStr(bi['开业日期'], '2026-08-18'),
        租约到期日: asStr(bi['租约到期日'], '2027-08-18'),
      },
      经营与装修: {
        装修档次: clamp(asNum(op['装修档次'], 1), 1, 4),
        原装修投入: Math.max(0, asNum(op['原装修投入'], 50000)),
        完好度: clamp(asNum(op['完好度'], 100), 0, 100),
        健康度: clamp(asNum(op['健康度'], 85), 0, 100),
        满意度: clamp(asNum(op['满意度'], 4.5), 1.0, 5.0),
      },
      财务快照: {
        月租金: Math.max(0, asNum(fin['月租金'], 5000)),
        水电物业: Math.max(0, asNum(fin['水电物业'], 1200)),
        当日营收: Math.max(0, asNum(fin['当日营收'], 0)),
        本月营收: Math.max(0, asNum(fin['本月营收'], 0)),
        本月净利润: asNum(fin['本月净利润'], 0),
        累计营收: Math.max(0, asNum(fin['累计营收'], 0)),
      },
      合规与人员: {
        店长ID: typeof comp['店长ID'] === 'string' && comp['店长ID'] ? comp['店长ID'] : null,
        员工ID列表: asArr(comp['员工ID列表'], []).filter(x => typeof x === 'string'),
        已持证照: asArr(comp['已持证照'], []).filter(x => typeof x === 'string'),
        设备状态: asStr(comp['设备状态'], '正常'),
      },
    };
  });

  const migratedStaff = asArr(cleaned['员工'], []).map((e, idx) => {
    const eo = asObj(e);
    const idObj = asObj(eo['身份与立绘']);
    const six = asObj(eo['六维职业属性']);
    const pay = asObj(eo['薪酬与绩效']);
    const rel = asObj(eo['包养与六维情感']);
    const pid = asStr(idObj['立绘ID'], 'm_cn_01_snow_night');
    const nat = NATIONALITIES.includes(idObj['国籍']) ? idObj['国籍'] : '中国';
    const rank = RANKS.includes(idObj['职级']) ? idObj['职级'] : 'D';
    return {
      身份与立绘: {
        id: asStr(idObj.id, `emp_${idx + 1}`),
        姓名: asStr(idObj['姓名'], `男模${idx + 1}`),
        艺名: asStr(idObj['艺名'], ''),
        爱称: asStr(idObj['爱称'], ''),
        轨道: idObj['轨道'] === '运营类' ? '运营类' : '服务类',
        国籍: nat,
        职级: rank,
        立绘ID: PORTRAIT_WHITELIST.has(pid) ? pid : 'm_cn_01_snow_night',
      },
      六维职业属性: {
        颜值: clamp(asNum(six['颜值'], 60), 0, 100),
        身材: clamp(asNum(six['身材'], 60), 0, 100),
        谈吐情商: clamp(asNum(six['谈吐情商'], 58), 0, 100),
        专业技能: clamp(asNum(six['专业技能'], 55), 0, 100),
        体能精力: clamp(asNum(six['体能精力'], 80), 0, 100),
        商业人气: clamp(asNum(six['商业人气'], 40), 0, 100),
      },
      薪酬与绩效: {
        所属门店ID: typeof pay['所属门店ID'] === 'string' && pay['所属门店ID'] ? pay['所属门店ID'] : null,
        月底薪: Math.max(0, asNum(pay['月底薪'], 4500)),
        本月流水: Math.max(0, asNum(pay['本月流水'], 0)),
        累计流水: Math.max(0, asNum(pay['累计流水'], 0)),
        在职月数: Math.max(0, asNum(pay['在职月数'], 0)),
        培训次数: Math.max(0, asNum(pay['培训次数'], 0)),
        风控战绩: Math.max(0, asNum(pay['风控战绩'], 0)),
        好评率: clamp(asNum(pay['好评率'], 88), 0, 100),
        档期锁定: asBool(pay['档期锁定'], false),
      },
      包养与六维情感: {
        包养视角: ['无', '女帝私宠', 'VIP包养'].includes(rel['包养视角']) ? rel['包养视角'] : '无',
        模式: asStr(rel['模式'], '无'),
        亲密: clamp(asNum(rel['亲密'], 20), 0, 100),
        忠诚: clamp(asNum(rel['忠诚'], 65), 0, 100),
        依赖: clamp(asNum(rel['依赖'], 15), 0, 100),
        占有欲: clamp(asNum(rel['占有欲'], 30), 0, 100),
        醋意: clamp(asNum(rel['醋意'], 0), 0, 100),
        安全感: clamp(asNum(rel['安全感'], 70), 0, 100),
        隐秘度: clamp(asNum(rel['隐秘度'], 90), 0, 100),
        狗仔风险: clamp(asNum(rel['狗仔风险'], 0), 0, 100),
        月供养金: Math.max(0, asNum(rel['月供养金'], 0)),
        副卡额度: Math.max(0, asNum(rel['副卡额度'], 0)),
        已签NDA: asBool(rel['已签NDA'], false),
        私宠保护锁有效: asBool(rel['私宠保护锁有效'], rel['包养视角'] === '女帝私宠'),
        绑定VIP客户ID: typeof rel['绑定VIP客户ID'] === 'string' && rel['绑定VIP客户ID'] ? rel['绑定VIP客户ID'] : null,
      },
    };
  });

  const repVal = clamp(asNum(pRep['行业声望'], base.玩家角色.声望.行业声望), 0, 100);
  const fameVal = Math.max(0, asNum(pRep['商业名望'], base.玩家角色.声望.商业名望));
  const eBase = clamp(asNum(pAttr['基础精力上限'] ?? pAttr['精力上限'], 100), 100, 120);
  const eMax = clamp(asNum(pAttr['当日精力上限'] ?? eBase, eBase), 40, 135);

  const rawTime = asObj(legacyWorld['时间']);
  const rawHist = asObj(legacyWorld['历史与流水']);
  const rawInter = asObj(cleaned['互动与通知']);
  const rawCust = asObj(cleaned['客户']);
  const rawRival = asObj(cleaned['竞争对手']);

  const mergedDistricts = { ...defaultDistrictStates() };
  for (const dk of Object.keys(mergedDistricts)) {
    if (legacyWorld['区域状态'] && legacyWorld['区域状态'][dk]) {
      mergedDistricts[dk] = { ...mergedDistricts[dk], ...asObj(legacyWorld['区域状态'][dk]) };
    }
  }

  return {
    玩家角色: {
      基本信息: {
        姓名: asStr(pInfo['姓名'], base.玩家角色.基本信息.姓名),
        年龄: clamp(asNum(pInfo['年龄'], 24), 18, 45),
        MBTI: asStr(pInfo['MBTI'], 'ENTJ'),
        外貌关键词: asStr(pInfo['外貌关键词'], '御姐气质，红唇黑发，眼波凌厉'),
        头像URL: asStr(pInfo['头像URL'], ''),
        座右铭: asStr(pInfo['座右铭'], '男人可以取悦我，但不能定义我。'),
        最爱颜色: asStr(pInfo['最爱颜色'], '黑色'),
        最爱美食: asStr(pInfo['最爱美食'], '法式甜点'),
        兴趣爱好: asArr(pInfo['兴趣爱好'], ['品茶', '看展', '投资']).filter(x => typeof x === 'string'),
        性格标签: asArr(pInfo['性格标签'], ['野心', '果敢', '精致']).filter(x => typeof x === 'string'),
        身份类型: asStr(pInfo['身份类型'], (pInfo['家世'] === '豪门' || pInfo['家世'] === '豪门千金') ? '大小姐' : '创业者'),
        路线: asStr(pInfo['路线'], base.玩家角色.基本信息.路线),
        家世: asStr(pInfo['家世'], base.玩家角色.基本信息.家世),
        经营起点: asStr(pInfo['经营起点'], '普通起点'),
        主打业态: asStr(pInfo['主打业态'], '陪聊工作室'),
        首店名称: asStr(pInfo['首店名称'], '绯色公馆'),
        风格: asStr(pInfo['风格'], base.玩家角色.基本信息.风格),
        立绘ID: PORTRAIT_WHITELIST.has(pInfo['立绘ID']) ? pInfo['立绘ID'] : 'f_cn_05_ceo_black',
      },
      学历与职场: {
        ...base.玩家角色.学历与职场,
        ...asObj(legacyPlayer['学历与职场']),
      },
      家庭与父母: {
        ...base.玩家角色.家庭与父母,
        ...asObj(legacyPlayer['家庭与父母']),
        父亲: { ...base.玩家角色.家庭与父母.父亲, ...asObj(asObj(legacyPlayer['家庭与父母'])['父亲']) },
        母亲: { ...base.玩家角色.家庭与父母.母亲, ...asObj(asObj(legacyPlayer['家庭与父母'])['母亲']) },
      },
      属性: {
        魅力: clamp(asNum(pAttr['魅力'], 65), 0, 100),
        商业头脑: clamp(asNum(pAttr['商业头脑'], 60), 0, 100),
        领导力: clamp(asNum(pAttr['领导力'], 60), 0, 100),
        社交手腕: clamp(asNum(pAttr['社交手腕'], 60), 0, 100),
        精力: clamp(asNum(pAttr['精力'], eMax), 0, eMax),
        基础精力上限: eBase,
        当日精力上限: eMax,
        连续熬夜天数: Math.max(0, Math.floor(asNum(pAttr['连续熬夜天数'], 0))),
      },
      资产: {
        现金: asNum(pAsset['现金'], base.玩家角色.资产.现金),
        房产列表: asArr(pAsset['房产列表'], []),
        座驾列表: asArr(pAsset['座驾列表'], []),
        高定穿搭与会员: {
          ...base.玩家角色.资产.高定穿搭与会员,
          ...asObj(pAsset['高定穿搭与会员']),
          黑金会员折扣: clamp(asNum(asObj(pAsset['高定穿搭与会员'])['黑金会员折扣'], 1.0), 0.75, 1.0),
        },
        投资与借贷: {
          ...base.玩家角色.资产.投资与借贷,
          ...asObj(pAsset['投资与借贷']),
        },
      },
      声望: {
        行业声望: repVal,
        商业名望: fameVal,
        当前称谓: repToTitle(repVal),
        企业阶段: clamp(asNum(pRep['企业阶段'], 1), 1, 4),
      },
      偏好与雷区: {
        偏爱国籍: asArr(pPref['偏爱国籍'], ['中国', '欧美']).filter(n => NATIONALITIES.includes(n)),
        偏爱气质: asArr(pPref['偏爱气质'], []),
        雷区: asArr(pPref['雷区'], []),
      },
      界面配置: {
        自定义图片映射: customImgMap,
        图片焦距锚点映射: sanitizeFocusMap(pUi['图片焦距锚点映射']),
        新手引导已完成: asBool(pUi['新手引导已完成'], false),
      },
    },
    世界状态: {
      难度模式: diffMode,
      时间: {
        日期: /^\d{4}-\d{2}-\d{2}$/.test(asStr(rawTime['日期'])) ? rawTime['日期'] : '2026-08-18',
        星期: clamp(asNum(rawTime['星期'], 2), 1, 7),
        当前槽位: clamp(asNum(rawTime['当前槽位'], 16), 0, 47),
        昼夜: rawTime['昼夜'] === '夜景' ? '夜景' : '日景',
        累计天数: Math.max(1, Math.floor(asNum(rawTime['累计天数'], 1))),
      },
      区域状态: mergedDistricts,
      日程排表: asArr(legacyWorld['日程排表'], []),
      行业景气与热搜: { ...base.世界状态.行业景气与热搜, ...asObj(legacyWorld['行业景气与热搜']) },
      成就与任务: { ...base.世界状态.成就与任务, ...asObj(legacyWorld['成就与任务']) },
      集团与法务: { ...base.世界状态.集团与法务, ...asObj(legacyWorld['集团与法务']) },
      地点位点冷却记录: asObj(legacyWorld['地点位点冷却记录']),
      历史与流水: {
        近期财务流水: asArr(rawHist['近期财务流水'], []).slice(-30),
        近期履历日志: asArr(rawHist['近期履历日志'], []).slice(-30),
        月度汇总归档: asArr(rawHist['月度汇总归档'], []),
      },
    },
    店铺: migratedShops,
    员工: migratedStaff,
    客户: {
      VIP列表: asArr(rawCust['VIP列表'], []),
      工单列表: asArr(rawCust['工单列表'], []),
    },
    竞争对手: {
      三大势力: asArr(rawRival['三大势力'], []).length > 0 ? rawRival['三大势力'] : defaultRivals(),
    },
    互动与通知: {
      未读通知: asArr(rawInter['未读通知'], []).slice(-30),
      待处理偶遇弹窗: asArr(rawInter['待处理偶遇弹窗'], []).slice(0, 1),
      政商人脉: asArr(rawInter['政商人脉'], []),
      商务商单池: asArr(rawInter['商务商单池'], []),
    },
  };
}

export function validateStatData(stat) {
  const errors = [];
  if (!stat || typeof stat !== 'object') return { ok: false, errors: ['stat_data must be an object'] };
  for (const k of TOP_LEVEL_KEYS) {
    if (!(k in stat)) errors.push(`Missing top-level key: ${k}`);
  }
  const extraKeys = Object.keys(stat).filter(k => !TOP_LEVEL_KEYS.includes(k));
  if (extraKeys.length > 0) errors.push(`Unexpected top-level keys: ${extraKeys.join(', ')}`);
  if (!DIFFICULTY_MODES.includes(stat?.世界状态?.难度模式)) errors.push('Invalid 难度模式');
  if (!Number.isFinite(stat?.玩家角色?.资产?.现金)) errors.push('现金 is not finite');
  return { ok: errors.length === 0, errors };
}
