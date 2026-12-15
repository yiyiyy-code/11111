/* 《女帝·男色经济模拟器》V7.3.0 — 酒馆助手 TavernHelper 双向同步、Gemini 超大 MVU 容错增量引擎、自动推演与副 API 结算脚本 */
(function () {
  'use strict';
  if (typeof window === 'undefined') return;

  function hostWindow() {
    try {
      if (typeof window.TavernHelper !== 'undefined' || typeof window.getVariables === 'function') return window;
      if (window.parent && window.parent !== window && (typeof window.parent.TavernHelper !== 'undefined' || typeof window.parent.getVariables === 'function')) {
        return window.parent;
      }
      if (window.top && window.top !== window && (typeof window.top.TavernHelper !== 'undefined' || typeof window.top.getVariables === 'function')) {
        return window.top;
      }
    } catch (e) {}
    return window;
  }

  var host = hostWindow();

  // ==================== 1. Promise 级 MVU 并发互斥锁 ====================
  var locked = false;
  var lockQueue = [];
  function acquireStatLock(timeoutMs) {
    var ms = timeoutMs || 15000;
    if (!locked) {
      locked = true;
      return Promise.resolve(releaseStatLock);
    }
    return new Promise(function (resolve, reject) {
      var timer = setTimeout(function () {
        var idx = lockQueue.indexOf(grant);
        if (idx >= 0) lockQueue.splice(idx, 1);
        reject(new Error('acquireStatLock timeout after ' + ms + 'ms'));
      }, ms);
      function grant() {
        clearTimeout(timer);
        resolve(releaseStatLock);
      }
      lockQueue.push(grant);
    });
  }
  function releaseStatLock() {
    var next = lockQueue.shift();
    if (next) next();
    else locked = false;
  }

  function getFn(name) {
    if (typeof host[name] === 'function') return host[name].bind(host);
    if (host.TavernHelper && typeof host.TavernHelper[name] === 'function') return host.TavernHelper[name].bind(host.TavernHelper);
    if (typeof window[name] === 'function') return window[name].bind(window);
    return null;
  }

  // ==================== 2. 路径安全与防作弊防火墙 ====================
  var BLOCKED_PATH_PATTERNS = [
    /^玩家角色\.资产\.现金$/,
    /^玩家角色\.声望\.企业阶段$/,
    /^店铺\.\d+\.财务快照\./,
    /^员工\.\d+\.薪酬与绩效\.(累计流水|本月流水)$/,
  ];

  function isBlockedPath(path) {
    var norm = String(path || '').replace(/^\/+/, '').replace(/\//g, '.');
    return BLOCKED_PATH_PATTERNS.some(function (re) { return re.test(norm); });
  }

  function getByPath(obj, path) {
    var parts = String(path || '').replace(/^\/+/, '').replace(/\[(\d+)\]/g, '.$1').split('.').filter(Boolean);
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null || typeof cur !== 'object') return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }

  function setByPath(obj, path, value) {
    var parts = String(path || '').replace(/^\/+/, '').replace(/\[(\d+)\]/g, '.$1').split('.').filter(Boolean);
    if (!parts.length) return false;
    var cur = obj;
    for (var i = 0; i < parts.length - 1; i++) {
      var k = parts[i];
      if (cur[k] == null || typeof cur[k] !== 'object') {
        cur[k] = /^\d+$/.test(parts[i + 1]) ? [] : {};
      }
      cur = cur[k];
    }
    cur[parts[parts.length - 1]] = value;
    return true;
  }

  function parseLooseVal(raw) {
    var s = String(raw || '').trim().replace(/;$/, '').trim();
    if (!s) return '';
    if (s === 'true') return true;
    if (s === 'false') return false;
    if (s === 'null') return null;
    if (/^-?\d+(?:\.\d+)?$/.test(s)) return Number(s);
    if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
      return s.slice(1, -1);
    }
    try {
      return JSON.parse(s.replace(/'/g, '"'));
    } catch (e) {
      return s;
    }
  }

  // ==================== 3. Gemini 容错增量解析器 (防代码块/注释/数组下标写错) ====================
  function applyGeminiDeltaBlock(stat, rawBlock) {
    if (!stat || !rawBlock) return { stat: stat, applied: 0, blocked: 0 };
    // 清理 Gemini 常见误输出的 Markdown 围栏与单行注释
    var cleaned = String(rawBlock)
      .replace(/```[a-zA-Z]*\s*/g, '')
      .replace(/```/g, '')
      .replace(/^\s*\/\/.*$/gm, '')
      .trim();

    var applied = 0;
    var blocked = 0;

    // 3A. 支持 _.emp('姓名', '字段', 增量或值) 按姓名定位，彻底避免数组下标写错
    var empRe = /_\.emp\(\s*['"]([^'"]+)['"]\s*,\s*['"]([^'"]+)['"]\s*,\s*([^)\n]+)\)/g;
    var m;
    while ((m = empRe.exec(cleaned)) !== null) {
      var empName = m[1].trim();
      var field = m[2].trim();
      var val = parseLooseVal(m[3]);
      var emps = Array.isArray(stat.员工) ? stat.员工 : [];
      var target = emps.find(function (e) {
        return e && e.身份与立绘 && (e.身份与立绘.姓名 === empName || e.身份与立绘.id === empName);
      });
      if (target) {
        var relFields = ['亲密', '醋意', '忠诚', '信赖', '暧昧', '占有欲', '狗仔风险'];
        if (relFields.indexOf(field) !== -1) {
          if (!target.包养与六维情感) target.包养与六维情感 = {};
          var prev = Number(target.包养与六维情感[field] || 0);
          var next = typeof val === 'number' ? Math.max(0, Math.min(100, prev + val)) : prev;
          target.包养与六维情感[field] = next;
          applied++;
        } else {
          if (!target.状态) target.状态 = {};
          target.状态[field] = val;
          applied++;
        }
      }
    }

    // 3B. 支持 _.add('路径', 增量)
    var addRe = /_\.add\(\s*['"]([^'"]+)['"]\s*,\s*([^)\n]+)\)/g;
    while ((m = addRe.exec(cleaned)) !== null) {
      var pAdd = m[1].trim();
      if (isBlockedPath(pAdd)) { blocked++; continue; }
      var delta = Number(parseLooseVal(m[2]));
      if (Number.isFinite(delta)) {
        var curVal = Number(getByPath(stat, pAdd) || 0);
        setByPath(stat, pAdd, curVal + delta);
        applied++;
      }
    }

    // 3C. 支持 _.set('路径', 值)
    var setRe = /_\.set\(\s*['"]([^'"]+)['"]\s*,\s*([\s\S]*?)\)\s*;?(?=\n|$)/g;
    while ((m = setRe.exec(cleaned)) !== null) {
      var pSet = m[1].trim();
      if (isBlockedPath(pSet)) { blocked++; continue; }
      setByPath(stat, pSet, parseLooseVal(m[2]));
      applied++;
    }

    // 3D. 支持 _.push('路径', 对象)
    var pushRe = /_\.push\(\s*['"]([^'"]+)['"]\s*,\s*(\{[\s\S]*?\}|\[[\s\S]*?\]|['"][^'"]*['"])\s*\)/g;
    while ((m = pushRe.exec(cleaned)) !== null) {
      var pPush = m[1].trim();
      if (isBlockedPath(pPush)) { blocked++; continue; }
      var arr = getByPath(stat, pPush);
      if (!Array.isArray(arr)) { arr = []; setByPath(stat, pPush, arr); }
      arr.push(parseLooseVal(m[2]));
      applied++;
    }

    return { stat: stat, applied: applied, blocked: blocked };
  }

  // ==================== 4. 确定性自动推演 + 变量体积瘦身 ====================
  function autoDeriveAndTrim(stat) {
    if (!stat || typeof stat !== 'object') return stat;

    // 4A. 时间与昼夜自动联动（无需 AI 手算）
    if (stat.世界状态 && stat.世界状态.时间) {
      var tm = stat.世界状态.时间;
      var slot = Number(tm.当前槽位);
      if (Number.isFinite(slot)) {
        while (slot >= 24) {
          slot -= 24;
          tm.累计天数 = Number(tm.累计天数 || 1) + 1;
          if (stat.玩家角色 && stat.玩家角色.属性) {
            stat.玩家角色.属性.精力 = Number(stat.玩家角色.属性.当日精力上限 || 100);
          }
        }
        tm.当前槽位 = slot;
        tm.昼夜 = (slot >= 18 || slot < 8) ? '夜景' : '日景';
      }
    }

    // 4B. 精力与六维情感钳位
    if (stat.玩家角色 && stat.玩家角色.属性) {
      var attr = stat.玩家角色.属性;
      var maxE = Number(attr.当日精力上限 || 100);
      attr.精力 = Math.max(0, Math.min(maxE, Number(attr.精力 || 0)));
    }
    if (Array.isArray(stat.员工)) {
      stat.员工.forEach(function (e) {
        if (!e || !e.包养与六维情感) return;
        ['亲密', '醋意', '忠诚', '信赖', '暧昧', '占有欲', '狗仔风险'].forEach(function (k) {
          if (e.包养与六维情感[k] != null) {
            e.包养与六维情感[k] = Math.max(0, Math.min(100, Number(e.包养与六维情感[k]) || 0));
          }
        });
      });
    }

    // 4C. 变量体积自动瘦身（防止长对话撑爆 Gemini 上下文）
    if (stat.互动与通知) {
      if (Array.isArray(stat.互动与通知.未读通知) && stat.互动与通知.未读通知.length > 30) {
        stat.互动与通知.未读通知 = stat.互动与通知.未读通知.slice(-30);
      }
      if (Array.isArray(stat.互动与通知.历史通知) && stat.互动与通知.历史通知.length > 30) {
        stat.互动与通知.历史通知 = stat.互动与通知.历史通知.slice(-30);
      }
    }
    if (stat.世界状态 && stat.世界状态.历史与流水) {
      var h = stat.世界状态.历史与流水;
      if (Array.isArray(h.近期流水日志) && h.近期流水日志.length > 40) {
        h.近期流水日志 = h.近期流水日志.slice(-40);
      }
      if (Array.isArray(h.月度汇总归档) && h.月度汇总归档.length > 24) {
        h.月度汇总归档 = h.月度汇总归档.slice(-24);
      }
    }

    return stat;
  }

  // ==================== 5. 可选副 API 专职变量结算 (模式 B) ====================
  function loadSubApiConfig() {
    try {
      var raw = localStorage.getItem('nanse_v7_sub_api_cfg');
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { mode: 'A', baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai', apiKey: '', model: 'gemini-2.5-flash' };
  }

  function saveSubApiConfig(cfg) {
    try { localStorage.setItem('nanse_v7_sub_api_cfg', JSON.stringify(cfg)); } catch (e) {}
  }

  async function runSubApiDeltaSync(latestStoryText) {
    var cfg = loadSubApiConfig();
    if (cfg.mode !== 'B' || !cfg.apiKey || !cfg.baseUrl || !latestStoryText) return null;
    var stat = readStat();
    if (!stat) return null;

    // 仅给副 API 极精简的变量摘要（省 85% Token，极大提高准确率）
    var compactSummary = {
      时间: stat.世界状态 && stat.世界状态.时间,
      精力: stat.玩家角色 && stat.玩家角色.属性 && stat.玩家角色.属性.精力,
      行业声望: stat.玩家角色 && stat.玩家角色.声望 && stat.玩家角色.声望.行业声望,
      员工名单: (stat.员工 || []).map(function (e) {
        return {
          姓名: e.身份与立绘 && e.身份与立绘.姓名,
          亲密: e.包养与六维情感 && e.包养与六维情感.亲密,
          醋意: e.包养与六维情感 && e.包养与六维情感.醋意,
        };
      }),
    };

    var prompt = '你是变量增量提取器。根据下方剧情正文，仅输出本回合实际变化的极简指令（每行一条，支持 _.set / _.add / _.emp / _.push，禁止输出解释和代码块，无变化则输出空）：\n'
      + '当前精简状态：' + JSON.stringify(compactSummary) + '\n'
      + '本回合剧情：' + String(latestStoryText).slice(-2500);

    try {
      var endpoint = cfg.baseUrl.replace(/\/+$/, '') + '/chat/completions';
      var resp = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + cfg.apiKey },
        body: JSON.stringify({
          model: cfg.model || 'gemini-2.5-flash',
          temperature: 0.1,
          messages: [{ role: 'user', content: prompt }],
        }),
      });
      if (!resp.ok) return null;
      var data = await resp.json();
      var deltaText = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
      if (!deltaText) return null;
      var res = applyGeminiDeltaBlock(stat, deltaText);
      if (res.applied > 0) {
        autoDeriveAndTrim(res.stat);
        await writeStat(res.stat);
        var app = getActiveApp();
        if (app && typeof app.setStat === 'function') app.setStat(res.stat);
      }
      return res;
    } catch (e) {
      return null;
    }
  }

  // ==================== 6. 核心读写与事件监听 ====================
  function readStat() {
    try {
      var gv = getFn('getVariables');
      if (gv) {
        var vars = gv({ type: 'chat' });
        if (vars && vars.stat_data) return vars.stat_data;
      }
    } catch (e) {}
    return null;
  }

  function writeStat(nextStat) {
    return acquireStatLock(15000).then(function (release) {
      try {
        autoDeriveAndTrim(nextStat);
        var iav = getFn('insertOrAssignVariables');
        if (iav) {
          return Promise.resolve(iav({ stat_data: nextStat }, { type: 'chat' })).finally(release);
        }
      } catch (e) {}
      release();
      return null;
    }).catch(function () { return null; });
  }

  function registerApp(app) {
    host.__NANSE_V7_APP__ = app;
    window.__NANSE_V7_APP__ = app;
  }

  function getActiveApp() {
    return host.__NANSE_V7_APP__ || window.__NANSE_V7_APP__ || null;
  }

  var bridge = {
    hostWindow: hostWindow,
    acquireStatLock: acquireStatLock,
    readStat: readStat,
    writeStat: writeStat,
    registerApp: registerApp,
    applyGeminiDeltaBlock: applyGeminiDeltaBlock,
    autoDeriveAndTrim: autoDeriveAndTrim,
    loadSubApiConfig: loadSubApiConfig,
    saveSubApiConfig: saveSubApiConfig,
    runSubApiDeltaSync: runSubApiDeltaSync,
    getStatDiagnostics: function () {
      var st = readStat();
      var jsonStr = st ? JSON.stringify(st) : '';
      return {
        bytes: jsonStr.length,
        estTokens: Math.round(jsonStr.length / 2.2),
        shops: st && Array.isArray(st.店铺) ? st.店铺.length : 0,
        emps: st && Array.isArray(st.员工) ? st.员工.length : 0,
      };
    },
    syncFromUI: function (nextStat, summary, actionType) {
      writeStat(nextStat);
      var shouldSend = actionType === 'submit_todos'
        || actionType === 'encounter_choice'
        || (summary && summary.indexOf('前往【') !== -1);
      if (shouldSend && summary) {
        var ts = getFn('triggerSlash');
        if (ts) ts('/send ' + summary + ' || /trigger');
      }
    },
  };

  window.NanseBridge = bridge;
  if (host !== window) host.NanseBridge = bridge;

  var evOn = getFn('eventOn');
  if (evOn) {
    evOn('mag_variable_updated', function () {
      var st = readStat();
      if (st) autoDeriveAndTrim(st);
      var app = getActiveApp();
      if (st && app && typeof app.setStat === 'function') {
        app.setStat(st);
      }
    });

    evOn('MESSAGE_RECEIVED', function (msgId) {
      try {
        var getChat = getFn('getChatMessages');
        var msgs = getChat ? getChat(msgId) : null;
        var text = msgs && msgs[0] && msgs[0].message ? msgs[0].message : '';
        if (!text) return;
        var match = text.match(/<UpdateVariable>([\s\S]*?)<\/UpdateVariable>/i);
        if (match && match[1]) {
          var st = readStat();
          if (st) {
            var res = applyGeminiDeltaBlock(st, match[1]);
            if (res.applied > 0) {
              writeStat(res.stat);
              var app = getActiveApp();
              if (app && typeof app.setStat === 'function') app.setStat(res.stat);
            }
          }
        } else if (loadSubApiConfig().mode === 'B') {
          runSubApiDeltaSync(text);
        }
      } catch (e) {}
    });

    var onSwipeOrChat = function () {
      var st = readStat();
      var app = getActiveApp();
      if (app && typeof app.resetForSwipeOrChat === 'function') {
        app.resetForSwipeOrChat(st);
      } else if (st && app && typeof app.setStat === 'function') {
        app.setStat(st);
      }
    };

    evOn('MESSAGE_SWIPED', onSwipeOrChat);
    evOn('CHAT_CHANGED', onSwipeOrChat);
  }
})();
