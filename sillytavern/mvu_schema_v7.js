import { registerMvuSchema } from 'https://testingcf.jsdelivr.net/gh/StageDog/tavern_resource/dist/util/mvu_zod.js';

// === 派生计算函数（与 V7 schema.v7.js 100% 一致）===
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

// === 1. 玩家资产子结构 ===
const ResidenceSchema = z.object({
  id: z.string().prefault('res_d01_t1'),
  名称: z.string().prefault('老城青砖文创阁楼'),
  地区: z.enum(['d01', 'd02', 'd03', 'd04', 'd05', 'd06', 'd07', 'd08']).prefault('d01'),
  档次: z.coerce.number().transform(v => _.clamp(Math.round(v), 1, 4)).prefault(1),
  购入价: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
  舒适度: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(65),
  隐秘度: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(60),
  状态: z.enum(['当前自住', '空置', '出租中', '私宠居所']).prefault('当前自住'),
});

const VehicleSchema = z.object({
  id: z.string().prefault('car_1'),
  名称: z.string().prefault('高定商务座驾'),
  档次: z.coerce.number().transform(v => _.clamp(Math.round(v), 1, 5)).prefault(1),
  购入价: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
  魅力加成: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 20)).prefault(0),
});

const WardrobeItemSchema = z.object({
  id: z.string().prefault('cloth_1'),
  名称: z.string().prefault('高定礼服'),
  类别: z.enum(['礼服', '正装', '配饰', '腕表', '高定珠宝']).prefault('礼服'),
  价格: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
  魅力加成: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 20)).prefault(0),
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
});

const BankLoanSchema = z.object({
  贷款ID: z.string().prefault('loan_1'),
  机构: z.string().prefault('临川商业银行'),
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
  严重度: z.coerce.number().transform(v => _.clamp(Math.round(v), 1, 100)).prefault(30),
  剩余处理天数: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(3),
  状态: z.enum(['发酵中', '公关中', '已平息']).prefault('发酵中'),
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
  类型: z.enum(['劳动合同', 'NDA保密协议', '租约', '商战纠纷', '税务核查']).prefault('NDA保密协议'),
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

// === 3. 店铺完整结构（严格对应 V7 schema.v7.js 4 大子对象）===
const ShopSchema = z.object({
  基础信息: z.object({
    id: z.string().prefault('shop_1'),
    名称: z.string().prefault('临川门店 1'),
    区域ID: z.enum(['d01', 'd02', 'd03', 'd04', 'd05', 'd06', 'd07', 'd08']).prefault('d01'),
    铺位号: z.string().prefault('◆01'),
    业态ID: z.string().prefault('fmt_01'),
    板块: z.string().prefault('轻奢饮品与陪伴'),
    星级: z.coerce.number().transform(v => _.clamp(Math.round(v), 1, 5)).prefault(1),
    开业日期: z.string().prefault('2026-08-18'),
    租约到期日: z.string().prefault('2027-08-18'),
  }),
  经营与装修: z.object({
    装修档次: z.coerce.number().transform(v => _.clamp(Math.round(v), 1, 4)).prefault(1),
    原装修投入: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(50000),
    完好度: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(100),
    健康度: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(85),
    满意度: z.coerce.number().transform(v => _.clamp(Number(v.toFixed(1)), 1.0, 5.0)).prefault(4.5),
  }),
  财务快照: z.object({
    月租金: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(5000),
    水电物业: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(1200),
    当日营收: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
    本月营收: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
    本月净利润: z.coerce.number().transform(v => Math.round(v)).prefault(0),
    累计营收: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
  }),
  合规与人员: z.object({
    店长ID: z.string().nullable().prefault(null),
    员工ID列表: z.array(z.string()).prefault([]),
    已持证照: z.array(z.string()).prefault([]),
    设备状态: z.enum(['正常', '需检修', '故障停业']).prefault('正常'),
  }),
});

// === 4. 员工完整结构（严格对应 V7 schema.v7.js 4 大子对象）===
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
    本月流水: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
    累计流水: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
    在职月数: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
    培训次数: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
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
    已签NDA: z.boolean().prefault(false),
    私宠保护锁有效: z.boolean().prefault(false),
    绑定VIP客户ID: z.string().nullable().prefault(null),
  }).transform(rel => ({
    ...rel,
    私宠保护锁有效: rel.包养视角 === '女帝私宠' ? true : rel.私宠保护锁有效,
  })),
});

// === 5. 客户、竞争对手与互动通知子结构 ===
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
  状态: z.enum(['待处理', '已解决', '已忽略']).prefault('待处理'),
});

const RivalSchema = z.object({
  势力ID: z.string(),
  名称: z.string(),
  门店数: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(2),
  主阵地: z.array(z.string()).prefault([]),
  资金实力: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(10000000),
  敌意度: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(25),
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
  状态: z.enum(['可接取', '进行中', '已完成']).prefault('可接取'),
});

// === 顶层完整 MVU ZOD 4 Schema（7 大不可变顶层键）===
export const Schema = z.object({
  玩家角色: z.object({
    基本信息: z.object({
      姓名: z.string().prefault('苏晚'),
      路线: z.enum(['白手起家', '中产优渥', '行业老手', '商界新贵', '豪门千金']).prefault('中产优渥'),
      家世: z.enum(['白手起家', '中产优渥', '行业老手', '商界新贵', '豪门千金']).prefault('中产优渥'),
      风格: z.string().prefault('铁腕冷峻'),
      立绘ID: z.string().prefault('f_cn_05_ceo_black'),
    }),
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
      }),
      投资与借贷: z.object({
        股票基金持仓: z.array(StockHoldingSchema).prefault([]),
        天使股权: z.array(AngelEquitySchema).prefault([]),
        银行贷款列表: z.array(BankLoanSchema).prefault([]),
        本月已缴税: z.boolean().prefault(false),
        破产急救剩余天数: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 30)).prefault(0),
      }),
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
    }),
    界面配置: z.object({
      自定义图片映射: z.record(z.string(), z.string()).prefault({}),
      图片焦距锚点映射: z.record(z.string(), z.enum(['top', 'center', 'bottom'])).prefault({}),
      新手引导已完成: z.boolean().prefault(false),
    }),
  }),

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
    }),
    成就与任务: z.object({
      已解锁成就ID: z.array(z.string()).prefault([]),
      进行中任务: z.array(TaskItemSchema).transform(a => a.slice(-15)).prefault([]),
      终局标识: z.string().nullable().prefault(null),
    }),
    集团与法务: z.object({
      子公司列表: z.array(z.object({ 名称: z.string(), 领域: z.string(), 估值: z.coerce.number().prefault(0) })).prefault([]),
      跨界合作项目: z.array(z.object({ 名称: z.string(), 合作方: z.string(), 状态: z.string().prefault('筹备中') })).prefault([]),
      法务合同与纠纷: z.array(LegalItemSchema).transform(a => a.slice(-15)).prefault([]),
      税务稽查风险: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(10),
      重大违约次数: z.coerce.number().transform(v => Math.max(0, Math.round(v))).prefault(0),
    }),
    地点位点冷却记录: z.record(z.string(), z.coerce.number()).prefault({}),
    历史与流水: z.object({
      近期财务流水: z.array(FinanceLogSchema).transform(a => a.slice(-20)).prefault([]),
      近期履历日志: z.array(EventLogSchema).transform(a => a.slice(-20)).prefault([]),
      月度汇总归档: z.array(MonthlyArchiveSchema).transform(a => a.slice(-12)).prefault([]),
    }),
  }),

  店铺: z.array(ShopSchema).prefault([]),
  员工: z.array(EmployeeSchema).prefault([]),

  客户: z.object({
    VIP列表: z.array(VipCustomerSchema).prefault([]),
    工单列表: z.array(WorkOrderSchema).transform(a => a.slice(-15)).prefault([]),
  }),

  竞争对手: z.object({
    三大势力: z.array(RivalSchema).prefault([]),
  }),

  互动与通知: z.object({
    未读通知: z.array(NoticeSchema).transform(a => a.slice(-15)).prefault([]),
    待处理偶遇弹窗: z.array(EncounterModalSchema).transform(a => a.slice(-1)).prefault([]),
    政商人脉: z.array(ContactPersonSchema).prefault([]),
    商务商单池: z.array(CommercialDealSchema).transform(a => a.slice(-10)).prefault([]),
  }),
});

$(() => {
  registerMvuSchema(Schema);
});
