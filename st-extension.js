/**
 * 《女帝·男色经济模拟器》V7.2.0 — SillyTavern 官方扩展入口 (挂载输入框左侧魔法棒 #extensionsMenu)
 * 安装方式：SillyTavern「扩展 (Extensions) → 安装扩展」填入本仓库 GitHub 地址即可自动加载。
 */
(function () {
  'use strict';

  const EXT_ID = 'nanse-economy-v7';
  const CDN_BASE = 'https://testingcf.jsdelivr.net/gh/yiyiyy-code/11111@main';

  function getScriptBase() {
    try {
      const cur = document.currentScript && document.currentScript.src;
      if (cur) return cur.replace(/\/st-extension\.js(?:\?.*)?$/, '');
    } catch (_) {}
    return `/scripts/extensions/third-party/${EXT_ID}`;
  }

  const EXT_BASE = getScriptBase();

  function loadScriptOnce(id, localUrl, cdnUrl) {
    return new Promise((resolve) => {
      if (document.getElementById(id)) return resolve(true);
      const sc = document.createElement('script');
      sc.id = id;
      sc.src = localUrl;
      sc.onload = () => resolve(true);
      sc.onerror = () => {
        const fb = document.createElement('script');
        fb.id = `${id}-cdn`;
        fb.src = cdnUrl;
        fb.onload = () => resolve(true);
        fb.onerror = () => resolve(false);
        document.head.appendChild(fb);
      };
      document.head.appendChild(sc);
    });
  }

  async function ensureNanseUI() {
    if (window.NanseUI && typeof window.NanseUI.openStandalonePhone === 'function') {
      return window.NanseUI;
    }
    await loadScriptOnce('nanse-v7-icons-js', `${EXT_BASE}/dist/nanse-icons.v7.js`, `${CDN_BASE}/dist/nanse-icons.v7.js`);
    await loadScriptOnce('nanse-v7-ui-js', `${EXT_BASE}/dist/nanse-ui.v7.js`, `${CDN_BASE}/dist/nanse-ui.v7.js`);
    return window.NanseUI || null;
  }

  function createWandMenuItem(id, iconClass, label, onClick) {
    const item = document.createElement('div');
    item.id = id;
    item.className = 'list-group-item flex-container flexGap5 interactable';
    item.tabIndex = 0;
    item.setAttribute('role', 'button');
    item.innerHTML = `<div class="fa-solid ${iconClass} extensionsMenuExtensionButton"></div><span>${label}</span>`;
    item.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const menu = document.getElementById('extensionsMenu');
      if (menu && menu.style) menu.style.display = 'none';
      onClick();
    });
    return item;
  }

  function mountWandMenuEntries() {
    const menu = document.getElementById('extensionsMenu');
    if (!menu) return false;

    if (!document.getElementById('nanse_wand_phone_btn')) {
      menu.appendChild(
        createWandMenuItem('nanse_wand_phone_btn', 'fa-mobile-screen-button', '📱 女帝小手机', async () => {
          const ui = await ensureNanseUI();
          if (ui && typeof ui.openStandalonePhone === 'function') ui.openStandalonePhone('home');
        })
      );
    }

    if (!document.getElementById('nanse_wand_panel_btn')) {
      menu.appendChild(
        createWandMenuItem('nanse_wand_panel_btn', 'fa-crown', '👑 女帝状态栏 (展开/收起)', async () => {
          const ui = await ensureNanseUI();
          if (ui && typeof ui.toggleActivePanel === 'function') ui.toggleActivePanel();
        })
      );
    }

    return true;
  }

  function init() {
    ensureNanseUI();
    if (!mountWandMenuEntries()) {
      const obs = new MutationObserver(() => {
        if (mountWandMenuEntries()) obs.disconnect();
      });
      obs.observe(document.body || document.documentElement, { childList: true, subtree: true });
    }
  }

  if (typeof window !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }
})();
