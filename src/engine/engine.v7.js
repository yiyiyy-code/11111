/* 《女帝·男色经济模拟器》V7.0.0 — 确定性商业、数值平衡与情感联动引擎 */
import {
  DIFFICULTY_PRESETS,
  RANKS,
  clamp,
  repToTitle,
} from './schema.v7.js';

export const DISTRICT_CONFIG = Object.freeze({
  d01: { name: '城西老城区', unlockFame: 0, flow: 1.0, power: 0.85, rentRange: [3000, 8000] },
  d02: { name: '大学城', unlockFame: 0, flow: 1.4, power: 1.00, rentRange: [8000, 20000] },
  d03: { name: '滨江商圈', unlockFame: 60, flow: 1.8, power: 1.35, rentRange: [20000, 50000] },
  d04: { name: '城东副中心', unlockFame: 120, flow: 1.5, power: 1.50, rentRange: [30000, 60000] },
  d05: { name: '产业园', unlockFame: 160, flow: 1.3, power: 1.45, rentRange: [20000, 40000] },
  d06: { name: 'CBD中央商务区', unlockFame: 260, flow: 2.2, power: 2.10, rentRange: [50000, 150000] },
  d07: { name: '度假湾区', unlockFame: 380, flow: 1.7, power: 2.60, rentRange: [100000, 250000] },
  d08: { name: '顶级街区', unlockFame: 550, flow: 1.6, power: 3.50, rentRange: [150000, 400000] },
});

/** 13 座全城默认直达市政/行政地标（不受所在区商业名望开店门槛封锁） */
export const ALWAYS_OPEN_ADMIN_LOCATIONS = new Set([
  'LOC_05', 'LOC_12', 'LOC_13', 'LOC_21', 'LOC_22', 'LOC_29',
  'LOC_32', 'LOC_40', 'LOC_42', 'LOC_43', 'LOC_51', 'LOC_55', 'LOC_58',
]);

/** 四大业态板块：修复后的「有效客单价 × 日均成交单数」基准参数 */
export const SECTOR_CONFIG = Object.freeze({
  轻奢饮品与陪伴: { baseTicket: 320, baseDailyOrders: 28, maxOrdersPerStaff: 16 },
  文创直播与泛娱乐: { baseTicket: 1200, baseDailyOrders: 14, maxOrdersPerStaff: 10 },
  夜经济与高定沙龙: { baseTicket: 2600, baseDailyOrders: 10, maxOrdersPerStaff: 6 },
  顶奢私密会所与跨界: { baseTicket: 18000, baseDailyOrders: 2.5, maxOrdersPerStaff: 2.0 },
});

export const DECOR_COEFF = Object.freeze({ 1: 1.0, 2: 1.25, 3: 1.60, 4: 2.15 });
export const DECOR_DEPRECIATION = Object.freeze({ 1: 2.0, 2: 2.5, 3: 3.0, 4: 3.5 });

export const RANK_CONFIG = Object.freeze({
  D: { minStat: 0, basePayService: 4500, basePayOps: 5500, mult: 0.85, revNeed: 0, opsMonths: 0 },
  C: { minStat: 50, basePayService: 6500, basePayOps: 7500, mult: 1.00, revNeed: 50000, opsMonths: 1 },
  B: { minStat: 60, basePayService: 9500, basePayOps: 11000, mult: 1.20, revNeed: 200000, opsMonths: 2 },
  A: { minStat: 70, basePayService: 15000, basePayOps: 18000, mult: 1.50, revNeed: 600000, opsMonths: 4 },
  S: { minStat: 80, basePayService: 28000, basePayOps: 32000, mult: 2.00, revNeed: 2000000, opsMonths: 6 },
  SS: { minStat: 87, basePayService: 50000, basePayOps: 55000, mult: 2.80, revNeed: 6000000, opsMonths: 9 },
  SSS: { minStat: 92, basePayService: 88000, basePayOps: 90000, mult: 3.80, revNeed: 15000000, opsMonths: 12 },
  传奇: { minStat: 97, basePayService: 150000, basePayOps: 150000, mult: 5.00, revNeed: 35000000, opsMonths: 18 },
});

export const ORDER_BASE_COMPANY_SHARE = Object.freeze({
  常规坐台: 0.60,
  商务商单: 0.50,
  直播打赏: 0.55,
  VIP包养: 0.45,
});

export const RESALE_HAIRCUT = Object.freeze({
  房产: 0.80,
  座驾: 0.65,
  服饰: 0.0,
  门店剩余租约: 0.50,
  门店装修残值: 0.40,
});

export function getDifficulty(stat) {
  return DIFFICULTY_PRESETS[stat?.世界状态?.难度模式] || DIFFICULTY_PRESETS['均衡标准'];
}

/** 唯一统一订单分账公式，严格钳位在 [25%, 75%] */
export function calcOrderSplit(orderType, rank, loyalty) {
  const base = ORDER_BASE_COMPANY_SHARE[orderType] ?? 0.60;
  const idx = Math.max(0, RANKS.indexOf(rank));
  const bIdx = RANKS.indexOf('B'); // B 级为 0%
  const rankMod = idx >= bIdx ? -0.03 * (idx - bIdx) : 0.02 * (bIdx - idx);
  const loyaltyMod = loyalty >= 85 ? 0.03 : loyalty < 40 ? -0.04 : 0;
  const companyShare = clamp(base + rankMod + loyaltyMod, 0.25, 0.75);
  return {
    companyShare: Number(companyShare.toFixed(4)),
    staffShare: Number((1 - companyShare).toFixed(4)),
  };
}

/** 修复后的门店日营收核心公式：有效客单价 × 日均成交单数 × 难度倍率 */
export function calcShopDailyRevenue(shop, staffList, stat, { isWeekend = false, isNightPeak = false } = {}) {
  const dist = DISTRICT_CONFIG[shop.基础信息.区域ID] || DISTRICT_CONFIG.d01;
  const sector = SECTOR_CONFIG[shop.基础信息.板块] || SECTOR_CONFIG['轻奢饮品与陪伴'];
  const diff = getDifficulty(stat);

  const onDuty = staffList.filter(
    e => e.身份与立绘.轨道 === '服务类' && e.薪酬与绩效.所属门店ID === shop.基础信息.id && !e.薪酬与绩效.档期锁定
  );
  if (onDuty.length === 0) return { gross: 0, companyNet: 0, staffTotal: 0, orders: 0, perStaff: [] };

  const avgCharm = onDuty.reduce((s, e) => s + e.六维职业属性.颜值, 0) / onDuty.length;
  const avgRankMult = onDuty.reduce((s, e) => s + (RANK_CONFIG[e.身份与立绘.职级]?.mult || 1.0), 0) / onDuty.length;
  const privatePetBoost = onDuty.some(e => e.包养与六维情感.包养视角 === '女帝私宠') ? 1.15 : 1.0;

  // 装修完好度 < 60% 线性折损
  const rawDecor = DECOR_COEFF[shop.经营与装修.装修档次] || 1.0;
  const condFactor = shop.经营与装修.完好度 < 60 ? Math.max(0.5, shop.经营与装修.完好度 / 60) : 1.0;
  const decorCoeff = rawDecor * condFactor;

  const rep = clamp(stat.玩家角色.声望.行业声望, 0, 100);
  const brandPremium = 1 + (rep - 50) * 0.005; // 0.75x - 1.25x

  // 同区跨业态协同（上限 +30%）
  const sameDistrictSectors = new Set(
    stat.店铺.filter(s => s.基础信息.区域ID === shop.基础信息.区域ID).map(s => s.基础信息.板块)
  );
  const synergy = Math.min(1.30, 1 + 0.08 * Math.max(0, sameDistrictSectors.size - 1));

  // 市场景气与波动
  const macro = clamp((stat.世界状态.行业景气与热搜.景气指数 ?? 100) / 100, 0.7, 1.3);
  const timeBoost = (isWeekend ? 1.15 : 1.0) * (isNightPeak && shop.基础信息.板块 === '夜经济与高定沙龙' ? 1.25 : 1.0);

  // 1) 有效客单价（温和接入职级倍率，防顶级会所后期通胀）
  const effectiveRankFactor = 1 + (avgRankMult - 1) * 0.45;
  const effectiveTicket = sector.baseTicket * dist.power * brandPremium * decorCoeff * effectiveRankFactor;

  // 2) 日均成交单数（受在岗男模数 × 单人接待上限物理封顶）
  const rawOrders = sector.baseDailyOrders * dist.flow * synergy * (avgCharm / 75) * (shop.经营与装修.健康度 / 100) * privatePetBoost * macro * timeBoost;
  const capacityCap = onDuty.length * sector.maxOrdersPerStaff;
  const dailyOrders = Math.max(0, Math.min(capacityCap, rawOrders));

  const gross = Math.round(effectiveTicket * dailyOrders * diff.revMult);

  // 按每位在岗男模分配业绩与统一分账
  let companyNet = 0;
  let staffTotal = 0;
  const perStaff = [];
  const weightSum = onDuty.reduce((s, e) => s + (RANK_CONFIG[e.身份与立绘.职级]?.mult || 1.0), 0);
  for (const emp of onDuty) {
    const w = (RANK_CONFIG[emp.身份与立绘.职级]?.mult || 1.0) / weightSum;
    const empGross = Math.round(gross * w);
    const { companyShare } = calcOrderSplit('常规坐台', emp.身份与立绘.职级, emp.包养与六维情感.忠诚);
    const compCut = Math.round(empGross * companyShare);
    const empCut = empGross - compCut;
    companyNet += compCut;
    staffTotal += empCut;
    perStaff.push({ empId: emp.身份与立绘.id, gross: empGross, compCut, empCut });
  }

  return { gross, companyNet, staffTotal, orders: Number(dailyOrders.toFixed(1)), perStaff };
}

/** 阶梯企业所得税（月净利润） */
export function calcMonthlyTax(netProfit) {
  if (netProfit <= 0) return 0;
  if (netProfit <= 500000) return Math.round(netProfit * 0.15);
  if (netProfit <= 2000000) return Math.round(500000 * 0.15 + (netProfit - 500000) * 0.20);
  return Math.round(500000 * 0.15 + 1500000 * 0.20 + (netProfit - 2000000) * 0.25);
}

/** 校验某地点是否允许当前进入（13 座市政地标开局全城直达） */
export function canAccessLocation(stat, locId, districtId) {
  if (ALWAYS_OPEN_ADMIN_LOCATIONS.has(String(locId).toUpperCase())) return { ok: true };
  const unlocked = Boolean(stat.世界状态.区域状态?.[districtId]?.已解锁);
  if (!unlocked) {
    const need = DISTRICT_CONFIG[districtId]?.unlockFame ?? 0;
    return { ok: false, reason: `该区域需商业名望 ≥ ${need} 解锁` };
  }
  return { ok: true };
}

/** 0 店/低现金兼职防刷钱门禁（每日限 1 次） */
export function canDoPartTimeJob(stat) {
  const cash = stat.玩家角色.资产.现金;
  const shopCount = stat.店铺.length;
  if (cash >= 50000 && shopCount > 0) {
    return { ok: false, reason: '仅 0 店或可用现金低于 ¥50,000 时可接取急救兼职' };
  }
  const today = stat.世界状态.时间.日期;
  const rec = stat.世界状态.地点位点冷却记录['PART_TIME_DAILY'];
  if (rec && rec.上次触发日期 === today && rec.当日已探次数 >= 1) {
    return { ok: false, reason: '今日急救兼职已达上限（1 次/日）' };
  }
  return { ok: true };
}

/** 资产变卖防套利折价计算 */
export function calcAssetResaleValue(assetType, marketValue) {
  const rate = RESALE_HAIRCUT[assetType] ?? 0;
  return Math.round(Math.max(0, Number(marketValue) || 0) * rate);
}

/** 双轨员工晋升检测（服务类看调整后累计流水，运营类看在职月数+门店表现） */
export function checkEmployeePromotion(emp, stat) {
  const curIdx = RANKS.indexOf(emp.身份与立绘.职级);
  if (curIdx < 0 || curIdx >= RANKS.length - 1) return null;
  const nextRank = RANKS[curIdx + 1];
  const cfg = RANK_CONFIG[nextRank];
  const six = emp.六维职业属性;
  const avgSix = (six.颜值 + six.身材 + six.谈吐情商 + six.专业技能 + six.体能精力 + six.商业人气) / 6;
  if (avgSix < cfg.minStat) return null;

  if (emp.身份与立绘.轨道 === '服务类') {
    if (emp.薪酬与绩效.累计流水 >= cfg.revNeed) return nextRank;
  } else {
    const score = emp.薪酬与绩效.在职月数 + emp.薪酬与绩效.培训次数 * 0.5 + emp.薪酬与绩效.风控战绩 * 0.5;
    if (score >= cfg.opsMonths) return nextRank;
  }
  return null;
}

/** 强行将私宠外派给 VIP：击穿私宠保护锁并触发忠诚 −30 / 醋意 +40 */
export function assignEmployeeToVip(emp, vipClientId) {
  const rel = emp.包养与六维情感;
  if (rel.包养视角 === '女帝私宠') {
    rel.私宠保护锁有效 = false;
    rel.忠诚 = clamp(rel.忠诚 - 30, 0, 100);
    rel.醋意 = clamp(rel.醋意 + 40, 0, 100);
    rel.安全感 = clamp(rel.安全感 - 25, 0, 100);
  } else {
    rel.包养视角 = 'VIP包养';
    rel.安全感 = clamp(rel.安全感 - 18, 0, 100);
  }
  rel.绑定VIP客户ID = vipClientId;
}

/** 跨日情感六维结算（含占有欲降温与单日醋意涨幅封顶 +25） */
export function tickRelationshipDay(stat) {
  const diff = getDifficulty(stat);
  const privatePets = stat.员工.filter(e => e.包养与六维情感.包养视角 === '女帝私宠');
  const multiPet = privatePets.length >= 2;
  const dramas = [];

  for (const emp of stat.员工) {
    const rel = emp.包养与六维情感;
    if (rel.包养视角 === '女帝私宠') {
      if (rel.私宠保护锁有效 && rel.忠诚 < 75) rel.忠诚 = 75;
      // 占有欲自然波动：多人包养缓慢上扬 +1，但高安全感（≥80）每日降温 -1
      if (multiPet && rel.亲密 >= 70) rel.占有欲 = clamp(rel.占有欲 + 1, 0, 100);
      if (rel.安全感 >= 80) rel.占有欲 = clamp(rel.占有欲 - 1, 0, 100);

      // 同店竞宠微涨醋意，单日净增封顶 +25
      const sameShopPeers = privatePets.filter(
        p => p.身份与立绘.id !== emp.身份与立绘.id && p.薪酬与绩效.所属门店ID && p.薪酬与绩效.所属门店ID === emp.薪酬与绩效.所属门店ID
      ).length;
      if (sameShopPeers > 0) {
        const mult = (rel.占有欲 >= 75 ? 1.5 : 1.0) * (rel.安全感 < 35 ? 1.4 : 1.0) * diff.jealousyMult;
        const delta = Math.min(25, Math.round(5 * mult));
        rel.醋意 = clamp(rel.醋意 + delta, 0, 100);
      }

      if (rel.醋意 >= 75) {
        const pDrama = clamp(
          ((rel.醋意 - 70) * 0.025 + (rel.占有欲 - 60) * 0.008 - rel.安全感 * 0.003) * diff.jealousyMult,
          0.05,
          0.85
        );
        dramas.push({ empId: emp.身份与立绘.id, pDrama: Number(pDrama.toFixed(3)) });
      }
    }
  }
  return dramas;
}

/** 实体销毁级联清理：员工解约或被富婆赎身买断 */
export function cascadeRemoveEmployee(stat, empId) {
  stat.员工 = stat.员工.filter(e => e.身份与立绘.id !== empId);
  for (const shop of stat.店铺) {
    if (shop.合规与人员.店长ID === empId) shop.合规与人员.店长ID = null;
    shop.合规与人员.员工ID列表 = shop.合规与人员.员工ID列表.filter(id => id !== empId);
  }
  for (const vip of stat.客户.VIP列表) {
    if (vip.当前包养员工ID === empId) vip.当前包养员工ID = null;
  }
  for (const h of stat.玩家角色.资产.房产列表) {
    if (h.赠与对象ID === empId) h.赠与对象ID = null;
  }
  for (const c of stat.玩家角色.资产.座驾列表) {
    if (c.配车对象ID === empId) c.配车对象ID = null;
  }
  stat.互动与通知.商务商单池 = stat.互动与通知.商务商单池.filter(b => b.指派员工ID !== empId);
}

/** 实体销毁级联清理：门店关闭或紧急转让（员工自动转入待调岗池） */
export function cascadeCloseShop(stat, shopId, { isEmergencyTransfer = false } = {}) {
  const shop = stat.店铺.find(s => s.基础信息.id === shopId);
  if (!shop) return 0;
  let refund = 0;
  if (isEmergencyTransfer) {
    refund = Math.round(shop.财务快照.月租金 * 3 * RESALE_HAIRCUT.门店剩余租约 + shop.经营与装修.原装修投入 * (shop.经营与装修.完好度 / 100) * RESALE_HAIRCUT.门店装修残值);
    stat.玩家角色.资产.现金 += refund;
  }
  stat.店铺 = stat.店铺.filter(s => s.基础信息.id !== shopId);
  for (const emp of stat.员工) {
    if (emp.薪酬与绩效.所属门店ID === shopId) {
      emp.薪酬与绩效.所属门店ID = null;
      emp.薪酬与绩效.档期锁定 = false;
    }
  }
  stat.玩家角色.声望.商业名望 = Math.max(0, stat.玩家角色.声望.商业名望 - 25);
  return refund;
}

/** 滚动截断 30 条热数据并归档 */
export function appendFinancialLog(stat, entry) {
  const hist = stat.世界状态.历史与流水;
  hist.近期财务流水.push(entry);
  if (hist.近期财务流水.length > 30) {
    hist.近期财务流水 = hist.近期财务流水.slice(-30);
  }
}

/** 标准日历跨日与跨月（自动处理 28/29/30/31 天与闰年，完整睡眠回满 E_max） */
export function settleDayAndAdvance(stat, { overtimeHours = 0, isHospitalEmergency = false } = {}) {
  const diff = getDifficulty(stat);
  const curDate = new Date(`${stat.世界状态.时间.日期}T00:00:00Z`);
  const isWeekend = curDate.getUTCDay() === 0 || curDate.getUTCDay() === 6;

  // 1) 结算全店日营收
  let dayGross = 0;
  let dayCompanyNet = 0;
  for (const shop of stat.店铺) {
    const res = calcShopDailyRevenue(shop, stat.员工, stat, { isWeekend, isNightPeak: true });
    shop.财务快照.当日营收 = res.gross;
    shop.财务快照.本月营收 += res.gross;
    shop.财务快照.累计营收 += res.gross;
    dayGross += res.gross;
    dayCompanyNet += res.companyNet;
    for (const ps of res.perStaff) {
      const emp = stat.员工.find(e => e.身份与立绘.id === ps.empId);
      if (emp) {
        emp.薪酬与绩效.本月流水 += ps.gross;
        emp.薪酬与绩效.累计流水 += ps.gross;
      }
    }
  }
  stat.玩家角色.资产.现金 += dayCompanyNet;

  // 2) 情感跨日结算
  const dramas = tickRelationshipDay(stat);

  // 3) 推进标准日历 +1 天
  const prevMonth = curDate.getUTCMonth();
  curDate.setUTCDate(curDate.getUTCDate() + 1);
  const nextMonth = curDate.getUTCMonth();
  const nextDateStr = curDate.toISOString().slice(0, 10);
  const isoWeekday = curDate.getUTCDay() === 0 ? 7 : curDate.getUTCDay();

  stat.世界状态.时间.日期 = nextDateStr;
  stat.世界状态.时间.星期 = isoWeekday;
  stat.世界状态.时间.当前槽位 = 16; // 08:00
  stat.世界状态.时间.昼夜 = '日景';
  stat.世界状态.时间.累计天数 += 1;
  stat.世界状态.地点位点冷却记录 = {}; // 跨日清零位点冷却

  // 4) 精力恢复：完整睡眠直接回满当日上限 E_max（高档房产提供上限加成，熬夜扣减）
  const houseBonus = Math.min(15, stat.玩家角色.资产.房产列表.reduce((m, h) => Math.max(m, Number(h.舒适度加成 || 0)), 0));
  const effOvertime = isHospitalEmergency ? 0 : Math.max(0, overtimeHours);
  const penalty = Math.min(32, effOvertime * 8);
  const eMax = clamp(stat.玩家角色.属性.基础精力上限 + houseBonus - penalty, 40, 135);
  stat.玩家角色.属性.当日精力上限 = eMax;
  stat.玩家角色.属性.精力 = eMax;
  stat.玩家角色.属性.连续熬夜天数 = effOvertime > 0 ? stat.玩家角色.属性.连续熬夜天数 + 1 : 0;

  // 5) 跨月（每月 1 日）：发薪、扣租金水电、阶梯税费、折旧、员工晋升与区域解锁
  let monthlySummary = null;
  if (nextMonth !== prevMonth) {
    let totalRent = 0;
    let totalPayroll = 0;
    let totalMonthGross = 0;
    for (const shop of stat.店铺) {
      const rentCost = Math.round((shop.财务快照.月租金 + shop.财务快照.水电物业) * diff.costMult);
      totalRent += rentCost;
      totalMonthGross += shop.财务快照.本月营收;
      shop.经营与装修.完好度 = clamp(shop.经营与装修.完好度 - (DECOR_DEPRECIATION[shop.经营与装修.装修档次] || 2), 0, 100);
      if (shop.财务快照.本月营收 >= 1000000) stat.玩家角色.声望.商业名望 += 20;
      shop.财务快照.本月营收 = 0;
    }
    for (const emp of stat.员工) {
      totalPayroll += Math.round(emp.薪酬与绩效.月底薪 * diff.costMult);
      if (emp.包养与六维情感.包养视角 === '女帝私宠') {
        totalPayroll += Math.round((emp.包养与六维情感.月供养金 || 0) * diff.costMult);
      }
      emp.薪酬与绩效.在职月数 += 1;
      emp.薪酬与绩效.本月流水 = 0;
      const promoted = checkEmployeePromotion(emp, stat);
      if (promoted) {
        emp.身份与立绘.职级 = promoted;
        emp.薪酬与绩效.月底薪 = emp.身份与立绘.轨道 === '运营类'
          ? RANK_CONFIG[promoted].basePayOps
          : RANK_CONFIG[promoted].basePayService;
      }
    }
    const approxMonthNet = Math.round(totalMonthGross * 0.55 - totalRent - totalPayroll);
    const tax = calcMonthlyTax(approxMonthNet);
    stat.玩家角色.资产.现金 -= (totalRent + totalPayroll + tax);
    stat.玩家角色.资产.投资与借贷.本月已缴税 = true;
    stat.玩家角色.声望.行业声望 = clamp(stat.玩家角色.声望.行业声望 + 2, 0, 100);
    stat.玩家角色.声望.当前称谓 = repToTitle(stat.玩家角色.声望.行业声望);

    monthlySummary = { 月份: nextDateStr.slice(0, 7), 月营收: totalMonthGross, 租金水电: totalRent, 薪资供养: totalPayroll, 税费: tax };
    stat.世界状态.历史与流水.月度汇总归档.push(monthlySummary);
  }

  // 6) 自动解锁达标区域
  const fame = stat.玩家角色.声望.商业名望;
  for (const [dk, cfg] of Object.entries(DISTRICT_CONFIG)) {
    if (fame >= cfg.unlockFame && !stat.世界状态.区域状态[dk].已解锁) {
      stat.世界状态.区域状态[dk].已解锁 = true;
      stat.世界状态.区域状态[dk].已释放铺位数 = 5;
    }
  }

  // 7) 7 日破产急救倒计时
  if (stat.玩家角色.资产.现金 < 0) {
    const curGrace = stat.玩家角色.资产.投资与借贷.破产急救剩余天数 || 0;
    stat.玩家角色.资产.投资与借贷.破产急救剩余天数 = curGrace === 0 ? 7 : Math.max(0, curGrace - 1);
  } else {
    stat.玩家角色.资产.投资与借贷.破产急救剩余天数 = 0;
  }

  autoSyncRankAndLevel(stat);
  appendFinancialLog(stat, { 日期: nextDateStr, 当日总营收: dayGross, 公司留成: dayCompanyNet, 期末现金: stat.玩家角色.资产.现金 });
  return { dayGross, dayCompanyNet, dramas, monthlySummary };
}

export function autoSyncRankAndLevel(stat) {
  if (!stat || !stat.玩家角色) return;
  const rep = stat.玩家角色.声望?.行业声望 || 0;
  const fame = stat.玩家角色.声望?.商业名望 || 0;
  const shopCount = (stat.店铺 || []).length;
  const score = rep * 0.6 + fame * 0.4 + shopCount * 5;
  let lv = 1;
  let lvLabel = 'Lv.1 新晋主理人';
  if (score >= 95) { lv = 6; lvLabel = 'Lv.6 传世女帝'; }
  else if (score >= 78) { lv = 5; lvLabel = 'Lv.5 商业女帝'; }
  else if (score >= 60) { lv = 4; lvLabel = 'Lv.4 临川名流'; }
  else if (score >= 42) { lv = 3; lvLabel = 'Lv.3 区域新贵'; }
  else if (score >= 25) { lv = 2; lvLabel = 'Lv.2 连锁新锐'; }
  stat.玩家角色.声望.当前称谓 = repToTitle(rep);
  stat.玩家角色.声望.身份等级 = lvLabel;
  stat.玩家角色.声望.企业阶段 = Math.max(1, Math.min(6, lv));
  if (!stat.玩家角色.资产.当前住所ID) {
    const owned = stat.玩家角色.资产.房产列表 || [];
    stat.玩家角色.资产.当前住所ID = owned.length ? (owned[owned.length - 1].id || 'res_d01_t1') : 'res_d01_t1';
  }
  return { lv, lvLabel, title: stat.玩家角色.声望.当前称谓 };
}

export function buyResidence(stat, resObj) {
  if (!stat || !resObj) return { ok: false, reason: '无效住所' };
  const owned = stat.玩家角色.资产.房产列表 || (stat.玩家角色.资产.房产列表 = []);
  const exists = owned.find(p => p.id === resObj.id);
  if (exists) {
    return switchActiveResidence(stat, resObj.id);
  }
  if ((stat.玩家角色.资产.现金 || 0) < resObj.price) {
    return { ok: false, reason: '现金不足' };
  }
  stat.玩家角色.资产.现金 -= resObj.price;
  owned.forEach(p => { if (p.状态 === '当前自住') p.状态 = '闲置可住'; });
  owned.push({
    id: resObj.id,
    名称: resObj.name,
    地区: resObj.districtId,
    区名: resObj.districtName,
    档次: resObj.tier,
    类型: resObj.typeName,
    购入价: resObj.price,
    舒适度: resObj.comfort,
    隐秘度: resObj.privacy,
    精力加成: resObj.energyBonus,
    状态: '当前自住',
  });
  stat.玩家角色.资产.当前住所ID = resObj.id;
  stat.玩家角色.声望.商业名望 = clamp((stat.玩家角色.声望.商业名望 || 0) + resObj.tier * 2, 0, 100);
  autoSyncRankAndLevel(stat);
  return { ok: true, res: resObj };
}

export function switchActiveResidence(stat, resId) {
  const owned = stat.玩家角色.资产.房产列表 || [];
  const target = owned.find(p => p.id === resId);
  if (!target) return { ok: false, reason: '尚未购置该住所' };
  owned.forEach(p => {
    if (p.状态 === '当前自住') p.状态 = '闲置可住';
  });
  target.状态 = '当前自住';
  stat.玩家角色.资产.当前住所ID = resId;
  return { ok: true, res: target };
}
