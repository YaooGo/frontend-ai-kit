# AI 前端开发与审美沉淀规范（Direct Apply Spec）

> **用途**：在让 AI 构建或重构任何 Web 前端项目时，直接引用本文件（或配合 [tokens/design-tokens.css](./tokens/design-tokens.css)）。它融合了 6 大设计系统的布局间距规则、13 套实测精选配色方案以及 10 个现代无样式开源组件库选型。

---

## 1. 布局与空间铁律（融合 Apple / M3 / Fluent 2 / Carbon / Atlassian / AntD）

1. **统一间距模数（4px / 8px 体系）**
   - 严禁随意写 `13px`、`17px`、`22px` 等魔法数字；全部使用 Design Token 或 Tailwind 标准刻度（`1 = 4px`）。
   - **组件内部间距**（IBM Carbon / Fluent 2）：`4px` / `8px` / `12px` / `16px`；图标与文字的光学微调允许使用 `2px` / `6px` / `10px`。
   - **区块与页面间距**（Atlassian / AntD）：卡片内边距常用 `16px` 或 `24px`，模块之间用 `24px` / `32px` / `48px`，落地页主区块之间用 `64px` / `80px`。
2. **响应式页面骨架（Material Design 3 Canonical Layouts）**
   - 根据页面信息结构先确定骨架，再做断点切换（Compact `<600px` / Medium `600–840px` / Expanded `>840px`）：
     - **List-Detail**（列表-详情）：收件箱、聊天、设置页；小屏单栏跳转，大屏左右双栏。
     - **Supporting Pane**（主内容 + 辅助面板）：编辑器、AI 对话 + 预览/大纲；小屏收起为 Drawer/Sheet，大屏侧边常驻。
     - **Feed**（信息流网格）：看板、图库、内容流；小屏单列，中大屏自适应多列。
3. **中后台栅格（Ant Design 24 栏思路）**
   - 复杂表单、仪表盘采用 12/24 等分思路：**同断点内列宽自适应，槽宽（Gutter）固定**（默认 `16px` 或 `24px`，响应式按 `xs: 8px / sm: 16px / md: 24px`）。
4. **视觉层级与安全区（Apple HIG）**
   - 重要信息与主操作置于顶部与起始侧；平级元素严格对齐，从属元素通过缩进或次级字色体现。
   - 优先用**留白（负空间）**和微弱背景差分组，避免过度堆叠粗边框和厚重阴影。
   - 移动端固定顶栏/底栏必须预留安全区：`env(safe-area-inset-top)` / `env(safe-area-inset-bottom)`。
5. **同心圆角法则（Concentric Border Radius：`r = R - p`）**
   - 任何嵌套卡片、弹窗内嵌输入框/按钮，**内层圆角必须等于外层圆角减去内边距**：`inner-radius = max(0, outer-radius - padding)`，确保内外圆弧圆心重合、拐角留白厚度处处一致，不出现「捏扁/厚薄不均」的廉价感。
   - 推荐直接用 CSS 变量计算：`--r-outer: 32px; --pad: 16px; border-radius: calc(var(--r-outer) - var(--pad));`
   - 常用嵌套阶梯：`32 → (p 8) → 24 → (p 8) → 16 → (p 8) → 8`，或 `28 → (p 12) → 16`，或 `24 → (p 12) → 12`。

---

## 2. 色彩系统与选色规则（告别默认「AI 紫蓝模板味」）

制作新页面前，**先根据产品气质从 [PALETTES.md](./PALETTES.md) 中选定 1 套主题**，通过 [tokens/design-tokens.css](./tokens/design-tokens.css) 的语义化变量（`--bg`、`--surface`、`--fg`、`--muted`、`--accent`、`--accent-fg`、`--border`）驱动全站：

- **工具 / 文档 / 极简专业站**：优先 `swiss-signal`（冷感纸白 `#EAEAEA` + 碳黑 `#111111` + 信号红 `#D53740`）或 `indigo-pop`（白底 + 深靛蓝 `#2E4980` + 朱橘 `#F3693A`）。
- **博客 / 内容 / 独立产品**：优先 `matcha-editorial`（羊皮纸米 `#E7DBB8` + 浓黑 `#121212` + 抹茶绿 `#A4CE46`）或 `apricot-klein`（暖杏 `#F6D3A9` + 克莱因蓝 `#2E3192`）。
- **暗黑 AI / 开发者 / 创意软件**：优先 `flux-dark`（深空黑 `#02070A` + 电蓝 `#0297DE` + 暖橙 `#FC734D`）或 `midnight-opera`（午夜黑 `#0E0E16` + 银白 `#E7E7E7` + 电光紫 `#715CB2`）。
- **企业级 SaaS / 健康 App 落地页**：优先 `solix-blue`（深蓝 `#09318D` + 白 + 糖粉 `#FD91CC`）或 `sky-pink`（晴空蓝 `#0593C6` + 白 + 热粉 `#D83995`）。
- **活动海报 / 潮牌 / Web3 / 新粗野主义**：优先 `brutalist-chrome`、`club-punk`、`sunlit-ginkgo`、`sunset-iris`、`blazing-botanical`。

**硬性色彩纪律**：
1. 严格遵守 **60-30-10**（60% 背景留白 / 30% 内容结构 / 10% 强调与 CTA）。
2. 正文对比度必须满足 **WCAG AA（≥ 4.5:1）**；亮黄/荧光绿/浅粉严禁直接做白底正文色。
3. 若选用高饱和海报色，正文阅读区与复杂表单区应使用中性卡片底色托底，保证长时间阅读不刺眼。
4. **磨砂液态玻璃（Frosted Liquid Glass）质感规范**：使用玻璃卡片/导航栏时，不要只做单薄的透明 `blur`，应叠加「深层漫反射模糊（`blur(38px) saturate(168%)`）+ 细腻微粒磨砂噪点层（SVG `feTurbulence` 5%–9% overlay）+ 柔和顶边丝绒棱线高光」，搭配背景柔和光斑实现高级雾面折射，详见 [tokens/liquid-glass.css](./tokens/liquid-glass.css)。

---

## 3. 首选现代组件栈（React + Tailwind / Headless 优先）

遇到以下常见交互时，**优先直接选用成熟的 Headless / Unstyled 开源库**，不要手搓简陋版本或引入整套笨重样式库（详见 [README.md](./README.md)）：

| 场景 | 首选库 | 安装命令 | 说明 |
| :--- | :--- | :--- | :--- |
| 消息弹窗（Toast） | **Sonner** | `npm i sonner` | 支持 Promise 状态流转与堆叠动效 |
| 全局搜索 / `⌘K` 面板 | **cmdk** | `npm i cmdk` | 模糊搜索、键盘导航、分组子菜单 |
| 验证码输入（OTP） | **input-otp** | `npm i input-otp` | 单 `<input>` 驱动，完美支持粘贴与短信填充 |
| 数字滚动动效 | **NumberFlow** | `npm i @number-flow/react` | 价格/KPI/仪表盘数字丝滑过渡 |
| 轮播图 | **Embla Carousel** | `npm i embla-carousel-react` | 零依赖、触摸精度极佳、插件化 |
| 拖拽排序 / 看板 | **dnd kit** | `npm i @dnd-kit/core @dnd-kit/sortable` | 鼠标/触摸/键盘全无障碍拖拽 |
| 日历 / 日期范围选择 | **React DayPicker** | `npm i react-day-picker` | 支持单选/多选/Range 与国际化 |
| 拖拽上传文件 | **react-dropzone** | `npm i react-dropzone` | 轻量 Hook，处理拖拽区与 MIME/大小校验 |
| 复杂表格 / 数据网格 | **TanStack Table** | `npm i @tanstack/react-table` | Headless 排序/筛选/分组/分页/列固定 |
| 气泡提示 / 浮层定位 | **Floating UI** | `npm i @floating-ui/react` | Tooltip/Popover/Dropdown 碰撞翻转定位 |

---

## 4. AI 交付前自检清单

- [ ] **主题明确**：已选定具体 `data-theme` 配色并映射到 CSS 变量，没有写死零散色值。
- [ ] **对比度达标**：所有文字、占位符、按钮在当前背景下清晰可读。
- [ ] **间距一致**：全部落在 4px/8px 阶梯，留白有呼吸感，模块边界清晰。
- [ ] **多端自适应**：检查桌面宽屏与移动端窄屏，无横向溢出、无文字挤压或被安全区遮挡。
- [ ] **交互完整**：悬浮（hover）、聚焦（focus-visible）、加载（loading）、空状态（empty）与错误提示（Sonner）齐备。
