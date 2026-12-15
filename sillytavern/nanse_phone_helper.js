/**
 * 《女帝·男色经济模拟器》V7.2.0 — 酒馆助手独立小手机 & 魔法棒菜单挂载脚本
 * 用法：放入 SillyTavern「酒馆助手 (Tavern Helper)」脚本并启用；
 * 优先挂载到酒馆输入框左侧「魔法棒 (#extensionsMenu)」菜单内（📱 女帝小手机 / 👑 女帝状态栏）；
 * 若当前环境未检测到 #extensionsMenu，则自动回退为右下角悬浮按钮。
 */
(function () {
  'use strict';
  const CDN_CSS = 'https://testingcf.jsdelivr.net/gh/yiyiyy-code/11111@main/dist/nanse-ui.v7.css';
  const CDN_ICONS = 'https://testingcf.jsdelivr.net/gh/yiyiyy-code/11111@main/dist/nanse-icons.v7.js';
  const CDN_JS = 'https://testingcf.jsdelivr.net/gh/yiyiyy-code/11111@main/dist/nanse-ui.v7.js';

  function getHostDoc() {
    const win = window.parent || window;
    return { win, doc: win.document };
  }

  function loadScript(doc, attr, src) {
    return new Promise((resolve) => {
      if (doc.querySelector(`script[${attr}]`)) return resolve();
      const sc = doc.createElement('script');
      sc.src = src;
      sc.setAttribute(attr, '1');
      sc.onload = () => resolve();
      sc.onerror = () => resolve();
      doc.head.appendChild(sc);
    });
  }

  async function ensureAssetsLoaded(cb) {
    const { win, doc } = getHostDoc();
    if (!doc.querySelector('link[data-nanse-v7-css]')) {
      const link = doc.createElement('link');
      link.rel = 'stylesheet';
      link.href = CDN_CSS;
      link.setAttribute('data-nanse-v7-css', '1');
      doc.head.appendChild(link);
    }
    if (win.NanseUI && typeof win.NanseUI.openStandalonePhone === 'function') {
      cb(win.NanseUI);
      return;
    }
    await loadScript(doc, 'data-nanse-v7-icons', CDN_ICONS);
    await loadScript(doc, 'data-nanse-v7-js', CDN_JS);
    if (win.NanseUI) cb(win.NanseUI);
  }

  function mountWandMenu() {
    const { doc } = getHostDoc();
    const menu = doc.getElementById('extensionsMenu');
    if (!menu) return false;

    if (!doc.getElementById('nanse_wand_phone_btn')) {
      const phoneItem = doc.createElement('div');
      phoneItem.id = 'nanse_wand_phone_btn';
      phoneItem.className = 'list-group-item flex-container flexGap5 interactable';
      phoneItem.tabIndex = 0;
      phoneItem.innerHTML = '<div class="fa-solid fa-mobile-screen-button extensionsMenuExtensionButton"></div><span>📱 女帝小手机</span>';
      phoneItem.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (menu.style) menu.style.display = 'none';
        ensureAssetsLoaded((ui) => {
          if (typeof ui.openStandalonePhone === 'function') ui.openStandalonePhone('home');
        });
      };
      menu.appendChild(phoneItem);
    }

    if (!doc.getElementById('nanse_wand_panel_btn')) {
      const panelItem = doc.createElement('div');
      panelItem.id = 'nanse_wand_panel_btn';
      panelItem.className = 'list-group-item flex-container flexGap5 interactable';
      panelItem.tabIndex = 0;
      panelItem.innerHTML = '<div class="fa-solid fa-crown extensionsMenuExtensionButton"></div><span>👑 女帝状态栏 (展开/收起)</span>';
      panelItem.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (menu.style) menu.style.display = 'none';
        ensureAssetsLoaded((ui) => {
          if (typeof ui.toggleActivePanel === 'function') ui.toggleActivePanel();
        });
      };
      menu.appendChild(panelItem);
    }

    const oldFab = doc.getElementById('nanse-phone-fab');
    if (oldFab) oldFab.remove();
    return true;
  }

  function mountFallbackButton() {
    const { doc } = getHostDoc();
    if (mountWandMenu()) return;
    if (doc.getElementById('nanse-phone-fab')) return;
    const btn = doc.createElement('button');
    btn.id = 'nanse-phone-fab';
    btn.textContent = '📱 女帝小手机';
    btn.style.cssText = 'position:fixed;right:18px;bottom:76px;z-index:9990;background:linear-gradient(135deg,#c9a84c,#8a6d24);color:#101116;border:1px solid #f6dc8d;border-radius:999px;padding:8px 14px;font-weight:700;font-size:12.5px;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,0.55);';
    btn.onclick = () => {
      ensureAssetsLoaded((ui) => {
        if (typeof ui.openStandalonePhone === 'function') ui.openStandalonePhone('home');
      });
    };
    doc.body.appendChild(btn);
  }

  if (typeof window !== 'undefined') {
    setTimeout(mountFallbackButton, 800);
  }
})();
