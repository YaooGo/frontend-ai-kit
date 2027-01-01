# AI 前端开发与审美沉淀规范（Direct Apply Spec）

> **用途**：在让 AI 构建或重构任何 Web 前端项目时，直接引用本文件（或配合 [tokens/design-tokens.css](./tokens/design-tokens.css)）。它融合了 6 大设计系统的布局间距规则、16 套实测精选配色方案、33 个现代开源组件库选型与 17 个反模板味 AI 前端设计 Skills。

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

## 2. 色彩系统与克制美学（告别花里胡哨与「AI 紫蓝模板味」）

**默认首选：冷静极简中性层次（`fintech-precision`）**
做工具、SaaS、金融、后台或表单交互界面时，**默认采用克制、高信噪比的中性白灰层级**，不要满屏堆砌彩色渐变或霓虹光晕：
- **画布底色**：`#F4F5F8`（冷静浅灰白）
- **主卡片**：`#FFFFFF` + 极细描边 `1px solid rgba(15, 23, 42, 0.07)` + 轻柔投影
- **嵌套凹槽**（如金额输入区、信息分组块）：`#F3F5F9`（配合同心圆角 `r = R - p`）
- **内嵌浮起控件**（如币种/下拉胶囊）：`#FFFFFF` + `1px solid rgba(15, 23, 42, 0.06)`
- **主按钮 / 主文字**：深石板墨色 `#171C28`（文字）与 `linear-gradient(180deg, #353D52, #232938)`（主按钮），仅在状态/到账/成功等处点缀极少量的语义绿 `#168356`。
- **暗色技术区 / 暗黑模式**：哑光炭黑 `#111318` 底 + `#1A1E28` 卡片 + `#E8ECF4` 文字，同样克制低饱和。

若产品需要更强的品牌色彩个性，再从 [PALETTES.md](./PALETTES.md) 选定 1 套主题，通过 [tokens/design-tokens.css](./tokens/design-tokens.css) 的语义化变量驱动：
- **极简 / 文档 / 工具站**：`fintech-precision`（默认冷静石板白）、`swiss-signal`、`indigo-pop`
- **博客 / 内容 / 独立产品**：`matcha-editorial`、`apricot-klein`
- **暗黑 AI / 开发者 / 创意软件**：`midnight-opera`、`flux-dark`
- **品牌官网 / 营销海报**：`solix-blue`、`sky-pink`、`brutalist-chrome`、`sunlit-ginkgo`、`sunset-iris`、`club-punk`、`blazing-botanical`

**硬性色彩纪律**：
1. 严格遵守 **60-30-10**（或极简中性 **90-8-2**：90% 中性白灰留白、8% 深石板结构、2% 语义点缀）。
2. 正文对比度必须满足 **WCAG AA（≥ 4.5:1）**；亮黄/荧光绿/浅粉严禁直接做白底正文色。
3. 严禁无节制地把高饱和色块铺满整个页面；品牌色只做克制的焦点或局部色卡点缀。
4. **轻量磨砂细节**：悬浮导航栏或浮层可用克制的浅色半透明毛玻璃（`rgba(255,255,255,0.82)` + `blur(20px)` + 1px 细描边）；仅在需要展示沉浸式玻璃材质时再启用 [tokens/liquid-glass.css](./tokens/liquid-glass.css)。

---

## 3. 首选现代组件栈（React + Tailwind / Headless 优先）

按三大核心价值选型，优先使用成熟开源库，避免让 AI 手搓高 Bug 率的底层交互（详见 [README.md](./README.md)）：

- **一、让交互体验更舒服**：`cmdk`（⌘K 全局命令面板）、`Sonner`（消息堆叠通知）、`Floating UI`（防遮挡智能浮层定位）
- **二、提升页面视觉质感**：`NumberFlow`（数字滚动过渡）、`Embla Carousel`（触屏惯性轮播）
- **三、解决最容易让 AI 写出 Bug 的功能**：`TanStack Table`（排序筛选分页表格）、`dnd kit`（看板与列表拖拽）、`React Dropzone`（拖拽上传与校验）、`DayPicker`（单日/区间日历）、`Input OTP`（6 格验证码焦点与粘贴）

**按网站类型推荐组合**：
- **SaaS 后台**：`cmdk` + `TanStack Table` + `Sonner` + `DayPicker`
- **产品官网**：`NumberFlow` + `Embla Carousel` + `Floating UI`
- **项目管理工具**：`dnd kit` + `DayPicker` + `TanStack Table`
- **登录注册及文件管理**：`Input OTP` + `React Dropzone` + `Sonner`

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

### 微交互与动效库（打磨「点完那半秒」的手感）

| 场景 | 首选库 | 接入方式 | 说明 |
| :--- | :--- | :--- | :--- |
| 点击后半秒微交互 + MCP | **interior** | `claude mcp add --transport http interior https://www.interior.dev/api/mcp` | 单文件 headless hook + 组件，AI 可通过 MCP 直接调用 |
| 撒花 / 表情奖励反馈 | **react-rewards** | `npm i react-rewards` | 任务完成、提交成功时触发轻盈撒花/气球/表情 |
| 纯 CSS 加载指示器 | **SpinKit** | `npm i spinkit` | 轻量纯 CSS 加载动画，替代呆板转圈 |
| 会动的 Lucide 图标 | **lucide-animated** | `lucide-animated.com`（shadcn 复制） | 悬浮/触发带细腻小动作的动态图标 |
| 动态天气图标 | **Meteocons** | `npm i @bybas/weather-icons` | 手绘 SVG / Lottie 动态天气图标 |
| 纯 CSS 属性微交互 | **Micron** | `npm i webkul-micron` | 加 `data-micron` 属性即得抖动、弹跳、果冻效果 |
| 流光边框 / 高级动效组件 | **Magic UI** | `magicui.design`（shadcn 复制） | 流光边框、光晕按钮、Marquee 等动效组件 |
| 丝滑动效 UI 套件 | **SmoothUI** | `smoothui.dev`（复制即用） | React + Tailwind + Motion 动效按钮/卡片/弹窗 |
| Tailwind 声明式动画 | **tailwindcss-motion** | `npm i -D tailwindcss-motion` | 无需手写 `@keyframes`，直接用 class 组合动画 |
| 弹簧与布局让位引擎 | **Motion** | `npm i motion` | 一行 `layout` 实现面板伸缩与相邻元素平滑让位，现代 React 动画基石 |
| 克制文字入场 + MCP | **React Bits** | `npx shadcn@latest add @react-bits/SplitText-TS-TW` | 220+ 开源 React 动效组件与背景库（支持 MCP）；**须克制选用文字入场与极低速底图** |
| shadcn 原语无缝动效 | **Animate UI** | `npx @animate-ui/cli@latest animate all` | 基于 Motion 为 Radix / Base UI / shadcn/ui 注入开关回弹与按钮等待完成态 |

### 生产级韧性与体验兜底（查漏补缺 · 10 项工程保障）

| 场景 | 首选库 | 安装命令 | 说明 |
| :--- | :--- | :--- | :--- |
| 图片加载占位 | **ThumbHash** | `npm i thumbhash` | ~25B 模糊占位图，彻底消除图片白块闪烁 |
| 极轻量保存提示 | **react-hot-toast** | `npm i react-hot-toast` | <5KB 极简保存/Promise 状态提示 |
| 断网重试与缓存 | **TanStack Query** | `npm i @tanstack/react-query` | 断网自动退避重试、后台静默刷新与乐观更新 |
| 大文件断点续传 | **Uppy** | `npm i @uppy/core @uppy/tus` | Tus 协议分片上传与断网续传 |
| 组件报错兜底 | **react-error-boundary** | `npm i react-error-boundary` | 局部异常隔离与一键恢复，杜绝整页白屏 |
| 纯前端模糊搜索 | **Fuse.js** | `npm i fuse.js` | 零依赖拼写容错搜索（Apache-2.0） |
| 表单与接口校验 | **Zod** | `npm i zod` | TypeScript 优先 Schema 校验与类型推导 |
| 撤销 / 重做 | **Zundo** | `npm i zundo zustand` | <700B 的 Zustand Undo/Redo 时间旅行中间件 |
| 无操作超时退出 | **react-idle-timer** | `npm i react-idle-timer` | 敏感后台无操作倒计时提醒与自动安全登出 |
| 默认头像生成 | **Boring Avatars** | `npm i boring-avatars` | 根据用户名与配色自动生成极简几何 SVG 头像 |

### AI Agent 专属交互组件（1 项）

| 场景 | 首选库 | 接入方式 | 说明 |
| :--- | :--- | :--- | :--- |
| AI Agent 交互组件 + MCP | **affectUI** | `npx shadcn@latest add https://www.affectui.com/r/tool-call-card.json` | 专为 Agent 打造的 React 19 单文件组件（Tool Call Card / Decision Inbox / Agent Tree / Trace Waterfall），零外部样式配置，支持 shadcn 与 MCP |

### AI 前端设计 Skills（17 个 · 防「AI Slop」、动效、Logo、蓝图与记忆）

> **防冲突建议**：不要把 17 个全部全局启用，按职责互补组合最稳：**1 份大牌参考**（`awesome-design-md`）+ **1 个主风格基调**（落地页选 `taste-skill / hallmark`，中后台选 `no-slop-ui`，综合选 `ui-ux-pro-max-skill`）+ **1 个动效手感**（`emilkowalski/skills` / `transitions.dev` / `gsap-skills`）+ **常驻自查与记忆**（`impeccable` / `vercel-labs/agent-skills` + `interface-design`），按需启用 `logo-design-skill` 与 `dimensional-drawing`。

| 定位 | 仓库 | Stars | 擅长场景 |
| :--- | :--- | --: | :--- |
| 官方标准 | [anthropics/skills](https://github.com/anthropics/skills) | 212.7k | 官方 Agent Skills 规范与参考范式 |
| UX 规则 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 173.6k | 多端/多行业 UI/UX 设计智能知识库 |
| 大牌说明书 | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 150.0k | 130+ 大牌（Apple / Linear / Stripe 等）配色字体间距 `DESIGN.md` |
| 落地页审美 | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | 134.1k | 艺术指导 + 参考图锚定 + 浏览器视觉自检 |
| 自查评审 | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 131.5k | `polish / bolder / critique / audit` 拦截低质模板味 |
| 品牌官网 | [Nutlope/hallmark](https://github.com/Nutlope/hallmark) | 73.0k | 品牌叙事与高辨识度官网设计 |
| 动效打磨 | [emilkowalski/skills](https://github.com/emilkowalski/skills) | 68.6k | Sonner 作者沉淀的物理动效与微交互手感 |
| 官方规范自查 | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | 36.6k | Vercel 官方 Skills，逐条审查间距、对齐、交互态与无障碍 |
| GSAP 官方动效 | [greensock/gsap-skills](https://github.com/greensock/gsap-skills) | 20.8k | GreenSock 官方 GSAP 技能，掌握 ScrollTrigger 与时间轴编排 |
| Google 说明书 | [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills) | 19.2k | Google Labs 官方 Stitch MCP 技能，先出设计说明书管住审美 |
| SVG Logo 设计 | [kaankiziltug/logo-design-skill](https://github.com/kaankiziltug/logo-design-skill) | 10.5k | 内置 1,400+ Logo 参考库、SVG 几何打磨与可用性测试工具 |
| 66 种过渡 | [Jakubantalik/transitions.dev](https://github.com/Jakubantalik/transitions.dev) | 8.7k | 66 种现成过渡动效与配套 UI Motion Agent Skills |
| 跨会话记忆 | [Dammyjay93/interface-design](https://github.com/Dammyjay93/interface-design) | 6.3k | 持久化记录间距/配色/层级决定，跨会话不跑偏重犯 |
| 苹果风尺寸蓝图 | [enesozturk/dimensional-drawing](https://github.com/enesozturk/dimensional-drawing) | 2.7k | 生成苹果工业风 UI 组件尺寸工程标注图（间距/圆角/标尺） |
| 中后台 / 仪表盘 | [LeoStehlik/no-slop-ui](https://github.com/LeoStehlik/no-slop-ui) | 415 | 消除中后台「深埋操作」与「难扫描表格」 |
| 布局结构 | [prathameshagrawal/design-anti-slop](https://github.com/prathameshagrawal/design-anti-slop) | 159 | 约束栅格节奏、留白比例与视觉结构 |
| 情绪板先行 | [agshinrajabov/no-slop-design](https://github.com/agshinrajabov/no-slop-design) | 133 | 写代码前先调研输出 Moodboard 与 Design Tokens |

---

## 4. AI 交付前自检清单

- [ ] **主题明确**：已选定具体 `data-theme` 配色并映射到 CSS 变量，没有写死零散色值。
- [ ] **对比度达标**：所有文字、占位符、按钮在当前背景下清晰可读。
- [ ] **间距一致**：全部落在 4px/8px 阶梯，留白有呼吸感，模块边界清晰。
- [ ] **多端自适应**：检查桌面宽屏与移动端窄屏，无横向溢出、无文字挤压或被安全区遮挡。
- [ ] **交互完整**：悬浮（hover）、聚焦（focus-visible）、加载（loading）、空状态（empty）与错误提示（Sonner）齐备。
