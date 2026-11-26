/* 36 号 · 疾病概要数据（小肌宝 ImtPal · 炎性肌纤维母细胞瘤） */
(function (global) {
  'use strict';

  global.DISEASE_PRIMER = {
    title: '炎性肌纤维母细胞瘤（Inflammatory Myofibroblastic Tumor, IMT）',
    subtitle: '第 ② 层患者向解释 · 不构成诊断或治疗选择 · 具体方案请以肉瘤/胸外科 MDT 与主诊医生评估为准',
    disclaimer: '本页仅用于帮助患者与照护者理解公开医学资料与就诊沟通背景；「选哪个方案 / 是否适合某项靶向或手术」固定出口：这一句需要问你的医生。',
    sections: [
      {
        id: 'definition',
        title: '定义',
        intro: '炎性肌纤维母细胞瘤（Inflammatory Myofibroblastic Tumor，IMT，罕见病 #42）是一种中间生物学行为的间叶源性梭形细胞肿瘤，由分化的肌纤维母细胞与浆细胞、淋巴细胞等炎性细胞浸润共同构成，偶有局部复发或罕见远处转移潜能。',
        points: [
          '好发于儿童与青壮年，可发生于全身各部位，最常见原发部位包括肺/支气管、腹腔肠系膜与网膜、腹膜后及盆腔/膀胱；部分患者伴随发热、乏力、贫血、CRP/ESR 升高及反应性血小板增多等全身炎症反应。',
          '约 50% 的 IMT 存在 2p23 染色体 ALK 基因重排（常见伴侣包括 EML4、TPM3、TPM4 及与侵袭性更强的上皮样炎性肌纤维母细胞肉瘤 EIMS 亚型相关的 RANBP2-ALK）；ALK 阴性病例中部分携带 ROS1、NTRK1/2/3 或 RET 激酶融合。',
          '本工作台仅记录已确认的病理免疫组化、FISH/NGS 融合基因、手术切缘与影像化验事实，不替代专科医生或肉瘤 MDT 的临床诊断。'
        ],
        sources: [
          {
            org: 'Orphanet',
            doc: 'Inflammatory myofibroblastic tumor (ORPHA:178342)',
            version: '官方罕见病知识库条目',
            url: 'https://www.orpha.net/en/disease/detail/178342',
            entry: true,
            kind: 'hub',
            note: 'Orphanet 公开罕见病知识库条目'
          },
          {
            org: 'WHO / IARC',
            doc: 'WHO Classification of Tumours: Soft Tissue and Bone Tumours (5th ed.)',
            version: 'WHO 软组织与骨肿瘤分类',
            url: 'https://tumourclassification.iarc.who.int/welcome/',
            entry: true,
            kind: 'hub',
            note: 'WHO 肿瘤分类官方入口（需订阅访问全文，本台未取得该版原件）'
          }
        ]
      },
      {
        id: 'evidence',
        title: '医学资料规范和指南情况',
        intro: 'NCCN 软组织肉瘤临床实践指南与 WHO 第 5 版软组织肿瘤分类均将 IMT 界定为具有克隆性激酶融合驱动特征的独立肿瘤实体，强调病理与分子融合检测的规范化。',
        points: [
          '病理与免疫组化：规范活检或切除标本常规评估 SMA、Desmin、ALK（D5F3/5A4）免疫组化；上皮样亚型（EIMS）常表现为核膜或核周 ALK 阳性染色。',
          '分子融合检测：对 ALK IHC 阴性或不典型病例，指南推荐采用 FISH 或 RNA-seq/NGS 检测 ALK、ROS1、NTRK1/2/3 与 RET 基因重排，以明确可靶向驱动融合及伴侣基因。',
          '切缘与影像随访：完整手术切除时需记录 R0/R1 切缘状态；术后或靶向治疗期间结合原发部位（胸部 CT、腹盆腔增强 CT/MRI）与炎症指标（CRP/ESR）规律随访。'
        ],
        sources: [
          {
            org: 'NCCN',
            doc: 'NCCN Clinical Practice Guidelines in Oncology: Soft Tissue Sarcoma (IMT Pathway)',
            version: 'NCCN 官方指南入口',
            url: 'https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1464',
            entry: true,
            kind: 'hub',
            note: 'NCCN 软组织肉瘤指南官方发布页（需注册登录获取全文）'
          }
        ]
      },
      {
        id: 'landscape',
        title: '目前治疗全景概要',
        ordering: {
          mode: 'source-order',
          sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/29669701/',
          rationale: '按局限期手术切除、ALK/ROS1/TRK 融合阳性靶向治疗及系统随访监测的公开指南顺序呈现，不作方案优劣排序'
        },
        intro: 'IMT 的临床管理依据原发部位可切除性与分子融合状态，在多学科评估下采取「完整手术切除 + 分子靶向治疗 + 炎症与安全监测」策略。',
        points: [
          '局限期手术切除：对于可切除的肺、肠系膜或膀胱等局部 IMT，完整手术切除（争取 R0 阴性切缘）是核心根治性手段；若能实现 R0 切除，术后通常以规律影像与炎症指标随访为主。',
          'ALK/ROS1 靶向治疗：对于不可切除、局部复发、转移性或 RANBP2-ALK 阳性的 EIMS 亚型，克唑替尼（Crizotinib）是公开研究证据最充分的 ALK/ROS1 TKI；耐药或特定情况由专科评估阿来替尼（Alectinib）、塞瑞替尼或洛拉替尼等二代/三代 ALK 抑制剂。',
          'NTRK/RET 融合及安全监测：NTRK 融合患者可由专科评估拉罗替尼或恩曲替尼。TKI 用药期间需监测肝酶（ALT、AST）、血象（Hb、ANC、PLT）及 CRP/ESR 炎症变化。以上全景仅列公开医学路径，不代表任何一项适合你，具体「是否适合某种手术或药物」，这一句需要问你的医生。'
        ],
        table: {
          head: ['临床阶段', '公开常见路径（不替代个体化医嘱）'],
          rows: [
            ['局限期 / 可切除', '规范病理与融合分型 + 完整手术切除（R0 切缘）+ 原发部位影像与 CRP/ESR 随访'],
            ['ALK / ROS1 融合不可切除或复发', '克唑替尼（Crizotinib）或二代/三代 ALK 抑制剂靶向治疗 + 肝酶/血象安全监测'],
            ['NTRK / RET 融合或融合阴性', '对应 TRK/RET 抑制剂或个体化化疗/局部处理（需肉瘤 MDT 评估）']
          ]
        },
        sources: [
          {
            org: 'The Lancet Respiratory Medicine / PubMed',
            doc: 'Crizotinib in patients with advanced, inoperable inflammatory myofibroblastic tumours (EORTC 90101 CREATE, PMID 29669701)',
            version: '2018 · PMID 29669701',
            url: 'https://pubmed.ncbi.nlm.nih.gov/29669701/',
            original: true,
            kind: 'fulltext',
            note: 'PubMed 官方题录与摘要页'
          }
        ]
      },
      {
        id: 'trend',
        title: '发展趋势',
        intro: '以下仅列已发表或已公开登记的客观临床研究与分子分型进展，不作疗效推荐或预后推断。',
        points: [
          'EORTC 90101 CREATE 长期随访（2021 年，PMID 34392187）：在 ALK 阳性的晚期不可切除 IMT 队列中，克唑替尼展现出持久的客观缓解与疾病控制，进一步巩固了融合基因检测在 IMT 中的核心地位。',
          '多激酶融合谱拓展：RNA-seq/NGS 的广泛使用使得更多 ALK 阴性 IMT 检出 ROS1、NTRK1/2/3、RET 甚至 PDGFRB 融合，推动精准靶向覆盖。',
          '新一代靶向与耐药克服：针对克唑替尼继发耐药突变或 EIMS 侵袭性亚型，二代/三代 ALK 抑制剂（阿来替尼、洛拉替尼等）及联合方案临床研究正在持续开展。'
        ],
        sources: [
          {
            org: 'European Journal of Cancer / PubMed',
            doc: 'Long-term efficacy update of crizotinib in patients with advanced, inoperable inflammatory myofibroblastic tumour from EORTC trial 90101 CREATE (PMID 34392187)',
            version: '2021 · PMID 34392187',
            url: 'https://pubmed.ncbi.nlm.nih.gov/34392187/',
            original: true,
            kind: 'fulltext',
            note: 'PubMed 官方题录与摘要页'
          }
        ]
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
