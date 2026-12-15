import assert from 'node:assert/strict';
import {
  TOP_LEVEL_KEYS,
  DIFFICULTY_MODES,
  RANKS,
  createDefaultStatData,
  migrateV6ToV7,
  validateStatData,
} from '../src/engine/schema.v7.js';
import {
  calcOrderSplit,
  calcShopDailyRevenue,
  calcAssetResaleValue,
  canAccessLocation,
  canDoPartTimeJob,
  assignEmployeeToVip,
  cascadeRemoveEmployee,
  cascadeCloseShop,
  settleDayAndAdvance,
} from '../src/engine/engine.v7.js';
import {
  filterAiPatches,
  createStatMutex,
  createTodoActionItem,
  canDispatchChannel,
} from '../src/engine/bridge.v7.js';

// === GATE 1: Schema, V6 Migration & Secret Stripping ===
const dirtyV6 = {
  玩家角色: {
    基本信息: { 姓名: '测试女帝', 立绘ID: 'fake_ai_hallucinated.png' },
    资产: { 现金: 350000, apiKey: 'sk-1234567890abcdef123456' },
    店铺: [{ 基础信息: { id: 's1', 名称: '老城旧店' }, 经营与装修: { 自定义封面: 'https://example.com/shop.webp' } }],
  },
  extraBadKey: { bearer: 'Bearer secret' },
};
const migrated = migrateV6ToV7(dirtyV6);
const valRes = validateStatData(migrated);
assert.equal(valRes.ok, true, `Validation failed: ${valRes.errors.join('; ')}`);
assert.equal(migrated.店铺.length, 1, 'Legacy nested 玩家角色.店铺 should migrate to top-level 店铺');
assert.equal(migrated.玩家角色.界面配置.自定义图片映射['shop:s1'], 'https://example.com/shop.webp');
assert.equal(migrated.玩家角色.基本信息.立绘ID, 'f_cn_05_ceo_black', 'Hallucinated portrait must fallback to whitelist');
assert.equal('apiKey' in migrated.玩家角色.资产, false, 'Secret key must be stripped');
console.log('[PASS] Gate 1: V6->V7 Migration, Whitelist & Secret Stripping');

// === GATE 2A: 10,000-Case Randomized Boundary & Clamp Fuzz Test ===
const orderTypes = ['常规坐台', '商务商单', '直播打赏', 'VIP包养'];
for (let i = 0; i < 10000; i++) {
  const ot = orderTypes[i % orderTypes.length];
  const rk = RANKS[i % RANKS.length];
  const loy = Math.floor(Math.random() * 140) - 20;
  const { companyShare, staffShare } = calcOrderSplit(ot, rk, loy);
  assert.ok(companyShare >= 0.25 && companyShare <= 0.75, `Split out of bounds: ${companyShare}`);
  assert.ok(Math.abs(companyShare + staffShare - 1) < 1e-6);
}
console.log('[PASS] Gate 2A: 10,000-case Order Split Clamp [25%, 75%]');

// === GATE 2B: Anti-Exploit, Admin Access, AI Firewall & Cascade Cleanup ===
const s0 = createDefaultStatData({ 出身: '白手起家', 难度模式: '均衡标准' });
// Day-1 Admin access even when CBD/Binjiang locked
assert.equal(canAccessLocation(s0, 'LOC_21', 'd03').ok, true, '行政服务中心 must be open on Day 1');
assert.equal(canAccessLocation(s0, 'LOC_42', 'd06').ok, true, '临川市税务局 must be open on Day 1');
assert.equal(canAccessLocation(s0, 'LOC_41', 'd06').ok, false, 'CBD commercial plaza stays locked at 0 fame');
// Resale anti-arbitrage
assert.equal(calcAssetResaleValue('房产', 1000000), 800000);
assert.equal(calcAssetResaleValue('座驾', 1000000), 650000);
assert.equal(calcAssetResaleValue('服饰', 500000), 0);
// AI Write Firewall (blocks double-deduction)
const fw = filterAiPatches([
  { op: 'replace', path: '/玩家角色/资产/现金', value: 99999999 },
  { op: 'add', path: '/互动与通知/待处理偶遇弹窗/-', value: { id: 'enc_1' } },
]);
assert.equal(fw.blocked.length, 1);
assert.equal(fw.accepted.length, 1);
// Private pet loyalty lock break on VIP assign + Cascade remove
s0.店铺.push({
  基础信息: { id: 's1', 名称: '梧桐咖啡', 区域ID: 'd01', 铺位号: '◆01', 业态ID: 'fmt_01', 板块: '轻奢饮品与陪伴', 星级: 1, 开业日期: '2026-08-18', 租约到期日: '2027-08-18' },
  经营与装修: { 装修档次: 1, 原装修投入: 50000, 完好度: 100, 健康度: 90, 满意度: 4.6 },
  财务快照: { 月租金: 5000, 水电物业: 1000, 当日营收: 0, 本月营收: 0, 本月净利润: 0, 累计营收: 0 },
  合规与人员: { 店长ID: 'e1', 员工ID列表: ['e1'], 已持证照: ['营业执照', '消防安全验收'], 设备状态: '正常' },
});
s0.员工.push({
  身份与立绘: { id: 'e1', 姓名: '沈砚', 艺名: '砚', 爱称: '', 轨道: '服务类', 国籍: '中国', 职级: 'B', 立绘ID: 'm_cn_01_snow_night' },
  六维职业属性: { 颜值: 78, 身材: 75, 谈吐情商: 72, 专业技能: 70, 体能精力: 85, 商业人气: 60 },
  薪酬与绩效: { 所属门店ID: 's1', 月底薪: 9500, 本月流水: 0, 累计流水: 0, 在职月数: 0, 培训次数: 0, 风控战绩: 0, 好评率: 90, 档期锁定: false },
  包养与六维情感: { 包养视角: '女帝私宠', 模式: '专属', 亲密: 80, 忠诚: 85, 依赖: 60, 占有欲: 50, 醋意: 10, 安全感: 80, 隐秘度: 90, 狗仔风险: 0, 月供养金: 20000, 副卡额度: 10000, 已签NDA: true, 私宠保护锁有效: true, 绑定VIP客户ID: null },
});
assignEmployeeToVip(s0.员工[0], 'vip_1');
assert.equal(s0.员工[0].包养与六维情感.私宠保护锁有效, false, 'VIP assign must break private pet loyalty lock');
assert.equal(s0.员工[0].包养与六维情感.忠诚, 55);
cascadeRemoveEmployee(s0, 'e1');
assert.equal(s0.店铺[0].合规与人员.店长ID, null, 'Manager ID must clear on employee removal');
assert.equal(s0.店铺[0].合规与人员.员工ID列表.length, 0);
// Channel guard & TodoActionItem
assert.equal(canDispatchChannel('IDLE_LIGHT_TX', { isGenerating: true, isLatestFloor: true }).ok, false);
assert.equal(canDispatchChannel('VISUAL_PREF', { isGenerating: true, isLatestFloor: true }).ok, true);
assert.equal(canDispatchChannel('TURN_TODO_QUEUE', { isGenerating: false, isLatestFloor: false }).ok, false);
const todo = createTodoActionItem({ moduleRoute: 'M05_MAP', actionType: 'LOCATION_ACTION', locationId: 'loc_42', hotspotId: 'hs1', summaryText: '前往税务局报税' });
assert.equal(todo.locationId, 'LOC_42');
console.log('[PASS] Gate 2B: Anti-Exploit, Admin Access, AI Firewall & Cascade Cleanup');

// === GATE 2C: 3-Difficulty 180-Day Cashflow Simulation (中产优渥开局) ===
console.log('\n=== 180-Day Cashflow Simulation (Origin: 中产优渥, 1 Starter Cafe + 2 B-rank Models, Expand at Day 35 & Day 90) ===');
for (const mode of DIFFICULTY_MODES) {
  const sim = createDefaultStatData({ 出身: '中产优渥', 难度模式: mode });
  // Open Shop 1 (城西老城区 咖啡馆: 装修 50k + 押金首租 15k)
  sim.玩家角色.资产.现金 -= 65000;
  sim.玩家角色.声望.商业名望 += 30;
  sim.店铺.push({
    基础信息: { id: 's1', 名称: '老城男仆咖啡', 区域ID: 'd01', 铺位号: '◆01', 业态ID: 'fmt_01', 板块: '轻奢饮品与陪伴', 星级: 1, 开业日期: '2026-08-18', 租约到期日: '2027-08-18' },
    经营与装修: { 装修档次: 1, 原装修投入: 50000, 完好度: 100, 健康度: 90, 满意度: 4.6 },
    财务快照: { 月租金: 6000, 水电物业: 1500, 当日营收: 0, 本月营收: 0, 本月净利润: 0, 累计营收: 0 },
    合规与人员: { 店长ID: null, 员工ID列表: ['e1', 'e2'], 已持证照: ['营业执照', '消防安全验收'], 设备状态: '正常' },
  });
  for (let k = 1; k <= 2; k++) {
    sim.员工.push({
      身份与立绘: { id: `e${k}`, 姓名: `男模${k}`, 艺名: '', 爱称: '', 轨道: '服务类', 国籍: '中国', 职级: 'C', 立绘ID: 'm_cn_01_snow_night' },
      六维职业属性: { 颜值: 68, 身材: 68, 谈吐情商: 65, 专业技能: 65, 体能精力: 80, 商业人气: 55 },
      薪酬与绩效: { 所属门店ID: 's1', 月底薪: 6500, 本月流水: 0, 累计流水: 0, 在职月数: 0, 培训次数: 0, 风控战绩: 0, 好评率: 88, 档期锁定: false },
      包养与六维情感: { 包养视角: '无', 模式: '无', 亲密: 30, 忠诚: 75, 依赖: 20, 占有欲: 25, 醋意: 0, 安全感: 75, 隐秘度: 90, 狗仔风险: 0, 月供养金: 0, 副卡额度: 0, 已签NDA: false, 私宠保护锁有效: false, 绑定VIP客户ID: null },
    });
  }

  const snaps = {};
  for (let day = 1; day <= 180; day++) {
    // Expand to Shop 2 (大学城 文创直播) at Day 35 if affordable
    if (day === 35 && sim.玩家角色.资产.现金 >= 250000) {
      sim.玩家角色.资产.现金 -= 200000;
      sim.玩家角色.声望.商业名望 += 30;
      sim.店铺.push({
        基础信息: { id: 's2', 名称: '大学城写真馆', 区域ID: 'd02', 铺位号: '◆02', 业态ID: 'fmt_19', 板块: '文创直播与泛娱乐', 星级: 2, 开业日期: sim.世界状态.时间.日期, 租约到期日: '2027-09-22' },
        经营与装修: { 装修档次: 2, 原装修投入: 180000, 完好度: 100, 健康度: 92, 满意度: 4.7 },
        财务快照: { 月租金: 15000, 水电物业: 3000, 当日营收: 0, 本月营收: 0, 本月净利润: 0, 累计营收: 0 },
        合规与人员: { 店长ID: null, 员工ID列表: ['e3', 'e4'], 已持证照: ['营业执照', '消防安全验收'], 设备状态: '正常' },
      });
      for (let k = 3; k <= 4; k++) {
        sim.员工.push({
          身份与立绘: { id: `e${k}`, 姓名: `男模${k}`, 艺名: '', 爱称: '', 轨道: '服务类', 国籍: '韩国', 职级: 'B', 立绘ID: 'm_kr_01_blue' },
          六维职业属性: { 颜值: 76, 身材: 74, 谈吐情商: 72, 专业技能: 72, 体能精力: 82, 商业人气: 65 },
          薪酬与绩效: { 所属门店ID: 's2', 月底薪: 9500, 本月流水: 0, 累计流水: 0, 在职月数: 0, 培训次数: 0, 风控战绩: 0, 好评率: 90, 档期锁定: false },
          包养与六维情感: { 包养视角: '无', 模式: '无', 亲密: 30, 忠诚: 75, 依赖: 20, 占有欲: 25, 醋意: 0, 安全感: 75, 隐秘度: 90, 狗仔风险: 0, 月供养金: 0, 副卡额度: 0, 已签NDA: false, 私宠保护锁有效: false, 绑定VIP客户ID: null },
        });
      }
    }
    const r = settleDayAndAdvance(sim);
    if (day === 1 || day === 30 || day === 90 || day === 180) {
      snaps[`D${day}`] = {
        cash: Math.round(sim.玩家角色.资产.现金),
        dayGross: r.dayGross,
        shops: sim.店铺.length,
        fame: sim.玩家角色.声望.商业名望,
        topRank: sim.员工.map(e => e.身份与立绘.职级).join('/'),
      };
    }
  }
  console.log(`  [${mode}]`, JSON.stringify(snaps));
}
