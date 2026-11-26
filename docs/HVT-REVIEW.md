# HVT 高价值假设与风险审阅（HVT-REVIEW · 小肌宝 ImtPal）

| 假设/风险 | 对应机制 | 验证方式 |
| --- | --- | --- |
| H1：ALK/ROS1/NTRK/RET 融合溯源与切缘记录清晰可查 | 基因与分子页独立展示 IHC、FISH、NGS 伴侣基因及 R0/R1 切缘 | M2 原型走查 + M6 探针 |
| H2：炎症指标（CRP/ESR/Hb/PLT）与肝酶/血象（ALT/AST/ANC）及病灶径可同屏追踪 | 8 项 3D 翻转卡 + 一图秀单调样条曲线 + 独立手术/克唑替尼泳道 | M2 一图秀坐标回归检查 + M6 截图 |
| H3：严禁输出诊断/风险/入组资格判读 | 全库表结构与前端文案禁用 `diagnosis`、`risk_level`、`eligible` | `check-schema-words.mjs` + `check-wording.mjs` |
| H4：资料目录与 MinerU 解析可真实落库 | `uiWorkspace.pickDirectory()` + `/api/mineru/*` + 32MB 413 守卫 | `check-data-dir.mjs` + `test/mineru.test.mjs` |
