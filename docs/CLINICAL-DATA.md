# 临床数据字典（CLINICAL-DATA · 小肌宝 ImtPal）

## 1. 分子病理与手术核心字段
| 字段 | 说明 | 示例值（合成） |
| --- | --- | --- |
| `primary_site` | 原发部位 | 左肺下叶 / 腹膜后及肠系膜 / 膀胱 |
| `histology_subtype` | 组织学亚型 | 经典型 IMT / 上皮样炎性肌纤维母细胞肉瘤 (EIMS) |
| `alk_ihc` | ALK 免疫组化（D5F3 / 5A4） | 阳性（胞浆弥漫/核膜） / 阴性 |
| `fusion_gene` | 驱动融合基因（FISH / NGS） | *EML4-ALK* / *RANBP2-ALK* / *TPM3-ALK* / *ROS1* / *NTRK* / *RET* |
| `resection_margin` | 手术切缘状态 | R0（阴性切缘）/ R1（镜下残留）/ 不可切除 |

## 2. 8 项核心监测指标
| 指标代码 | 中文名 | 单位 | 参考区间 | 临床关注点 |
| --- | --- | --- | --- | --- |
| `CRP` | C反应蛋白 | mg/L | 0–10 | IMT 伴随全身炎症反应与肿瘤负荷敏感指标 |
| `ESR` | 红细胞沉降率 | mm/h | 0–20 | 活动期炎症指标，术后或 TKI 起效后常回落 |
| `Hb` | 血红蛋白 | g/L | 115–160 | 慢性炎症性贫血改善情况评估 |
| `PLT` | 血小板计数 | ×10⁹/L | 125–350 | 反应性血小板增多及治疗后回落监测 |
| `ALT` | 谷丙转氨酶 | U/L | 7–40 | 克唑替尼等 ALK TKI 肝功能安全性监测 |
| `AST` | 谷草转氨酶 | U/L | 13–35 | 协同评估 TKI 肝酶不良反应 |
| `ANC` | 中性粒细胞绝对值 | ×10⁹/L | 1.8–6.3 | TKI 骨髓抑制与感染风险监测 |
| `LESION_MAX` | 靶病灶最大径 | mm | 0（术后无残余） | 肺/腹腔增强 CT 或 MRI 复发与疗效评估 |

## 3. 官方参考文献入口
- NCCN Soft Tissue Sarcoma Guidelines (IMT Pathway)
- WHO Classification of Soft Tissue and Bone Tumours (5th ed.)
- Orphanet: Inflammatory Myofibroblastic Tumor (`ORPHA:178342`)
- PubMed: Crizotinib in ALK-rearranged IMT (CREATE / EORTC 90101 等)
