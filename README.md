# 小肌宝工作台 · 炎性肌纤维母细胞瘤

炎性肌纤维母细胞瘤（IMT · ALK/ROS1/NTRK融合）患者与照护者工作台：病理与融合基因溯源、炎症指标与肝酶血象趋势、ALK靶向治疗泳道、复发影像随访与临床研究匹配

这是接入骨架，尚未实现真实业务。初始化后先将 [项目设计提示词](docs/DESIGN-PROMPT.md) 交给当前Agent；它应展示实际路径并以已有用户/场景/流程素材对齐设计者、研究与取舍原则。癌种项目另有 [完整专用提示词](prompts/NEW-CANCER-WORKBENCH.md)。需求见 [BRIEF](docs/BRIEF.md)，规格见 [SPEC](docs/SPEC.md)，任务见 [TASKS](docs/TASKS.md)；先读 [AGENTS](AGENTS.md)。CLI输出交接与首问，实际对话由Agent接续。

## 疾病概要

### 定义
炎性肌纤维母细胞瘤（Inflammatory Myofibroblastic Tumor，IMT）是一种具有中间生物学行为（偶有局部复发及罕见远处转移潜能）的间叶源性梭形细胞肿瘤，由分化的肌纤维母细胞性梭形细胞与显著的浆细胞、淋巴细胞及嗜酸性粒细胞等炎性浸润组成。该肿瘤好发于儿童及青壮年，可发生于全身各部位，最常见原发部位包括肺/支气管、腹腔肠系膜与网膜、腹膜后及盆腔/膀胱。分子水平上，约 50% 的 IMT 存在 **ALK（2p23）** 基因重排（常见伴侣包括 *TPM3*、*TPM4*、*EML4* 及与上皮样炎性肌纤维母细胞肉瘤 EIMS 亚型密切相关的 *RANBP2-ALK*），其余 ALK 阴性病例中部分携带 **ROS1**、**NTRK1/2/3** 或 **RET** 激酶融合。

### 医学资料规范和指南情况
本台参考 **NCCN 软组织肉瘤临床实践指南（Soft Tissue Sarcoma · IMT 路径）**、**WHO 软组织与骨肿瘤分类（第 5 版）**、**Orphanet（ORPHA:178342）** 及 PubMed 同行评议临床研究，聚焦病理学确认（SMA/Desmin/ALK IHC）、分子融合分型（FISH/NGS 检测 *ALK*、*ROS1*、*NTRK*、*RET*）、手术切缘（R0/R1）及原发部位影像学基线与随访记录；仅做客观病历与检验事实整理，不替代肿瘤专科或肉瘤 MDT 团队的临床判断。

### 目前治疗全景概要
局限期可切除 IMT 的首选标准治疗为**完整手术切除（争取 R0 阴性切缘）**；对于无法手术切除、术后局部复发、转移性或 *RANBP2-ALK* 上皮样亚型（EIMS）患者，NCCN 指南推荐依据分子融合检测结果给予**小分子酪氨酸激酶抑制剂（TKI）靶向治疗**：ALK 或 ROS1 融合阳性患者首选 **克唑替尼（Crizotinib）**（儿童及成人适应症），耐药或中枢神经系统进展可由专科评估阿来替尼（Alectinib）、塞瑞替尼（Ceritinib）或洛拉替尼（Lorlatinib）等二代/三代 ALK 抑制剂；NTRK 融合患者可考虑拉罗替尼或恩曲替尼。随访及用药期间需同步追踪伴随全身炎症反应指标（CRP、ESR、血红蛋白 Hb、血小板 PLT）、肝酶（ALT、AST）及中性粒细胞（ANC）安全性。

### 发展趋势
随着 RNA 测序（RNA-seq）和二代测序（NGS）在间叶肿瘤中的普及，既往被称为“炎性假瘤”的难治性病例正被精准重新归类为可靶向的激酶融合驱动肿瘤；新一代高选择性 ALK/ROS1/NTRK/RET 抑制剂、克服 *ALK* 继发耐药突变的临床试验以及围绕 EIMS 侵袭性亚型的联合治疗策略正在持续推进。工作台顶栏「`?`」与首页卡片均提供整页疾病概要，所有资料均附官方来源链接。

## 开发顺序

先共创SPEC和候选数据关系，再交付HTML交互工作台；由用户确认对应版本/模块后，复核SCHEMA/API并实现生产功能。确认记录见docs/PROTOTYPE-REVIEW.md；模型不依赖前端Tab/流程。模板骨架不是业务已确认。

## 当前能力

- 一个 DSH 工作台注册、认证的健康接口、版本展示与标准/大字切换。
- 已明确选择布局：business-first。business-first 使用 customFrame；模板不创建会话或复制聊天。需要 AI 协助时按官方合同接入原生 conversation 和会话管理。
- 无业务数据库、无演示患者、无真实密钥；所有业务页按确认 spec 逐项实现。

## 开发与本地验收

需要 Node.js 22+、Git、包管理器和可用 DSH Desktop；采用 SQLite 时另核验 node:sqlite 版本条件。宿主 peers 的范围仅是模板基线，请与目标 Desktop 实际依赖核对。

```bash
npm install
npm run check
npm run pack:check
npm pack
```

`npm run check` 只保证"能装"（语法 + 装包合同），第一天就该是绿的。`npm run audit` 管"还是不是家族里的一员"：版本三处一致、`lib/layout.js` 面板参数单一来源、检查链完整、文档与密钥卫生，**只看代码与文件，不看文档自述**。新项目刚生成时 audit 必然有 fail，那是待办清单；交付/发布前必须清零，存在 fail 不得发布（`npm run release:check` 一次跑完两者）。

跑的时间点：**每次改完**跑 `check`；**G2 原型确认后、写业务代码前**先跑一次 `audit`（这时缺的多是 `lib/layout.js`、`VERSION` 这类结构，越早补越便宜）；**交付/装机前**必须跑 `release:check`；**发布或投稿前**把 `npm run audit --json` 的 `xx/xx 通过 · N 失败 · M 待人工` 抄进 `docs/RELEASE.md` 的「家族一致性」一行。`✗` 是结构缺口（补齐，或在 `docs/DEV-REQUIREMENTS-<日期>.md` 写明偏离理由并由用户确认），`!` 是需人工判断的项（逐条给「已人工确认 / 确实没有」）。

`npm install` 可能按 npm 策略解析 peer；勿为消警告重复打包宿主 runtime。客户端本身是单文件；引入 TS/组件库后需添加构建步骤并保留单文件导出。

本地安装入口以当前 Desktop/CLI 帮助为准。安装后按 [docs/06-VALIDATION-AND-RELEASE.md](docs/06-VALIDATION-AND-RELEASE.md) 与官方自测完成真实 UI 验收，并填写 [docs/ACCEPTANCE.md](docs/ACCEPTANCE.md)。静态检查不代表已加载。

Logo 来源与使用限制见 assets/README.md。许可证、作者、仓库/发布策略由本项目维护者确认后填写；模板默认为 private/UNLICENSED。

感谢小x宝社区、DataElement 社区，以及 sam / hhx / 繁华的 ❤️ 贡献。

初始化来源记录见 `.dsh-wb-starter.json`。更新社区脚手架不会覆盖本项目；需要升级时先用相同确认配置在临时目录生成，再审阅差异。CLI 用法见 [docs/CLI-GIT.md](docs/CLI-GIT.md)。

## HTML先行与数据演进

业务开发前先交付HTML交互工作台原型、实际预览并由用户确认版本/hash和范围。数据设计先区分领域事实、流程状态和页面读模型，走查前端/流程变化、兼容与迁移；原型对象不直接作为表。见[规范](docs/14-HTML-AND-DATA-CONTRACT.md)。
