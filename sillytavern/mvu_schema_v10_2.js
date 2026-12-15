// 《女帝·男色经济模拟器》V10.2.0 官方 MVU ZOD 4 变量结构脚本（与 [initvar] 100% 严格对齐）
import { registerMvuSchema } from 'https://testingcf.jsdelivr.net/gh/StageDog/tavern_resource/dist/util/mvu_zod.js';

// === 派生计算函数（与前端 schema.v7.js / V8 全量规范 100% 一致）===
function repToTitle(rep) {
  const r = _.clamp(Math.round(rep), 0, 100);
  if (r >= 95) return '临川男色女帝';
  if (r >= 85) return '传奇操盘手';
  if (r >= 70) return '都市金字招牌';
  if (r >= 50) return '临川名流';
  if (r >= 30) return '业内新秀';
  return '籍籍无名';
}

function fameToIdentityLevel(rep, fame) {
  const score = rep * 1.2 + fame * 0.4;
  if (score >= 160) return 'Lv.6 临川女帝';
  if (score >= 120) return 'Lv.5 帝国掌舵人';
  if (score >= 85) return 'Lv.4 集团董事长';
  if (score >= 55) return 'Lv.3 连锁创始人';
  if (score >= 30) return 'Lv.2 品牌合伙人';
  return 'Lv.1 新晋主理人';
}

function deriveEnterpriseStage(rep, fame) {
  if (rep >= 80 || fame >= 180) return 4;
  if (rep >= 55 || fame >= 100) return 3;
  if (rep >= 30 || fame >= 40) return 2;
  return 1;
}

const ParentProfileSchema = z.object({
  姓名: z.string().prefault(''),
  年龄: z.coerce.number().transform(v => _.clamp(Math.round(v), 35, 90)).prefault(50),
  学历: z.enum(['初中及以下', '高中/中专', '大专', '本科', '硕士', '博士/海外名校']).prefault('本科'),
  职业与职务: z.string().prefault(''),
  性格特点: z.string().prefault(''),
  关系亲密度: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(75),
  可提供资源: z.string().prefault(''),
});

const EducationCareerSchema = z.object({
  当前状态: z.enum(['在读学生', '已进入职场', '全职创业者', '自由投资人/家族接班']).prefault('已进入职场'),
  学历层次: z.enum(['高中/中专', '大专', '本科', '硕士', '博士', '海外名校MBA/海归']).prefault('本科'),
  毕业或在读学校: z.string().prefault('临川大学'),
  学校档次: z.enum(['普通院校', '重点211', '顶尖985/双一流', '常春藤/海外名校']).prefault('重点211'),
  专业方向: z.enum(['工商管理/金融', '艺术设计/审美', '传媒/公关营销', '心理学/社会学', '法学/合规', '医学/医美健康', '计算机/数据科学', '其他自定']).prefault('工商管理/金融'),
  具体专业名称: z.string().prefault('金融学'),
  职场行业: z.string().prefault('金融投行'),
  当前或原职位: z.enum(['在校学生', '基层专员/管培生', '主管/项目经理', '部门总监/高级经理', '合伙人/VP/高管', '家族企业副总']).prefault('主管/项目经理'),
  工作年限: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 25)).prefault(3),
  月薪副业收入: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(18000),
});

const FamilyParentsSchema = z.object({
  家世档位: z.enum(['贫民', '普通家庭', '中产家庭', '富裕家庭', '豪门']).prefault('中产家庭'),
  家庭资产规模: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(1200000),
  家庭起始负债: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
  家族支持度: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(65),
  家族压力值: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(35),
  家庭成员构成: z.array(z.string()).prefault(['父亲', '母亲', '表姐']),
  家族核心背景事件: z.string().prefault('家族聚会总有人试探你的「正经生意」'),
  父亲: ParentProfileSchema.prefault({
    姓名: '沈怀瑾', 年龄: 52, 学历: '硕士', 职业与职务: '律师事务所合伙人',
    性格特点: '精明理性，给你当军师', 关系亲密度: 78, 可提供资源: '免费法律咨询与合规风控背书',
  }),
  母亲: ParentProfileSchema.prefault({
    姓名: '苏婉清', 年龄: 50, 学历: '硕士', 职业与职务: '私立医院副院长',
    性格特点: '优雅强势，要求你规矩经营', 关系亲密度: 82, 可提供资源: '医疗医美渠道与高端贵妇圈人脉',
  }),
});

// === 1. 玩家资产与界面子结构 ===
const ResidenceSchema = z.object({
  id: z.string().prefault('res_d01_t1'),
  名称: z.string().prefault('老城青砖文创阁楼'),
  地区: z.enum(['d01', 'd02', 'd03', 'd04', 'd05', 'd06', 'd07', 'd08']).prefault('d01'),
  档次: z.coerce.number().transform(v => _.clamp(Math.round(v), 1, 4)).prefault(1),
  购入价: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
  舒适度: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(65),
  隐秘度: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(60),
  状态: z.enum(['当前自住', '空置', '出租中', '私宠居所']).prefault('当前自住'),
  入住员工ID: z.string().nullable().prefault(null),
  月维护费: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
});

const VehicleSchema = z.object({
  id: z.string().prefault('car_1'),
  名称: z.string().prefault('高定商务座驾'),
  类型: z.enum(['豪车', '超跑', '游艇', '私人飞机']).prefault('豪车'),
  档次: z.coerce.number().transform(v => _.clamp(Math.round(v), 1, 5)).prefault(1),
  购入价: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
  魅力加成: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 20)).prefault(0),
  使用状态: z.enum(['女帝座驾', '车库停放', '赠予私宠']).prefault('车库停放'),
});

const WardrobeItemSchema = z.object({
  id: z.string().prefault('cloth_1'),
  名称: z.string().prefault('高定礼服'),
  类别: z.enum(['礼服', '正装', '配饰', '腕表', '高定珠宝', '高奢藏品']).prefault('礼服'),
  价格: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
  魅力加成: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 20)).prefault(0),
  来源: z.enum(['精品店购入', '拍卖竞得', '品牌赠礼']).prefault('精品店购入'),
});

const StockHoldingSchema = z.object({
  代码: z.string().prefault('LC001'),
  名称: z.string().prefault('临川文旅基金'),
  持仓份额: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
  成本价: z.coerce.number().transform(v => Math.max(0, Number(v))).prefault(0),
  现价: z.coerce.number().transform(v => Math.max(0, Number(v))).prefault(0),
});

const AngelEquitySchema = z.object({
  项目ID: z.string().prefault('eq_1'),
  名称: z.string().prefault('新消费初创项目'),
  持股比例: z.coerce.number().transform(v => _.clamp(Number(v), 0, 100)).prefault(5),
  投入本金: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
  当前估值: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
  阶段: z.enum(['种子轮', 'A轮', 'B轮', 'Pre-IPO', '已退出']).prefault('A轮'),
});

const BankLoanSchema = z.object({
  贷款ID: z.string().prefault('loan_1'),
  机构: z.string().prefault('临川商业银行'),
  抵押物: z.string().prefault('信用授信'),
  剩余本金: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
  月利率: z.coerce.number().transform(v => _.clamp(Number(v), 0, 0.2)).prefault(0.01),
  剩余期数: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(12),
});

// === 2. 世界状态子结构 ===
const DistrictStateSchema = z.object({
  已解锁: z.boolean().prefault(false),
  已释放铺位数: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 20)).prefault(0),
  市场饱和度: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(30),
  客流系数: z.coerce.number().transform(v => Math.max(0.5, Number(v.toFixed(2)))).prefault(1.0),
});

const ScheduleItemSchema = z.object({
  id: z.string().prefault('sch_1'),
  日期: z.string().prefault('2026-08-18'),
  槽位: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 47)).prefault(20),
  标题: z.string().prefault('商谈日程'),
  地点: z.string().prefault('临川市'),
  关联对象ID: z.string().nullable().prefault(null),
  状态: z.enum(['待办', '已完成', '已取消']).prefault('待办'),
});

const HotSearchSchema = z.object({
  标题: z.string().prefault('临川男色经济新风向'),
  热度: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(50000),
  倾向: z.enum(['正面', '中性', '负面']).prefault('中性'),
});

const CrisisSchema = z.object({
  id: z.string().prefault('crisis_1'),
  标题: z.string().prefault('舆论风波'),
  关联门店ID: z.string().nullable().prefault(null),
  严重度: z.coerce.number().transform(v => _.clamp(Math.round(v), 1, 100)).prefault(30),
  剩余处理天数: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(3),
  已选应对方案: z.enum(['未处置', '冷处理观望', '公关撤热搜', '律师函反击', '公益正向洗白']).prefault('未处置'),
  预算投入: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
  状态: z.enum(['发酵中', '公关中', '已平息']).prefault('发酵中'),
});

const MarketingCampaignSchema = z.object({
  id: z.string().prefault('mkt_1'),
  名称: z.string().prefault('品牌主题企划'),
  类型: z.enum(['门店促销', '全城热搜买量', '顶流直播专场', '私人晚宴派对', '跨界联名快闪']).prefault('门店促销'),
  关联门店ID: z.string().nullable().prefault(null),
  参与员工ID列表: z.array(z.string()).prefault([]),
  预算: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(20000),
  剩余天数: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(3),
  预期增幅: z.coerce.number().transform(v => _.clamp(Number(v), 0, 200)).prefault(15),
  状态: z.enum(['筹备中', '进行中', '已结案']).prefault('进行中'),
});

const AuctionLotSchema = z.object({
  id: z.string().prefault('auc_1'),
  名称: z.string().prefault('稀世高定拍品'),
  类别: z.enum(['高定珠宝', '稀缺名表', '艺术珍品', '豪宅地皮', '限量超跑', '游艇私飞']).prefault('高定珠宝'),
  起拍价: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(500000),
  当前最高价: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(500000),
  状态: z.enum(['预展中', '竞拍中', '已拍得', '已流拍']).prefault('预展中'),
});

const TaskItemSchema = z.object({
  id: z.string().prefault('task_1'),
  名称: z.string().prefault('阶段经营目标'),
  进度: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(0),
  目标说明: z.string().prefault(''),
  状态: z.enum(['进行中', '已完成', '已失败']).prefault('进行中'),
});

const LegalItemSchema = z.object({
  id: z.string().prefault('law_1'),
  类型: z.enum(['劳动合同', 'NDA保密协议', '租约', '商战纠纷', '税务核查', '竞业限制']).prefault('NDA保密协议'),
  对象: z.string().prefault('相关方'),
  状态: z.enum(['生效中', '处理中', '已结案']).prefault('生效中'),
  涉及金额: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
});

const FinanceLogSchema = z.object({
  日期: z.string().prefault('2026-08-18'),
  类目: z.string().prefault('经营收支'),
  金额: z.coerce.number().transform(v => Math.round(v)).prefault(0),
  备注: z.string().prefault(''),
});

const EventLogSchema = z.object({
  日期: z.string().prefault('2026-08-18'),
  内容: z.string().prefault(''),
});

const MonthlyArchiveSchema = z.object({
  月份: z.string().prefault('2026-08'),
  总营收: z.coerce.number().transform(v => Math.round(v)).prefault(0),
  总支出: z.coerce.number().transform(v => Math.round(v)).prefault(0),
  净利润: z.coerce.number().transform(v => Math.round(v)).prefault(0),
});

// === 3. 店铺完整结构（V8 全流程补全，向下 100% 兼容 V7 四大子对象）===
const LicenseProgressSchema = z.object({
  证照名: z.string().prefault('营业执照'),
  通道: z.enum(['常规办理', '加急通道']).prefault('常规办理'),
  剩余天数: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
});

const ShopSchema = z.object({
  基础信息: z.object({
    id: z.string().prefault('shop_1'),
    名称: z.string().prefault('临川门店 1'),
    区域ID: z.enum(['d01', 'd02', 'd03', 'd04', 'd05', 'd06', 'd07', 'd08']).prefault('d01'),
    所在地点ID: z.string().prefault('loc_01'),
    铺位号: z.string().prefault('◆01'),
    业态ID: z.string().prefault('fmt_01'),
    板块: z.string().prefault('轻奢饮品与陪伴'),
    星级: z.coerce.number().transform(v => _.clamp(Math.round(v), 1, 5)).prefault(1),
    营业状态: z.enum(['筹备中', '装修中', '证照审批中', '试营业', '正常营业', '停业整顿', '已转让']).prefault('正常营业'),
    营业时段: z.enum(['日间', '夜间', '全天24H']).prefault('夜间'),
    定价策略: z.enum(['亲民走量', '轻奢标准', '高定私享', '黑金会员专供']).prefault('轻奢标准'),
    自定义封面图: z.string().nullable().prefault(null),
    开业日期: z.string().prefault('2026-08-18'),
    租约到期日: z.string().prefault('2027-08-18'),
  }),
  经营与装修: z.object({
    装修档次: z.coerce.number().transform(v => _.clamp(Math.round(v), 1, 4)).prefault(1),
    装修风格: z.enum(['暗黑鎏金', '新中式雅致', '法式复古', '赛博霓虹', '极简侘寂']).prefault('暗黑鎏金'),
    包厢数: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 50)).prefault(4),
    设备清单: z.array(z.string()).prefault([]),
    原装修投入: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(50000),
    完好度: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(100),
    健康度: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(85),
    满意度: z.coerce.number().transform(v => _.clamp(Number(v.toFixed(1)), 1.0, 5.0)).prefault(4.5),
    当前促销活动: z.string().nullable().prefault(null),
  }),
  财务快照: z.object({
    月租金: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(5000),
    租约押金: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(15000),
    水电物业: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(1200),
    日均客流: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
    客单价: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
    当日营收: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
    本月营收: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
    本月净利润: z.coerce.number().transform(v => Math.round(v)).prefault(0),
    累计营收: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
  }),
  合规与人员: z.object({
    店长ID: z.string().nullable().prefault(null),
    员工ID列表: z.array(z.string()).prefault([]),
    已持证照: z.array(z.string()).prefault([]),
    在办证照队列: z.array(LicenseProgressSchema).prefault([]),
    设备状态: z.enum(['正常', '需检修', '故障停业']).prefault('正常'),
  }),
});

// === 4. 员工完整结构（V8 全流程补全，向下 100% 兼容 V7 四大子对象）===
const EmployeeSchema = z.object({
  身份与立绘: z.object({
    id: z.string().prefault('emp_1'),
    姓名: z.string().prefault('待命名'),
    艺名: z.string().prefault(''),
    爱称: z.string().prefault(''),
    轨道: z.enum(['服务类', '运营类']).prefault('服务类'),
    国籍: z.enum(['中国', '韩国', '日本', '泰国', '欧美', '混血', '中东·异域']).prefault('中国'),
    职级: z.enum(['D', 'C', 'B', 'A', 'S', 'SS', 'SSS', '传奇']).prefault('D'),
    立绘ID: z.string().prefault('m_cn_01_snow_night'),
    气质标签: z.array(z.string()).prefault([]),
    性格特质: z.string().prefault('温和守礼'),
    来源渠道: z.enum(['星探发掘', '高端猎头', '高校直招', '同行挖角', '偶遇签约']).prefault('星探发掘'),
    合同年限: z.coerce.number().transform(v => _.clamp(Math.round(v), 1, 10)).prefault(3),
    违约金: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(100000),
  }),
  六维职业属性: z.object({
    颜值: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(60),
    身材: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(60),
    谈吐情商: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(58),
    专业技能: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(55),
    体能精力: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(80),
    商业人气: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(40),
  }),
  薪酬与绩效: z.object({
    所属门店ID: z.string().nullable().prefault(null),
    月底薪: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(4500),
    提成比例: z.coerce.number().transform(v => _.clamp(Number(v), 0, 0.6)).prefault(0.15),
    当前班次: z.enum(['休息', '早班', '晚班', '通宵私宴', '外派通告', '封闭培训']).prefault('晚班'),
    疲劳度: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(10),
    本月流水: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
    累计流水: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
    在职月数: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
    培训次数: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
    医美改造记录: z.array(z.string()).prefault([]),
    已解锁技能: z.array(z.string()).prefault([]),
    风控战绩: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
    好评率: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(88),
    档期锁定: z.boolean().prefault(false),
  }),
  包养与六维情感: z.object({
    包养视角: z.enum(['无', '女帝私宠', 'VIP包养']).prefault('无'),
    模式: z.string().prefault('无'),
    亲密: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(20),
    忠诚: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(65),
    依赖: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(15),
    占有欲: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(30),
    醋意: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(0),
    安全感: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(70),
    隐秘度: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(90),
    狗仔风险: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(0),
    月供养金: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
    副卡额度: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
    专属居所ID: z.string().nullable().prefault(null),
    契约签署日期: z.string().nullable().prefault(null),
    赠礼记录: z.array(z.string()).transform(a => a.slice(-10)).prefault([]),
    已签NDA: z.boolean().prefault(false),
    私宠保护锁有效: z.boolean().prefault(false),
    绑定VIP客户ID: z.string().nullable().prefault(null),
  }).transform(rel => ({
    ...rel,
    私宠保护锁有效: rel.包养视角 === '女帝私宠' ? true : rel.私宠保护锁有效,
  })),
});

// === 5. 客户、竞争对手、招募候选池与互动通知子结构 ===
const VipCustomerSchema = z.object({
  id: z.string().prefault('vip_1'),
  称呼: z.string().prefault('黑金贵宾'),
  等级: z.enum(['金卡', '铂金', '黑金', '至尊']).prefault('金卡'),
  偏好类型: z.string().prefault('温柔陪伴'),
  累计消费: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
  满意度: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(80),
  常点员工ID: z.string().nullable().prefault(null),
});

const WorkOrderSchema = z.object({
  id: z.string().prefault('wo_1'),
  客户ID: z.string().prefault('vip_1'),
  类型: z.enum(['投诉', '定制包场', '指名预约', '风控预警']).prefault('定制包场'),
  摘要: z.string().prefault(''),
  指派门店ID: z.string().nullable().prefault(null),
  指派员工ID: z.string().nullable().prefault(null),
  报价金额: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
  截止日期: z.string().prefault('2026-08-20'),
  状态: z.enum(['待处理', '已派单', '已解决', '已忽略']).prefault('待处理'),
});

const CandidateSchema = z.object({
  id: z.string().prefault('cand_1'),
  姓名: z.string().prefault('待面试新人'),
  国籍: z.enum(['中国', '韩国', '日本', '泰国', '欧美', '混血', '中东·异域']).prefault('中国'),
  预估职级: z.enum(['D', 'C', 'B', 'A', 'S', 'SS', 'SSS', '传奇']).prefault('B'),
  立绘ID: z.string().prefault('m_cn_01_snow_night'),
  来源渠道: z.enum(['星探发掘', '高端猎头', '高校直招', '同行挖角', '偶遇签约']).prefault('星探发掘'),
  期望底薪: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(8000),
  签约金: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(20000),
  六维预览: z.object({
    颜值: z.coerce.number().prefault(70),
    身材: z.coerce.number().prefault(68),
    谈吐情商: z.coerce.number().prefault(65),
    专业技能: z.coerce.number().prefault(60),
    体能精力: z.coerce.number().prefault(80),
    商业人气: z.coerce.number().prefault(45),
  }).prefault({}),
  过期天数: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(5),
});

const RivalSchema = z.object({
  势力ID: z.string(),
  名称: z.string(),
  门店数: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(2),
  主阵地: z.array(z.string()).prefault([]),
  资金实力: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(10000000),
  敌意度: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(25),
  商战协议状态: z.enum(['竞争', '停战协议', '战略合作', '敌意并购中', '已吞并']).prefault('竞争'),
  近期商战动作: z.string().prefault('观望'),
  被收购股权占比: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(0),
});

const NoticeSchema = z.object({
  id: z.string().prefault('nt_1'),
  标题: z.string().prefault('系统通知'),
  内容: z.string().prefault(''),
  时间: z.string().prefault('2026-08-18'),
  已读: z.boolean().prefault(false),
});

const EncounterModalSchema = z.object({
  id: z.string().prefault('enc_1'),
  地点ID: z.string().prefault('loc_01'),
  人物姓名: z.string().prefault('神秘人'),
  立绘ID: z.string().prefault('m_cn_01_snow_night'),
  剧情摘要: z.string().prefault(''),
});

const ContactPersonSchema = z.object({
  id: z.string().prefault('ct_1'),
  姓名: z.string().prefault('人脉联系人'),
  身份: z.string().prefault('商界名流'),
  好感度: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(30),
  可提供资源: z.string().prefault(''),
});

const CommercialDealSchema = z.object({
  id: z.string().prefault('deal_1'),
  品牌方: z.string().prefault('高奢品牌'),
  报酬: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(50000),
  要求职级: z.enum(['D', 'C', 'B', 'A', 'S', 'SS', 'SSS', '传奇']).prefault('A'),
  指派员工ID: z.string().nullable().prefault(null),
  状态: z.enum(['可接取', '进行中', '已完成']).prefault('可接取'),
});

// === 顶层完整 MVU ZOD 4 Schema（7 大不可变顶层键 · V8 全量无遗漏版）===

// ============================================================================
// V10.2.0 新增顶层节点：NPC档案库（完整 22 字段 + 全防御 Zod 4 容错归一化）
// ============================================================================
const __v10ZhBool = z.preprocess(
  (v) => v === true || v === 'true' || v === '是' || v === 1 || v === '1',
  z.boolean()
).catch(false);


// ============================================================================
// V10.2.0 五大角色专属多态扩展 Schema（男模 / 工作人员 / 父母亲友 / 贵宾客户 / 行业外部）
// ============================================================================
const __v101MaleModelExt = z.object({
  艺名与头牌等级: z.string().catch('驻场新秀'),
  人设赛道: z.string().catch('清冷禁欲'),
  行业核心五维: z.object({
    颜值评分: z.coerce.number().min(0).max(100).catch(80),
    身材体态: z.coerce.number().min(0).max(100).catch(80),
    情商话术: z.coerce.number().min(0).max(100).catch(75),
    才艺特长: z.coerce.number().min(0).max(100).catch(75),
    体力与抗压: z.coerce.number().min(0).max(100).catch(75)
  }).catch({ 颜值评分: 80, 身材体态: 80, 情商话术: 75, 才艺特长: 75, 体力与抗压: 75 }),
  职业技能与拿手绝活: z.array(z.string()).catch([]),
  行业卖点: z.string().catch('气质出众、分寸感极佳'),
  底线雷区: z.string().catch('拒绝人格羞辱与恶意灌酒'),
  酒量评级: z.enum(['千杯不醉', '酒量上佳', '微醺即止', '一杯倒', '滴酒不沾']).catch('微醺即止'),
  本月点台次数: z.coerce.number().int().min(0).catch(0),
  本月个人创收: z.coerce.number().min(0).catch(0),
  本月酒水提成: z.coerce.number().min(0).catch(0),
  回头客复购率: z.coerce.number().min(0).max(100).catch(65),
  顾客好评率: z.coerce.number().min(0).max(100).catch(95),
  销冠连庄月数: z.coerce.number().int().min(0).catch(0),
  所属门店ID: z.string().catch(''),
  底薪: z.coerce.number().min(0).catch(8000),
  提成比例: z.coerce.number().min(0).max(100).catch(15),
  当前疲劳度: z.coerce.number().min(0).max(100).catch(20),
  竞品挖角风险: z.coerce.number().min(0).max(100).catch(10),
  合同剩余月数: z.coerce.number().int().min(0).catch(12)
}).optional();

const __v101StaffExt = z.object({
  岗位职级: z.string().catch('门店专员'),
  所属门店或部门: z.string().catch('旗舰店'),
  核心业务技能: z.array(z.string()).catch([]),
  专业熟练度: z.coerce.number().min(0).max(100).catch(75),
  月度KPI达成率: z.coerce.number().min(0).max(200).catch(100),
  带教能力: z.coerce.number().min(0).max(100).catch(60),
  忠诚度: z.coerce.number().min(0).max(100).catch(70),
  薪资与年终奖预期: z.string().catch('月薪稳定+绩效奖金')
}).optional();

const __v101FamilyFriendExt = z.object({
  血缘或亲友关系: z.string().catch('亲友'),
  对男色经济态度: z.enum(['全力支持', '暗中担忧', '表面反对实则护短', '强烈抵触', '尚不知情', '中立观望']).catch('中立观望'),
  家族助力或羁绊: z.string().catch('日常关怀与圈层互助'),
  近期家庭动态与嘱托: z.string().catch('嘱咐注意身体与合规经营')
}).optional();

const __v101VipClientExt = z.object({
  会员等级: z.enum(['黑钻至尊', '铂金私享', '黄金贵宾', '潜在大客']).catch('黄金贵宾'),
  单次均消: z.coerce.number().min(0).catch(12000),
  累计消费总额: z.coerce.number().min(0).catch(50000),
  黑卡储值余额: z.coerce.number().min(0).catch(20000),
  审美与点台偏好: z.string().catch('偏爱高学历、谈吐优雅型男模'),
  常点酒水与服务禁忌: z.string().catch('香槟/干白，忌喧哗与泄露隐私'),
  常点男模ID列表: z.array(z.string()).catch([]),
  转介绍贡献数: z.coerce.number().int().min(0).catch(0),
  客诉风险与满意度: z.coerce.number().min(0).max(100).catch(92)
}).optional();

const __v101IndustryExt = z.object({
  立场阵营: z.enum(['亲密盟友', '利益交换', '中立观望', '暗中试探', '敌对竞争']).catch('中立观望'),
  手握筹码与话语权: z.string().catch('行业人脉与资本渠道'),
  对我方态度与近期动作: z.string().catch('保持关注'),
  可突破弱点: z.string().catch('尚待深入背调')
}).optional();


const __v102RegularCustomerExt = z.object({
  客群画像: z.enum(['都市白领', '高校女生', '探店博主', '闺蜜拼单', '商务散客', '其他']).catch('都市白领'),
  到店频次: z.coerce.number().int().min(0).catch(1),
  单次均消: z.coerce.number().min(0).catch(1200),
  累计消费总额: z.coerce.number().min(0).catch(1200),
  距升级黄金贵宾差额: z.coerce.number().min(0).catch(8800),
  消费诉求与情绪偏好: z.string().catch('职场解压与精致氛围体验'),
  满意度与口碑传播倾向: z.coerce.number().min(0).max(100).catch(82),
  转化潜力: z.enum(['转VIP贵宾', '招揽为门店工作人员', '发掘为男模候选', '发展为品牌KOC宣传员', '常规复购客']).catch('常规复购客')
}).optional();

const __v102CareerTransitionExt = z.object({
  当前职级: z.string().catch('初始阶段'),
  所属晋升通道: z.enum(['明星男模五级线', '职能管理五级线', '客户升级转化线', '商界合作线', '家族亲友线', '待定']).catch('待定'),
  晋升进度: z.coerce.number().min(0).max(100).catch(0),
  下阶段晋升门槛: z.string().catch('累计业绩或好感/专业度达标'),
  可跨界转化方向: z.array(z.string()).catch([]),
  跨界保留绝活: z.array(z.string()).catch([]),
  历史身份流转履历: z.array(z.string()).catch([])
}).optional();

const __v102LiveAndSocialWebExt = z.object({
  当前实时位置与正在做的事: z.string().catch('临川市日常活动中'),
  今日情绪与状态词: z.string().catch('平稳'),
  最近动态流水: z.array(z.string()).catch([]),
  个人关系网: z.array(z.object({
    目标NPC_ID: z.string().catch(''),
    目标姓名: z.string().catch(''),
    关系类型: z.string().catch('相识'),
    亲密度: z.coerce.number().min(-100).max(100).catch(20),
    备注: z.string().catch('')
  })).catch([])
}).optional();

const __v10NpcProfileSchema = z.object({
  id: z.string().min(1).catch('npc_auto'),
  姓名: z.string().catch('未命名角色'),
  性别: z.enum(['男', '女', '其他']).catch('男'),
  年龄: z.coerce.number().int().min(18).max(85).catch(22),
  身份类型: z.enum([
    '潜在男模', '在职员工', '私宠', '贵宾名媛', '商圈大佬',
    '竞品高管', '媒体记者', '高校学生', '政商人士', '家族亲友', '其他'
  ]).catch('其他'),
  是否在读: __v10ZhBool,
  学历: z.enum(['高中及以下', '大专', '本科', '硕士', '博士', '海外名校', '未知']).catch('本科'),
  学校: z.string().catch('未知'),
  专业: z.string().catch('未知'),
  职业与职务: z.string().catch('自由职业'),
  所属公司或机构: z.string().catch('无'),
  MBTI: z.string().catch('未知'),
  性格标签: z.array(z.string()).catch([]),
  兴趣爱好: z.array(z.string()).catch([]),
  外貌特征: z.string().catch(''),
  立绘ID: z.string().catch(''),
  家庭背景: z.string().catch('普通家庭'),
  所属圈层: z.enum([
    '顶级财阀圈', '新贵名流圈', '娱乐时尚圈', '高校艺术圈',
    '金融投行圈', '政商监管圈', '媒体公关圈', '市井大众圈'
  ]).catch('新贵名流圈'),
  好感度: z.coerce.number().min(-100).max(100).catch(10),
  信任度: z.coerce.number().min(0).max(100).catch(10),
  当前关系: z.string().catch('初次相识'),
  身份大类: z.enum(['男模', '门店工作人员', '父母亲朋好友', '贵宾客户', '普通客户', '商界政商与竞品', '高校与社会NPC']).catch('高校与社会NPC'),
  核心秘密与资源记忆: z.object({
    核心秘密或软肋: z.string().catch('尚待发掘'),
    可提供资源: z.array(z.string()).catch([]),
    首次相遇: z.string().catch('临川市'),
    关键互动记忆: z.array(z.string()).catch([])
  }).catch({ 核心秘密或软肋: '尚待发掘', 可提供资源: [], 首次相遇: '临川市', 关键互动记忆: [] }),
  男模行业档案: __v101MaleModelExt,
  工作人员职能档案: __v101StaffExt,
  父母亲朋好友档案: __v101FamilyFriendExt,
  贵宾客户档案: __v101VipClientExt,
  普通客户档案: __v102RegularCustomerExt,
  行业与外部NPC扩展: __v101IndustryExt,
  身份演变与晋升档案: __v102CareerTransitionExt,
  人物实况与关系网: __v102LiveAndSocialWebExt
});

export const Schema = z.object({
  玩家角色: z.object({
    基本信息: z.object({
      姓名: z.string().prefault('沈倾城'),
      年龄: z.coerce.number().transform(v => _.clamp(Math.round(v), 18, 45)).prefault(24),
      MBTI: z.enum([
        'INTJ', 'INTP', 'ENTJ', 'ENTP', 'INFJ', 'INFP', 'ENFJ', 'ENFP',
        'ISTJ', 'ISFJ', 'ESTJ', 'ESFJ', 'ISTP', 'ISFP', 'ESTP', 'ESFP',
      ]).prefault('ENTJ'),
      外貌关键词: z.string().prefault('御姐气质，红唇黑发，眼波凌厉'),
      头像URL: z.string().prefault(''),
      座右铭: z.string().prefault('男人可以取悦我，但不能定义我。'),
      最爱颜色: z.string().prefault('黑色'),
      最爱美食: z.string().prefault('法式甜点'),
      兴趣爱好: z.array(z.string()).prefault(['品茶', '看展', '投资']),
      性格标签: z.array(z.string()).prefault(['野心', '果敢', '精致']),
      身份类型: z.enum(['创业者', '大小姐', '消费者', '基层员工', '集团女帝']).prefault('创业者'),
      路线: z.enum([
        '贫民', '普通家庭', '中产家庭', '富裕家庭', '豪门',
        '白手起家', '中产优渥', '行业老手', '商界新贵', '豪门千金',
      ]).prefault('中产家庭'),
      家世: z.enum([
        '贫民', '普通家庭', '中产家庭', '富裕家庭', '豪门',
        '白手起家', '中产优渥', '行业老手', '商界新贵', '豪门千金',
      ]).prefault('中产家庭'),
      经营起点: z.enum(['传奇起点', '优质起点', '普通起点', '艰难起点', '地狱开局']).prefault('普通起点'),
      主打业态: z.string().prefault('陪聊工作室'),
      首店名称: z.string().prefault('绯色公馆'),
      风格: z.string().prefault('铁腕冷峻'),
      立绘ID: z.string().prefault('f_cn_05_ceo_black'),
    }).prefault({}),
    学历与职场: EducationCareerSchema.prefault({}),
    家庭与父母: FamilyParentsSchema.prefault({}),
    属性: z.object({
      魅力: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(65),
      商业头脑: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(60),
      领导力: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(60),
      社交手腕: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(60),
      精力: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 135)).prefault(100),
      基础精力上限: z.coerce.number().transform(v => _.clamp(Math.round(v), 100, 120)).prefault(100),
      当日精力上限: z.coerce.number().transform(v => _.clamp(Math.round(v), 40, 135)).prefault(100),
      连续熬夜天数: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 30)).prefault(0),
    }).transform(a => ({
      ...a,
      精力: _.clamp(a.精力, 0, a.当日精力上限),
    })),
    资产: z.object({
      现金: z.coerce.number().transform(v => Math.round(v)).prefault(500000),
      当前住所ID: z.string().prefault('res_d01_t1'),
      房产列表: z.array(ResidenceSchema).prefault([]),
      座驾列表: z.array(VehicleSchema).prefault([]),
      高定穿搭与会员: z.object({
        当前穿戴ID: z.string().nullable().prefault(null),
        当前配饰ID: z.string().nullable().prefault(null),
        衣橱库存: z.array(WardrobeItemSchema).prefault([]),
        累计奢品消费: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
        黑金会员折扣: z.coerce.number().transform(v => _.clamp(Number(v), 0.75, 1.0)).prefault(1.0),
      }).prefault({}),
      投资与借贷: z.object({
        股票基金持仓: z.array(StockHoldingSchema).prefault([]),
        天使股权: z.array(AngelEquitySchema).prefault([]),
        银行贷款列表: z.array(BankLoanSchema).prefault([]),
        本月已缴税: z.boolean().prefault(false),
        破产急救剩余天数: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 30)).prefault(0),
      }).prefault({}),
    }),
    声望: z.object({
      行业声望: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(35),
      商业名望: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(15),
      当前称谓: z.string().prefault('业内新秀'),
      身份等级: z.string().prefault('Lv.1 新晋主理人'),
      企业阶段: z.coerce.number().transform(v => _.clamp(Math.round(v), 1, 4)).prefault(1),
    }).transform(rep => ({
      ...rep,
      当前称谓: repToTitle(rep.行业声望),
      身份等级: fameToIdentityLevel(rep.行业声望, rep.商业名望),
      企业阶段: deriveEnterpriseStage(rep.行业声望, rep.商业名望),
    })),
    偏好与雷区: z.object({
      偏爱国籍: z.array(z.string()).prefault(['中国', '欧美']),
      偏爱气质: z.array(z.string()).prefault([]),
      雷区: z.array(z.string()).prefault([]),
    }).prefault({}),
    界面配置: z.object({
      自定义图片映射: z.record(z.string(), z.string()).prefault({}),
      图片焦距锚点映射: z.record(z.string(), z.enum(['top', 'center', 'bottom'])).prefault({}),
      新手引导已完成: z.boolean().prefault(false),
      当前视觉主题: z.enum(['obsidian_gold', 'velvet_rose', 'jade_ink']).prefault('obsidian_gold'),
      悬浮球位置: z.object({
        x: z.coerce.number().transform(v => _.clamp(Number(v), 4, 96)).prefault(92),
        y: z.coerce.number().transform(v => _.clamp(Number(v), 6, 94)).prefault(78),
      }).prefault({}),
      面板缩放比例: z.coerce.number().transform(v => _.clamp(Number(v), 0.75, 1.25)).prefault(1.0),
      动效模式: z.enum(['full', 'reduced']).prefault('full'),
      上次打开模块: z.string().prefault('M01'),
      上次打开子页签: z.string().prefault('overview'),
      进行中流程草稿: z.object({
        流程类型: z.string().nullable().prefault(null),
        当前步骤: z.coerce.number().transform(v => _.clamp(Math.round(v), 1, 10)).prefault(1),
        草稿数据: z.record(z.string(), z.any()).prefault({}),
      }).prefault({}),
    }),
  }),

  NPC档案库: z.record(z.string(), __v10NpcProfileSchema).catch({}),
  世界状态: z.object({
    难度模式: z.enum(['爽文模式', '均衡标准', '硬核经营']).prefault('均衡标准'),
    时间: z.object({
      日期: z.string().prefault('2026-08-18'),
      星期: z.coerce.number().transform(v => _.clamp(Math.round(v), 1, 7)).prefault(2),
      当前槽位: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 47)).prefault(16),
      昼夜: z.enum(['日景', '夜景']).prefault('日景'),
      累计天数: z.coerce.number().transform(v => Math.max(1, Math.round(v))).prefault(1),
    }).transform(t => ({
      ...t,
      昼夜: (t.当前槽位 >= 36 || t.当前槽位 < 12) ? '夜景' : '日景',
    })),
    区域状态: z.record(z.string(), DistrictStateSchema).prefault({}),
    日程排表: z.array(ScheduleItemSchema).transform(a => a.slice(-20)).prefault([]),
    行业景气与热搜: z.object({
      景气指数: z.coerce.number().transform(v => _.clamp(Math.round(v), 30, 200)).prefault(100),
      热搜榜: z.array(HotSearchSchema).transform(a => a.slice(-10)).prefault([]),
      舆情危机列表: z.array(CrisisSchema).transform(a => a.slice(-10)).prefault([]),
    }).prefault({}),
    营销与拍卖: z.object({
      进行中企划: z.array(MarketingCampaignSchema).transform(a => a.slice(-12)).prefault([]),
      拍卖与藏品池: z.array(AuctionLotSchema).transform(a => a.slice(-15)).prefault([]),
    }).prefault({}),
    成就与任务: z.object({
      已解锁成就ID: z.array(z.string()).prefault([]),
      进行中任务: z.array(TaskItemSchema).transform(a => a.slice(-15)).prefault([]),
      终局标识: z.string().nullable().prefault(null),
    }).prefault({}),
    集团与法务: z.object({
      子公司列表: z.array(z.object({ 名称: z.string(), 领域: z.string(), 估值: z.coerce.number().prefault(0) })).prefault([]),
      跨界合作项目: z.array(z.object({ 名称: z.string(), 合作方: z.string(), 状态: z.string().prefault('筹备中') })).prefault([]),
      法务合同与纠纷: z.array(LegalItemSchema).transform(a => a.slice(-15)).prefault([]),
      税务稽查风险: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(10),
      重大违约次数: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
    }).prefault({}),
    地点位点冷却记录: z.record(z.string(), z.coerce.number()).prefault({}),
    历史与流水: z.object({
      近期财务流水: z.array(FinanceLogSchema).transform(a => a.slice(-20)).prefault([]),
      近期履历日志: z.array(EventLogSchema).transform(a => a.slice(-20)).prefault([]),
      月度汇总归档: z.array(MonthlyArchiveSchema).transform(a => a.slice(-12)).prefault([]),
    }).prefault({}),
  }),

  店铺: z.array(ShopSchema).prefault([]),
  员工: z.array(EmployeeSchema).prefault([]),

  客户: z.object({
    VIP列表: z.array(VipCustomerSchema).prefault([]),
    工单列表: z.array(WorkOrderSchema).transform(a => a.slice(-15)).prefault([]),
  }).prefault({}),

  竞争对手: z.object({
    三大势力: z.array(RivalSchema).prefault([]),
  }).prefault({}),

  互动与通知: z.object({
    未读通知: z.array(NoticeSchema).transform(a => a.slice(-15)).prefault([]),
    待处理偶遇弹窗: z.array(EncounterModalSchema).transform(a => a.slice(-1)).prefault([]),
    待面试候选池: z.array(CandidateSchema).transform(a => a.slice(-12)).prefault([]),
    政商人脉: z.array(ContactPersonSchema).prefault([]),
    商务商单池: z.array(CommercialDealSchema).transform(a => a.slice(-10)).prefault([]),
  }).prefault({}),
});

$(() => {
  registerMvuSchema(Schema);
});
