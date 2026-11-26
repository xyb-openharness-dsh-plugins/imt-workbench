# 交互设计规范（INTERACTION-DESIGN · 小肌宝 ImtPal）

1. **家族两栏布局（`business-first` + `customFrame: true`）**：左侧 `.sidebar`（248px 固定导航与档案切换卡，品牌角标「肌 · 小肌宝」），右侧 `.work-area`（`.topbar` 面包屑 + 资料目录胶囊 + 设置 + 大字 Aa + 主题色「AI 对话」+ 版本徽标 + 疾病概要 `?`），右侧可拖拽 AI 面板占比 `25%–45%`（主工作区默认 `0.65`）。
2. **8 项主导航与二级页签**：`overview`、`import`、`pathology`、`metrics`、`timeline`、`trials`、`care`、`records`；所有二级页签均使用 `role="tablist"` 与 `aria-selected`。
3. **3D 翻转指标卡**：8 项指标卡片支持点击/键盘翻转，正面展示最新值、单位、参考区间与变化趋势，背面展示 IMT 临床意义与复查提示。
4. **一图秀（One-Chart）**：`svg.chart` 采用 Fritsch–Carlson 单调三次样条插值 + 白边数据节点 + 末点垂直防碰撞标签（`placedLabels`），顶部独立治疗泳道（手术 / 克唑替尼等 TKI），开关泳道不改变数值曲线 `path[d]` 坐标。
5. **32 号折叠卡（`.fold-card`）**：治疗与随访时间轴采用可展开/收起的折叠卡片，默认展示关键时间节点与切缘/剂量摘要。
6. **响应式与无障碍**：390px 窄屏下自动切换为单栏抽屉导航，横向零溢出（`scrollWidth <= clientWidth`）。
