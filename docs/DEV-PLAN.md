# 开发计划（DEV-PLAN · 小肌宝 ImtPal）

| 里程碑 | 目标 | 核心产物 | 门禁 |
| --- | --- | --- | --- |
| M1 | 医学调研与全套文档 | `README.md` 疾病概要、`SPEC.md`、`DEV-REQUIREMENTS-2026-11-27.md`、`CLINICAL-DATA.md` 等 | G1 自动签认 |
| M2 | 家族两栏高颜值 UI 原型 | `prototypes/v0.2/`（两栏布局、3D 翻转卡、一图秀、32 号折叠卡、疾病概要整页） | `check-css-classes` = 0 缺失、`check-derivative-leftovers` = 0 |
| M3 | 数据模型与冻结契约 | `schema/0001_initial.sql`（17 表零判读列）、`schema/freeze-contract.md`（sha256） | G3 自动签认、`check-schema-words` |
| M4 | 临床试验快照 | `scripts/fetch-imt-trials-2026.mjs`、`research/imt/` 四件套 | `check-trial-snapshot`（去掉 `--if-present`） |
| M5 | 全栈后端与单测 | `dsh/`、`lib/`、`src/client.js`、`test/*.test.mjs` | `npm run build`、`npm run check`、`npm run test`、`npm run audit` |
| M6 | 探针、截图与装机推送 | `scripts/probe-imt-m2.mjs`、`docs/screenshots/*.png`、`.tgz` 装机 | Playwright 8/8 路由 + 390px 0 溢出 + 视觉验收 |
