/* 小肌宝（ImtPal）· 炎性肌纤维母细胞瘤工作台 · 唯一演示数据源（合成示例） */
(function (global) {
  'use strict';

  var APP_INFO = {
    slug: 'imt',
    brandZh: '小肌宝',
    brandEn: 'ImtPal',
    title: '小肌宝 · 炎性肌纤维母细胞瘤工作台',
    version: '0.1.0',
    notice: '以下「合成示例」档案仅供界面演示，不代表真实病例；所有指标参考范围与研究对照均需专科医生核对。'
  };

  var METRIC_GROUPS = [
    { key: 'inflammation', title: '全身炎症指标（CRP / ESR）', order: 1, desc: 'IMT 常伴随全身炎症反应，术后或 TKI 起效后 CRP 与血沉常同步回落' },
    { key: 'hematology', title: '血象与贫血改善（Hb / PLT / ANC）', order: 2, desc: '监测慢性炎症性贫血改善、反应性血小板升高回落及靶向期中性粒细胞安全' },
    { key: 'hepatic', title: '靶向肝酶安全监测（ALT / AST）', order: 3, desc: '克唑替尼/阿来替尼等 ALK TKI 用药期间常规肝功能安全性随访' },
    { key: 'burden', title: '影像病灶最大径（CT / MRI）', order: 4, desc: '肺/支气管、腹膜后/肠系膜靶病灶最大径（mm）动态随访' }
  ];

  var METRIC_DEFS = [
    { code: 'crp', title: 'C反应蛋白 CRP', unit: 'mg/L', group: 'inflammation', kind: 'numeric', refRange: '0–10' },
    { code: 'esr', title: '红细胞沉降率 ESR', unit: 'mm/h', group: 'inflammation', kind: 'numeric', refRange: '0–20' },
    { code: 'hb', title: '血红蛋白 Hb', unit: 'g/L', group: 'hematology', kind: 'numeric', refRange: '115–160' },
    { code: 'plt', title: '血小板计数 PLT', unit: '×10⁹/L', group: 'hematology', kind: 'numeric', refRange: '125–350' },
    { code: 'alt', title: '谷丙转氨酶 ALT', unit: 'U/L', group: 'hepatic', kind: 'numeric', refRange: '7–40' },
    { code: 'ast', title: '谷草转氨酶 AST', unit: 'U/L', group: 'hepatic', kind: 'numeric', refRange: '13–35' },
    { code: 'anc', title: '中性粒细胞 ANC', unit: '×10⁹/L', group: 'hematology', kind: 'numeric', refRange: '1.8–6.3' },
    { code: 'lesion_mm', title: '肺/腹腔病灶最大径', unit: 'mm', group: 'burden', kind: 'numeric', refRange: '基线动态对照' }
  ];

  var PROFILES = {
    'imt-a': {
      profileKey: 'imt-a',
      name: '周小桐（合成示例 · 左肺下叶 R0 + ALK 融合随访期）',
      tag: '合成示例 · R0 术后随访期',
      is_demo: 1,
      createdOn: '2026-06-15',
      meta: {
        stageLabel: '19 岁 · 左肺下叶 IMT 胸腔镜切除术后第 5 个月（R0 切缘 · 合成示例）',
        subtypeNote: '经典型 IMT（左肺下叶 34mm 孤立结节，胸腔镜下肺叶切除 R0 阴性切缘，NGS 确认 EML4-ALK 融合）',
        conditionNote: '炎性肌纤维母细胞瘤（左肺下叶 · EML4-ALK 融合 · R0 术后）',
        geneSymbol: 'EML4-ALK 融合阳性',
        genomicStatus: '已确认 ALK (D5F3) IHC 强阳性 + NGS 检出 EML4-ALK 融合，切缘 R0',
        preferInterventional: false
      },
      actionPlan: [
        '按每 6 个月复查胸部薄层平扫+增强 CT，确认左肺术后术区及纵隔无复发征象',
        '复查 CRP、ESR 及血常规（Hb/PLT），核对术后炎症反应持续平稳',
        '妥善保管病理蜡块与 NGS 融合报告原件，以备跨院随访调阅'
      ],
      genetics: [
        { id: 'ga-1', date: '2026-06-20', gene: 'ALK (D5F3)', variant: 'IHC 胞浆弥漫强阳性；SMA (+)、Desmin 局灶 (+)', zygosity: '免疫组化阳性', acmg: '病理特征性表达', pathway: 'ALK 激酶通路', status: '已确认', source: '示例胸科医院病理科' },
        { id: 'ga-2', date: '2026-06-26', gene: 'EML4-ALK', variant: 'RNA-NGS 检出 EML4 exon 6 - ALK exon 20 融合', zygosity: '驱动融合', acmg: '已确认', pathway: 'ALK 融合信号激活', status: '已确认', source: '示例分子病理中心' }
      ],
      labs: [
        { id: 'la-1', code: 'crp', value: 42.5, unit: 'mg/L', date: '2026-06-12', org: '示例胸科医院', method: '免疫比浊法', refRange: '0–10', source: '术前基线' },
        { id: 'la-2', code: 'crp', value: 11.2, unit: 'mg/L', date: '2026-07-18', org: '示例胸科医院', method: '免疫比浊法', refRange: '0–10', source: '术后1月复查' },
        { id: 'la-3', code: 'crp', value: 3.4, unit: 'mg/L', date: '2026-10-20', org: '示例胸科医院', method: '免疫比浊法', refRange: '0–10', source: '术后4月随访' },
        { id: 'la-4', code: 'esr', value: 54, unit: 'mm/h', date: '2026-06-12', org: '示例胸科医院', method: '魏氏法', refRange: '0–20', source: '术前基线' },
        { id: 'la-5', code: 'esr', value: 18, unit: 'mm/h', date: '2026-07-18', org: '示例胸科医院', method: '魏氏法', refRange: '0–20', source: '术后1月复查' },
        { id: 'la-6', code: 'esr', value: 9, unit: 'mm/h', date: '2026-10-20', org: '示例胸科医院', method: '魏氏法', refRange: '0–20', source: '术后4月随访' },
        { id: 'la-7', code: 'hb', value: 104, unit: 'g/L', date: '2026-06-12', org: '示例胸科医院', method: '血常规', refRange: '115–160', source: '术前贫血' },
        { id: 'la-8', code: 'hb', value: 128, unit: 'g/L', date: '2026-10-20', org: '示例胸科医院', method: '血常规', refRange: '115–160', source: '术后恢复' },
        { id: 'la-9', code: 'plt', value: 396, unit: '×10⁹/L', date: '2026-06-12', org: '示例胸科医院', method: '血常规', refRange: '125–350', source: '术前反应性升高' },
        { id: 'la-10', code: 'plt', value: 242, unit: '×10⁹/L', date: '2026-10-20', org: '示例胸科医院', method: '血常规', refRange: '125–350', source: '术后恢复正常' },
        { id: 'la-11', code: 'alt', value: 18, unit: 'U/L', date: '2026-10-20', org: '示例胸科医院', method: '肝功能', refRange: '7–40', source: '常规随访' },
        { id: 'la-12', code: 'ast', value: 21, unit: 'U/L', date: '2026-10-20', org: '示例胸科医院', method: '肝功能', refRange: '13–35', source: '常规随访' },
        { id: 'la-13', code: 'anc', value: 3.6, unit: '×10⁹/L', date: '2026-10-20', org: '示例胸科医院', method: '血常规', refRange: '1.8–6.3', source: '常规随访' },
        { id: 'la-14', code: 'lesion_mm', value: 34, unit: 'mm', date: '2026-06-10', org: '示例胸科医院影像科', method: '胸部增强 CT', refRange: '基线动态对照', source: '术前肿物最大径' },
        { id: 'la-15', code: 'lesion_mm', value: 0, unit: 'mm', date: '2026-10-20', org: '示例胸科医院影像科', method: '胸部增强 CT', refRange: '0（术后无残余）', source: '术后 R0 无残余病灶' }
      ],
      treatments: [
        { id: 'ta-1', kind: 'surgery', date: '2026-06-15', endDate: '2026-06-15', title: '胸腔镜左肺下叶切除术（R0 阴性切缘）', category: '手术记录', detail: '完整切除左肺下叶 34mm IMT 病灶，支气管及血管切缘阴性（R0），未见纵隔淋巴结受累', status: '已完成', org: '示例胸科医院胸外科', adverseNote: '术后恢复顺利，无需辅助放化疗' },
        { id: 'ta-2', kind: 'followup', date: '2026-10-20', endDate: '', title: '术后第 4 个月胸部增强 CT 与炎症指标复查', category: '影像随访', detail: '术区呈术后改变，未见新发结节或局部复发征象；CRP 降至 3.4 mg/L，Hb 升至 128 g/L', status: '已完成', org: '示例胸科医院门诊', adverseNote: '拟于术后 10 个月再次复查胸部 CT' }
      ],
      questions: [
        { id: 'qa-1', date: '2026-10-22', text: 'R0 切除后前 2 年胸部 CT 复查间隔是每 3 个月还是每 6 个月更合适？', status: '待问医生', is_private: false },
        { id: 'qa-2', date: '2026-10-22', text: '日常随访除了胸部 CT，每次是否都需要同步查 CRP 和血沉？', status: '待问医生', is_private: false }
      ],
      hospitals: [
        { id: 'ha-1', name: '示例胸科医院（胸外科 / 肉瘤 MDT）', role: '手术与随访主诊中心', note: '已完成 R0 手术与 EML4-ALK NGS 检测' }
      ],
      reports: [
        { id: 'ra-1', title: '左肺下叶切除病理及 EML4-ALK NGS 报告', date: '2026-06-26', type: '病理与分子报告', status: '已整理', source: '手工录入（合成示例）' },
        { id: 'ra-2', title: '术后 4 个月胸部增强 CT 复查报告', date: '2026-10-20', type: '影像报告', status: '已整理', source: '手工录入（合成示例）' }
      ],
      mind: [
        { id: 'ma-1', kind: 'burden', role: '患者本人', date: '2026-10-20', text: '看到 CRP 和血红蛋白都恢复正常，松了一口气，希望接下来每次复查都能平平安安。', impact: '随访安心感提升', is_private: false }
      ],
      savedTrials: []
    },
    'imt-b': {
      profileKey: 'imt-b',
      name: '顾明川（合成示例 · 腹膜后 RANBP2-ALK 克唑替尼治疗期）',
      tag: '合成示例 · ALK 靶向治疗期',
      is_demo: 1,
      createdOn: '2026-05-08',
      meta: {
        stageLabel: '32 岁 · 腹膜后/肠系膜 EIMS（RANBP2-ALK）克唑替尼靶向第 20 周（合成示例）',
        subtypeNote: '上皮样炎性肌纤维母细胞肉瘤（EIMS 亚型，腹膜后包绕肠系膜上血管不可完整切除，RANBP2-ALK 核膜阳性）',
        conditionNote: '炎性肌纤维母细胞瘤（EIMS 亚型 · RANBP2-ALK 融合 · 不可切除）',
        geneSymbol: 'RANBP2-ALK 融合阳性',
        genomicStatus: '已确认 ALK IHC 核膜型强阳性 + FISH/NGS 检出 RANBP2-ALK 融合',
        preferInterventional: true
      },
      actionPlan: [
        '按医嘱规律口服克唑替尼 250 mg 每日两次，每 4 周复查肝酶（ALT/AST）与血常规（Hb/ANC/PLT）',
        '每 8–12 周复查腹盆腔增强 CT/MRI 评估腹膜后病灶最大径退缩情况，并对照 CRP/ESR',
        '在「临床研究」页持续关注二代/三代 ALK 抑制剂（阿来替尼/洛拉替尼）备用研究线索'
      ],
      genetics: [
        { id: 'gb-1', date: '2026-05-12', gene: 'ALK (核膜型)', variant: 'IHC 呈特征性核膜/核周强阳性，上皮样大细胞形态（EIMS）', zygosity: '免疫组化阳性', acmg: 'EIMS 典型表型', pathway: 'ALK 激酶通路', status: '已确认', source: '示例肿瘤中心病理科' },
        { id: 'gb-2', date: '2026-05-18', gene: 'RANBP2-ALK', variant: 'FISH 分离探针阳性（82%）+ NGS 检出 RANBP2-ALK 融合', zygosity: '驱动融合', acmg: '已确认', pathway: 'RANBP2-ALK 持续激活', status: '已确认', source: '示例分子病理实验室' }
      ],
      labs: [
        { id: 'lb-1', code: 'crp', value: 88.0, unit: 'mg/L', date: '2026-05-20', org: '示例肿瘤中心', method: '免疫比浊法', refRange: '0–10', source: '靶向基线' },
        { id: 'lb-2', code: 'crp', value: 24.5, unit: 'mg/L', date: '2026-07-01', org: '示例肿瘤中心', method: '免疫比浊法', refRange: '0–10', source: '克唑替尼第6周' },
        { id: 'lb-3', code: 'crp', value: 8.2, unit: 'mg/L', date: '2026-08-25', org: '示例肿瘤中心', method: '免疫比浊法', refRange: '0–10', source: '克唑替尼第14周' },
        { id: 'lb-4', code: 'crp', value: 5.1, unit: 'mg/L', date: '2026-10-15', org: '示例肿瘤中心', method: '免疫比浊法', refRange: '0–10', source: '克唑替尼第20周' },
        { id: 'lb-5', code: 'esr', value: 76, unit: 'mm/h', date: '2026-05-20', org: '示例肿瘤中心', method: '魏氏法', refRange: '0–20', source: '靶向基线' },
        { id: 'lb-6', code: 'esr', value: 32, unit: 'mm/h', date: '2026-07-01', org: '示例肿瘤中心', method: '魏氏法', refRange: '0–20', source: '克唑替尼第6周' },
        { id: 'lb-7', code: 'esr', value: 14, unit: 'mm/h', date: '2026-10-15', org: '示例肿瘤中心', method: '魏氏法', refRange: '0–20', source: '克唑替尼第20周' },
        { id: 'lb-8', code: 'hb', value: 96, unit: 'g/L', date: '2026-05-20', org: '示例肿瘤中心', method: '血常规', refRange: '115–160', source: '靶向基线贫血' },
        { id: 'lb-9', code: 'hb', value: 118, unit: 'g/L', date: '2026-08-25', org: '示例肿瘤中心', method: '血常规', refRange: '115–160', source: '克唑替尼第14周' },
        { id: 'lb-10', code: 'hb', value: 126, unit: 'g/L', date: '2026-10-15', org: '示例肿瘤中心', method: '血常规', refRange: '115–160', source: '克唑替尼第20周' },
        { id: 'lb-11', code: 'plt', value: 445, unit: '×10⁹/L', date: '2026-05-20', org: '示例肿瘤中心', method: '血常规', refRange: '125–350', source: '靶向基线' },
        { id: 'lb-12', code: 'plt', value: 268, unit: '×10⁹/L', date: '2026-10-15', org: '示例肿瘤中心', method: '血常规', refRange: '125–350', source: '克唑替尼第20周' },
        { id: 'lb-13', code: 'alt', value: 24, unit: 'U/L', date: '2026-05-20', org: '示例肿瘤中心', method: '肝功能', refRange: '7–40', source: '靶向基线' },
        { id: 'lb-14', code: 'alt', value: 58, unit: 'U/L', date: '2026-07-01', org: '示例肿瘤中心', method: '肝功能', refRange: '7–40', source: '克唑替尼第6周轻度升高' },
        { id: 'lb-15', code: 'alt', value: 36, unit: 'U/L', date: '2026-10-15', org: '示例肿瘤中心', method: '肝功能', refRange: '7–40', source: '护肝后回落' },
        { id: 'lb-16', code: 'ast', value: 22, unit: 'U/L', date: '2026-05-20', org: '示例肿瘤中心', method: '肝功能', refRange: '13–35', source: '靶向基线' },
        { id: 'lb-17', code: 'ast', value: 44, unit: 'U/L', date: '2026-07-01', org: '示例肿瘤中心', method: '肝功能', refRange: '13–35', source: '克唑替尼第6周轻度升高' },
        { id: 'lb-18', code: 'ast', value: 29, unit: 'U/L', date: '2026-10-15', org: '示例肿瘤中心', method: '肝功能', refRange: '13–35', source: '护肝后回落' },
        { id: 'lb-19', code: 'anc', value: 4.1, unit: '×10⁹/L', date: '2026-05-20', org: '示例肿瘤中心', method: '血常规', refRange: '1.8–6.3', source: '靶向基线' },
        { id: 'lb-20', code: 'anc', value: 2.3, unit: '×10⁹/L', date: '2026-10-15', org: '示例肿瘤中心', method: '血常规', refRange: '1.8–6.3', source: '克唑替尼第20周' },
        { id: 'lb-21', code: 'lesion_mm', value: 78, unit: 'mm', date: '2026-05-18', org: '示例肿瘤中心影像科', method: '腹盆腔增强 CT', refRange: '基线动态对照', source: '靶向治疗前基线' },
        { id: 'lb-22', code: 'lesion_mm', value: 49, unit: 'mm', date: '2026-08-25', org: '示例肿瘤中心影像科', method: '腹盆腔增强 CT', refRange: '基线动态对照', source: '克唑替尼第14周缩小' },
        { id: 'lb-23', code: 'lesion_mm', value: 38, unit: 'mm', date: '2026-10-15', org: '示例肿瘤中心影像科', method: '腹盆腔增强 CT', refRange: '基线动态对照', source: '克唑替尼第20周持续退缩' }
      ],
      treatments: [
        { id: 'tb-1', kind: 'surgery', date: '2026-05-10', endDate: '2026-05-10', title: '腹腔镜探查及腹膜后肿物活检术', category: '手术/活检', detail: '肿物包绕肠系膜上动脉根部无法完整切除，取足量组织明确 EIMS 与 RANBP2-ALK 融合', status: '已完成', org: '示例肿瘤中心腹盆外科', adverseNote: '术后切口愈合良好' },
        { id: 'tb-2', kind: 'targeted', date: '2026-05-25', endDate: '', title: '克唑替尼（Crizotinib）250 mg 每日两次口服', category: 'ALK 靶向治疗', detail: '针对 RANBP2-ALK 融合启动一线 ALK TKI 治疗，第 6 周 ALT 升至 58 U/L 后加用护肝药并回落', status: '进行中', org: '示例肿瘤中心软组织肿瘤内科', adverseNote: '偶有轻度闪光感与下肢水肿，可耐受' },
        { id: 'tb-3', kind: 'followup', date: '2026-10-15', endDate: '', title: '第 20 周腹盆腔增强 CT 疗效评估', category: '影像随访', detail: '腹膜后主病灶最大径由 78 mm 缩小至 38 mm，发热盗汗消失，CRP 降至 5.1 mg/L', status: '已完成', org: '示例肿瘤中心影像科', adverseNote: '继续当前剂量规律随访，评估后续转化切除时机' }
      ],
      questions: [
        { id: 'qb-1', date: '2026-10-16', text: '目前病灶已从 78 mm 缩到 38 mm，未来有没有机会通过 MDT 评估二次手术切除？', status: '待问医生', is_private: false },
        { id: 'qb-2', date: '2026-10-16', text: '如果后续出现克唑替尼耐药，建议优先检测耐药突变还是直接换用阿来替尼/洛拉替尼？', status: '待问医生', is_private: false }
      ],
      hospitals: [
        { id: 'hb-1', name: '示例肿瘤中心（软组织肉瘤内科 / MDT）', role: '靶向治疗主诊中心', note: '克唑替尼 250mg BID 规律随访中' }
      ],
      reports: [
        { id: 'rb-1', title: '腹膜后肿物活检 EIMS 病理与 RANBP2-ALK 报告', date: '2026-05-18', type: '病理与分子报告', status: '已整理', source: '手工录入（合成示例）' },
        { id: 'rb-2', title: '克唑替尼第 20 周腹盆腔增强 CT 评估报告', date: '2026-10-15', type: '影像报告', status: '已整理', source: '手工录入（合成示例）' }
      ],
      mind: [
        { id: 'mb-1', kind: 'burden', role: '患者本人', date: '2026-10-15', text: '高烧退了、肚子也不胀了，肿瘤缩小一半，虽然偶有转氨酶波动，但总算看到了希望。', impact: '治疗信心增强', is_private: false }
      ],
      savedTrials: []
    }
  };

  var FICTIONAL_TRIALS = [
    {
      nctId: 'DEMO-IMT-001',
      title: '【演示样例】ALK/ROS1 融合阳性炎性肌纤维母细胞瘤靶向治疗临床研究',
      status: 'RECRUITING',
      phase: 'Phase 2',
      conditions: ['Inflammatory Myofibroblastic Tumor'],
      interventions: ['Crizotinib / ALK TKI'],
      locations: ['示例肿瘤中心'],
      url: 'https://clinicaltrials.gov/',
      isFictional: true,
      note: '仅用于演示临床研究对照界面，不含真实临床登记号。'
    }
  ];

  var SNAPSHOT_META = {
    snapshotDate: '2026-11-27',
    recordCount: 0,
    relevant: 0,
    channels: [
      { sourceId: 'ctv', state: 'PENDING' }
    ]
  };

  var REAL_SAMPLE_TRIALS = [];

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  global.DEMO_DATA = {
    APP_INFO: APP_INFO,
    METRIC_GROUPS: METRIC_GROUPS,
    METRIC_DEFS: METRIC_DEFS,
    PROFILES: PROFILES,
    FICTIONAL_TRIALS: FICTIONAL_TRIALS,
    REAL_SAMPLE_TRIALS: REAL_SAMPLE_TRIALS,
    SNAPSHOT_META: SNAPSHOT_META,
    clone: clone,
    defaultProfile: 'imt-a'
  };
  global.IMTPAL_DEMO = global.DEMO_DATA;
})(typeof window !== 'undefined' ? window : globalThis);
