(function (global) {
  'use strict';

  var D = global.NANSE_DATA || {};
  var DEFAULT_STATE = {
    meta: { version: '5.1.0', active_mode: 'boss' },
    time_energy: { year: 1, month: 6, day: 1, weekday: '周六', slot: '傍晚', energy: 85, max_energy: 100 },
    player: {
      name: '林栖', origin: '隐世名门千金', allowance_monthly: 200000,
      skills: { business: 68, social: 74, charm: 82, legal: 55, manage: 64 },
      buffs: ['家族私房钱庇护（月度+20万）', '初入名利场（声誉获取+10%）'],
      titles: ['初入临川', '滨江新锐']
    },
    economy: { liquid_cash: 200000, bank_debt: 0, credit_limit: 500000, reputation: 28, total_net_worth: 200000 },
    map_state: { current_district: 'BINJIANG', current_scene_l3: '星辉游艇会所', scouted_points: ['BINJIANG_D01'] },
    shops: [
      { id: 'SHOP_01', name: '夜色微醺·男模清吧', point_id: 'BINJIANG_D02', format_id: '轻奢微醺清吧', stars: 2, decor_lv: 2, daily_rev: 18600, compliance_ok: true, staff_ids: ['EMP_01', 'EMP_02', 'EMP_03'] }
    ],
    employees: [
      { id: 'EMP_01', name: '沈砚', role_type: '★', rarity: 'SSR', portrait_id: 12, shop_id: 'SHOP_01', fatigue: 22, burnout: 18, salary: 12000, split_pct: 40, voice: '低沉大提琴音', persona: '表面清冷禁欲、私下极度粘人', secret: '曾是顶级音乐学院首席大提琴手，为还家族债入行', skills: ['微醺控场', '大提琴伴奏'], favor: 64, trust: 58, possessiveness: 42 },
      { id: 'EMP_02', name: '陆星燃', role_type: '★', rarity: 'SR', portrait_id: 45, shop_id: 'SHOP_01', fatigue: 35, burnout: 28, salary: 8000, split_pct: 35, voice: '明朗少年音', persona: '阳光直球、会做甜品', secret: '偷偷在攒钱开一家属于自己的烘焙工坊', skills: ['花式调酒', '情绪安抚'], favor: 51, trust: 49, possessiveness: 30 },
      { id: 'EMP_03', name: '周明远', role_type: '⚙', rarity: 'SR', portrait_id: 88, shop_id: 'SHOP_01', fatigue: 15, burnout: 10, salary: 15000, split_pct: 0, voice: '稳重磁性', persona: '一丝不苟的金牌店长', secret: '手里握有滨江区多处旺铺房东的一手人脉', skills: ['门店排班', '消防合规'], favor: 40, trust: 72, possessiveness: 0 }
    ],
    npcs: [
      { id: 'NPC_01', name: '顾淮安', tag: '潜在金主/财阀继承人', favor: 72, trust: 65, possessiveness: 78, is_patronized: false, allowance: 0 },
      { id: 'NPC_02', name: '苏晚晴', tag: '闺蜜顾问/时尚主编', favor: 80, trust: 85, possessiveness: 10, is_patronized: false, allowance: 0 },
      { id: 'NPC_03', name: '裴景行', tag: '竞品老板/黑金会所掌门', favor: 25, trust: 15, possessiveness: 40, is_patronized: false, allowance: 0 }
    ],
    mall_inventory: { owned_items: [{ id: 'SLEEP_WAND', name: '典藏级黑曜石温感助眠棒', charges: 10 }], properties: [] },
    achievements: { unlocked_ids: ['A01', 'A17'], points: 40 }
  };

  var state = JSON.parse(JSON.stringify(DEFAULT_STATE));
  var todoQueue = [];
  var activeModal = null;
  var activeSubTab = 0;
  var selectedDistrictId = 'BINJIANG';
  var selectedShopIdx = 0;
  var selectedEmpIdx = 0;
  var activeMallTab = 'consumables';
  var formatCatFilter = '全部';
  var achCatFilter = '全部';
  var lastAudit = null;
  var splitStorePct = 45;
  var splitPlatformPct = 15;
  var splitStaffPct = 40;


  var API_STORE_KEY = 'nanse_v5_byok_cfg';
  function isSafeApiUrl(url) {
    if (!url || typeof url !== 'string') return false;
    var u = url.trim();
    return /^https:\/\/[a-zA-Z0-9.-]+(:\d+)?(\/.*)?$/i.test(u) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/.*)?$/i.test(u);
  }
  function maskKey(k) {
    if (!k || k.length < 8) return k ? '••••' : '未配置';
    return k.slice(0, 4) + '••••••' + k.slice(-4);
  }
  function loadApiCfg() {
    try {
      var raw = sessionStorage.getItem(API_STORE_KEY) || localStorage.getItem(API_STORE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { mode: 'sillytavern', endpoint: '', apiKey: '', model: 'gpt-4o-mini', persist: false };
  }
  function saveApiCfg(cfg) {
    try {
      sessionStorage.setItem(API_STORE_KEY, JSON.stringify(cfg));
      if (cfg.persist) localStorage.setItem(API_STORE_KEY, JSON.stringify(cfg));
      else localStorage.removeItem(API_STORE_KEY);
    } catch (e) {}
  }
  function clearApiCfg() {
    try { sessionStorage.removeItem(API_STORE_KEY); localStorage.removeItem(API_STORE_KEY); } catch (e) {}
  }

  function fmtMoney(n) { return '¥ ' + Number(n || 0).toLocaleString('zh-CN'); }

  function showToast(msg) {
    var old = document.querySelector('.ns-toast');
    if (old) old.remove();
    var el = document.createElement('div');
    el.className = 'ns-toast';
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.remove(); }, 2600);
  }

  function addTodo(title, cmd) {
    todoQueue.push({ id: Date.now() + '_' + Math.random().toString(36).slice(2, 6), title: title, cmd: cmd });
    renderFabCount();
    renderTodoDrawer();
    showToast('已加入待办圈：' + title);
  }

  function pullStateFromHost() {
    try {
      var th = global.TavernHelper || (global.parent && global.parent.TavernHelper);
      if (th && typeof th.getVariables === 'function') {
        var vars = th.getVariables();
        if (vars && vars.stat_data) state = Object.assign({}, DEFAULT_STATE, vars.stat_data);
      }
    } catch (e) { /* offline */ }
  }

  function commitTodoBatch() {
    if (!todoQueue.length) { showToast('待办圈为空，请先选择操作'); return; }
    var summary = todoQueue.map(function (t, i) { return (i + 1) + '. ' + t.title; }).join('\n');
    var payload = { type: 'NANSE_COMMIT_BATCH', actions: todoQueue.slice(), summary: summary };
    try {
      global.postMessage(payload, '*');
      if (global.parent && global.parent !== global) global.parent.postMessage(payload, '*');
      var th = global.TavernHelper || (global.parent && global.parent.TavernHelper);
      if (th && typeof th.triggerSlash === 'function') th.triggerSlash('/send 【执行待办指令】\n' + summary + ' | /trigger');
    } catch (e) { /* offline */ }
    todoQueue = [];
    renderFabCount();
    renderTodoDrawer();
    document.getElementById('ns-todo-drawer').classList.remove('open');
    showToast('已打包提交待办指令并触发推进！');
  }

  function runPreOpenAudit(districtId, pointCode, pointName) {
    var d = (D.DISTRICTS || []).find(function (x) { return x.id === districtId; }) || D.DISTRICTS[0];
    var cash = Number((state.economy && state.economy.liquid_cash) || 0);
    var rep = Number((state.economy && state.economy.reputation) || 0);
    var scouted = (state.map_state && state.map_state.scouted_points) || [];
    var needCash = Math.round(d.rentBase * 1.5);
    var gaps = [];
    if (cash < needCash) gaps.push('流动资金需 ' + fmtMoney(needCash) + '（当前差 ' + fmtMoney(needCash - cash) + '）');
    if (d.id === 'TOP' && rep < 60) gaps.push('云顶半山要求声誉 ≥ 60（当前 ' + rep + '）');
    if (pointCode.endsWith('09') && scouted.indexOf(pointCode) === -1) gaps.push('该稀缺铺位须先完成 1 次 L3 暗访摸底');
    lastAudit = {
      point: pointCode, pointName: pointName, district: d.name, needCash: needCash,
      passed: gaps.length === 0, gaps: gaps,
      scores: {
        '资金充足度': cash >= needCash ? 100 : Math.max(20, Math.round((cash / needCash) * 100)),
        '地段客流匹配': d.traffic,
        '竞品饱和度': 78,
        '声誉资质': rep >= 40 ? 90 : 65,
        '消防与卫生合规': 92,
        '前置情报解锁': scouted.indexOf(pointCode) >= 0 ? 100 : 75
      }
    };
    renderModalBody();
  }

  function renderTabs(list) {
    return '<div class="ns-tabs">' + list.map(function (t, i) {
      return '<button class="ns-tab' + (activeSubTab === i ? ' active' : '') + '" data-subtab="' + i + '">' + t + '</button>';
    }).join('') + '</div>';
  }

  function renderModule(id) {
    var p = state.player || DEFAULT_STATE.player;
    var ec = state.economy || DEFAULT_STATE.economy;
    var te = state.time_energy || DEFAULT_STATE.time_energy;

    if (id === 'M01') {
      return (
        '<div class="ns-grid-4" style="margin-bottom:14px">' +
          '<div class="ns-card"><div class="ns-kpi-label">总资产净值</div><div class="ns-kpi-val">' + fmtMoney(ec.total_net_worth) + '</div></div>' +
          '<div class="ns-card"><div class="ns-kpi-label">可用流动资金</div><div class="ns-kpi-val ns-ok">' + fmtMoney(ec.liquid_cash) + '</div></div>' +
          '<div class="ns-card"><div class="ns-kpi-label">在营门店数</div><div class="ns-kpi-val">' + state.shops.length + ' 家</div></div>' +
          '<div class="ns-card"><div class="ns-kpi-label">在职员工数</div><div class="ns-kpi-val">' + state.employees.length + ' 人</div></div>' +
        '</div>' +
        '<div class="ns-grid-2">' +
          '<div class="ns-card"><strong>今日营业与现金流简报</strong><p class="ns-serif-desc">昨日全店合计日流水 ' + fmtMoney(18600) + '，当前无高危法务投诉。下一笔家族私房钱（' + fmtMoney(p.allowance_monthly) + '）将在下月1日自动入账。</p>' +
          '<div style="display:flex;gap:8px"><button class="ns-btn primary" data-open="M06">一键巡店</button><button class="ns-btn ghost" data-open="M05">去地图选址</button></div></div>' +
          '<div class="ns-card"><strong>待处理事项与快捷推进</strong><p class="ns-serif-desc">当前处于【' + te.slot + '】时段，剩余精力 ' + te.energy + '/100。</p>' +
          '<button class="ns-btn primary" data-todo="推进至下一时段并触发当前经营日常"><i class="ph ph-fast-forward"></i> 推进下一时段</button></div>' +
        '</div>'
      );
    }

    if (id === 'M02') {
      var tabs2 = ['1.身份档案', '2.能力属性', '3.状态Buff', '4.背包资产', '5.人脉名片', '6.日程概览', '7.荣誉履历'];
      var body2 = '';
      if (activeSubTab === 0) {
        body2 = '<div class="ns-grid-3"><div class="ns-card"><div class="ns-kpi-label">玩家姓名</div><div class="ns-gold-light">' + p.name + '</div></div><div class="ns-card"><div class="ns-kpi-label">家世背景</div><div class="ns-gold-light">' + p.origin + '</div></div><div class="ns-card"><div class="ns-kpi-label">月度生活费/私房钱</div><div class="ns-kpi-val">' + fmtMoney(p.allowance_monthly) + '</div></div></div>';
      } else if (activeSubTab === 1) {
        body2 = '<div class="ns-grid-3">' + Object.keys(p.skills).map(function (k) {
          return '<div class="ns-card"><div class="ns-kpi-label">' + k.toUpperCase() + '</div><div class="ns-kpi-val">' + p.skills[k] + '</div></div>';
        }).join('') + '</div>';
      } else if (activeSubTab === 2) {
        body2 = '<div class="ns-grid-2">' + p.buffs.map(function (b) { return '<div class="ns-card ns-ok"><i class="ph ph-sparkle"></i> ' + b + '</div>'; }).join('') + '</div>';
      } else if (activeSubTab === 3) {
        body2 = '<div class="ns-card">' + state.mall_inventory.owned_items.map(function (it) {
          return '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border-hair)"><span>' + it.name + '（余 ' + it.charges + ' 次）</span><button class="ns-btn primary" data-todo="使用背包道具：' + it.name + '">使用</button></div>';
        }).join('') + '</div>';
      } else if (activeSubTab === 4) {
        body2 = '<div class="ns-grid-2">' + state.npcs.map(function (n) { return '<div class="ns-card"><strong>' + n.name + '</strong> · ' + n.tag + '</div>'; }).join('') + '</div>';
      } else if (activeSubTab === 5) {
        body2 = '<div class="ns-card"><p class="ns-serif-desc">今日时段：' + te.slot + '。点击下方直接进入完整12格排表。</p><button class="ns-btn primary" data-open="M04">打开 M04 日程排表</button></div>';
      } else {
        body2 = '<div class="ns-card">当前佩戴称号：<strong class="ns-gold-light">' + p.titles.join(' / ') + '</strong></div>';
      }
      return renderTabs(tabs2) + body2;
    }

    if (id === 'M03') {
      return '<div class="ns-grid-3">' + state.npcs.map(function (n) {
        return '<div class="ns-card"><div style="display:flex;justify-content:space-between"><strong>' + n.name + '</strong><span class="ns-romance-score">♥ ' + n.favor + '</span></div><div style="font-size:12px;color:var(--text-muted);margin:6px 0">' + n.tag + ' · 信任 ' + n.trust + ' · 占有欲 ' + n.possessiveness + '</div><div style="display:flex;gap:6px"><button class="ns-btn primary" data-todo="向【' + n.name + '】发送私信邀约">私信</button><button class="ns-btn rose" data-todo="邀约【' + n.name + '】赴高端晚宴">赴宴</button></div></div>';
      }).join('') + '</div>';
    }

    if (id === 'M04') {
      var slots12 = ['06-08 清晨唤醒','08-10 早间巡店','10-12 政务审批','12-14 午间商务餐','14-16 面试选拔','16-18 暗访踩点','18-20 晚高峰督导','20-22 VIP酒会社交','22-24 黄金点单监督','00-02 深夜查房','02-04 助眠/私密约会','04-06 深度休眠结算'];
      return '<div class="ns-grid-3">' + slots12.map(function (s) {
        return '<div class="ns-card"><div class="ns-mono ns-gold-light" style="font-size:12px">' + s + '</div><div style="font-size:11px;color:var(--text-muted);margin:6px 0">状态：可安排</div><button class="ns-btn ghost" data-todo="在【' + s + '】时段安排专项行动">排入此时段</button></div>';
      }).join('') + '</div>';
    }

    if (id === 'M05') {
      var d = D.DISTRICTS.find(function (x) { return x.id === selectedDistrictId; }) || D.DISTRICTS[0];
      var distBtns = D.DISTRICTS.map(function (item) {
        return '<button class="ns-btn ' + (item.id === selectedDistrictId ? 'primary' : 'ghost') + '" data-district="' + item.id + '">' + item.name + '</button>';
      }).join('');
      var pinsHtml = '';
      var cardsHtml = '';
      for (var i = 0; i < 12; i++) {
        var numStr = (i + 1 < 10 ? '0' + (i + 1) : String(i + 1));
        var code = d.id + '_D' + numStr;
        var pName = d.points[i] || ('临街金铺' + numStr);
        var left = 9 + (i % 6) * 16;
        var top = i < 6 ? 34 : 74;
        pinsHtml += '<button class="ns-point-pin" style="left:' + left + '%;top:' + top + '%" data-audit="' + code + '" data-pname="' + pName + '">◆' + numStr + '</button>';
        cardsHtml += (
          '<div class="ns-card">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px"><strong class="ns-gold-light">◆' + numStr + ' ' + pName + '</strong><span class="ns-badge">' + (i % 3 === 0 ? '竞品在营' : '可租空铺') + '</span></div>' +
            '<div style="font-size:11px;color:var(--text-muted);margin-bottom:8px">月租 <span class="ns-mono">' + fmtMoney(d.rentBase + i * 3500) + '</span> · 人流 ' + d.traffic + '</div>' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
              '<button class="ns-btn primary" data-audit="' + code + '" data-pname="' + pName + '"><i class="ph ph-seal-check"></i> 选址开店审核</button>' +
              '<button class="ns-btn ghost" data-scout="' + code + '"><i class="ph ph-detective"></i> 暗访(-15精力)</button>' +
            '</div>' +
          '</div>'
        );
      }
      var l3Html = d.l3.map(function (loc) {
        return '<button class="ns-btn ghost" data-l3="' + loc + '"><i class="ph ph-buildings"></i> ' + loc + '</button>';
      }).join('');
      var auditHtml = '';
      if (lastAudit) {
        var sRows = Object.keys(lastAudit.scores).map(function (k) {
          return '<div class="ns-card" style="padding:8px"><div class="ns-kpi-label">' + k + '</div><div class="ns-mono ns-gold-light">' + lastAudit.scores[k] + ' 分</div></div>';
        }).join('');
        auditHtml = '<div class="ns-card" style="border-color:' + (lastAudit.passed ? 'var(--emerald-ok)' : 'var(--crimson-warn)') + ';margin-bottom:14px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><strong>六维开店审核：' + lastAudit.pointName + '（' + lastAudit.district + '）</strong><span class="ns-stamp ' + (lastAudit.passed ? 'pass' : 'fail') + '">' + (lastAudit.passed ? 'QUALIFIED · 准予立项' : 'REJECTED · 暂缓立项') + '</span></div><div class="ns-grid-3" style="margin-bottom:10px">' + sRows + '</div>' + (lastAudit.passed ? '<button class="ns-btn primary" data-enter-open="' + lastAudit.point + '">进入五步开店筹备流程</button>' : '<div class="ns-warn" style="font-size:12px">驳回原因：' + lastAudit.gaps.join('；') + '</div>') + '</div>';
      }
      return '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">' + distBtns + '</div><div class="ns-map-canvas"><div style="font-size:12px;color:var(--gold-light);margin-bottom:4px">L2 区域全景 · ' + d.name + ' <span class="ns-badge">' + d.level + '</span></div><div class="ns-serif-desc" style="font-size:11px;max-width:560px">' + d.desc + '</div>' + pinsHtml + '</div>' + auditHtml + '<div style="margin-bottom:8px"><strong>L3 区域特色地点与行政建筑（共8大区60+场景）</strong></div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px">' + l3Html + '</div><div style="margin-bottom:8px"><strong>◆01–◆12 具名临街铺位</strong></div><div class="ns-grid-3">' + cardsHtml + '</div>';
    }

    if (id === 'M06') {
      return '<div style="margin-bottom:12px"><button class="ns-btn primary" data-open="M05"><i class="ph ph-plus"></i> 前往城市地图选址开新店</button></div><div class="ns-grid-2">' + state.shops.map(function (s, idx) {
        return '<div class="ns-card"><div style="display:flex;justify-content:space-between"><strong>' + s.name + '</strong><span class="ns-badge">' + s.stars + ' 星 · 装潢Lv.' + s.decor_lv + '</span></div><div style="font-size:12px;color:var(--text-muted);margin:8px 0">点位：' + s.point_id + ' · 业态：' + s.format_id + ' · 日流水 <span class="ns-ok">' + fmtMoney(s.daily_rev) + '</span></div><button class="ns-btn primary" data-openshop="' + idx + '">进入 M07 8-Tab 店铺详情</button></div>';
      }).join('') + '</div>';
    }

    if (id === 'M07') {
      var shop = state.shops[selectedShopIdx] || state.shops[0];
      var tabs7 = ['1.经营概览','2.员工排班','3.服务菜单','4.装修设施','5.客流评价','6.财务账本','7.风控合规','8.扩建升级'];
      var desc7 = [
        '门店【' + shop.name + '】当前日流水 ' + fmtMoney(shop.daily_rev) + '，翻台率 240%，客单价 ¥1,480。',
        '当前在岗 ' + shop.staff_ids.length + ' 人（★服务类2人 + ⚙运营店长1人），支持早/中/晚/深夜四班调配。',
        '在售服务：微醺特调伴饮(¥980)、大提琴私享夜(¥2,400)、双人沉浸剧本陪玩(¥1,680)。',
        '当前装修等级 Lv.' + shop.decor_lv + '（轻奢暗黑风），升级至 Lv.3 高定风需 ¥180,000。',
        '近7日好评率 96.4%，“沈砚的大提琴太绝了”“私密性极好”。',
        '今日毛利 ¥18,600，房租摊销 ¥4,000，男模提成 ¥7,440，净利 ¥7,160。',
        '营业执照、消防验收、卫生许可证均处于【绿灯合规】状态。',
        '升至 3 星级条件：连续 7 日流水 ≥ ¥20,000 且至少配备 2 名 SR 以上男模。'
      ];
      return renderTabs(tabs7) + '<div class="ns-card"><p class="ns-serif-desc">' + desc7[activeSubTab] + '</p><button class="ns-btn primary" data-todo="在门店【' + shop.name + '】执行【' + tabs7[activeSubTab] + '】调整">提交本页调整至待办圈</button></div>';
    }

    if (id === 'M08') {
      var cats = ['全部', '轻奢休闲', '夜经济', '高定陪护', '文化沙龙'];
      var filterHtml = '<div style="display:flex;gap:6px;margin-bottom:12px">' + cats.map(function (c) {
        return '<button class="ns-btn ' + (formatCatFilter === c ? 'primary' : 'ghost') + '" data-fcat="' + c + '">' + c + '</button>';
      }).join('') + '</div>';
      var list = D.FORMATS_32.filter(function (f) { return formatCatFilter === '全部' || f.cat === formatCatFilter; });
      return filterHtml + '<div class="ns-grid-3">' + list.map(function (f) {
        return '<div class="ns-card"><div style="display:flex;justify-content:space-between"><strong class="ns-gold-light">' + f.id + ' ' + f.name + '</strong><span class="ns-badge">' + f.cat + '</span></div><div style="font-size:11px;color:var(--text-muted);margin:6px 0">资金：' + f.cap + ' · 推荐：' + f.dist + ' · 风险：' + f.risk + '</div><div class="ns-serif-desc" style="font-size:11px;margin-bottom:8px">' + f.desc + '</div><button class="ns-btn ghost" data-open="M05">按此业态去选址</button></div>';
      }).join('') + '</div>';
    }

    if (id === 'M11') {
      var tabs11 = ['全部在职','★服务男模','★服务女模','⚙运营管理','待签约候选','休假培训','离职档案','黑名单'];
      var list11 = state.employees.filter(function (e) {
        if (activeSubTab === 1) return e.role_type === '★';
        if (activeSubTab === 3) return e.role_type === '⚙';
        return activeSubTab === 0;
      });
      return renderTabs(tabs11) + '<div style="margin-bottom:10px"><button class="ns-btn primary" data-todo="触发零套路随机NPC生成器招募1位新男模"><i class="ph ph-user-plus"></i> 一键零套路招募候选人</button></div><div class="ns-grid-3">' + (list11.length ? list11.map(function (e, i) {
        return '<div class="ns-card"><div style="display:flex;justify-content:space-between"><strong>' + e.role_type + ' ' + e.name + ' <span class="ns-badge">' + e.rarity + '</span></strong><span class="ns-romance-score">♥ ' + e.favor + '</span></div><div style="font-size:11px;color:var(--text-muted);margin:6px 0">立绘槽 #' + e.portrait_id + ' · ' + e.voice + ' · 倦怠 ' + e.burnout + '%</div><button class="ns-btn primary" data-openemp="' + i + '">打开 M12 12-Tab 详情</button></div>';
      }).join('') : '<div class="ns-card">当前分类暂无人员记录。</div>') + '</div>';
    }

    if (id === 'M12') {
      var emp = state.employees[selectedEmpIdx] || state.employees[0];
      var tabs12 = ['1.档案','2.雷达','3.技能','4.排班','5.业绩','6.倦怠','7.合约','8.高定','9.情感','10.秘密','11.记录','12.操作'];
      var content12 = [
        '立绘编号 #' + emp.portrait_id + '｜声线：' + emp.voice + '｜台面人设：' + emp.persona,
        '外貌 92 · 情绪价值 89 · 话术 84 · 体能 86 · 专业技能 90',
        '已解锁专属技能：' + emp.skills.join('、'),
        '当前排班：傍晚档 / 深夜档（所属门店 ' + emp.shop_id + '）',
        '本月流水贡献 ¥168,400，客户点名率 42%',
        '当前疲劳度 ' + emp.fatigue + '%，倦怠值 ' + emp.burnout + '%（安全线<70%）',
        '底薪 ' + fmtMoney(emp.salary) + ' + 三方分账提成 ' + emp.split_pct + '%',
        '当前穿戴：标准黑金工作服（可在商城 Tab2 购置高定西装更换）',
        '好感度 ' + emp.favor + ' · 信赖度 ' + emp.trust + ' · 占有欲 ' + emp.possessiveness,
        '已解锁秘密：' + emp.secret,
        '最近互动：上周五夜场结束曾为你留了一杯热红酒',
        '可执行：私下约谈 / 赠送典藏助眠棒 / 发起包养协议 / 调店'
      ];
      return renderTabs(tabs12) + '<div class="ns-card"><h3 style="margin-top:0;color:var(--gold-light)">' + emp.role_type + ' ' + emp.name + '（' + emp.rarity + '）</h3><p class="ns-serif-desc">' + content12[activeSubTab] + '</p><div style="display:flex;gap:8px"><button class="ns-btn rose" data-todo="私下约谈并赠予【' + emp.name + '】助眠棒">赠予助眠棒</button><button class="ns-btn ghost" data-todo="为【' + emp.name + '】安排带薪休假">安排休假</button></div></div>';
    }

    if (id === 'M21') {
      var tabs21 = ['1.三方分账模型','2.多技能并发','3.倦怠预警','4.黄金溢价','5.包场审批','6.异业联名'];
      var body21 = activeSubTab === 0
        ? '<div class="ns-card"><div class="ns-grid-3" style="margin-bottom:12px"><div><div class="ns-kpi-label">店铺留存%</div><div class="ns-kpi-val">' + splitStorePct + '%</div></div><div><div class="ns-kpi-label">平台物料%</div><div class="ns-kpi-val">' + splitPlatformPct + '%</div></div><div><div class="ns-kpi-label">男模提成%</div><div class="ns-kpi-val ns-rose">' + splitStaffPct + '%</div></div></div><input type="range" min="20" max="70" value="' + splitStaffPct + '" data-split-slider="1" style="width:100%"><p class="ns-serif-desc">拖动滑块实时调节男模提成比例（当前门店自动平衡剩余留存），提高提成可显著降低倦怠与离职率。</p><button class="ns-btn primary" data-todo="将全店三方分账调整为 店铺' + splitStorePct + '%/物料' + splitPlatformPct + '%/男模' + splitStaffPct + '%">保存分账方案</button></div>'
        : '<div class="ns-card"><p class="ns-serif-desc">【' + tabs21[activeSubTab] + '】已接入实时运营指标，当前共有 0 名员工触发倦怠红线（>70%）。</p><button class="ns-btn primary" data-todo="执行商务运营【' + tabs21[activeSubTab] + '】策略">加入待办</button></div>';
      return renderTabs(tabs21) + body21;
    }

    if (id === 'M24') {
      var tabs24 = ['1.情感总览墙','2.包养协议中心','3.约会私密日程','4.修罗场预警','5.礼物反馈记录','6.关系里程碑'];
      return renderTabs(tabs24) + '<div class="ns-grid-2">' + state.employees.concat(state.npcs).slice(0, 4).map(function (x) {
        return '<div class="ns-card"><div style="display:flex;justify-content:space-between"><strong>' + x.name + '</strong><span class="ns-romance-score">♥ ' + (x.favor || 50) + '</span></div><div style="font-size:12px;color:var(--text-muted);margin:6px 0">占有欲 ' + (x.possessiveness || 20) + '% · 当前视角：' + tabs24[activeSubTab] + '</div><button class="ns-btn rose" data-todo="对【' + x.name + '】执行【' + tabs24[activeSubTab] + '】互动">发起情感交互</button></div>';
      }).join('') + '</div>';
    }

    if (id === 'M28') {
      var cats28 = ['全部','商业帝国','点石成金','风月无边','铁腕法务','城市探索','隐藏彩蛋'];
      var cHtml = '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">' + cats28.map(function (c) {
        return '<button class="ns-btn ' + (achCatFilter === c ? 'primary' : 'ghost') + '" data-acat="' + c + '">' + c + '</button>';
      }).join('') + '</div>';
      var unlocked = (state.achievements && state.achievements.unlocked_ids) || [];
      var aList = D.ACHIEVEMENTS_32.filter(function (a) { return achCatFilter === '全部' || a.cat === achCatFilter; });
      return cHtml + '<div class="ns-grid-3">' + aList.map(function (a) {
        var ok = unlocked.indexOf(a.id) >= 0;
        return '<div class="ns-card" style="border-color:' + (ok ? 'var(--gold-primary)' : 'var(--border-hair)') + '"><div style="display:flex;justify-content:space-between"><strong class="' + (ok ? 'ns-gold-light' : '') + '">' + a.id + ' ' + a.name + '</strong><span class="ns-badge">' + (ok ? '已解锁 +' + a.pts : a.pts + 'pts') + '</span></div><div style="font-size:11px;color:var(--text-muted);margin-top:6px">' + a.desc + '</div></div>';
      }).join('') + '</div>';
    }

    if (id === 'MALL') {
      var mTabs = [
        { k: 'consumables', name: '1.消耗品/助眠理疗' },
        { k: 'outfits', name: '2.高定服装' },
        { k: 'gifts', name: '3.奢华礼物' },
        { k: 'services', name: '4.专属服务' },
        { k: 'assets', name: '5.固定资产' }
      ];
      var mNav = '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">' + mTabs.map(function (t) {
        return '<button class="ns-btn ' + (activeMallTab === t.k ? 'primary' : 'ghost') + '" data-malltab="' + t.k + '">' + t.name + '</button>';
      }).join('') + '</div>';
      var mItems = (D.MALL_ITEMS && D.MALL_ITEMS[activeMallTab]) || [];
      return mNav + '<div class="ns-grid-2">' + mItems.map(function (it) {
        return '<div class="ns-card"><div style="display:flex;justify-content:space-between;margin-bottom:6px"><strong class="ns-gold-light">' + it.name + '</strong><span class="ns-badge">' + it.tag + '</span></div><div class="ns-serif-desc" style="font-size:12px;margin-bottom:6px"><strong>外观材质：</strong>' + it.appearance + '</div><div style="font-size:12px;color:var(--emerald-ok);margin-bottom:10px"><strong>效果：</strong>' + it.effect + '</div><div style="display:flex;justify-content:space-between;align-items:center"><span class="ns-mono ns-gold">' + fmtMoney(it.price) + '</span><div style="display:flex;gap:6px"><button class="ns-btn primary" data-buy="' + it.name + '">购买</button><button class="ns-btn rose" data-gift="' + it.name + '">买并赠予</button></div></div></div>';
      }).join('') + '</div>';
    }

    if (id === 'M_API') {
      var cfg = loadApiCfg();
      return (
        '<div class="ns-card" style="margin-bottom:12px;border-color:var(--emerald-ok)">' +
          '<strong><i class="ph ph-shield-check ns-ok"></i> 安全隔离声明（V5.1.0 多轮审计标准）</strong>' +
          '<p class="ns-serif-desc" style="font-size:12px;margin:6px 0 0">1. 密钥绝不写入 stat_data、聊天记录或任何发送给大模型的 Prompt；2. 仅允许 HTTPS 或本机 localhost；3. 默认仅存当前会话内存（sessionStorage），关闭标签页自动销毁，绝不上传第三方服务器。</p>' +
        '</div>' +
        '<div class="ns-card">' +
          '<div style="display:flex;gap:8px;margin-bottom:12px">' +
            '<button class="ns-btn ' + (cfg.mode === 'sillytavern' ? 'primary' : 'ghost') + '" data-apimode="sillytavern"><i class="ph ph-plugs-connected"></i> 直连 SillyTavern 主 API（零密钥推荐）</button>' +
            '<button class="ns-btn ' + (cfg.mode === 'byok' ? 'primary' : 'ghost') + '" data-apimode="byok"><i class="ph ph-key"></i> 自填安全副 API（BYOK）</button>' +
          '</div>' +
          (cfg.mode === 'sillytavern'
            ? '<p class="ns-serif-desc">当前已启用 <strong>直连 SillyTavern</strong> 模式，所有状态栏动态生成与 NPC 抽卡均直接复用酒馆主连接，无需填写任何密钥。</p>'
            : '<div class="ns-grid-2" style="margin-bottom:10px">' +
                '<div><div class="ns-kpi-label">API Endpoint（仅限 HTTPS / localhost）</div><input id="ns-api-url" class="ns-btn ghost" style="width:100%;text-align:left" placeholder="https://api.openai.com/v1/chat/completions" value="' + (cfg.endpoint || '').replace(/"/g, '&quot;') + '"></div>' +
                '<div><div class="ns-kpi-label">模型名称（Model）</div><input id="ns-api-model" class="ns-btn ghost" style="width:100%;text-align:left" placeholder="gpt-4o-mini" value="' + (cfg.model || 'gpt-4o-mini').replace(/"/g, '&quot;') + '"></div>' +
              '</div>' +
              '<div style="margin-bottom:10px"><div class="ns-kpi-label">API Key（当前脱敏状态：' + maskKey(cfg.apiKey) + '）</div><input id="ns-api-key" type="password" autocomplete="off" class="ns-btn ghost" style="width:100%;text-align:left" placeholder="输入新密钥（留空则保持当前已存密钥）"></div>' +
              '<label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--text-muted);margin-bottom:12px"><input type="checkbox" id="ns-api-persist"' + (cfg.persist ? ' checked' : '') + '> 仅在当前浏览器本地持久化保存（不勾选则关闭网页即销毁）</label>' +
              '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
                '<button class="ns-btn primary" data-apisave="1"><i class="ph ph-floppy-disk"></i> 安全保存配置</button>' +
                '<button class="ns-btn ghost" data-apitest="1"><i class="ph ph-heartbeat"></i> 测试连通性</button>' +
                '<button class="ns-btn rose" data-apiclear="1"><i class="ph ph-trash"></i> 一键销毁本地密钥</button>' +
              '</div>') +
        '</div>'
      );
    }

    var multiTabsMap = {
      M09: ['1.营收趋势','2.客群画像','3.利润排行','4.时段热力','5.转化漏斗','6.AI诊断'],
      M10: ['1.消费指数','2.竞品情报','3.行业风向','4.供货报价'],
      M13: ['1.校园直聘','2.猎头挖角','3.待面试库','4.培训冲突'],
      M14: ['1.薪资总表','2.提成阶梯','3.绩效奖金','4.员工福利','5.社保个税'],
      M15: ['1.资产负债','2.现金流水','3.利润榜单','4.生活费账','5.税务筹划','6.银行信贷','7.风险预警'],
      M16: ['1.商业地产','2.跨界股权','3.艺术酒水','4.短线理财','5.收益复盘'],
      M17: ['1.证照总览','2.标准合同','3.劳动仲裁','4.客诉维权','5.行政整改','6.知识产权','7.合作律所','8.历史卷宗'],
      M18: ['1.VIP名册','2.偏好标签','3.流失预警','4.定制需求','5.储值卡','6.黑名单','7.生日纪念'],
      M19: ['1.客诉工单','2.VIP管家','3.NPS评分','4.赔付审批','5.服务SOP'],
      M20: ['1.行业风云榜','2.竞品档案','3.商战日志','4.行业协会','5.监管风向','6.扩张阻力','7.反制行动'],
      M22: ['1.全网热搜','2.社媒风向','3.通稿发布','4.危机降热搜','5.KOL探店'],
      M23: ['1.品牌调性','2.美誉度','3.联名周边','4.形象代言人','5.年度大秀'],
      M25: ['1.女帝主线','2.每日委托','3.突发危机','4.男模心愿','5.任务回溯'],
      M26: ['1.集团架构','2.高管任命','3.跨店调拨','4.年度战略','5.总部选址','6.内部调动','7.IPO进度'],
      M27: ['1.影视输送','2.时尚封面','3.高端酒会','4.奢品快闪','5.慈善晚宴','6.跨界分成']
    };
    var tabsN = multiTabsMap[id] || ['1.核心面板'];
    return renderTabs(tabsN) + '<div class="ns-card"><h3 style="margin-top:0;color:var(--gold-light)">' + id + ' · ' + tabsN[activeSubTab] + '</h3><p class="ns-serif-desc">本视图已连接 MVU ZOD 单一真源数据流（当前流动资金 ' + fmtMoney(ec.liquid_cash) + ' · 声誉 ' + ec.reputation + '），可直接下发运营决策至待办圈。</p><button class="ns-btn primary" data-todo="在 ' + id + ' 执行【' + tabsN[activeSubTab] + '】业务决策">将本项决策加入待办圈</button></div>';
  }

  function renderTopbar() {
    var te = state.time_energy || DEFAULT_STATE.time_energy;
    var ec = state.economy || DEFAULT_STATE.economy;
    var mode = (state.meta && state.meta.active_mode) || 'boss';
    var pct = Math.max(0, Math.min(100, Math.round((te.energy / (te.max_energy || 100)) * 100)));
    return (
      '<div class="ns-topbar">' +
        '<div class="ns-top-left"><i class="ph ph-crown ns-gold" style="font-size:18px"></i><span class="ns-mono">第' + te.year + '年' + te.month + '月' + te.day + '日 ' + te.weekday + '</span><span class="ns-slot-pill" data-open="M04">' + te.slot + '</span></div>' +
        '<div class="ns-top-center"><strong>' + state.player.name + '</strong><span class="ns-mode-badge ' + mode + '" data-action="toggle-mode">' + (mode === 'boss' ? '★ 女老板视角' : '♛ 金主视角') + '</span></div>' +
        '<div class="ns-top-right"><span class="ns-mono ns-gold-light"><i class="ph ph-coins"></i> ' + fmtMoney(ec.liquid_cash) + '</span><div class="ns-energy-wrap"><i class="ph ph-lightning ns-amber"></i><div class="ns-energy-bar"><div class="ns-energy-fill" style="width:' + pct + '%"></div></div><span class="ns-mono">' + te.energy + '/100</span></div><span class="ns-mono"><i class="ph ph-star ns-gold"></i> ' + ec.reputation + '</span><button class="ns-btn ghost" style="padding:3px 8px;font-size:11px" data-open="M_API" title="副API与安全设置"><i class="ph ph-gear"></i> v5.1.0</button></div>' +
      '</div>'
    );
  }

  function renderEdgeNavs() {
    var lHtml = (D.NAV_LEFT || []).map(function (n) {
      return '<button class="ns-nav-btn' + (activeModal === n.id ? ' active' : '') + '" data-open="' + n.id + '"><i class="ph ' + n.icon + '"></i><span>' + n.label + '</span></button>';
    }).join('');
    var rHtml = (D.NAV_RIGHT || []).map(function (n) {
      return '<button class="ns-nav-btn' + (activeModal === n.id ? ' active' : '') + '" data-open="' + n.id + '"><span>' + n.label + '</span><i class="ph ' + n.icon + '"></i></button>';
    }).join('');
    return '<div class="ns-edge-nav left">' + lHtml + '</div><div class="ns-edge-nav right">' + rHtml + '</div>';
  }

  function renderGroupQuickBar(modId) {
    var all = (D.NAV_LEFT || []).concat(D.NAV_RIGHT || []);
    var grp = all.find(function (g) {
      return g.id === modId || (g.subs && g.subs.some(function (s) { return s[0] === modId; }));
    });
    if (!grp || !grp.subs || grp.subs.length <= 1) return '';
    return '<div style="display:flex;gap:6px;flex-wrap:wrap;padding:8px 22px;background:rgba(201,168,76,0.06);border-bottom:1px solid var(--border-hair)">' + grp.subs.map(function (s) {
      return '<button class="ns-btn ' + (s[0] === modId ? 'primary' : 'ghost') + '" data-open="' + s[0] + '">' + s[1] + ' (' + s[0] + ')</button>';
    }).join('') + '</div>';
  }

  function renderModalBody() {
    var body = document.getElementById('ns-modal-body');
    var qbar = document.getElementById('ns-group-bar');
    if (qbar && activeModal) qbar.innerHTML = renderGroupQuickBar(activeModal);
    if (body && activeModal) body.innerHTML = renderModule(activeModal);
  }

  function openModal(modId) {
    activeModal = modId;
    activeSubTab = 0;
    var all = (D.NAV_LEFT || []).concat(D.NAV_RIGHT || []);
    var meta = all.find(function (x) { return x.id === modId; }) || { label: modId, roman: 'Ⅴ' };
    document.getElementById('ns-modal-title').textContent = meta.label + '（' + modId + '）';
    document.getElementById('ns-roman-deco').textContent = meta.roman || 'Ⅴ';
    document.getElementById('ns-modal-backdrop').classList.add('open');
    renderModalBody();
    renderHudShell();
  }

  function renderFabCount() {
    var el = document.getElementById('ns-fab-count');
    if (el) el.textContent = String(todoQueue.length);
  }

  function renderTodoDrawer() {
    var list = document.getElementById('ns-todo-list');
    if (!list) return;
    if (!todoQueue.length) {
      list.innerHTML = '<div style="padding:16px;font-size:12px;color:var(--text-muted);text-align:center">暂无待办指令，点击页面交互按钮即可加入队列。</div>';
      return;
    }
    list.innerHTML = todoQueue.map(function (t, idx) {
      return '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;border-bottom:1px solid var(--border-hair);font-size:12px"><span>' + (idx + 1) + '. ' + t.title + '</span><button class="ns-close-btn" data-deltodo="' + t.id + '"><i class="ph ph-x"></i></button></div>';
    }).join('');
  }

  function renderHudShell() {
    var hud = document.getElementById('nanse-v5-hud');
    if (!hud) return;
    hud.querySelector('#ns-topbar-slot').innerHTML = renderTopbar();
    hud.querySelector('#ns-nav-slot').innerHTML = renderEdgeNavs();
  }

  function mount() {
    pullStateFromHost();
    var root = document.getElementById('nanse-v5-hud');
    if (!root) {
      root = document.createElement('div');
      root.id = 'nanse-v5-hud';
      root.innerHTML = (
        '<div id="ns-topbar-slot"></div>' +
        '<div id="ns-nav-slot"></div>' +
        '<div id="ns-modal-backdrop" class="ns-modal-backdrop">' +
          '<div class="ns-modal">' +
            '<div id="ns-roman-deco" class="ns-roman-deco">Ⅴ</div>' +
            '<div class="ns-modal-header"><div class="ns-modal-title"><h2 id="ns-modal-title">面板</h2><span class="ns-modal-sub">NANSE V5 FULL TERMINAL</span></div><button class="ns-close-btn" id="ns-modal-close"><i class="ph ph-x"></i></button></div>' +
            '<div id="ns-group-bar"></div>' +
            '<div id="ns-modal-body" class="ns-modal-body"></div>' +
          '</div>' +
        '</div>' +
        '<div id="ns-todo-drawer" class="ns-todo-drawer"><div class="ns-modal-header"><strong>待办指令队列</strong><button class="ns-btn primary" id="ns-commit-btn">确认发布</button></div><div id="ns-todo-list" style="overflow-y:auto;flex:1"></div></div>' +
        '<div class="ns-fab-zone"><button class="ns-fab" id="ns-refresh-fab" title="刷新"><i class="ph ph-arrow-clockwise"></i></button><button class="ns-fab" id="ns-todo-fab" title="待办圈"><i class="ph ph-list-checks"></i><span id="ns-fab-count" class="ns-fab-count">0</span></button></div>'
      );
      document.body.appendChild(root);

      root.addEventListener('input', function (ev) {
        if (ev.target && ev.target.dataset && ev.target.dataset.splitSlider) {
          splitStaffPct = Number(ev.target.value);
          splitStorePct = 100 - splitPlatformPct - splitStaffPct;
          renderModalBody();
        }
      });

      root.addEventListener('click', function (ev) {
        if (ev.target.closest('#ns-modal-close') || ev.target.id === 'ns-modal-backdrop') {
          activeModal = null; document.getElementById('ns-modal-backdrop').classList.remove('open'); renderHudShell(); return;
        }
        if (ev.target.closest('#ns-todo-fab')) { document.getElementById('ns-todo-drawer').classList.toggle('open'); renderTodoDrawer(); return; }
        if (ev.target.closest('#ns-refresh-fab')) { pullStateFromHost(); renderHudShell(); renderModalBody(); showToast('已同步最新 MVU ZOD 数据'); return; }
        if (ev.target.closest('#ns-commit-btn')) { commitTodoBatch(); return; }

        var btn = ev.target.closest('[data-open],[data-subtab],[data-apimode],[data-apisave],[data-apitest],[data-apiclear],[data-district],[data-audit],[data-scout],[data-l3],[data-enter-open],[data-openshop],[data-openemp],[data-fcat],[data-acat],[data-malltab],[data-buy],[data-gift],[data-todo],[data-deltodo],[data-action]');
        if (!btn) return;
        if (btn.dataset.apimode) {
          var c1 = loadApiCfg(); c1.mode = btn.dataset.apimode; saveApiCfg(c1); renderModalBody(); return;
        }
        if (btn.dataset.apisave) {
          var urlVal = (document.getElementById('ns-api-url') || {}).value || '';
          if (!isSafeApiUrl(urlVal)) { showToast('安全拦截：仅允许 https:// 或 localhost 地址'); return; }
          var c2 = loadApiCfg();
          var keyInput = (document.getElementById('ns-api-key') || {}).value || '';
          c2.mode = 'byok';
          c2.endpoint = urlVal.trim();
          c2.model = ((document.getElementById('ns-api-model') || {}).value || 'gpt-4o-mini').trim();
          if (keyInput.trim()) c2.apiKey = keyInput.trim();
          c2.persist = Boolean((document.getElementById('ns-api-persist') || {}).checked);
          saveApiCfg(c2);
          renderModalBody();
          showToast('副 API 已安全保存（脱敏存储，绝不进入 stat_data）');
          return;
        }
        if (btn.dataset.apiclear) {
          clearApiCfg(); renderModalBody(); showToast('已彻底销毁本地存储的 API 密钥'); return;
        }
        if (btn.dataset.apitest) {
          var c3 = loadApiCfg();
          if (!isSafeApiUrl(c3.endpoint) || !c3.apiKey) { showToast('请先保存合法的 HTTPS 地址与密钥'); return; }
          showToast('正在发起安全探活测试...');
          fetch(c3.endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + c3.apiKey },
            body: JSON.stringify({ model: c3.model || 'gpt-4o-mini', messages: [{ role: 'user', content: 'ping' }], max_tokens: 5 })
          }).then(function (r) {
            showToast(r.ok ? '副 API 连通性测试通过（HTTP ' + r.status + '）' : '副 API 返回状态：HTTP ' + r.status);
          }).catch(function () {
            showToast('连接失败，请检查地址、CORS 或网络');
          });
          return;
        }
        if (btn.dataset.open) { openModal(btn.dataset.open); return; }
        if (btn.dataset.subtab !== undefined) { activeSubTab = Number(btn.dataset.subtab); renderModalBody(); return; }
        if (btn.dataset.district) { selectedDistrictId = btn.dataset.district; lastAudit = null; renderModalBody(); return; }
        if (btn.dataset.audit) { runPreOpenAudit(selectedDistrictId, btn.dataset.audit, btn.dataset.pname || btn.dataset.audit); return; }
        if (btn.dataset.scout) {
          if (state.map_state.scouted_points.indexOf(btn.dataset.scout) === -1) state.map_state.scouted_points.push(btn.dataset.scout);
          addTodo('暗访铺位 ' + btn.dataset.scout + '（摸清竞品底细，-15精力）', 'scout'); renderModalBody(); return;
        }
        if (btn.dataset.l3) { addTodo('潜入 L3 特色场景【' + btn.dataset.l3 + '】展开双栖互动', 'l3'); return; }
        if (btn.dataset.enterOpen) { addTodo('在通过审核的铺位 ' + btn.dataset.enterOpen + ' 启动五步开店筹备', 'open'); return; }
        if (btn.dataset.openshop !== undefined) { selectedShopIdx = Number(btn.dataset.openshop); openModal('M07'); return; }
        if (btn.dataset.openemp !== undefined) { selectedEmpIdx = Number(btn.dataset.openemp); openModal('M12'); return; }
        if (btn.dataset.fcat) { formatCatFilter = btn.dataset.fcat; renderModalBody(); return; }
        if (btn.dataset.acat) { achCatFilter = btn.dataset.acat; renderModalBody(); return; }
        if (btn.dataset.malltab) { activeMallTab = btn.dataset.malltab; renderModalBody(); return; }
        if (btn.dataset.buy) { addTodo('商城购买自用：【' + btn.dataset.buy + '】', 'buy'); return; }
        if (btn.dataset.gift) { addTodo('商城购买【' + btn.dataset.gift + '】并赠予男模', 'gift'); return; }
        if (btn.dataset.todo) { addTodo(btn.dataset.todo, 'custom'); return; }
        if (btn.dataset.deltodo) { todoQueue = todoQueue.filter(function (x) { return x.id !== btn.dataset.deltodo; }); renderFabCount(); renderTodoDrawer(); return; }
        if (btn.dataset.action === 'toggle-mode') {
          state.meta.active_mode = state.meta.active_mode === 'boss' ? 'patron' : 'boss';
          renderHudShell();
          showToast('已切换至：' + (state.meta.active_mode === 'boss' ? '女老板商业视角' : '金主私密包养视角'));
        }
      });
    }
    renderHudShell();
    renderFabCount();
  }

  global.NANSE_UI = { mount: mount, openModal: openModal, addTodo: addTodo, getState: function () { return state; } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})(typeof window !== 'undefined' ? window : globalThis);
