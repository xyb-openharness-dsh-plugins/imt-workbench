# 需求基线（DEV-REQUIREMENTS · 小肌宝 ImtPal）

## 核心业务需求
1. **双轨病程覆盖**：支持局限期可切除 IMT（R0/R1 切缘评估与术后影像随访）与不可切除/复发/EIMS 亚型 IMT（*ALK* / *ROS1* / *NTRK* / *RET* 融合分型与克唑替尼等 TKI 靶向治疗）两条核心临床路径。
2. **分子与炎症双监测**：病理分子模块完整记录 IHC（ALK/SMA/Desmin）、FISH 及 NGS 融合伴侣（如 *EML4-ALK*、*TPM3-ALK*、*RANBP2-ALK*）；指标模块覆盖全身炎症（CRP、ESR、Hb、PLT）与 TKI 安全监测（ALT、AST、ANC）及病灶最大径。
3. **MinerU 全链路解析**：支持通过 `uiWorkspace.pickDirectory()` 选定本地资料目录，上传/扫描 PDF 报告并调用 MinerU 解析（含 32MB 413 体积守卫、任务状态轮询与人工复核入库）。
4. **临床研究真实匹配**：离线/在线双模快照检索 `inflammatory myofibroblastic tumor OR ALK fusion`，严格执行客观字段对照与阈值保护（可对照字段 `< 2` 不输出百分比）。
5. **合规与零判读**：全库与全页面禁止出现 `diagnosis`、`risk_level`、`eligible` 等判读字段或诱导性文案。
