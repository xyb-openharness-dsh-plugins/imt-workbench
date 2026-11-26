# 差异矩阵（DIFF-MATRIX · 小肌宝 ImtPal vs 家族基线）

| 维度 | 家族基线（如上皮样肉瘤 ES） | 小肌宝 ImtPal（IMT） | 校验脚本 |
| --- | --- | --- | --- |
| 品牌与 Slug | 小皮宝 EpiPal / `epithelioid-sarcoma` | 小肌宝 ImtPal / `imt` | `check-derivative-leftovers.mjs` |
| 核心分子特征 | SMARCB1 (INI1) 缺失 | *ALK*（含 *RANBP2-ALK* EIMS）、*ROS1*、*NTRK*、*RET* 融合 | `CLINICAL-DATA.md` |
| 核心靶向治疗 | Tazemetostat（EZH2 抑制剂） | 克唑替尼（Crizotinib）/ 阿来替尼等 ALK/ROS1/TRK TKI | `prototypes/v0.2/demo-data.js` |
| 核心 8 项指标 | WBC、Hb、PLT、ALT、AST、TBIL、CREA、病灶径 | CRP、ESR、Hb、PLT、ALT、AST、ANC、肺/腹腔病灶最大径 | `prototypes/v0.2/demo-data.js` |
| 原发随访部位 | 远端肢体/近端躯干、区域淋巴结、胸部 | 肺/支气管、腹腔肠系膜/网膜、盆腔/膀胱 | `prototypes/v0.2/demo-data.js` |
| 疾病概要来源 | NCCN STS / ESMO / ORPHA:293199 | NCCN STS (IMT) / WHO 第5版 / ORPHA:178342 / PubMed | `check-primer-links.mjs` |
