// 《女帝·男色经济模拟器》V5 酒馆助手核心引擎脚本 (Tavern Helper Character Script)
(function (global) {
  'use strict';

  var SLOTS = ['清晨', '午后', '傍晚', '深夜'];
  var isWriting = false;

  function logV5(msg, extra) {
    if (typeof console !== 'undefined') {
      console.log('[NANSE-V5]', msg, extra || '');
    }
  }

  function allocatePortrait(statData, gender) {
    var poolMax = gender === 'female' ? 167 : 128;
    var ach = statData.achievements || (statData.achievements = {});
    var usedMap = ach.used_portrait_ids || (ach.used_portrait_ids = { male: [], female: [] });
    var used = gender === 'female' ? usedMap.female : usedMap.male;
    var candidates = [];
    for (var i = 1; i <= poolMax; i++) {
      if (used.indexOf(i) === -1) candidates.push(i);
    }
    if (!candidates.length) {
      return Math.floor(Math.random() * poolMax) + 1;
    }
    var picked = candidates[Math.floor(Math.random() * candidates.length)];
    used.push(picked);
    return picked;
  }

  function settleDaily(statData) {
    var ec = statData.economy;
    var shops = statData.shops || [];
    var emps = statData.employees || [];
    var revTotal = 0;
    for (var i = 0; i < shops.length; i++) {
      revTotal += Number(shops[i].daily_rev || 0);
    }
    var salaryDaily = 0;
    for (var j = 0; j < emps.length; j++) {
      salaryDaily += Math.round(Number(emps[j].salary || 0) / 30);
      emps[j].fatigue = Math.min(100, Number(emps[j].fatigue || 0) + 8);
      emps[j].burnout = Math.min(100, Number(emps[j].burnout || 0) + 4);
    }
    var net = revTotal - salaryDaily;
    ec.liquid_cash = Number(ec.liquid_cash || 0) + net;

    // 防死锁破产兜底：若现金为负，自动激活信用额度应急周转提示
    if (ec.liquid_cash < 0) {
      var eq = statData.events_quests || (statData.events_quests = { active_quests: [] });
      if (eq.active_quests.indexOf('CRISIS_CASH_RESCUE') === -1) {
        eq.active_quests.push('CRISIS_CASH_RESCUE');
      }
    }
    return { revTotal: revTotal, salaryDaily: salaryDaily, net: net };
  }

  function advanceSlotAndEnergy(statData, energyCost) {
    var te = statData.time_energy;
    te.energy = Math.max(0, Number(te.energy || 0) - Number(energyCost || 10));
    var idx = SLOTS.indexOf(te.slot);
    if (idx === -1 || idx === 3) {
      te.slot = '清晨';
      te.day = Number(te.day || 1) + 1;
      te.energy = Math.min(te.max_energy || 100, te.energy + 60);
      settleDaily(statData);
    } else {
      te.slot = SLOTS[idx + 1];
    }
    return te;
  }

  function buildNoClicheNpcPrompt(roleHint) {
    return [
      '请为《女帝·男色经济模拟器》生成 1 位写实都市人物档案（JSON）。',
      '定位：' + (roleHint || '高反差男模候选人'),
      '严格禁忌词（绝对禁止出现）：霸总、冰山、邪魅一笑、三分凉薄、嘴角勾起一抹弧度、玩味、蝼蚁。',
      '必须包含字段：name, age, appearance, public_persona, private_contrast, secret, voice_trait。'
    ].join('\n');
  }

  function handleBatchCommit(payload) {
    if (isWriting) {
      logV5('WriteLock busy, skipping duplicate commit');
      return;
    }
    isWriting = true;
    try {
      var th = global.TavernHelper;
      if (th && typeof th.getVariables === 'function' && typeof th.replaceVariables === 'function') {
        var vars = th.getVariables() || {};
        var statData = vars.stat_data || {};
        if (statData.time_energy) {
          advanceSlotAndEnergy(statData, 15);
        }
        vars.stat_data = statData;
        th.replaceVariables(vars);
      }
      logV5('Batch committed cleanly', payload && payload.summary);
    } finally {
      isWriting = false;
    }
  }

  if (typeof global.addEventListener === 'function') {
    global.addEventListener('message', function (ev) {
      if (ev && ev.data && ev.data.type === 'NANSE_COMMIT_BATCH') {
        handleBatchCommit(ev.data);
      }
    });
  }

  global.NANSE_ENGINE = {
    allocatePortrait: allocatePortrait,
    advanceSlotAndEnergy: advanceSlotAndEnergy,
    settleDaily: settleDaily,
    buildNoClicheNpcPrompt: buildNoClicheNpcPrompt,
    handleBatchCommit: handleBatchCommit
  };

  logV5('MVU ZOD Engine Ready');
})(typeof window !== 'undefined' ? window : globalThis);
