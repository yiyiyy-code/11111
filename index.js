// SillyTavern Third-Party Extension Entry for 《女帝·男色经济模拟器》V5 (自适应任意仓库名)
(function () {
  'use strict';

  var EXT_BASE = '';
  try {
    if (document.currentScript && document.currentScript.src) {
      EXT_BASE = document.currentScript.src.replace(/index\.js.*$/, '');
    }
    if (!EXT_BASE) {
      var scripts = document.querySelectorAll('script[src]');
      for (var i = scripts.length - 1; i >= 0; i--) {
        if (scripts[i].src && scripts[i].src.indexOf('/extensions/third-party/') !== -1 && scripts[i].src.indexOf('index.js') !== -1) {
          EXT_BASE = scripts[i].src.replace(/index\.js.*$/, '');
          break;
        }
      }
    }
  } catch (e) { /* ignore */ }

  if (!EXT_BASE) {
    EXT_BASE = '/scripts/extensions/third-party/11111/';
  }

  function ensurePhosphorIcons() {
    if (document.getElementById('nanse-phosphor-css')) return;
    var link = document.createElement('link');
    link.id = 'nanse-phosphor-css';
    link.rel = 'stylesheet';
    link.href = 'https://testingcf.jsdelivr.net/npm/@phosphor-icons/web@2.1.1/src/regular/style.css';
    link.media = 'print';
    link.onload = function () { link.media = 'all'; };
    document.head.appendChild(link);
  }

  function isNanseActive() {
    try {
      var ctx = window.SillyTavern && typeof window.SillyTavern.getContext === 'function'
        ? window.SillyTavern.getContext()
        : null;
      if (ctx && ctx.characters && ctx.characterId !== undefined && ctx.characters[ctx.characterId]) {
        var name = String(ctx.characters[ctx.characterId].name || '');
        if (name.indexOf('女帝') !== -1 || name.indexOf('男色经济') !== -1) return true;
      }
    } catch (e) { /* ignore */ }
    return Boolean(document.querySelector('#nanse-v5-root') || document.querySelector('#nanse-intro-root'));
  }

  function mountStatusHud() {
    ensurePhosphorIcons();
    if (window.NANSE_UI && typeof window.NANSE_UI.mount === 'function') {
      var hud = document.getElementById('nanse-v5-hud');
      if (hud) hud.style.display = '';
      window.NANSE_UI.mount();
      return;
    }
    if (!document.getElementById('nanse-v5-core-js')) {
      var s = document.createElement('script');
      s.id = 'nanse-v5-core-js';
      s.src = EXT_BASE + 'dist/nanse-ui.v5.js';
      s.onload = function () {
        if (window.NANSE_UI) window.NANSE_UI.mount();
      };
      document.head.appendChild(s);
    }
  }

  function hideHud() {
    var hud = document.getElementById('nanse-v5-hud');
    if (hud) hud.style.display = 'none';
  }

  function syncVisibility() {
    if (isNanseActive()) {
      mountStatusHud();
    } else {
      hideHud();
    }
  }

  function init() {
    syncVisibility();
    try {
      var ctx = window.SillyTavern && window.SillyTavern.getContext && window.SillyTavern.getContext();
      if (ctx && ctx.eventSource && ctx.event_types) {
        ctx.eventSource.on(ctx.event_types.CHAT_CHANGED, function () { setTimeout(syncVisibility, 120); });
        ctx.eventSource.on(ctx.event_types.MESSAGE_RECEIVED, function () { setTimeout(syncVisibility, 120); });
        ctx.eventSource.on(ctx.event_types.MESSAGE_RENDERED, function () { setTimeout(syncVisibility, 120); });
      }
    } catch (e) { /* ignore */ }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
