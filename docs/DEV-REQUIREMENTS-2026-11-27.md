# 强约束台账（DEV-REQUIREMENTS-2026-11-27 · imt-workbench）

1. **配置目录真入口**：顶栏「资料目录」调用 `uiWorkspace.pickDirectory()`，双端硬拒主目录/桌面/下载根目录/tmp，`cordis.patch.yml` 声明 `config.root: !!js dshHomePath('imt')`。可验证：`node scripts/check-data-dir.mjs .`。
2. **临床研究四段闭环**：建档（仅已确认字段）→ 条件检索 → 登记字段匹配（`pct = 符合 ÷ 已对照`，可对照 `< 2` 不给百分数）→ 呈现/收藏（`saved_trial`），`trialMatch.total` 为全表计数。可验证：`node scripts/check-trial-chain.mjs . && node scripts/check-trial-matching.mjs . && node scripts/check-trial-snapshot.mjs .`。
3. **患者新建与 SQLite 持久化**：支持在 `imt-a`、`imt-b` 两组合成档案之外新建真实档案（`is_demo=0`）并落库。可验证：`node scripts/check-patient-create.mjs .` 与 `test/write-api.test.mjs`。
4. **零判读列与禁词**：`schema/0001_initial.sql` 及页面文案不含 `diagnosis`、`risk_level`、`eligible` 等判读列/禁词。可验证：`node scripts/check-schema-words.mjs . && node scripts/check-wording.mjs .`。
5. **CSS 类零缺失与双门禁前置**：`check` 首位为 `check-frontend-syntax.mjs` 与 `check-css-classes.mjs`（未定义类 = 0）。
6. **默认值（M1 写入）**：服务主体=IMT患者及照护者；病程=融合基因分子分型至R0切除/ALK靶向治疗及复发影像随访；MinerU=全链路接入；品牌=小肌宝 ImtPal。
