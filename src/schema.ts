// 《女帝·男色经济模拟器》V5 MVU ZOD 单一真源 Schema (Single Source of Truth)
// 严格遵守：无副作用、所有数值均经 _num 单位预解析与 .prefault/.catch 容错兜底

const _num = (fallback = 0) =>
  z.preprocess((val: unknown) => {
    if (typeof val === 'number' && !Number.isNaN(val)) return val;
    if (typeof val === 'string') {
      const cleaned = val.replace(/[¥￥$,，\s%元]/g, '');
      if (cleaned.endsWith('万')) return (parseFloat(cleaned) || 0) * 10000;
      if (cleaned.endsWith('千')) return (parseFloat(cleaned) || 0) * 1000;
      const n = parseFloat(cleaned);
      return Number.isNaN(n) ? fallback : n;
    }
    return fallback;
  }, z.number().catch(fallback));

export const NanseV5Schema = z.object({
  meta: z.object({
    version: z.string().prefault('5.0'),
    active_mode: z.enum(['boss', 'patron']).prefault('boss'),
    seed: _num(20261214),
  }).prefault({}),

  time_energy: z.object({
    year: _num(1),
    month: _num(6),
    day: _num(1),
    weekday: z.string().prefault('周六'),
    slot: z.enum(['清晨', '午后', '傍晚', '深夜']).prefault('傍晚'),
    energy: _num(85).transform((v: number) => Math.max(0, Math.min(100, v))),
    max_energy: _num(100),
  }).prefault({}),

  player: z.object({
    name: z.string().prefault('林栖'),
    origin: z.string().prefault('隐世名门千金'),
    allowance_monthly: _num(200000),
    skills: z.object({
      business: _num(68),
      social: _num(74),
      charm: _num(82),
      legal: _num(55),
      manage: _num(64),
    }).prefault({}),
    buffs: z.array(z.string()).prefault([]),
    titles: z.array(z.string()).prefault(['初入临川']),
  }).prefault({}),

  economy: z.object({
    liquid_cash: _num(200000),
    bank_debt: _num(0),
    credit_limit: _num(500000),
    reputation: _num(28).transform((v: number) => Math.max(0, Math.min(100, v))),
    total_net_worth: _num(200000),
    daily_ledger: z.array(z.object({
      date: z.string(),
      income: _num(0),
      expense: _num(0),
      note: z.string().prefault(''),
    })).prefault([]),
  }).prefault({}),

  map_state: z.object({
    current_district: z.string().prefault('BINJIANG'),
    current_scene_l3: z.string().prefault('星辉游艇会所'),
    unlocked_districts: z.array(z.string()).prefault(['CBD', 'BINJIANG', 'UNIVERSITY', 'OLDTOWN']),
    scouted_points: z.array(z.string()).prefault([]),
  }).prefault({}),

  audit_records: z.object({
    pending_point: z.string().prefault(''),
    passed: z.boolean().prefault(false),
    missing_gaps: z.array(z.string()).prefault([]),
  }).prefault({}),

  shops: z.array(z.object({
    id: z.string(),
    name: z.string(),
    point_id: z.string(),
    format_id: z.string(),
    stars: _num(1),
    decor_lv: _num(1),
    daily_rev: _num(0),
    compliance_ok: z.boolean().prefault(true),
    staff_ids: z.array(z.string()).prefault([]),
  })).prefault([]),

  employees: z.array(z.object({
    id: z.string(),
    name: z.string(),
    role_type: z.enum(['★', '⚙']).prefault('★'),
    rarity: z.enum(['R', 'SR', 'SSR']).prefault('SR'),
    portrait_id: _num(1),
    shop_id: z.string().prefault(''),
    fatigue: _num(10),
    burnout: _num(10),
    salary: _num(8000),
    split_pct: _num(35),
    skills: z.array(z.string()).prefault([]),
    favor: _num(40),
    trust: _num(40),
    possessiveness: _num(20),
  })).prefault([]),

  npcs: z.array(z.object({
    id: z.string(),
    name: z.string(),
    tag: z.string().prefault('圈内名流'),
    favor: _num(50),
    trust: _num(50),
    possessiveness: _num(30),
    secrets: z.array(z.string()).prefault([]),
    is_patronized: z.boolean().prefault(false),
    allowance: _num(0),
    house_id: z.string().prefault(''),
  })).prefault([]),

  mall_inventory: z.object({
    owned_items: z.array(z.object({
      id: z.string(),
      name: z.string(),
      charges: _num(1),
    })).prefault([]),
    properties: z.array(z.string()).prefault([]),
  }).prefault({}),

  events_quests: z.object({
    active_quests: z.array(z.string()).prefault([]),
    completed_quests: z.array(z.string()).prefault([]),
    hot_trends: z.array(z.string()).prefault([]),
    legal_cases: z.array(z.string()).prefault([]),
  }).prefault({}),

  achievements: z.object({
    unlocked_ids: z.array(z.string()).prefault([]),
    points: _num(0),
    used_portrait_ids: z.object({
      male: z.array(_num(0)).prefault([]),
      female: z.array(_num(0)).prefault([]),
    }).prefault({}),
  }).prefault({}),
});
