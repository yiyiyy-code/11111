# 《女帝·男色经济模拟器》V7.0.0 完整前端与图床仓库

本仓库为 **SillyTavern 1.18.0+ / 酒馆助手（TavernHelper）/ MVU** 配套的 V7.0.0 全量前端与视觉资产仓库，可直接全量覆盖上传至 `yiyiyy-code/11111`（`main` 分支）。

## 目录结构

- `assets/`：全量视觉资产（`137` 男 + `167` 女 = `304` 张 1:1 高定立绘 `.webp`、`18` 张临川市 1+8 昼夜地图、`8` 张 UI 视觉图）
- `dist/`：生产环境单文件构建产物（由酒馆通过 jsDelivr CDN 直接加载）：
  - `dist/nanse-ui.v7.css`
  - `dist/nanse-ui.v7.js`
  - `dist/nanse-icons.v7.js`（202 枚 Phosphor 2.1.1 内联 SVG 图标）
- `src/`：前端、数值引擎与世界数据源码（`manifest/`、`engine/`、`data/`、`ui/`）
- `sillytavern/`：配套的 6 条正则（`regexes_v7.json`）、62 条世界书（`worldbook_v7.json`）、酒馆助手并发互斥桥接脚本（`tavern_helper_v7.js`）
- `tests/`：自动化数值与架构门禁校验（`node tests/test_phase1.mjs`）
- `index.html` / `preview-v7.html`：本地或 GitHub Pages 离线预览入口

## 使用方式（2 步部署）

1. **替换 GitHub 全仓库**：将本目录全部文件推送到 `yiyiyy-code/11111` 的 `main` 分支，jsDelivr CDN 自动生效：
   `https://testingcf.jsdelivr.net/gh/yiyiyy-code/11111@main/`
2. **导入酒馆**：将配套的 `男色经济模拟器_V7.0.0_全合一.json` 直接导入 SillyTavern 即可开始游玩（角色卡已内置正则、世界书与酒馆助手同步脚本）。
