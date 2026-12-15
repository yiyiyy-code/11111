/**
 * 《女帝·男色经济模拟器》V8.6.1 — SillyTavern 官方扩展入口（纯状态栏版）
 */
(function () {
  'use strict';

  const VER = '8.6.1';
  const CDN_BASE = 'https://testingcf.jsdelivr.net/gh/yiyiyy-code/11111@main';

  function getScriptBase() {
    try {
      const cur = document.currentScript && document.currentScript.src;
      if (cur) return cur.replace(/\/(?:st-extension|index)\.js(?:\?.*)?$/, '');
    } catch (_) {}
    return '/scripts/extensions/third-party/11111';
  }

  const EXT_BASE = getScriptBase();

  function showMiniToast(msg) {
    try {
      let el = document.getElementById('nanse-wand-toast');
      if (!el) {
        el = document.createElement('div');
        el.id = 'nanse-wand-toast';
        el.style.cssText = 'position:fixed;top:18px;left:50%;transform:translateX(-50%);z-index:9950;background:rgba(18,16,23,0.96);color:#f3d97d;border:1px solid rgba(212,175,55,0.55);border-radius:999px;padding:7px 16px;font-size:12.5px;box-shadow:0 8px 28px rgba(0,0,0,0.6);pointer-events:none;transition:opacity 0.25s;';
        document.body.appendChild(el);
      }
      el.textContent = msg;
      el.style.opacity = '1';
      clearTimeout(el._t);
      el._t = setTimeout(() => { el.style.opacity = '0'; }, 2400);
    } catch (_) {}
  }

  function ensureCss() {
    if (document.getElementById('nanse-v7-css')) return;
    const link = document.createElement('link');
    link.id = 'nanse-v7-css';
    link.rel = 'stylesheet';
    link.href = `${EXT_BASE}/dist/nanse-ui.v8.6.1.css?v=${VER}`;
    link.onerror = () => {
      link.onerror = null;
      link.href = `${CDN_BASE}/dist/nanse-ui.v8.6.1.css?v=${VER}`;
    };
    document.head.appendChild(link);
  }

  function loadScriptWithFallback(id, localUrl, cdnUrl, checkReady) {
    return new Promise((resolve) => {
      if (checkReady()) return resolve(true);
      const old = document.getElementById(id);
      if (old) old.remove();
      const oldCdn = document.getElementById(id + '-cdn');
      if (oldCdn) oldCdn.remove();

      const sc = document.createElement('script');
      sc.id = id;
      sc.src = localUrl;
      sc.onload = () => resolve(checkReady());
      sc.onerror = () => {
        sc.remove();
        const fb = document.createElement('script');
        fb.id = id + '-cdn';
        fb.src = cdnUrl;
        fb.onload = () => resolve(checkReady());
        fb.onerror = () => { fb.remove(); resolve(false); };
        document.head.appendChild(fb);
      };
      document.head.appendChild(sc);
    });
  }

  async function ensureNanseUI() {
    ensureCss();
    if (window.NanseUI && typeof window.NanseUI.toggleActivePanel === 'function') {
      return window.NanseUI;
    }
    await loadScriptWithFallback(
      'nanse-v7-icons-js',
      `${EXT_BASE}/dist/nanse-icons.v7.js?v=${VER}`,
      `${CDN_BASE}/dist/nanse-icons.v7.js?v=${VER}`,
      () => !!window.NANSE_ICONS
    );
    await loadScriptWithFallback(
      'nanse-v7-ui-js',
      `${EXT_BASE}/dist/nanse-ui.v8.6.1.js?v=${VER}`,
      `${CDN_BASE}/dist/nanse-ui.v8.6.1.js?v=${VER}`,
      () => !!(window.NanseUI && typeof window.NanseUI.toggleActivePanel === 'function')
    );
    return window.NanseUI || null;
  }

  function mountWandMenuEntries() {
    const menu = document.getElementById('extensionsMenu');
    if (!menu) return false;

    const oldPhone = document.getElementById('nanse_wand_phone_btn');
    if (oldPhone) oldPhone.remove();
    const oldPanel = document.getElementById('nanse_wand_panel_btn');
    if (oldPanel) oldPanel.remove();

    const item = document.createElement('div');
    item.id = 'nanse_wand_panel_btn';
    item.className = 'list-group-item flex-container flexGap5 interactable';
    item.tabIndex = 0;
    item.setAttribute('role', 'button');
    item.innerHTML = '<div class="fa-solid fa-crown extensionsMenuExtensionButton"></div><span>女帝状态栏 V8.6.1 (显示/隐藏)</span>';
    item.addEventListener('click', async (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (menu.style) menu.style.display = 'none';
      showMiniToast('正在切换女帝悬浮球...');
      const ui = await ensureNanseUI();
      if (ui && typeof ui.toggleActivePanel === 'function') {
        const app = ui.toggleOrbVisibility ? ui.toggleOrbVisibility() : ui.toggleActivePanel();
        if (app) showMiniToast(app.orbVisible ? '已显示女帝悬浮球' : '已隐藏女帝状态栏');
      } else {
        showMiniToast('状态栏加载失败：请确认扩展目录含 dist/nanse-ui.v8.6.1.js');
      }
    });
    menu.appendChild(item);
    return true;
  }

  function init() {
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
