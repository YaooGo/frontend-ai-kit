# 大厂设计系统：布局与间距规范合集

整理自 6 个主流设计系统官方的**布局（Layout）**与**间距（Spacing）**核心规范，适合做前端界面搭建、Design Token 制定以及跨端响应式页面参考。

> 验证更新时间：2026-12-24

---

## 总览对比表

| # | 设计系统 | 核心主题 | 官方文档链接 | 基础模数 | 适用强项 |
| :-: | :--- | :--- | :--- | :---: | :--- |
| 1 | **Apple HIG** | 人机界面布局指南 | [Layout \| Apple HIG](https://developer.apple.com/design/human-interface-guidelines/layout) | 安全区 + 自适应边距 | iOS / macOS / iPadOS 视觉层级、留白与安全区 |
| 2 | **Material Design 3** | 自适应经典页面布局 | [Canonical Layouts \| M3](https://m3.material.io/foundations/layout/canonical-examples/overview) | 断点窗口（Compact / Medium / Expanded） | 手机 → 平板 → 桌面多端形态自适应 |
| 3 | **Microsoft Fluent 2** | 4px 间距体系 | [Layout \| Fluent 2](https://fluent2.microsoft.design/layout) | **4px**（含 2/6/10px 微调值） | 跨平台（Web / iOS / Android）精细间距阶梯 |
| 4 | **IBM Carbon** | 组件与页面间距标准 | [Spacing \| Carbon](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview) | **2 / 4 / 8px**（`rem` Token） | 区分「组件内间距」与「页面布局间距」及流式间距 |
| 5 | **Atlassian Design** | 项目间距 Token 规范 | [Spacing \| Atlassian](https://atlassian.design/foundations/spacing) | **8px**（`space.100`） | 清晰的百分比倍数 Token 命名，适合大型 B 端协作产品 |
| 6 | **Ant Design** | 24 栏栅格布局系统 | [Layout \| Ant Design](https://ant.design/docs/spec/layout)（[中文版](https://ant.design/docs/spec/layout-cn)） | **8px** + **24 栅格** | 高信息密度中后台管理系统的页面分割与响应式槽宽 |

---

## 逐项核心要点

### 1. Apple Human Interface Guidelines — 布局原则
- **链接**：[developer.apple.com/design/human-interface-guidelines/layout](https://developer.apple.com/design/human-interface-guidelines/layout)
- **核心要点**：
  - **安全区（Safe Area）与边距（Margins）**：严格避开灵动岛、刘海、底部指示条及系统导航栏；在安全区之内再保留统一的内容边距，确保跨设备与横竖屏的呼吸感。
  - **视觉层级（Visual Hierarchy）**：顺应自然阅读顺序（自上而下、从起始侧到结束侧），核心信息与主操作置于顶部与起始位置；用对齐表达平级关系，用缩进表达从属关系。
  - **分组与渐进式披露（Grouping & Progressive Disclosure）**：优先用留白（负空间）、卡片容器或细分隔线将相关控件分组，次要信息按需展开，避免界面拥挤。

---

### 2. Google Material Design 3 — 自适应经典布局（Canonical Layouts）
- **链接**：[m3.material.io/foundations/layout/canonical-examples/overview](https://m3.material.io/foundations/layout/canonical-examples/overview)
- **核心要点**：基于屏幕宽度断点（Compact / Medium / Expanded），抽象出 3 种可复用的跨端自适应页面骨架：
  1. **List-Detail（列表-详情）**：邮件、聊天、设置页常用。小屏单栏跳转，中/大屏左右分栏同屏展示。
  2. **Supporting Pane（辅助面板）**：文档编辑器 + 评论/属性栏、视频播放 + 播放列表。小屏折叠为底部抽屉（Bottom Sheet）或次级页，大屏常驻主内容一侧。
  3. **Feed（信息流网格）**：资讯、图库、卡片流。小屏单列铺满，中/大屏自动重排为多列网格。

---

### 3. Microsoft Fluent 2 — 4px 间距体系
- **链接**：[fluent2.microsoft.design/layout](https://fluent2.microsoft.design/layout)
- **核心要点**：
  - **4px 基础单位**：全局间距阶梯以 4px 为基本递增步长，降低设计与开发沟通成本。
  - **视觉微调值（2 / 6 / 10px）**：在 4px 倍数之外，特意保留 `2px`、`6px`、`10px` 作为光学微调（Nudge），用于补偿图标自带内边距，使图文视觉对齐到 4px 网格。
  - **多端单位映射**：统一一套阶梯数值，在不同端分别映射为 Web React 的 `px`、iOS 的 `pt`、Android 的 `dp`。

---

### 4. IBM Carbon — 组件与页面间距标准
- **链接**：[carbondesignsystem.com/building-blocks/foundations/spacing/overview](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview)
- **核心要点**：
  - **13 级静态间距 Token（`@carbon/layout`）**：以 16px 根字号折算 `rem`，覆盖 2px 到 160px：
    - 组件内部常用：`$spacing-01`（2px）、`$spacing-02`（4px）、`$spacing-03`（8px）、`$spacing-04`（12px）、`$spacing-05`（16px）
    - 区块/页面布局常用：`$spacing-06`（24px）、`$spacing-07`（32px）、`$spacing-08`（40px）、`$spacing-09`（48px）、`$spacing-10`（64px）、`$spacing-11`（80px）、`$spacing-12`（96px）、`$spacing-13`（160px）
  - **流式间距（Fluid Spacing）**：额外提供 `$fluid-spacing-01` ~ `$fluid-spacing-04`，随视口宽度动态缩放。

---

### 5. Atlassian Design System — 项目间距 Token 管理规范
- **链接**：[atlassian.design/foundations/spacing](https://atlassian.design/foundations/spacing)
- **核心要点**：
  - **8px 为基准单位（`space.100`）**：所有 Token 以基准值的百分比命名，语义直观、易于心算和团队强制统一：
    - `space.025` = 0.25× = `2px`（`0.125rem`）
    - `space.050` = 0.5× = `4px`（`0.25rem`）
    - `space.100` = 1× = `8px`（`0.5rem`，基准）
    - `space.200` = 2× = `16px`（`1rem`）
    - 往上延伸至 `space.1000` = 10× = `80px`（`5rem`）
  - **工程落地**：强调在代码中全面用 Token 替代硬编码像素值，便于全局密度切换与设计审查。

---

### 6. Ant Design — 24 栏栅格布局系统
- **链接**：[ant.design/docs/spec/layout](https://ant.design/docs/spec/layout)（中文版：[ant.design/docs/spec/layout-cn](https://ant.design/docs/spec/layout-cn)）
- **核心要点**：
  - **8px 模数**：所有间距与元素尺寸以 `8px` 为基数（如小 `8px`、中 `16px`、大 `24px`，遵循 $y = 8 + 8n$），避免高分屏出现亚像素模糊。
  - **24 栅格系统**：相比传统 12 栅格，24 等分可同时支持 2/3/4/6/8/12 等多种复杂列比，非常适合中后台高信息密度表单、卡片与仪表盘。
  - **动态列宽 + 固定槽宽（Gutter）**：窗口在同断点内缩放时，列宽自适应伸缩，而列间距（Gutter）保持固定（推荐 $16 + 8n$，如 `16px` / `24px` / `32px`），也支持按断点响应式配置 `{ xs: 8, sm: 16, md: 24, lg: 32 }`。

---

## 实战落地总结（一套可直接复用的通用规范）

如果要在自己的前端项目（如 React + Tailwind CSS）里吸取这 6 家的精华，可以直接收敛成 4 条规则：

1. **间距基准**：全局采用 **4px / 8px 体系**（组件内部用 `4 / 8 / 12 / 16px`，区块之间用 `24 / 32 / 48px`，图标光学微调用 `2 / 6px`），与 Tailwind 默认 `1 = 4px` 天然一致。
2. **页面骨架**：按 Material Design 3 的 **List-Detail / Supporting Pane / Feed** 三种模式设计响应式断点切换，避免只做简单等比缩放。
3. **中后台栅格**：复杂表单和看板采用 Ant Design 的 **24 栏 + 固定 Gutter（16px / 24px）** 思路。
4. **视觉与安全区**：遵循 Apple HIG 的留白分组、渐进披露与移动端 `env(safe-area-inset-*)` 安全区适配。
5. **同心圆角法则（`r = R - p`）**：嵌套容器严格满足 `内圆角 = 外圆角 - 内边距`（例如外框 `32px`、内边距 `8px` → 内卡片 `24px` → 再内嵌 `8px` → 胶囊 `16px`；或 `32 - 16 = 16`、`16 - 8 = 8`），用 `calc(var(--radius-outer) - var(--padding))` 保证拐角视觉等距。
