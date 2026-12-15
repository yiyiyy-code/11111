/* 《女帝·男色经济模拟器》V7.0.0 — 并发互斥锁、AI 字段写权限防火墙与三通道交互桥接 */

export const TODO_ACTION_TYPES = Object.freeze([
  'OPEN_SHOP',
  'CLOSE_SHOP',
  'DECOR_UPGRADE',
  'HIRE',
  'FIRE',
  'TRAIN',
  'GIFT',
  'DATE',
  'NDA',
  'PR_SEAL',
  'INVEST',
  'LOAN',
  'LOCATION_ACTION',
  'ENCOUNTER_CHOICE',
  'LICENSE_APPLY',
  'TAX_PAY',
  'PART_TIME',
  'MALL_BUY',
  'COMPETITOR_OP',
]);

/**
 * 确定性引擎独占路径（严禁 AI 通过 <UpdateVariable> 直接篡改，彻底杜绝双重扣款与数值幻觉）
 */
const ENGINE_EXCLUSIVE_PATH_PATTERNS = [
  /^\/玩家角色\/资产\/现金$/,
  /^\/玩家角色\/声望\/企业阶段$/,
  /^\/店铺\/\d+\/财务快照\/.*/,
  /^\/员工\/\d+\/薪酬与绩效\/(累计流水|本月流水)$/,
  /^\/世界状态\/历史与流水\/月度汇总归档/,
];

export function filterAiPatches(patches = []) {
  const accepted = [];
  const blocked = [];
  for (const p of patches) {
    if (!p || typeof p.path !== 'string') continue;
    const isBlocked = ENGINE_EXCLUSIVE_PATH_PATTERNS.some(re => re.test(p.path));
    if (isBlocked) {
      blocked.push({ patch: p, reason: 'ENGINE_EXCLUSIVE_FIELD_BLOCKED' });
    } else {
      accepted.push(p);
    }
  }
  return { accepted, blocked };
}

/** Promise 级 MVU 并发互斥锁（防主聊与副 API/轻事务撞车覆盖） */
export function createStatMutex() {
  let locked = false;
  const queue = [];

  return async function acquireStatLock(timeoutMs = 15000) {
    if (!locked) {
      locked = true;
      return () => release();
    }
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        const idx = queue.indexOf(grant);
        if (idx >= 0) queue.splice(idx, 1);
        reject(new Error(`acquireStatLock timeout after ${timeoutMs}ms`));
      }, timeoutMs);
      function grant() {
        clearTimeout(timer);
        resolve(() => release());
      }
      queue.push(grant);
    });
  };

  function release() {
    const next = queue.shift();
    if (next) next();
    else locked = false;
  }
}

/** 构造标准化 TodoActionItem（全量兼容 M01–M29 + 60 L3 特色地点 + 偶遇弹窗） */
export function createTodoActionItem({
  actionId,
  moduleRoute,
  actionType,
  targetId = null,
  locationId = null,
  hotspotId = null,
  encounterId = null,
  choiceIndex = null,
  costPreview = { cash: 0, energy: 0, slots: 0 },
  payload = {},
  summaryText = '',
}) {
  if (!TODO_ACTION_TYPES.includes(actionType)) {
    throw new Error(`Invalid actionType: ${actionType}`);
  }
  return {
    actionId: actionId || `act_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    moduleRoute,
    actionType,
    targetId,
    locationId: locationId ? String(locationId).toUpperCase() : null,
    hotspotId,
    encounterId,
    choiceIndex,
    costPreview: {
      cash: Number(costPreview.cash || 0),
      energy: Number(costPreview.energy || 0),
      slots: Number(costPreview.slots || 0),
    },
    payload,
    summaryText,
  };
}

/** 判断楼层是否允许写操作（仅最新楼层可交互，历史楼层强制只读快照态） */
export function isFloorInteractive(currentMessageId, latestMessageId) {
  if (currentMessageId == null || latestMessageId == null) return true; // 离线预览模式
  return String(currentMessageId) === String(latestMessageId);
}

/** 三通道动作分发守卫 */
export function canDispatchChannel(channel, { isGenerating = false, isLatestFloor = true } = {}) {
  if (!isLatestFloor) return { ok: false, reason: '历史楼层只读预览，请滚动至最新消息操作' };
  if (channel === 'VISUAL_PREF') return { ok: true }; // 换图/焦距/新手引导关闭，永不阻断
  if (channel === 'IDLE_LIGHT_TX') {
    return isGenerating
      ? { ok: false, reason: 'AI 正在推演中，请待生成结束后再执行换装或领奖' }
      : { ok: true };
  }
  if (channel === 'TURN_TODO_QUEUE') {
    return isGenerating
      ? { ok: false, reason: '临川局势推演中，请稍候' }
      : { ok: true };
  }
  return { ok: false, reason: `Unknown channel: ${channel}` };
}

/** 自动检测酒馆助手官方 MVU 变量 API（兼容主窗口与前端渲染 iframe） */
function resolveTavernHelperApi() {
  if (typeof window === 'undefined') return {};
  const wins = [window];
  try { if (window.parent && window.parent !== window) wins.push(window.parent); } catch (_) {}
  try { if (window.top && !wins.includes(window.top)) wins.push(window.top); } catch (_) {}

  let getVars = null;
  let insertVars = null;
  for (const w of wins) {
    if (!getVars) {
      if (typeof w.getVariables === 'function') getVars = w.getVariables.bind(w);
      else if (w.TavernHelper && typeof w.TavernHelper.getVariables === 'function') getVars = w.TavernHelper.getVariables.bind(w.TavernHelper);
    }
    if (!insertVars) {
      if (typeof w.insertOrAssignVariables === 'function') insertVars = w.insertOrAssignVariables.bind(w);
      else if (w.TavernHelper && typeof w.TavernHelper.insertOrAssignVariables === 'function') insertVars = w.TavernHelper.insertOrAssignVariables.bind(w.TavernHelper);
    }
  }
  return { getVars, insertVars };
}

if (typeof window !== 'undefined' && !window.NanseBridge) {
  const CACHE_KEY = 'nanse_v7_stat_cache';
  window.NanseBridge = {
    readStat() {
      try {
        const { getVars } = resolveTavernHelperApi();
        if (getVars) {
          const msgVars = getVars({ type: 'message' });
          if (msgVars && msgVars.stat_data && msgVars.stat_data['玩家角色']) {
            return msgVars.stat_data;
          }
          const chatVars = getVars({ type: 'chat' });
          if (chatVars && chatVars.stat_data && chatVars.stat_data['玩家角色']) {
            return chatVars.stat_data;
          }
        }
      } catch (_) {}
      try {
        const raw = localStorage.getItem(CACHE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed['玩家角色']) return parsed;
        }
      } catch (_) {}
      return null;
    },
    syncFromUI(stat, summary = '', actionType = 'ui') {
      if (!stat || typeof stat !== 'object') return false;
      try { localStorage.setItem(CACHE_KEY, JSON.stringify(stat)); } catch (_) {}
      try {
        const { insertVars } = resolveTavernHelperApi();
        if (insertVars) {
          Promise.resolve(insertVars({ stat_data: stat }, { type: 'message' })).catch(() => {});
          return true;
        }
      } catch (_) {}
      return false;
    },
  };
}
