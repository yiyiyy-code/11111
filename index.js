/**
 * 《女帝·男色经济模拟器》V10.2.3 — SillyTavern 官方扩展入口
 * - 安全性 PLUS：启动首毫秒自动清除一切历史明文 API Key / 聊天记录残留
 * - 双保险自动更新：优先读取本地拓展(0ms) -> 实时探测 GitHub main 最新 SHA 零缓存热加载
 * - 魔法棒总控：一键显隐状态栏 + 一键重置悬浮球至安全区
 */
(function () {
  'use strict';

  const VER = '10.2.3';
  const REPO_OWNER = 'yiyiyy-code';
  const REPO_NAME = '11111';
  const GITHUB_API_COMMIT = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/commits/main`;
  let LIVE_REF = 'main';

  // === 安全性 PLUS：启动即销毁任何历史版本残留的明文 API Key 与敏感缓存 ===
  (function purgeSensitiveStorage() {
    const bannedExact = ['nanse_v7_sub_api_cfg', 'nanse_sub_api_config', 'nanse_api_key', 'nanse_chat_backup'];
    const bannedPattern = /(api[_-]?key|secret[_-]?key|access[_-]?token|chat[_-]?history|chat[_-]?log)/i;
    [window.localStorage, window.sessionStorage].forEach((store) => {
      if (!store) return;
      try {
        bannedExact.forEach((k) => store.removeItem(k));
        const keys = [];
        for (let i = 0; i < store.length; i++) keys.push(store.key(i));
        keys.forEach((k) => {
          if (k && k.toLowerCase().includes('nanse') && bannedPattern.test(k)) {
            store.removeItem(k);
          }
        });
      } catch (_) {}
    });
  })();

  function getScriptBase() {
    try {
      const cur = document.currentScript && document.currentScript.src;
      if (cur) return cur.replace(/\/(?:st-extension|index)\.js(?:\?.*)?$/, '');
    } catch (_) {}
    return `/scripts/extensions/third-party/${REPO_NAME}`;
  }

  const EXT_BASE = getScriptBase();
  window.__NANSE_V10_EXT_BASE__ = EXT_BASE;
  window.__NANSE_V10_VER__ = VER;
  window.__NANSE_V10_LIVE_REF__ = LIVE_REF;

  function cdnUrl(relPath) {
    return `https://fastly.jsdelivr.net/gh/${REPO_OWNER}/${REPO_NAME}@${LIVE_REF}/${relPath}`;
  }
  function rawUrl(relPath) {
    return `https://raw.githubusercontent.com/${REPO_OWNER}/${REPO_NAME}/main/${relPath}`;
  }

  function showMiniToast(msg) {
    try {
      let el = document.getElementById('nanse-wand-toast');
      if (!el) {
        el = document.createElement('div');
        el.id = 'nanse-wand-toast';
        el.style.cssText = 'position:fixed;top:18px;left:50%;transform:translateX(-50%);z-index:1980;background:rgba(18,16,22,0.94);color:#E8CFA0;border:1px solid rgba(200,164,93,0.58);border-radius:2px;padding:8px 18px;font-size:12.5px;font-family:"KingHwa_OldSong","Noto Serif SC",serif;letter-spacing:0.05em;box-shadow:0 12px 32px rgba(5,4,8,0.68);pointer-events:none;transition:opacity 0.25s;backdrop-filter:blur(16px);';
        document.body.appendChild(el);
      }
      el.textContent = msg;
      el.style.opacity = '1';
      clearTimeout(el._t);
      el._t = setTimeout(() => { el.style.opacity = '0'; }, 2600);
    } catch (_) {}
  }

  function ensureCss() {
    if (document.getElementById('nanse-v10-css')) return;
    const link = document.createElement('link');
    link.id = 'nanse-v10-css';
    link.rel = 'stylesheet';
    link.href = `${EXT_BASE}/dist/nanse-ui.css?v=${VER}`;
    link.onerror = () => {
      link.onerror = () => {
        link.onerror = null;
        link.href = rawUrl(`dist/nanse-ui.css?v=${VER}`);
      };
      link.href = cdnUrl(`dist/nanse-ui.css?v=${VER}`);
    };
    document.head.appendChild(link);
  }

  function loadScriptWithFallback(id, relPath, checkReady) {
    return new Promise((resolve) => {
      if (checkReady()) return resolve(true);
      const old = document.getElementById(id);
      if (old) old.remove();

      const sc = document.createElement('script');
      sc.id = id;
      sc.src = `${EXT_BASE}/${relPath}?v=${VER}`;
      sc.onload = () => resolve(checkReady());
      sc.onerror = () => {
        const sc2 = document.createElement('script');
        sc2.id = id + '-cdn';
        sc2.src = cdnUrl(`${relPath}?v=${VER}`);
        sc2.onload = () => resolve(checkReady());
        sc2.onerror = () => {
          const sc3 = document.createElement('script');
          sc3.id = id + '-raw';
          sc3.src = rawUrl(`${relPath}?v=${VER}`);
          sc3.onload = () => resolve(checkReady());
          sc3.onerror = () => resolve(false);
          document.head.appendChild(sc3);
        };
        document.head.appendChild(sc2);
      };
      document.head.appendChild(sc);
    });
  }

  // 后台零缓存探测最新 Commit SHA（用于 CDN 破缓存与版本诊断提示）
  async function probeRemoteVersion() {
    try {
      const res = await fetch(GITHUB_API_COMMIT, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (data && data.sha) {
          LIVE_REF = data.sha.slice(0, 12);
          window.__NANSE_V10_LIVE_REF__ = LIVE_REF;
        }
      }
      const vRes = await fetch(rawUrl(`version.json?t=${Date.now()}`), { cache: 'no-store' });
      if (vRes.ok) {
        const vData = await vRes.json();
        window.__NANSE_V10_REMOTE_VER__ = vData.version || VER;
      }
    } catch (_) {}
  }

  async function ensureMounted(expandOnReady) {
    ensureCss();
    await loadScriptWithFallback('nanse-v10-icons', 'dist/nanse-icons.js', () => !!window.NANSE_ICONS);
    const ok = await loadScriptWithFallback('nanse-v10-ui', 'dist/nanse-ui.js', () => !!(window.NanseUI && window.NanseUI.mount));
    if (!ok) {
      showMiniToast('《女帝》状态栏脚本加载失败，请检查网络或在扩展管理更新');
      return false;
    }
    let host = document.getElementById('nanse-standalone-mount') || document.getElementById('nanse-v10-host');
    if (!host) {
      host = document.createElement('div');
      host.id = 'nanse-standalone-mount';
      host.style.cssText = 'position:fixed;inset:0;z-index:2800;pointer-events:none;overflow:visible;background:transparent;';
      document.body.appendChild(host);
    }
    if (!window.__NANSE_V10_APP__) {
      const stat = (window.NanseBridge && typeof window.NanseBridge.readStat === 'function')
        ? window.NanseBridge.readStat()
        : undefined;
      window.__NANSE_V10_APP__ = window.NanseUI.mount(host, {
        stat,
        localBase: EXT_BASE,
        collapsed: !expandOnReady,
        version: VER
      });
    } else if (expandOnReady && window.__NANSE_V10_APP__.setCollapsed) {
      window.__NANSE_V10_APP__.setCollapsed(false);
    }
    return true;
  }

  function toggleStatusBarVisibility() {
    const host = document.getElementById('nanse-standalone-mount') || document.getElementById('nanse-v10-host');
    if (!host) {
      ensureMounted(true);
      return;
    }
    const hidden = host.getAttribute('data-ns-hidden') === '1';
    if (hidden) {
      host.removeAttribute('data-ns-hidden');
      host.style.display = '';
      window.dispatchEvent(new Event('resize'));
      showMiniToast('已恢复显示《女帝·男色经济》状态栏');
    } else {
      host.setAttribute('data-ns-hidden', '1');
      host.style.display = 'none';
      showMiniToast('已隐藏状态栏（再次点击魔法棒可恢复）');
    }
  }

  function resetFloatingOrb() {
    try {
      localStorage.setItem('nanse_v10_orb_anchor', JSON.stringify({ rx: 0.98, ry: 0.42 }));
      localStorage.removeItem('nanse_orb_pos');
    } catch (_) {}
    const host = document.getElementById('nanse-standalone-mount') || document.getElementById('nanse-v10-host');
    if (host) {
      host.removeAttribute('data-ns-hidden');
      host.style.display = '';
    }
    if (window.__NANSE_V10_APP__ && typeof window.__NANSE_V10_APP__.clampOrb === 'function') {
      window.__NANSE_V10_APP__.clampOrb(true);
    } else {
      window.dispatchEvent(new Event('resize'));
    }
    showMiniToast('悬浮球已归位至右侧安全区');
  }

  function injectWandMenu() {
    const container = document.getElementById('extensionsMenu');
    if (!container || document.getElementById('nanse-v10-wand-toggle')) return;

    const item1 = document.createElement('div');
    item1.id = 'nanse-v10-wand-toggle';
    item1.className = 'list-group-item flex-container flexGap5 interactable';
    item1.innerHTML = '<i class="fa-solid fa-crown" style="color:#C8A45D;"></i><span>《女帝》状态栏显隐 (V10.2.3)</span>';
    item1.addEventListener('click', toggleStatusBarVisibility);
    container.appendChild(item1);

    const item2 = document.createElement('div');
    item2.id = 'nanse-v10-wand-reset-orb';
    item2.className = 'list-group-item flex-container flexGap5 interactable';
    item2.innerHTML = '<i class="fa-solid fa-compass" style="color:#E8CFA0;"></i><span>重置女帝悬浮球位置</span>';
    item2.addEventListener('click', resetFloatingOrb);
    container.appendChild(item2);
  }

  window.__NANSE_V10_TOGGLE__ = toggleStatusBarVisibility;
  window.__NANSE_V10_RESET_ORB__ = resetFloatingOrb;

  function boot() {
    probeRemoteVersion();
    injectWandMenu();
    setInterval(injectWandMenu, 3000);
    ensureMounted(false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    setTimeout(boot, 200);
  }
})();
