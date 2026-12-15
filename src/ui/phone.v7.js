/* 《女帝·男色经济模拟器》V7.0.0 — 女帝专属小手机模拟器 (微博 / 小红书 / 微信语音视频红包表情包转账 / 外联API) */

const PHONE_STICKERS = [
  { id: 'stk_kiss', label: '晚安吻', emoji: '💋', text: '今晚等我回来' },
  { id: 'stk_jealous', label: '醋坛翻了', emoji: '🍋', text: '哼，又去哄哪个小妖精了？' },
  { id: 'stk_card', label: '黑卡给你', emoji: '💳', text: '拿去刷，别委屈自己' },
  { id: 'stk_hug', label: '求抱抱', emoji: '🫂', text: '想你了，抱一下好不好' },
  { id: 'stk_kneel', label: '乖巧听话', emoji: '👑', text: '一切全听女帝大人吩咐' },
  { id: 'stk_rose', label: '玫瑰示爱', emoji: '🌹', text: '今日份心动只属于你' },
  { id: 'stk_tea', label: '吃瓜看戏', emoji: '🍵', text: '临川热搜又炸了？' },
  { id: 'stk_wine', label: '深夜微醺', emoji: '🥂', text: '老地方，开一瓶香槟等你' },
];

class NansePhoneApp {
  constructor(ui) {
    this.ui = ui;
    this.isOpen = false;
    this.app = 'home'; // home | wechat | chat | weibo | xhs | xhs_detail | videocall | wallet | api
    this.activeChatId = null;
    this.activeXhsId = null;
    this.showStickers = false;
    this.showPayBox = null; // null | 'redpacket' | 'transfer'
    this.callTimer = 0;
    this.callInterval = null;
    this.isGenerating = false;
    this.apiConfig = this.loadApiConfig();
    this.state = this.initPhoneState();
  }

  loadApiConfig() {
    try {
      const raw = localStorage.getItem('nanse_phone_api_cfg');
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { mode: 'auto', baseUrl: 'https://api.openai.com/v1', apiKey: '', model: 'gpt-4o-mini' };
  }

  saveApiConfig(cfg) {
    this.apiConfig = { ...this.apiConfig, ...cfg };
    try { localStorage.setItem('nanse_phone_api_cfg', JSON.stringify(this.apiConfig)); } catch (_) {}
  }

  initPhoneState() {
    return {
      unread: 3,
      chats: {},
      weiboPosts: [
        {
          id: 'wb_1', author: '临川娱乐八卦菌', badge: '娱乐大V', time: '12分钟前', tag: '#临川神秘女帝#',
          text: '刚路过滨江商圈，听说有位神秘女老板直接包下了整层高定沙龙，门口停了三辆黑曜石超跑，旗下头牌男模全员正装列队迎接！',
          likes: 1284, comments: ['这是哪家神仙会所？求指路！', '听说老板娘颜值比明星还绝！'], liked: false,
        },
        {
          id: 'wb_2', author: '星探老K', badge: '时尚博主', time: '48分钟前', tag: '#男色经济风向标#',
          text: '最近临川的高端消费风向彻底变了，从纯拼酒转向【艺术策展+高定管家+情绪陪伴】，谁先拿到顶级资源谁就是赢家。',
          likes: 562, comments: ['确实，姐妹们现在只认审美和氛围感'], liked: false,
        },
      ],
      xhsNotes: [
        {
          id: 'xhs_1', title: '临川隐藏神店！黑金私密沙龙初体验✨', author: '芝士奶盖富婆', likes: 892, liked: false, saved: false,
          coverKey: 'fmt_09_t3',
          body: '姐妹们听劝！这家店从进门香氛到男模谈吐都吊打传统会所，点了一位清冷禁欲系的头牌陪聊两小时，情绪价值直接拉满～',
          comments: ['求店名！周末带闺蜜冲', '颜值真的绝，服务细节满分'],
        },
        {
          id: 'xhs_2', title: '男模私下反差感测评：温柔学弟 vs 腹黑总裁', author: '临川选美委员会', likes: 1540, liked: false, saved: false,
          coverKey: 'fmt_01_t2',
          body: '实测下来，平时越冷淡的越容易吃醋！昨天不过多夸了一句隔壁店的新人，某人直接发微信转账过来让我别去别人家哈哈哈哈。',
          comments: ['哈哈哈哈太会了吧！', '羡慕哭了，这是什么神仙待遇'],
        },
      ],
      walletLog: [
        { id: 'wl_1', title: '微信红包 · 每日彩头', amount: 888, time: '今日 09:30' },
      ],
    };
  }

  getContacts() {
    const emps = this.ui.stat?.员工 || [];
    const list = emps.slice(0, 12).map(e => ({
      id: e.身份与立绘.id,
      name: e.身份与立绘.姓名,
      role: `${e.身份与立绘.职级}级 · ${e.包养与六维情感?.包养视角 || '旗下男模'}`,
      avatar: this.ui.getAsset(e.身份与立绘.立绘ID, `emp:${e.身份与立绘.id}`),
      emp: e,
    }));
    list.unshift({
      id: 'group_harem',
      name: '临川女帝私密后宫群',
      role: `群聊 (${Math.max(3, emps.length)}人)`,
      avatar: this.ui.getAsset(this.ui.stat?.玩家角色?.基本信息?.立绘ID, 'player:avatar'),
      isGroup: true,
    });
    return list;
  }

  ensureChatHistory(contactId) {
    if (!this.state.chats[contactId]) {
      const c = this.getContacts().find(x => x.id === contactId);
      const name = c ? c.name : '对方';
      this.state.chats[contactId] = c?.isGroup
        ? [
            { id: 'm1', from: 'other', senderName: '群助理', type: 'text', text: '各位请注意，女帝大人已上线。', time: '09:00' },
            { id: 'm2', from: 'other', senderName: '头牌男模', type: 'redpacket', amount: 520, note: '给姐姐请安的早安红包~', claimed: false, time: '09:05' },
          ]
        : [
            { id: 'm1', from: 'other', senderName: name, type: 'text', text: `姐姐，今天忙完了吗？我刚结束工作，一直在等你消息。`, time: '10:12' },
            { id: 'm2', from: 'other', senderName: name, type: 'voice', sec: 8, text: '其实……我刚刚有点想你了，晚上有空来见我吗？', time: '10:13' },
          ];
    }
    return this.state.chats[contactId];
  }

  open(appName = 'home') {
    this.isOpen = true;
    this.app = appName;
    this.state.unread = 0;
    this.ui.render();
  }

  close() {
    this.stopCallTimer();
    this.isOpen = false;
    this.ui.render();
  }

  startCallTimer() {
    this.stopCallTimer();
    this.callTimer = 0;
    this.callInterval = setInterval(() => {
      this.callTimer += 1;
      const el = this.ui.root?.querySelector('#ns-call-timer');
      if (el) {
        const m = String(Math.floor(this.callTimer / 60)).padStart(2, '0');
        const s = String(this.callTimer % 60).padStart(2, '0');
        el.textContent = `${m}:${s}`;
      }
    }, 1000);
  }

  stopCallTimer() {
    if (this.callInterval) {
      clearInterval(this.callInterval);
      this.callInterval = null;
    }
  }

  speakText(text) {
    try {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'zh-CN';
        u.rate = 0.96;
        window.speechSynthesis.speak(u);
      }
    } catch (_) {}
  }

  async callExternalApi(systemPrompt, userPrompt) {
    const cfg = this.apiConfig;
    // 1) SillyTavern host generateQuiet / TavernHelper
    if (cfg.mode === 'auto' || cfg.mode === 'st') {
      try {
        const hw = typeof window !== 'undefined' ? (window.parent || window) : null;
        if (hw && typeof hw.TavernHelper?.generate === 'function') {
          const res = await hw.TavernHelper.generate({ user_input: `${systemPrompt}\n${userPrompt}`, should_stream: false });
          if (res && typeof res === 'string') return res.trim();
        }
        if (hw && typeof hw.generateQuietPrompt === 'function') {
          const res = await hw.generateQuietPrompt(`${systemPrompt}\n${userPrompt}`, false, false);
          if (res && typeof res === 'string') return res.trim();
        }
      } catch (_) {}
    }

    // 2) Custom OpenAI-compatible external API
    if ((cfg.mode === 'custom' || cfg.mode === 'auto') && cfg.apiKey && cfg.baseUrl) {
      try {
        const url = cfg.baseUrl.replace(/\/+$/, '') + '/chat/completions';
        const resp = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${cfg.apiKey}`,
          },
          body: JSON.stringify({
            model: cfg.model || 'gpt-4o-mini',
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: userPrompt },
            ],
            temperature: 0.85,
            max_tokens: 220,
          }),
        });
        if (resp.ok) {
          const data = await resp.json();
          const txt = data?.choices?.[0]?.message?.content;
          if (txt) return txt.trim();
        }
      } catch (_) {}
    }
    return null;
  }

  async sendChatMessage(text, type = 'text', extra = {}) {
    const cid = this.activeChatId;
    if (!cid) return;
    const hist = this.ensureChatHistory(cid);
    const now = new Date();
    const tStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    hist.push({ id: 'm_' + Date.now(), from: 'me', type, text, time: tStr, ...extra });
    this.showStickers = false;
    this.showPayBox = null;
    this.isGenerating = true;
    this.ui.render();

    const contact = this.getContacts().find(c => c.id === cid);
    const emp = contact?.emp;
    const sys = `你是《女帝·男色经济模拟器》中的角色「${contact?.name || '男模'}」（${contact?.role || '私宠'}）。请用微信聊天的口吻简短回复女帝玩家（1-2句话，自然撩人或带点小情绪，不要长篇大论）。`;
    const usr = type === 'redpacket' ? `玩家给你发了一个 ¥${extra.amount} 的红包，附言：${extra.note}`
      : type === 'transfer' ? `玩家给你微信转账 ¥${extra.amount}，附言：${extra.note}`
      : type === 'sticker' ? `玩家给你发了一个表情包：${extra.label}（${text}）`
      : `玩家发来消息：${text}`;

    let reply = await this.callExternalApi(sys, usr);
    if (!reply) {
      if (type === 'redpacket' || type === 'transfer') {
        reply = `谢谢姐姐的${type === 'redpacket' ? '红包' : '转账'}！我就知道姐姐最疼我，今晚我好好表现～`;
      } else if (type === 'sticker') {
        reply = `收到你的「${extra.label}」啦，嘴角都压不住了。`;
      } else if (emp && (emp.包养与六维情感?.醋意 || 0) >= 60) {
        reply = `姐姐现在才回我？刚才是不是又去别的店看新来的男模了……我不管，今晚你得补偿我。`;
      } else {
        const pool = [
          '刚洗完澡看到姐姐消息，心跳一下子就快了。',
          '随时听候女帝大人差遣，现在需要我去陪你吗？',
          '今天店里营业额创新高，全靠姐姐提拔～',
        ];
        reply = pool[Math.floor(Math.random() * pool.length)];
      }
    }

    hist.push({
      id: 'm_' + (Date.now() + 1),
      from: 'other',
      senderName: contact?.isGroup ? '头牌男模' : contact?.name,
      type: Math.random() < 0.25 ? 'voice' : 'text',
      sec: 6,
      text: reply,
      time: tStr,
    });
    this.isGenerating = false;
    this.ui.render();
  }

  render() {
    if (!this.isOpen) return '';
    const t = this.ui.stat?.世界状态?.时间 || {};
    const curResId = this.ui.stat?.玩家角色?.资产?.当前住所ID || 'res_d01_t1';
    const wallUrl = this.ui.getAsset(curResId, curResId);
    const contacts = this.getContacts();

    return `
      <div class="ns-phone-backdrop" data-act="phone-noop">
        <div class="ns-phone-device">
          <div class="ns-phone-notch">
            <span>${t.昼夜 === '夜景' ? '21:18' : '14:30'}</span>
            <div class="ns-phone-island">女帝专线 · 5G</div>
            <span>🔋 96%</span>
          </div>
          <div class="ns-phone-screen">
            ${this.renderScreen(wallUrl, contacts)}
          </div>
          <div class="ns-phone-dock">
            <button data-act="phone-nav" data-app="home">⌂ 桌面</button>
            <button data-act="phone-nav" data-app="wechat">💬 微信</button>
            <button data-act="phone-nav" data-app="weibo">🔥 微博</button>
            <button data-act="phone-nav" data-app="xhs">📕 小红书</button>
            <button data-act="close-phone">✕ 收起</button>
          </div>
        </div>
      </div>
    `;
  }

  renderScreen(wallUrl, contacts) {
    const p = this.ui.stat?.玩家角色 || {};
    const cash = p.资产?.现金 ?? 0;

    if (this.app === 'home') {
      const apps = [
        { id: 'wechat', name: '微信', icon: '💬', bg: '#10b981', badge: this.state.unread },
        { id: 'weibo', name: '微博', icon: '🔥', bg: '#ef4444', badge: 0 },
        { id: 'xhs', name: '小红书', icon: '📕', bg: '#f43f5e', badge: 0 },
        { id: 'videocall', name: '视频通话', icon: '📹', bg: '#3b82f6', badge: 0 },
        { id: 'wallet', name: '黑金钱包', icon: '💳', bg: '#d97706', badge: 0 },
        { id: 'api', name: '外联API', icon: '⚡', bg: '#6366f1', badge: 0 },
      ];
      return `
        <div class="ns-phone-home-wall" style="background-image:linear-gradient(180deg, rgba(10,11,16,0.45), rgba(10,11,16,0.85)), url('${wallUrl}');">
          <div>
            <div class="ns-phone-clock-box">
              <div class="ns-phone-clock-time">${this.ui.stat?.世界状态?.时间?.昼夜 === '夜景' ? '21:18' : '14:30'}</div>
              <div style="font-size:11.5px;color:#e8dfd0;margin-top:2px;">${this.ui.stat?.世界状态?.时间?.日期 || '2026-08-18'} · ${p.声望?.身份等级 || 'Lv.1'}</div>
            </div>
            <div class="ns-phone-app-grid">
              ${apps.map(a => `
                <button class="ns-phone-app-icon" data-act="phone-nav" data-app="${a.id}">
                  ${a.badge > 0 ? `<span class="ns-phone-badge">${a.badge}</span>` : ''}
                  <div class="ns-phone-app-tile" style="background:${a.bg};">${a.icon}</div>
                  <span style="font-size:11px;">${a.name}</span>
                </button>
              `).join('')}
            </div>
          </div>
          <div style="background:rgba(16,18,26,0.78);border:1px solid rgba(201,168,76,0.3);border-radius:14px;padding:10px 12px;font-size:11.5px;">
            <div style="color:#f6dc8d;font-weight:700;margin-bottom:3px;">📱 外联引擎状态：${this.apiConfig.apiKey ? '自定义API已就绪' : '酒馆主端/智能兜底'}</div>
            <div style="color:#b7ad9a;">可实时刷微博热搜、小红书种草笔记、发红包/转账/语音/视频通话。</div>
          </div>
        </div>
      `;
    }

    if (this.app === 'wechat') {
      return `
        <div class="ns-phone-header">
          <span class="ns-phone-header-title">微信 (${contacts.length})</span>
          <button class="ns-btn sm" data-act="phone-nav" data-app="home">返回</button>
        </div>
        <div class="ns-phone-body">
          ${contacts.map(c => `
            <div data-act="phone-open-chat" data-id="${c.id}" style="display:flex;align-items:center;gap:10px;padding:9px 8px;border-bottom:1px solid rgba(255,255,255,0.06);cursor:pointer;">
              <img src="${c.avatar}" class="ns-chat-avatar" style="width:42px;height:42px;">
              <div style="flex:1;min-width:0;">
                <div style="font-weight:700;font-size:13px;color:#f6dc8d;">${c.name}</div>
                <div style="font-size:11px;color:#9ca3af;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${c.role}</div>
              </div>
              <span style="font-size:11px;color:#c9a84c;">聊天 ›</span>
            </div>
          `).join('')}
        </div>
      `;
    }

    if (this.app === 'chat') {
      const cid = this.activeChatId || contacts[0]?.id;
      const contact = contacts.find(c => c.id === cid) || contacts[0];
      const msgs = this.ensureChatHistory(contact.id);
      return `
        <div class="ns-phone-header">
          <button class="ns-btn sm" data-act="phone-nav" data-app="wechat">‹</button>
          <span class="ns-phone-header-title">${contact.name}</span>
          <button class="ns-btn sm primary" data-act="phone-start-video" data-id="${contact.id}">📹 视频</button>
        </div>
        <div class="ns-phone-body" id="ns-phone-chat-scroll">
          ${msgs.map(m => {
            const isMe = m.from === 'me';
            const av = isMe ? this.ui.getAsset(p.基本信息?.立绘ID, 'player:avatar') : contact.avatar;
            let content = '';
            if (m.type === 'voice') {
              content = `<button class="ns-voice-pill" data-act="phone-play-voice" data-text="${encodeURIComponent(m.text)}">🔊 ${m.sec || 6}″ · 点击播放语音</button><div style="font-size:11px;color:#9ca3af;margin-top:4px;">[转文字] ${m.text}</div>`;
            } else if (m.type === 'redpacket') {
              content = `
                <div class="ns-redpacket-card" data-act="phone-claim-money" data-mid="${m.id}" data-kind="redpacket">
                  <div class="ns-redpacket-top">
                    <span style="font-size:22px;">🧧</span>
                    <div>
                      <div style="font-weight:700;font-size:12.5px;">${m.note || '恭喜发财，大吉大利'}</div>
                      <div style="font-size:10.5px;opacity:0.9;">${m.claimed ? `已领取 ¥${m.amount}` : (isMe ? `已发出 ¥${m.amount}` : '点击领取红包')}</div>
                    </div>
                  </div>
                  <div class="ns-redpacket-foot">微信红包</div>
                </div>
              `;
            } else if (m.type === 'transfer') {
              content = `
                <div class="ns-transfer-card" data-act="phone-claim-money" data-mid="${m.id}" data-kind="transfer">
                  <div class="ns-transfer-top">
                    <div style="font-weight:700;font-size:14px;">¥${Number(m.amount || 0).toLocaleString()}</div>
                    <div style="font-size:11px;opacity:0.9;">${m.note || '专属心意转账'} · ${m.claimed ? '已收款' : (isMe ? '待对方收款' : '点击确认收款')}</div>
                  </div>
                  <div class="ns-transfer-foot">微信转账</div>
                </div>
              `;
            } else if (m.type === 'sticker') {
              content = `<div style="background:#1c1f2c;border:1px solid rgba(201,168,76,0.35);border-radius:12px;padding:8px 12px;text-align:center;"><div style="font-size:28px;">${m.emoji || '👑'}</div><div style="font-size:11px;color:#f6dc8d;margin-top:2px;">${m.text}</div></div>`;
            } else {
              content = `<div class="ns-chat-bubble">${m.text}</div>`;
            }
            return `
              <div class="ns-chat-msg ${isMe ? 'me' : ''}">
                <img src="${av}" class="ns-chat-avatar">
                <div>${content}</div>
              </div>
            `;
          }).join('')}
          ${this.isGenerating ? `<div style="font-size:11px;color:#c9a84c;padding:4px;">对方正在输入中…</div>` : ''}
        </div>
        ${this.showStickers ? `
          <div style="background:#181a24;border-top:1px solid rgba(201,168,76,0.2);padding:8px;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;">
            ${PHONE_STICKERS.map(s => `<button class="ns-btn sm" data-act="phone-send-sticker" data-id="${s.id}" style="flex-direction:column;padding:6px 4px;"><span>${s.emoji}</span><span style="font-size:10px;">${s.label}</span></button>`).join('')}
          </div>
        ` : ''}
        ${this.showPayBox ? `
          <div style="background:#181a24;border-top:1px solid rgba(201,168,76,0.3);padding:8px 10px;display:flex;gap:6px;align-items:center;">
            <input id="ns-pay-amt" type="number" value="${this.showPayBox === 'redpacket' ? 520 : 5200}" style="width:90px;background:#0d0e13;border:1px solid #c9a84c;color:#fff;padding:5px;border-radius:6px;font-size:12px;">
            <input id="ns-pay-note" type="text" placeholder="附言..." value="${this.showPayBox === 'redpacket' ? '拿去买糖吃' : '专属零花钱'}" style="flex:1;background:#0d0e13;border:1px solid #444;color:#fff;padding:5px;border-radius:6px;font-size:12px;">
            <button class="ns-btn sm primary" data-act="phone-confirm-pay">${this.showPayBox === 'redpacket' ? '发红包' : '转账'}</button>
          </div>
        ` : ''}
        <div class="ns-chat-composer">
          <div style="display:flex;gap:4px;margin-bottom:6px;flex-wrap:wrap;">
            <button class="ns-btn sm" data-act="phone-send-voice">🎤 语音</button>
            <button class="ns-btn sm" data-act="phone-toggle-stickers">😊 表情包</button>
            <button class="ns-btn sm" data-act="phone-toggle-pay" data-kind="redpacket">🧧 红包</button>
            <button class="ns-btn sm" data-act="phone-toggle-pay" data-kind="transfer">💸 转账</button>
          </div>
          <div style="display:flex;gap:6px;">
            <input id="ns-phone-chat-input" type="text" placeholder="发消息给 ${contact.name}…" style="flex:1;background:#0d0e13;border:1px solid rgba(201,168,76,0.3);color:#fff;padding:6px 10px;border-radius:8px;font-size:12.5px;">
            <button class="ns-btn sm primary" data-act="phone-send-text">发送</button>
          </div>
        </div>
      `;
    }

    if (this.app === 'videocall') {
      const contact = contacts.find(c => c.id === (this.activeChatId || contacts[1]?.id || contacts[0]?.id)) || contacts[0];
      return `
        <div class="ns-video-call-stage">
          <div>
            <div style="font-size:12px;color:#10b981;">● 高清视频加密通话中</div>
            <div style="font-size:18px;font-weight:700;color:#f6dc8d;margin-top:4px;">${contact.name}</div>
            <div id="ns-call-timer" style="font-size:12px;color:#9ca3af;margin-top:2px;">00:00</div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:center;gap:12px;">
            <img src="${contact.avatar}" style="width:180px;height:180px;border-radius:20px;object-fit:cover;border:2px solid #c9a84c;box-shadow:0 0 28px rgba(201,168,76,0.35);">
            <div style="background:rgba(20,22,31,0.85);border:1px solid rgba(201,168,76,0.3);border-radius:10px;padding:8px 12px;font-size:12px;color:#f3efe6;max-width:90%;">
              “姐姐今天穿得真好看，镜头拉近一点让我多看看你嘛……”
            </div>
          </div>
          <div style="display:flex;justify-content:center;gap:16px;">
            <button class="ns-btn" data-act="phone-play-voice" data-text="${encodeURIComponent('姐姐，我好想你呀，什么时候回来陪我？')}">🔊 听声音</button>
            <button class="ns-btn danger" data-act="phone-end-video" style="border-radius:20px;padding:8px 20px;">📵 挂断</button>
          </div>
        </div>
      `;
    }

    if (this.app === 'weibo') {
      return `
        <div class="ns-phone-header">
          <span class="ns-phone-header-title">🔥 微博 · 临川吃瓜热搜</span>
          <button class="ns-btn sm primary" data-act="phone-ai-weibo">${this.isGenerating ? '刷新中…' : '✨ AI刷热搜'}</button>
        </div>
        <div class="ns-phone-body">
          <div style="display:flex;gap:6px;margin-bottom:10px;">
            <input id="ns-wb-input" type="text" placeholder="以女帝账号发一条微博…" style="flex:1;background:#181a24;border:1px solid rgba(201,168,76,0.3);color:#fff;padding:6px 8px;border-radius:8px;font-size:12px;">
            <button class="ns-btn sm primary" data-act="phone-post-wb">发布</button>
          </div>
          ${this.state.weiboPosts.map(w => `
            <div class="ns-wb-post">
              <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:4px;">
                <strong style="color:#f6dc8d;">${w.author} <span class="ns-tag gold">${w.badge}</span></strong>
                <span style="color:#9ca3af;">${w.time}</span>
              </div>
              <div style="font-size:12px;color:#e8dfd0;line-height:1.5;margin-bottom:6px;"><span style="color:#60a5fa;">${w.tag}</span> ${w.text}</div>
              <div style="display:flex;gap:12px;font-size:11px;color:#9ca3af;">
                <button class="ns-btn sm" data-act="phone-like-wb" data-id="${w.id}">${w.liked ? '❤️' : '🤍'} ${w.likes}</button>
                <span>💬 ${w.comments.length} 条热评</span>
              </div>
              ${w.comments.length ? `<div style="margin-top:6px;padding-top:6px;border-top:1px solid rgba(255,255,255,0.06);font-size:11px;color:#b7ad9a;">${w.comments.map(cm => `<div>• ${cm}</div>`).join('')}</div>` : ''}
            </div>
          `).join('')}
        </div>
      `;
    }

    if (this.app === 'xhs') {
      return `
        <div class="ns-phone-header">
          <span class="ns-phone-header-title">📕 小红书 · 男色探店</span>
          <button class="ns-btn sm primary" data-act="phone-ai-xhs">${this.isGenerating ? '生成中…' : '✨ AI刷笔记'}</button>
        </div>
        <div class="ns-phone-body">
          <div class="ns-xhs-grid">
            ${this.state.xhsNotes.map(n => `
              <div class="ns-xhs-card" data-act="phone-open-xhs" data-id="${n.id}">
                <img src="${this.ui.getAsset(n.coverKey, n.coverKey)}" style="width:100%;height:96px;object-fit:cover;">
                <div style="padding:8px;">
                  <div style="font-size:11.5px;font-weight:700;color:#f3efe6;line-height:1.35;margin-bottom:4px;">${n.title}</div>
                  <div style="display:flex;justify-content:space-between;font-size:10px;color:#9ca3af;">
                    <span>${n.author}</span>
                    <span>${n.liked ? '❤️' : '🤍'} ${n.likes}</span>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    if (this.app === 'xhs_detail') {
      const note = this.state.xhsNotes.find(n => n.id === this.activeXhsId) || this.state.xhsNotes[0];
      return `
        <div class="ns-phone-header">
          <button class="ns-btn sm" data-act="phone-nav" data-app="xhs">‹ 返回</button>
          <span class="ns-phone-header-title">${note.author}</span>
          <button class="ns-btn sm" data-act="phone-like-xhs" data-id="${note.id}">${note.liked ? '❤️ 已赞' : '🤍 点赞'}</button>
        </div>
        <div class="ns-phone-body">
          <img src="${this.ui.getAsset(note.coverKey, note.coverKey)}" style="width:100%;height:160px;object-fit:cover;border-radius:10px;margin-bottom:8px;">
          <div style="font-weight:700;font-size:14px;color:#f6dc8d;margin-bottom:6px;">${note.title}</div>
          <div style="font-size:12.5px;color:#e8dfd0;line-height:1.55;margin-bottom:10px;">${note.body}</div>
          <div style="border-top:1px solid rgba(255,255,255,0.08);padding-top:8px;font-size:11.5px;color:#b7ad9a;">
            <strong style="color:#f6dc8d;">评论区 (${note.comments.length})</strong>
            ${note.comments.map(c => `<div style="margin-top:4px;">• ${c}</div>`).join('')}
          </div>
        </div>
      `;
    }

    if (this.app === 'wallet') {
      return `
        <div class="ns-phone-header">
          <span class="ns-phone-header-title">💳 黑金钱包</span>
          <button class="ns-btn sm" data-act="phone-nav" data-app="home">返回</button>
        </div>
        <div class="ns-phone-body">
          <div style="background:linear-gradient(135deg,#262116,#12100b);border:1px solid #c9a84c;border-radius:14px;padding:16px;margin-bottom:12px;">
            <div style="font-size:11.5px;color:#b7ad9a;">女帝私房可用余额（实时同步主账本）</div>
            <div style="font-size:24px;font-weight:700;color:#f6dc8d;margin-top:4px;">¥${Number(cash).toLocaleString()}</div>
          </div>
          <div style="font-size:12px;font-weight:700;color:#f6dc8d;margin-bottom:6px;">近期红包/转账记录</div>
          ${this.state.walletLog.map(w => `
            <div style="display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid rgba(255,255,255,0.06);font-size:12px;">
              <span>${w.title} <small style="color:#9ca3af;">(${w.time})</small></span>
              <strong style="color:${w.amount >= 0 ? '#10b981' : '#f43f5e'};">${w.amount >= 0 ? '+' : ''}¥${w.amount.toLocaleString()}</strong>
            </div>
          `).join('')}
        </div>
      `;
    }

    if (this.app === 'api') {
      return `
        <div class="ns-phone-header">
          <span class="ns-phone-header-title">⚡ 外联 API 引擎设置</span>
          <button class="ns-btn sm" data-act="phone-nav" data-app="home">返回</button>
        </div>
        <div class="ns-phone-body">
          <div style="font-size:11.5px;color:#b7ad9a;margin-bottom:10px;">
            默认自动优先调用 SillyTavern 酒馆主端/副端 API；也可填写 OpenAI 兼容外联接口驱动小手机全部聊天、微博与小红书实时生成。
          </div>
          <label style="font-size:11.5px;color:#f6dc8d;">接口模式</label>
          <select id="ns-api-mode" style="width:100%;background:#181a24;border:1px solid #444;color:#fff;padding:6px;border-radius:6px;margin:4px 0 10px;">
            <option value="auto" ${this.apiConfig.mode === 'auto' ? 'selected' : ''}>自动优先酒馆端 + 外联兜底</option>
            <option value="custom" ${this.apiConfig.mode === 'custom' ? 'selected' : ''}>强制使用自定义外联 API</option>
            <option value="st" ${this.apiConfig.mode === 'st' ? 'selected' : ''}>仅使用酒馆内部 API</option>
          </select>
          <label style="font-size:11.5px;color:#f6dc8d;">API Base URL</label>
          <input id="ns-api-url" type="text" value="${this.apiConfig.baseUrl || ''}" style="width:100%;background:#181a24;border:1px solid #444;color:#fff;padding:6px;border-radius:6px;margin:4px 0 10px;font-size:12px;">
          <label style="font-size:11.5px;color:#f6dc8d;">API Key（仅存本地会话）</label>
          <input id="ns-api-key" type="password" value="${this.apiConfig.apiKey || ''}" placeholder="sk-..." style="width:100%;background:#181a24;border:1px solid #444;color:#fff;padding:6px;border-radius:6px;margin:4px 0 10px;font-size:12px;">
          <label style="font-size:11.5px;color:#f6dc8d;">模型名 (Model)</label>
          <input id="ns-api-model" type="text" value="${this.apiConfig.model || 'gpt-4o-mini'}" style="width:100%;background:#181a24;border:1px solid #444;color:#fff;padding:6px;border-radius:6px;margin:4px 0 12px;font-size:12px;">
          <button class="ns-btn primary" style="width:100%;" data-act="phone-save-api">保存外联 API 配置</button>
        </div>
      `;
    }
    return '';
  }

  async handleAction(act, btn) {
    if (act === 'open-phone') { this.open('home'); return true; }
    if (act === 'close-phone') { this.close(); return true; }
    if (act === 'phone-noop') { return true; }
    if (act === 'phone-nav') {
      this.stopCallTimer();
      this.app = btn.dataset.app || 'home';
      this.showStickers = false;
      this.showPayBox = null;
      this.ui.render();
      return true;
    }
    if (act === 'phone-open-chat') {
      this.activeChatId = btn.dataset.id;
      this.app = 'chat';
      this.ui.render();
      return true;
    }
    if (act === 'phone-start-video') {
      this.activeChatId = btn.dataset.id || this.activeChatId;
      this.app = 'videocall';
      this.ui.render();
      this.startCallTimer();
      return true;
    }
    if (act === 'phone-end-video') {
      this.stopCallTimer();
      this.app = 'chat';
      this.ui.render();
      return true;
    }
    if (act === 'phone-play-voice') {
      const txt = decodeURIComponent(btn.dataset.text || '');
      this.speakText(txt);
      this.ui.showToast('正在播放语音条…');
      return true;
    }
    if (act === 'phone-toggle-stickers') {
      this.showStickers = !this.showStickers;
      this.showPayBox = null;
      this.ui.render();
      return true;
    }
    if (act === 'phone-toggle-pay') {
      const k = btn.dataset.kind;
      this.showPayBox = this.showPayBox === k ? null : k;
      this.showStickers = false;
      this.ui.render();
      return true;
    }
    if (act === 'phone-send-text') {
      const inp = this.ui.root.querySelector('#ns-phone-chat-input');
      const v = inp ? inp.value.trim() : '';
      if (!v) return true;
      await this.sendChatMessage(v, 'text');
      return true;
    }
    if (act === 'phone-send-voice') {
      const inp = this.ui.root.querySelector('#ns-phone-chat-input');
      const v = (inp && inp.value.trim()) || '忙完记得早点回来，我想听你声音。';
      await this.sendChatMessage(v, 'voice', { sec: Math.max(3, Math.min(20, Math.round(v.length / 2))) });
      return true;
    }
    if (act === 'phone-send-sticker') {
      const s = PHONE_STICKERS.find(x => x.id === btn.dataset.id) || PHONE_STICKERS[0];
      await this.sendChatMessage(s.text, 'sticker', { emoji: s.emoji, label: s.label });
      return true;
    }
    if (act === 'phone-confirm-pay') {
      const amt = Math.max(1, Number(this.ui.root.querySelector('#ns-pay-amt')?.value || 520));
      const note = this.ui.root.querySelector('#ns-pay-note')?.value?.trim() || '心意';
      const kind = this.showPayBox || 'redpacket';
      if ((this.ui.stat.玩家角色.资产.现金 || 0) < amt) {
        this.ui.showToast('现金余额不足');
        return true;
      }
      this.ui.stat.玩家角色.资产.现金 -= amt;
      this.state.walletLog.unshift({ id: 'wl_' + Date.now(), title: `${kind === 'redpacket' ? '发出红包' : '微信转账'} · ${note}`, amount: -amt, time: '刚刚' });
      await this.sendChatMessage(note, kind, { amount: amt, note, claimed: false });
      return true;
    }
    if (act === 'phone-claim-money') {
      const hist = this.ensureChatHistory(this.activeChatId);
      const msg = hist.find(m => m.id === btn.dataset.mid);
      if (msg && msg.from === 'other' && !msg.claimed) {
        msg.claimed = true;
        this.ui.stat.玩家角色.资产.现金 = (this.ui.stat.玩家角色.资产.现金 || 0) + (msg.amount || 0);
        this.state.walletLog.unshift({ id: 'wl_' + Date.now(), title: `领取${btn.dataset.kind === 'redpacket' ? '红包' : '转账'} · ${msg.senderName}`, amount: msg.amount || 0, time: '刚刚' });
        this.ui.showToast(`已领入 ¥${msg.amount}`);
        this.ui.render();
      }
      return true;
    }
    if (act === 'phone-post-wb') {
      const txt = this.ui.root.querySelector('#ns-wb-input')?.value?.trim();
      if (!txt) return true;
      this.state.weiboPosts.unshift({
        id: 'wb_' + Date.now(), author: this.ui.stat.玩家角色.基本信息.姓名, badge: '商业女帝', time: '刚刚', tag: '#女帝日常#',
        text: txt, likes: 188, comments: ['前排围观女帝大人！', '排面拉满！'], liked: false,
      });
      this.ui.render();
      return true;
    }
    if (act === 'phone-like-wb') {
      const w = this.state.weiboPosts.find(x => x.id === btn.dataset.id);
      if (w) { w.liked = !w.liked; w.likes += w.liked ? 1 : -1; this.ui.render(); }
      return true;
    }
    if (act === 'phone-ai-weibo') {
      this.isGenerating = true; this.ui.render();
      const aiText = await this.callExternalApi('生成1条简短的临川男色经济圈微博八卦热搜正文（40字以内）。', '生成一条新的微博吃瓜动态');
      this.state.weiboPosts.unshift({
        id: 'wb_' + Date.now(), author: '临川商业周刊', badge: '财经快讯', time: '刚刚', tag: '#临川热搜#',
        text: aiText || `据传【${this.ui.stat.玩家角色.基本信息.姓名}】旗下高端门店今日再度爆满，同行纷纷连夜调整定价策略！`,
        likes: 342, comments: ['吃瓜吃瓜！', '确实火得离谱'], liked: false,
      });
      this.isGenerating = false; this.ui.render();
      return true;
    }
    if (act === 'phone-open-xhs') {
      this.activeXhsId = btn.dataset.id;
      this.app = 'xhs_detail';
      this.ui.render();
      return true;
    }
    if (act === 'phone-like-xhs') {
      const n = this.state.xhsNotes.find(x => x.id === btn.dataset.id);
      if (n) { n.liked = !n.liked; n.likes += n.liked ? 1 : -1; this.ui.render(); }
      return true;
    }
    if (act === 'phone-ai-xhs') {
      this.isGenerating = true; this.ui.render();
      const aiTitle = await this.callExternalApi('生成1条小红书男色探店笔记标题（18字以内，带emoji）。', '写一个新探店标题');
      this.state.xhsNotes.unshift({
        id: 'xhs_' + Date.now(), title: aiTitle || '姐妹们！新发现的临川宝藏高定男模店💎', author: '探店达人CoCo',
        likes: 416, liked: false, saved: false, coverKey: 'fmt_12_t3',
        body: '环境和服务完全超出预期，每位小哥哥都很会照顾情绪，拍照出片率100%！', comments: ['收藏了，周末去打卡！'],
      });
      this.isGenerating = false; this.ui.render();
      return true;
    }
    if (act === 'phone-save-api') {
      this.saveApiConfig({
        mode: this.ui.root.querySelector('#ns-api-mode')?.value || 'auto',
        baseUrl: this.ui.root.querySelector('#ns-api-url')?.value?.trim() || '',
        apiKey: this.ui.root.querySelector('#ns-api-key')?.value?.trim() || '',
        model: this.ui.root.querySelector('#ns-api-model')?.value?.trim() || 'gpt-4o-mini',
      });
      this.ui.showToast('外联 API 配置已保存');
      this.app = 'home';
      this.ui.render();
      return true;
    }
    return false;
  }
}

export { NansePhoneApp };
