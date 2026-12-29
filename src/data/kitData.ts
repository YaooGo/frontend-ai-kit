export interface RepoItem {
  id: string;
  name: string;
  role: string;
  group: 'motion' | 'base' | 'both' | 'resilience' | 'agent';
  pillar?: 'ux' | 'visual' | 'antibug' | 'resilience' | 'agent';
  category: string;
  stars: number;
  starsLabel: string;
  repo: string;
  docs?: string;
  cmd: string;
  tags: string[];
  desc: string;
  mcp?: boolean;
  usedLive?: boolean;
}

export interface AiSkillItem {
  id: string;
  name: string;
  repoName: string;
  repo: string;
  stars: number;
  starsLabel: string;
  focus: string;
  tier: 'flagship' | 'vertical';
  roleTag: '基调' | '动效' | '自查' | '规范' | '垂直';
  desc: string;
  bestFor: string;
}

export interface ScenarioRecipe {
  id: string;
  name: string;
  badge: string;
  desc: string;
  libs: string[];
  stackLabels: string[];
  installCmd: string;
  recommendedPalette: string;
}

export interface DesignSystemItem {
  name: string;
  unit: string;
  focus: string;
  url: string;
  urlCn?: string;
  points: string[];
}

export interface PaletteItem {
  id: string;
  name: string;
  cat: 'daily' | 'landing' | 'poster';
  bg: string;
  surface: string;
  well: string;
  fg: string;
  accent: string;
  accentFg: string;
  use: string;
  colors: [string, string][];
}

export const ALL_REPOS: RepoItem[] = [
  // Motion & Micro-interactions (10, including NumberFlow shared with Base)
  {
    id: 'interior',
    name: 'interior',
    role: '点后半秒微交互 · 带免费 MCP',
    group: 'motion',
    category: '微交互 / 反馈',
    stars: 1320,
    starsLabel: '1.3k',
    repo: 'https://github.com/ddoemonn/interior',
    docs: 'https://interior.dev',
    cmd: 'claude mcp add --transport http interior https://www.interior.dev/api/mcp',
    tags: ['React', '免费 MCP', 'Headless Hook'],
    desc: '专门打磨「点完那半秒」的 React 微交互，单文件复制即用，接上免费 MCP 可让 AI 直接调用。',
    mcp: true,
    usedLive: true,
  },
  {
    id: 'number-flow',
    name: 'NumberFlow',
    role: '里程表式数字滚动',
    group: 'both',
    pillar: 'visual',
    category: '微交互 / 数据',
    stars: 8018,
    starsLabel: '8.0k',
    repo: 'https://github.com/barvian/number-flow',
    docs: 'https://number-flow.barvian.me',
    cmd: 'npm i @number-flow/react',
    tags: ['React/Vue/Svelte', 'Intl', '金额/KPI'],
    desc: '数字变化不再硬跳，每一位像计数器一样丝滑滚动，原生支持货币、百分比与千分位。',
    usedLive: true,
  },
  {
    id: 'react-rewards',
    name: 'react-rewards',
    role: '撒花 / 表情微交互奖励',
    group: 'motion',
    category: '微交互 / 反馈',
    stars: 1695,
    starsLabel: '1.7k',
    repo: 'https://github.com/thedevelobear/react-rewards',
    docs: 'https://thedevelobear.github.io/react-rewards/',
    cmd: 'npm i react-rewards',
    tags: ['React', 'Confetti', 'Emoji/气球'],
    desc: '用户完成一个小动作就撒花、放气球或撒表情，瞬间拉满正向反馈与完成感。',
    usedLive: true,
  },
  {
    id: 'spinkit',
    name: 'SpinKit',
    role: '纯 CSS 加载动画合集',
    group: 'motion',
    category: '图标 / 加载',
    stars: 19317,
    starsLabel: '19.3k',
    repo: 'https://github.com/tobiasahlin/SpinKit',
    docs: 'http://tobiasahlin.com/spinkit/',
    cmd: 'npm i spinkit',
    tags: ['纯 CSS', '轻量', 'Loading'],
    desc: '经典纯 CSS 加载指示器合集，一行代码即可替换掉呆板千篇一律的默认转圈。',
    usedLive: true,
  },
  {
    id: 'lucide-animated',
    name: 'lucide-animated',
    role: '会动的 Lucide 图标',
    group: 'motion',
    category: '图标 / 加载',
    stars: 8441,
    starsLabel: '8.4k',
    repo: 'https://github.com/pqoqubbw/icons',
    docs: 'https://lucide-animated.com',
    cmd: 'npx shadcn@latest add https://lucide-animated.com/r/sparkles.json',
    tags: ['React', 'Motion', 'Hover 小动作'],
    desc: '精雕细琢的动态版 Lucide 图标，鼠标悬浮或状态切换时呈现克制而灵动的小动作。',
    usedLive: true,
  },
  {
    id: 'meteocons',
    name: 'Meteocons',
    role: '手绘动态天气图标',
    group: 'motion',
    category: '图标 / 加载',
    stars: 1724,
    starsLabel: '1.7k',
    repo: 'https://github.com/basmilius/meteocons',
    docs: 'https://meteocons.com',
    cmd: 'npm i @bybas/weather-icons',
    tags: ['SVG / Lottie', '手绘动态', '天气场景'],
    desc: '手绘质感动态天气图标库，太阳旋转、云朵飘动、雨滴落下，天气与仪表盘页面直接用。',
  },
  {
    id: 'micron',
    name: 'Micron',
    role: '纯 CSS 属性微交互',
    group: 'motion',
    category: '微交互 / 反馈',
    stars: 2311,
    starsLabel: '2.3k',
    repo: 'https://github.com/webkul/micron',
    docs: 'https://webkul.github.io/micron/',
    cmd: 'npm i webkul-micron',
    tags: ['纯 CSS + JS', '抖动/果冻', '零框架依赖'],
    desc: '轻量微交互库，给元素加上 data-micron 属性即可触发抖动、弹跳、果冻等反馈动画。',
    usedLive: true,
  },
  {
    id: 'magicui',
    name: 'Magic UI',
    role: '流光边框 / 光晕动效组件',
    group: 'motion',
    category: '动效组件',
    stars: 24508,
    starsLabel: '24.5k',
    repo: 'https://github.com/magicuidesign/magicui',
    docs: 'https://magicui.design',
    cmd: 'npx shadcn@latest add @magicui/border-beam',
    tags: ['React', 'shadcn/ui', '流光边框'],
    desc: '设计工程师高频动效组件库，流光边框、光晕按钮、Marquee、粒子卡片等复制即用。',
    usedLive: true,
  },
  {
    id: 'smoothui',
    name: 'SmoothUI',
    role: '丝滑动效 UI 组件集',
    group: 'motion',
    category: '动效组件',
    stars: 1173,
    starsLabel: '1.2k',
    repo: 'https://github.com/educlopez/smoothui',
    docs: 'https://smoothui.dev',
    cmd: 'npx shadcn@latest add https://smoothui.dev/r/siri-orb.json',
    tags: ['React', 'Tailwind', 'Motion'],
    desc: '一套自带丝滑弹簧动画的现代组件集，按钮、卡片、弹窗、切换器均已打磨好物理动效。',
  },
  {
    id: 'tailwindcss-motion',
    name: 'tailwindcss-motion',
    role: 'Tailwind 声明式动画插件',
    group: 'motion',
    category: '动效组件',
    stars: 3339,
    starsLabel: '3.3k',
    repo: 'https://github.com/romboHQ/tailwindcss-motion',
    docs: 'https://rombo.co/tailwind/',
    cmd: 'npm i -D tailwindcss-motion',
    tags: ['Tailwind Plugin', '免写 Keyframes', '弹簧曲线'],
    desc: '无需手写 CSS @keyframes，直接用语义化 Tailwind class 组合出进出场与微动效。',
    usedLive: true,
  },
  {
    id: 'motion',
    name: 'Motion',
    role: '弹簧物理与 layout 平滑让位引擎',
    group: 'motion',
    pillar: 'visual',
    category: '动效引擎',
    stars: 37607,
    starsLabel: '37.6k',
    repo: 'https://github.com/motiondivision/motion',
    docs: 'https://motion.dev',
    cmd: 'npm i motion',
    tags: ['React / JS', 'Layout 让位', '物理弹簧'],
    desc: '现代 Web 动画基石引擎（原 Framer Motion）：一行 layout 属性实现面板伸缩与相邻元素平滑让位，告别生硬跳变。',
    usedLive: true,
  },
  {
    id: 'react-bits',
    name: 'React Bits',
    role: '220+ 动效组件与克制文字入场 · 支持 MCP',
    group: 'motion',
    pillar: 'visual',
    category: '动效组件',
    stars: 55306,
    starsLabel: '55.3k',
    repo: 'https://github.com/DavidHDev/react-bits',
    docs: 'https://reactbits.dev',
    cmd: 'npx shadcn@latest add @react-bits/SplitText-TS-TW',
    tags: ['220+ 组件', '文字入场', '支持 MCP'],
    desc: '超大规模开源 React 动效组件与背景库，面向人与 AI Agent；建议克制选用文字入场与极低速底图，避免喧宾夺主。',
    mcp: true,
    usedLive: true,
  },
  {
    id: 'animate-ui',
    name: 'Animate UI',
    role: 'shadcn/ui 原语无缝动效升级',
    group: 'motion',
    pillar: 'visual',
    category: '动效组件',
    stars: 5589,
    starsLabel: '5.6k',
    repo: 'https://github.com/imskyleen/animate-ui',
    docs: 'https://animate-ui.com',
    cmd: 'npx @animate-ui/cli@latest animate all',
    tags: ['Radix / Base UI', '开关回弹', 'shadcn CLI'],
    desc: '基于 Motion 为 Radix UI / Base UI / React Aria 打造的无缝动效原语：开关回弹、按钮加载完成态与丝滑 Tabs，克制耐看。',
    usedLive: true,
  },

  // Base Headless Components (9 additional, + NumberFlow = 10)
  {
    id: 'sonner',
    name: 'Sonner',
    role: '消息弹窗（Toast）',
    group: 'base',
    pillar: 'ux',
    category: '反馈与浮层',
    stars: 13614,
    starsLabel: '13.6k',
    repo: 'https://github.com/emilkowalski/sonner',
    docs: 'https://sonner.emilkowal.ski',
    cmd: 'npm i sonner',
    tags: ['React', 'shadcn/ui', '交互体验'],
    desc: '替换 AI 默认丑弹窗，支持消息堆叠、自动消失、Promise 加载状态和丝滑过渡动画。',
    usedLive: true,
  },
  {
    id: 'cmdk',
    name: 'cmdk',
    role: '全局命令面板（⌘K）',
    group: 'base',
    pillar: 'ux',
    category: '输入与表单',
    stars: 13404,
    starsLabel: '13.4k',
    repo: 'https://github.com/dip/cmdk',
    cmd: 'npm i cmdk',
    tags: ['React', 'Unstyled', '交互体验'],
    desc: '实现类似 Linear / Notion 的快捷搜索菜单，按下 Cmd+K / Ctrl+K 即可搜索功能、跳转与执行操作。',
    usedLive: true,
  },
  {
    id: 'input-otp',
    name: 'input-otp',
    role: '验证码输入框（OTP）',
    group: 'base',
    pillar: 'antibug',
    category: '输入与表单',
    stars: 3303,
    starsLabel: '3.3k',
    repo: 'https://github.com/guilhermerodz/input-otp',
    docs: 'https://input-otp.rodz.dev',
    cmd: 'npm i input-otp',
    tags: ['React', '防 AI 写 Bug', '无障碍'],
    desc: '自动处理焦点切换、验证码粘贴、键盘输入与回删，不用再让 AI 手搓 6 个输入框的脆弱逻辑。',
    usedLive: true,
  },
  {
    id: 'embla-carousel',
    name: 'Embla Carousel',
    role: '轮播图引擎',
    group: 'base',
    pillar: 'visual',
    category: '数据与动效',
    stars: 8590,
    starsLabel: '8.6k',
    repo: 'https://github.com/davidjerleke/embla-carousel',
    docs: 'https://www.embla-carousel.com',
    cmd: 'npm i embla-carousel-react',
    tags: ['多框架/零依赖', '视觉质感', '惯性滚动'],
    desc: '支持触屏滑动、惯性滚动与循环播放，体积极轻，适合产品展示、图片画廊与移动端卡片。',
    usedLive: true,
  },
  {
    id: 'dnd-kit',
    name: 'dnd kit',
    role: '拖拽交互工具箱',
    group: 'base',
    pillar: 'antibug',
    category: '拖拽排序',
    stars: 17988,
    starsLabel: '18.0k',
    repo: 'https://github.com/clauderic/dnd-kit',
    docs: 'http://dndkit.com',
    cmd: 'npm i @dnd-kit/core @dnd-kit/sortable',
    tags: ['React', '防 AI 写 Bug', '看板/排序'],
    desc: '任务看板、列表排序、卡片移动、自定义页面布局，无障碍与碰撞检测全覆盖。',
    usedLive: true,
  },
  {
    id: 'react-day-picker',
    name: 'React DayPicker',
    role: '日期选择器 / 日历',
    group: 'base',
    pillar: 'antibug',
    category: '输入与表单',
    stars: 6884,
    starsLabel: '6.9k',
    repo: 'https://github.com/gpbl/react-day-picker',
    docs: 'https://daypicker.dev',
    cmd: 'npm i react-day-picker',
    tags: ['React', '防 AI 写 Bug', '区间/国际化'],
    desc: '单日选择、日期区间、多日期选择与国际化，做预约系统、账单查询和日程管理非常稳。',
    usedLive: true,
  },
  {
    id: 'react-dropzone',
    name: 'react-dropzone',
    role: '文件上传拖拽区',
    group: 'base',
    pillar: 'antibug',
    category: '输入与表单',
    stars: 11039,
    starsLabel: '11.0k',
    repo: 'https://github.com/react-dropzone/react-dropzone',
    docs: 'https://react-dropzone.js.org/',
    cmd: 'npm i react-dropzone',
    tags: ['React Hook', '防 AI 写 Bug', 'MIME 校验'],
    desc: '支持拖拽文件、批量选择、文件类型与大小限制，省去大量重复且易错的上传交互代码。',
    usedLive: true,
  },
  {
    id: 'tanstack-table',
    name: 'TanStack Table',
    role: '复杂数据表格引擎',
    group: 'base',
    pillar: 'antibug',
    category: '数据与动效',
    stars: 28772,
    starsLabel: '28.8k',
    repo: 'https://github.com/TanStack/table',
    docs: 'https://tanstack.com/table',
    cmd: 'npm i @tanstack/react-table',
    tags: ['多框架', '防 AI 写 Bug', '排序/筛选/分页'],
    desc: '支持排序、筛选、分页、分组与列控制，做后台管理系统、财务报表与数据分析工具首选。',
    usedLive: true,
  },
  {
    id: 'floating-ui',
    name: 'Floating UI',
    role: '智能浮层定位',
    group: 'base',
    pillar: 'ux',
    category: '反馈与浮层',
    stars: 33003,
    starsLabel: '33.0k',
    repo: 'https://github.com/floating-ui/floating-ui',
    docs: 'https://floating-ui.com',
    cmd: 'npm i @floating-ui/react',
    tags: ['多框架', '交互体验', '防遮挡翻转'],
    desc: '解决下拉菜单、气泡提示和悬浮面板超出屏幕或遮挡内容的问题，按可用空间自动翻转定位。',
    usedLive: true,
  },

  // Production Resilience & Polish (10 gap-filling libraries)
  {
    id: 'thumbhash',
    name: 'ThumbHash',
    role: '极简图片模糊占位',
    group: 'resilience',
    pillar: 'resilience',
    category: '加载与占位',
    stars: 4260,
    starsLabel: '4.3k',
    repo: 'https://github.com/evanw/thumbhash',
    docs: 'https://evanw.github.io/thumbhash/',
    cmd: 'npm i thumbhash',
    tags: ['图片加载', '25B 占位', '零闪烁 CLS'],
    desc: '由 esbuild 作者打造，把图片压缩成 ~25 字节哈希并在解码瞬间渲染柔和模糊占位，彻底消除白块闪烁。',
    usedLive: true,
  },
  {
    id: 'react-hot-toast',
    name: 'react-hot-toast',
    role: '极轻量保存提示',
    group: 'resilience',
    pillar: 'resilience',
    category: '保存与反馈',
    stars: 11009,
    starsLabel: '11.0k',
    repo: 'https://github.com/timolins/react-hot-toast',
    docs: 'https://react-hot-toast.com',
    cmd: 'npm i react-hot-toast',
    tags: ['React', 'Promise 提示', '<5KB'],
    desc: '极轻量保存状态提示库，自动处理保存中 / 成功 / 失败切换，开箱即用。',
    usedLive: true,
  },
  {
    id: 'tanstack-query',
    name: 'TanStack Query',
    role: '断网重试与缓存管理',
    group: 'resilience',
    pillar: 'resilience',
    category: '网络韧性',
    stars: 50886,
    starsLabel: '50.9k',
    repo: 'https://github.com/TanStack/query',
    docs: 'https://tanstack.com/query',
    cmd: 'npm i @tanstack/react-query',
    tags: ['多框架', '断网自动重试', '缓存刷新'],
    desc: '前端异步状态标准库：自动处理断网重连、指数退避重试、缓存失效刷新与乐观更新。',
    usedLive: true,
  },
  {
    id: 'uppy',
    name: 'Uppy',
    role: '大文件断点续传上传器',
    group: 'resilience',
    pillar: 'resilience',
    category: '上传韧性',
    stars: 31135,
    starsLabel: '31.1k',
    repo: 'https://github.com/transloadit/uppy',
    docs: 'https://uppy.io',
    cmd: 'npm i @uppy/core @uppy/tus',
    tags: ['Tus 断点续传', '大文件分片', '多源导入'],
    desc: '生产级大文件上传引擎，原生支持 Tus 协议分片上传与断网断点续传，完美补齐 Dropzone。',
    usedLive: true,
  },
  {
    id: 'react-error-boundary',
    name: 'react-error-boundary',
    role: '组件报错局部兜底',
    group: 'resilience',
    pillar: 'resilience',
    category: '容错兜底',
    stars: 7999,
    starsLabel: '8.0k',
    repo: 'https://github.com/bvaughn/react-error-boundary',
    docs: 'https://react-error-boundary-lib.vercel.app',
    cmd: 'npm i react-error-boundary',
    tags: ['React', '防白屏', '一键重置'],
    desc: '把子组件运行时异常隔离在局部卡片内并展示优雅恢复界面，避免单点报错导致整个页面白屏。',
    usedLive: true,
  },
  {
    id: 'fuse-js',
    name: 'Fuse.js',
    role: '纯前端容错模糊搜索',
    group: 'resilience',
    pillar: 'resilience',
    category: '搜索增强',
    stars: 20568,
    starsLabel: '20.6k',
    repo: 'https://github.com/krisk/Fuse',
    docs: 'https://fusejs.io/',
    cmd: 'npm i fuse.js',
    tags: ['零依赖', '拼写容错', 'Apache-2.0'],
    desc: '轻量纯 JS 模糊搜索引擎，支持拼写容错、多字段加权与高亮定位，无需后端即可秒搜。',
    usedLive: true,
  },
  {
    id: 'zod',
    name: 'Zod',
    role: 'TS 优先表单与数据校验',
    group: 'resilience',
    pillar: 'resilience',
    category: '校验安全',
    stars: 44717,
    starsLabel: '44.7k',
    repo: 'https://github.com/colinhacks/zod',
    docs: 'https://zod.dev',
    cmd: 'npm i zod',
    tags: ['TypeScript', '表单校验', '类型推导'],
    desc: '声明一次 Schema 同时获得运行时表单/接口校验与 TypeScript 静态类型推导，告别手写正则校验。',
    usedLive: true,
  },
  {
    id: 'zundo',
    name: 'Zundo',
    role: '撤销 / 重做时间旅行',
    group: 'resilience',
    pillar: 'resilience',
    category: '状态回退',
    stars: 909,
    starsLabel: '0.9k',
    repo: 'https://github.com/charkour/zundo',
    cmd: 'npm i zundo zustand',
    tags: ['Zustand', '<700B', 'Undo / Redo'],
    desc: '不足 700 字节的 Zustand 撤销/重做中间件，几行代码让表单、画布与编辑器拥有专业历史回退。',
    usedLive: true,
  },
  {
    id: 'react-idle-timer',
    name: 'react-idle-timer',
    role: '无操作超时锁屏 / 退出',
    group: 'resilience',
    pillar: 'resilience',
    category: '安全会话',
    stars: 1213,
    starsLabel: '1.2k',
    repo: 'https://github.com/SupremeTechnopriest/react-idle-timer',
    docs: 'https://idletimer.dev',
    cmd: 'npm i react-idle-timer',
    tags: ['React', '跨标签页同步', '安全超时'],
    desc: '精准检测用户无操作时长，支持多标签页状态同步、到期前续期倒计时与自动安全登出。',
    usedLive: true,
  },
  {
    id: 'boring-avatars',
    name: 'Boring Avatars',
    role: '几何 SVG 默认头像生成',
    group: 'resilience',
    pillar: 'resilience',
    category: '默认占位',
    stars: 6538,
    starsLabel: '6.5k',
    repo: 'https://github.com/boringdesigners/boring-avatars',
    docs: 'https://boringavatars.com',
    cmd: 'npm i boring-avatars',
    tags: ['React', 'SVG', '联动主题色'],
    desc: '根据任意用户名与自定义配色数组确定性生成极简 SVG 几何头像，彻底摆脱千篇一律的灰头占位。',
    usedLive: true,
  },

  // AI Agent UI Components (1)
  {
    id: 'affectui',
    name: 'affectUI',
    role: 'AI Agent 交互组件库 · shadcn / MCP',
    group: 'agent',
    pillar: 'agent',
    category: 'AI Agent UI',
    stars: 2717,
    starsLabel: '2.7k',
    repo: 'https://github.com/flohoeller/affectui',
    docs: 'https://www.affectui.com',
    cmd: 'npx shadcn@latest add https://www.affectui.com/r/tool-call-card.json',
    tags: ['React 19', 'Agent Trace', '单文件 + MCP'],
    desc: '专为 AI Agent 打造的 React 组件库（Tool Call Card、Decision Inbox、Agent Tree、Trace Waterfall），单文件零外部样式依赖，支持 shadcn 与 MCP。',
    mcp: true,
    usedLive: true,
  },
];

export const AI_DESIGN_SKILLS: AiSkillItem[] = [
  {
    id: 'anthropics-skills',
    name: 'Anthropic Official Skills',
    repoName: 'anthropics/skills',
    repo: 'https://github.com/anthropics/skills',
    stars: 212690,
    starsLabel: '212.7k',
    focus: '官方标准',
    tier: 'flagship',
    roleTag: '规范',
    desc: 'Anthropic 官方 Agent Skills 公共仓库，定义技能结构规范并内含官方前端设计参考 Skill。',
    bestFor: '作为 Skill 编写与加载机制的基准参考',
  },
  {
    id: 'ui-ux-pro-max',
    name: 'UI/UX Pro Max Skill',
    repoName: 'nextlevelbuilder/ui-ux-pro-max-skill',
    repo: 'https://github.com/nextlevelbuilder/ui-ux-pro-max-skill',
    stars: 173553,
    starsLabel: '173.6k',
    focus: 'UX 规则',
    tier: 'flagship',
    roleTag: '基调',
    desc: '覆盖多端与多行业的设计智能知识库，按产品类型自动给出布局、字体、配色与无障碍规则。',
    bestFor: '快速确立多端产品的信息架构与 UX 规范',
  },
  {
    id: 'taste-skill',
    name: 'Taste Skill',
    repoName: 'Leonxlnx/taste-skill',
    repo: 'https://github.com/Leonxlnx/taste-skill',
    stars: 134067,
    starsLabel: '134.1k',
    focus: '落地页审美',
    tier: 'flagship',
    roleTag: '基调',
    desc: '通过艺术指导、参考图锚定与浏览器实看自检，帮编码 Agent 摆脱千篇一律的通用 AI 落地页。',
    bestFor: '产品官网 / 高视觉张力 Landing Page',
  },
  {
    id: 'impeccable',
    name: 'Impeccable',
    repoName: 'pbakaus/impeccable',
    repo: 'https://github.com/pbakaus/impeccable',
    stars: 131492,
    starsLabel: '131.5k',
    focus: '自查评审',
    tier: 'flagship',
    roleTag: '自查',
    desc: '给 AI 编码助手的设计词典：用 polish、bolder、critique、audit 指令在上线前拦截低质「AI Slop」。',
    bestFor: '写完页面后的设计走查、细节抛光与降噪',
  },
  {
    id: 'hallmark',
    name: 'Hallmark',
    repoName: 'Nutlope/hallmark',
    repo: 'https://github.com/Nutlope/hallmark',
    stars: 73045,
    starsLabel: '73.0k',
    focus: '品牌官网',
    tier: 'flagship',
    roleTag: '基调',
    desc: '面向 Claude Code / Cursor / Codex 的 Anti-AI-Slop 品牌官网设计 Skill，强调辨识度与叙事节奏。',
    bestFor: '独立产品主页、工作室与品牌展示站',
  },
  {
    id: 'emilkowalski-skills',
    name: 'Emil Kowalski Skills',
    repoName: 'emilkowalski/skills',
    repo: 'https://github.com/emilkowalski/skills',
    stars: 68578,
    starsLabel: '68.6k',
    focus: '动效打磨',
    tier: 'flagship',
    roleTag: '动效',
    desc: 'Sonner & Vaul 作者出品，将克制的物理弹簧动效、交互延迟与手感细节封装为可直接调用的 Skill。',
    bestFor: '几乎所有项目必装：与任意静态审美 Skill 完美互补',
  },
  {
    id: 'no-slop-ui',
    name: 'No-Slop UI',
    repoName: 'LeoStehlik/no-slop-ui',
    repo: 'https://github.com/LeoStehlik/no-slop-ui',
    stars: 415,
    starsLabel: '415',
    focus: '中后台 / 仪表盘',
    tier: 'vertical',
    roleTag: '垂直',
    desc: '专治 AI 生成后台常见的「操作深埋」与「难扫描表格」，适配 Codex / Claude Code / Cursor。',
    bestFor: 'SaaS 后台、数据看板与高密度工具界面',
  },
  {
    id: 'design-anti-slop',
    name: 'Design Anti-Slop',
    repoName: 'prathameshagrawal/design-anti-slop',
    repo: 'https://github.com/prathameshagrawal/design-anti-slop',
    stars: 159,
    starsLabel: '159',
    focus: '布局结构',
    tier: 'vertical',
    roleTag: '垂直',
    desc: '聚焦栅格节奏、留白比例与视觉结构约束，消除「一眼 AI 生成」的堆砌感与模板味。',
    bestFor: '约束页面信息骨架与比例秩序',
  },
  {
    id: 'no-slop-design',
    name: 'No-Slop Design',
    repoName: 'agshinrajabov/no-slop-design',
    repo: 'https://github.com/agshinrajabov/no-slop-design',
    stars: 133,
    starsLabel: '133',
    focus: '情绪板先行',
    tier: 'vertical',
    roleTag: '垂直',
    desc: '强制编码 Agent 在写代码前先调研并输出真实 Moodboard、Design Tokens 与平台规则。',
    bestFor: '0→1 新项目立项与定调阶段',
  },
];

export const SKILL_PAIRING_GUIDE = [
  {
    slot: '01 · 主风格基调（按项目三选一）',
    picks: 'Landing / 品牌选 taste-skill 或 hallmark · 中后台选 no-slop-ui · 综合选 ui-ux-pro-max',
  },
  {
    slot: '02 · 动效手感（强烈建议常驻）',
    picks: 'emilkowalski/skills（专管物理动效与微交互，不抢布局和配色）',
  },
  {
    slot: '03 · 交付前自查（强烈建议常驻）',
    picks: 'pbakaus/impeccable（页面写完后跑 critique / audit / polish 抓 AI 模板味）',
  },
];

export const SCENARIO_RECIPES: ScenarioRecipe[] = [
  {
    id: 'saas-admin',
    name: 'SaaS 后台管理系统',
    badge: '高频 B 端',
    desc: '全局命令跳转 + 复杂排序筛选表格 + 优雅状态提示 + 账单/报表日期区间选择。',
    libs: ['cmdk', 'TanStack Table', 'Sonner', 'DayPicker'],
    stackLabels: [
      'cmdk（全局命令面板 ⌘K）',
      'TanStack Table（复杂数据表格）',
      'Sonner（消息通知 Toast）',
      'React DayPicker（日期区间选择器）',
    ],
    installCmd: 'npm i cmdk @tanstack/react-table sonner react-day-picker',
    recommendedPalette: 'fintech-precision',
  },
  {
    id: 'product-landing',
    name: '产品官网 / 展示页',
    badge: '质感优先',
    desc: '丝滑指标/价格滚动动效 + 惯性触屏产品画廊 + 不溢出屏幕的智能悬浮说明。',
    libs: ['NumberFlow', 'Embla Carousel', 'Floating UI'],
    stackLabels: [
      'NumberFlow（数字过渡动画）',
      'Embla Carousel（惯性轮播展示）',
      'Floating UI（智能浮层定位）',
    ],
    installCmd: 'npm i @number-flow/react embla-carousel-react @floating-ui/react',
    recommendedPalette: 'indigo-pop',
  },
  {
    id: 'project-tool',
    name: '项目管理 / 协作看板',
    badge: '复杂交互',
    desc: '跨列卡片拖拽与排序 + 排期日程选择 + 列表/视图切换数据表格。',
    libs: ['dnd kit', 'DayPicker', 'TanStack Table'],
    stackLabels: [
      'dnd kit（看板与列表拖拽）',
      'React DayPicker（排期与截止日期）',
      'TanStack Table（多维任务表格）',
    ],
    installCmd: 'npm i @dnd-kit/core @dnd-kit/sortable react-day-picker @tanstack/react-table',
    recommendedPalette: 'swiss-signal',
  },
  {
    id: 'auth-files',
    name: '登录注册 & 文件管理',
    badge: '防 AI 写 Bug',
    desc: '零 Bug 验证码自动跳格与粘贴 + 拖拽批量上传校验 + 上传状态与回执通知。',
    libs: ['Input OTP', 'React Dropzone', 'Sonner'],
    stackLabels: [
      'input-otp（6 位验证码输入）',
      'react-dropzone（拖拽文件上传校验）',
      'Sonner（上传进度与回执弹窗）',
    ],
    installCmd: 'npm i input-otp react-dropzone sonner',
    recommendedPalette: 'fintech-precision',
  },
];

export const DESIGN_SYSTEMS: DesignSystemItem[] = [
  {
    name: 'Apple HIG',
    unit: 'Safe Area + 层级',
    focus: '人机界面布局指南',
    url: 'https://developer.apple.com/design/human-interface-guidelines/layout',
    points: [
      '严格适配 Safe Area 与内容边距，避开灵动岛与底部指示条',
      '对齐表达平级关系，缩进表达从属关系',
      '优先用留白分组与渐进式披露，减少重边框堆砌',
    ],
  },
  {
    name: 'Material Design 3',
    unit: '3 大经典断点骨架',
    focus: '自适应页面布局（Canonical Layouts）',
    url: 'https://m3.material.io/foundations/layout/canonical-examples/overview',
    points: [
      'List-Detail（列表-详情）：小屏单栏跳转，大屏双栏联动',
      'Supporting Pane（辅助面板）：编辑器+侧栏，小屏收为抽屉',
      'Feed（信息流）：小屏单列，中大屏自动重排多列网格',
    ],
  },
  {
    name: 'Microsoft Fluent 2',
    unit: '4px 基础步长',
    focus: '4px 间距体系 + 光学微调',
    url: 'https://fluent2.microsoft.design/layout',
    points: [
      '全局间距阶梯以 4px 为基本递增步长',
      '保留 2 / 6 / 10px 微调值补偿图标内边距，保证视觉对齐',
      '同一阶梯跨平台映射 Web(px) / iOS(pt) / Android(dp)',
    ],
  },
  {
    name: 'IBM Carbon',
    unit: '13 级 rem Token',
    focus: '组件间距与流式间距标准',
    url: 'https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview',
    points: [
      '$spacing-01 (2px) ~ $spacing-05 (16px) 专管组件内部',
      '$spacing-06 (24px) ~ $spacing-13 (160px) 专管页面区块',
      '提供 $fluid-spacing-01~04 随视口动态缩放',
    ],
  },
  {
    name: 'Atlassian Design',
    unit: '8px 基准 (space.100)',
    focus: '项目间距 Token 管理规范',
    url: 'https://atlassian.design/foundations/spacing',
    points: [
      '以 8px = space.100 为基准，百分比倍数直观命名',
      'space.025 (2px) / space.050 (4px) / space.200 (16px) ~ space.1000 (80px)',
      '工程中强制用 Token 替代硬编码像素，便于全局维护',
    ],
  },
  {
    name: 'Ant Design',
    unit: '8px + 24 栏栅格',
    focus: '24 栏中后台栅格布局系统',
    url: 'https://ant.design/docs/spec/layout',
    urlCn: 'https://ant.design/docs/spec/layout-cn',
    points: [
      '24 等分支持 2/3/4/6/8/12 多种列比，适合高密度中后台',
      '同断点内列宽自适应、槽宽 Gutter 固定（推荐 16 + 8n）',
      '支持响应式 Gutter：{ xs: 8, sm: 16, md: 24, lg: 32 }',
    ],
  },
];

export const PALETTES: PaletteItem[] = [
  {
    id: 'fintech-precision',
    name: '冷静石板白（默认推荐）',
    cat: 'daily',
    bg: '#F4F5F8',
    surface: '#FFFFFF',
    well: '#F3F5F9',
    fg: '#171C28',
    accent: '#272E3F',
    accentFg: '#FFFFFF',
    use: '金融表单、效率工具、Apple / Stripe 式极简界面',
    colors: [
      ['#F4F5F8', '冷静浅灰'],
      ['#FFFFFF', '纯白卡片'],
      ['#272E3F', '深石板墨'],
    ],
  },
  {
    id: 'swiss-signal',
    name: '冷感工业红',
    cat: 'daily',
    bg: '#EAEAEA',
    surface: '#F7F7F7',
    well: '#E2E2E6',
    fg: '#111111',
    accent: '#D53740',
    accentFg: '#FFFFFF',
    use: '瑞士极简、工具、设计工作室、文档站',
    colors: [
      ['#EAEAEA', '冷感纸白'],
      ['#111111', '科技碳黑'],
      ['#D53740', '信号绯红'],
    ],
  },
  {
    id: 'matcha-editorial',
    name: '羊皮纸抹茶',
    cat: 'daily',
    bg: '#E7DBB8',
    surface: '#F2EBD4',
    well: '#DFD2AC',
    fg: '#121212',
    accent: '#A4CE46',
    accentFg: '#121212',
    use: '博客、阅读笔记、独立开发者主页',
    colors: [
      ['#E7DBB8', '羊皮纸米'],
      ['#121212', '书卷浓黑'],
      ['#A4CE46', '抹茶荧光绿'],
    ],
  },
  {
    id: 'midnight-opera',
    name: '午夜电光紫',
    cat: 'daily',
    bg: '#0E0E16',
    surface: '#171724',
    well: '#1F1F30',
    fg: '#E7E7E7',
    accent: '#715CB2',
    accentFg: '#FFFFFF',
    use: '暗黑 AI 工具、开发者平台、音乐艺术',
    colors: [
      ['#0E0E16', '午夜深黑'],
      ['#E7E7E7', '银月冷白'],
      ['#715CB2', '电光紫罗兰'],
    ],
  },
  {
    id: 'indigo-pop',
    name: '深靛蓝朱橘',
    cat: 'daily',
    bg: '#FFFFFF',
    surface: '#F4F6FA',
    well: '#E8EEF8',
    fg: '#1B2A4A',
    accent: '#F3693A',
    accentFg: '#FFFFFF',
    use: '专业 SaaS、金融/效率产品官网',
    colors: [
      ['#2E4980', '深雾靛蓝'],
      ['#FFFFFF', '月光白'],
      ['#F3693A', '热力朱橘'],
    ],
  },
  {
    id: 'apricot-klein',
    name: '暖杏克莱因',
    cat: 'daily',
    bg: '#F6D3A9',
    surface: '#FBE5CA',
    well: '#EBC394',
    fg: '#2E3192',
    accent: '#2E3192',
    accentFg: '#FFFFFF',
    use: '展览官网、设计杂志、创意工作室',
    colors: [
      ['#F6D3A9', '暖杏沙色'],
      ['#817EA3', '灰紫半调'],
      ['#2E3192', '克莱因蓝'],
    ],
  },
  {
    id: 'flux-dark',
    name: '深空电蓝橙',
    cat: 'landing',
    bg: '#02070A',
    surface: '#0B161F',
    well: '#112230',
    fg: '#F4F8FB',
    accent: '#FC734D',
    accentFg: '#02070A',
    use: 'AI 视频/创意工具、高端深色 SaaS 官网',
    colors: [
      ['#02070A', 'Midnight'],
      ['#0297DE', 'Electric Blue'],
      ['#FC734D', 'Cantaloupe'],
    ],
  },
  {
    id: 'sky-pink',
    name: '晴空热粉',
    cat: 'landing',
    bg: '#0593C6',
    surface: '#1AA2D1',
    well: '#047FAD',
    fg: '#FCFFFF',
    accent: '#D83995',
    accentFg: '#FCFFFF',
    use: '健康/生活方式 App、玻璃拟态 Hero',
    colors: [
      ['#0593C6', 'Sky Blue'],
      ['#FCFFFF', 'White'],
      ['#D83995', 'Hot Pink'],
    ],
  },
  {
    id: 'solix-blue',
    name: '深蓝糖粉',
    cat: 'landing',
    bg: '#09318D',
    surface: '#123EA1',
    well: '#072670',
    fg: '#FFFFFF',
    accent: '#FD91CC',
    accentFg: '#09318D',
    use: '企业级安全/数据 SaaS（专业深蓝 + 糖粉 CTA）',
    colors: [
      ['#09318D', 'Deep Blue'],
      ['#FFFFFF', 'Pure White'],
      ['#FD91CC', 'Bubblegum'],
    ],
  },
  {
    id: 'club-punk',
    name: '炽橙荧光朋克',
    cat: 'landing',
    bg: '#F42902',
    surface: '#FF421C',
    well: '#D92200',
    fg: '#FDFDFF',
    accent: '#CFF600',
    accentFg: '#121212',
    use: 'Web3 / 潮牌 / 社区页（荧光黄绿 #CFF600）',
    colors: [
      ['#F42902', 'Red Orange'],
      ['#FDFDFF', 'Snowy White'],
      ['#CFF600', 'Yellow Punk'],
    ],
  },
  {
    id: 'brutalist-chrome',
    name: '铬黄碳墨',
    cat: 'poster',
    bg: '#FFCC12',
    surface: '#FFF3B8',
    well: '#F0BE0A',
    fg: '#121212',
    accent: '#F04424',
    accentFg: '#FFFFFF',
    use: '新粗野主义卡片、音乐节/潮牌活动页',
    colors: [
      ['#FFCC12', '高饱和铬黄'],
      ['#121212', '碳素墨黑'],
      ['#F04424', '荧光朱橘'],
    ],
  },
  {
    id: 'sunlit-ginkgo',
    name: '银杏骄阳',
    cat: 'poster',
    bg: '#FCE61E',
    surface: '#FFF69E',
    well: '#EED712',
    fg: '#0824A8',
    accent: '#E8340C',
    accentFg: '#FFFFFF',
    use: '视觉海报、杂志封面、营销专题页',
    colors: [
      ['#FCE61E', '骄阳黄'],
      ['#0824A8', '皇家钴蓝'],
      ['#E8340C', '朱砂红'],
    ],
  },
  {
    id: 'sunset-iris',
    name: '落日丁香',
    cat: 'poster',
    bg: '#F29B05',
    surface: '#FFD27D',
    well: '#DF8D00',
    fg: '#1E1433',
    accent: '#7A5CE6',
    accentFg: '#FFFFFF',
    use: '潮流文创、社交/播客年轻化视觉',
    colors: [
      ['#F29B05', '落日暖橙'],
      ['#7A5CE6', '电光丁香紫'],
      ['#F2B6C6', '樱花粉'],
    ],
  },
  {
    id: 'blazing-botanical',
    name: '草木霓虹',
    cat: 'poster',
    bg: '#43991B',
    surface: '#367D15',
    well: '#2D6B10',
    fg: '#FEEE01',
    accent: '#FD6ECB',
    accentFg: '#121212',
    use: '艺术展览、快闪实验页面',
    colors: [
      ['#43991B', '草木鲜绿'],
      ['#FEEE01', '柠檬亮黄'],
      ['#FD6ECB', '泡泡糖粉'],
    ],
  },
];

export const RAMP = [
  { px: 2, h: 6, note: '微调' },
  { px: 4, h: 10, note: '4px 基数' },
  { px: 6, h: 14, note: '图标微调' },
  { px: 8, h: 18, note: '8px 基准' },
  { px: 12, h: 24, note: '组件内' },
  { px: 16, h: 30, note: '默认槽宽' },
  { px: 24, h: 40, note: '卡片/区块' },
  { px: 32, h: 50, note: '模块间距' },
  { px: 48, h: 62, note: '页面分段' },
  { px: 64, h: 74, note: 'Hero 留白' },
];

export function buildPromptText(p: PaletteItem, stackOrder: string[]): string {
  return `请严格遵循 Frontend AI Kit 规范构建前端界面（拒绝花哨配色与廉价模板感）：

1. 视觉克制与配色（当前选定：${p.name} / data-theme="${p.id}"）
   - 画布/主色：${p.colors[0][0]}（${p.colors[0][1]}） | 卡片/辅助：${p.colors[1][0]}（${p.colors[1][1]}） | 强调/按钮：${p.colors[2][0]}（${p.colors[2][1]}）
   - 保持高信噪比的中性留白与细腻层级（主卡片 + 浅灰嵌套凹槽 + 极细 1px 描边 + 轻柔投影），正文严格满足 WCAG AA (≥4.5:1)。

2. 布局、间距与同心圆角（6 大厂规范精华）
   - 间距严格落在 4px / 8px 阶梯（组件内 4/8/12/16px，区块间 24/32/48px，图标微调可用 2/6/10px）。
   - 严格遵守同心圆角法则（Concentric Radius）：r_inner = max(0, R_outer - padding)，例如外框 R32 + 内边距 p8 → 内卡片 r24 → 胶囊 r16，使用 border-radius: calc(var(--r-outer) - var(--r-pad))。
   - 页面骨架按 Material Design 3 选用 List-Detail / Supporting Pane / Feed；中后台使用 Ant Design 24 栏 + 固定槽宽（16px/24px）；遵循 Apple HIG 对齐/缩进层级与移动端安全区。

3. 优先选用的组件栈顺序（来自 dnd-kit 拖拽排序）
   - ${stackOrder.join(' → ')}

4. 完整开源选型清单（33 个精选库 + 9 个 AI 设计 Skills）
   - 基础组件 (10)：sonner | cmdk | input-otp | @number-flow/react | embla-carousel-react | @dnd-kit/core | react-day-picker | react-dropzone | @tanstack/react-table | @floating-ui/react
   - 微交互动效 (12)：motion | react-bits (含 MCP，克制选用文字与低速底图) | animate-ui (shadcn 原语动效) | interior (含免费 MCP) | react-rewards | spinkit | lucide-animated | meteocons | webkul-micron | Magic UI | SmoothUI | tailwindcss-motion
   - 生产韧性与兜底 (10)：thumbhash | react-hot-toast | @tanstack/react-query | @uppy/core (@uppy/tus) | react-error-boundary | fuse.js | zod | zundo (zustand) | react-idle-timer | boring-avatars
   - AI Agent UI (1)：affectUI (flohoeller/affectui · Tool Call Card / Decision Inbox / Trace Waterfall，单文件 + shadcn/MCP)
   - 推荐互补 AI Skills 3 件套（勿 9 个同时全局启用，防规则冲突）：主基调按场景 1 选（taste-skill / hallmark / no-slop-ui）+ emilkowalski/skills（动效手感）+ pbakaus/impeccable（交付前 critique / audit 自查）`;
}

export function buildCssText(p: PaletteItem): string {
  return `/* 当前主题：${p.name} (${p.id}) + 同心圆角公式 (r = R - p) */
:root,
[data-theme="${p.id}"] {
  --bg: ${p.bg};
  --surface: ${p.surface};
  --surface-well: ${p.well};
  --fg: ${p.fg};
  --accent: ${p.accent};
  --accent-fg: ${p.accentFg};
  --border: rgba(15, 23, 42, 0.08);
}

/* 同心圆角规范：R 32 -> p 8 -> r 24 -> p 8 -> r 16 */
.card-outer {
  --r-outer: 32px;
  --r-pad: 8px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--r-outer);
  padding: var(--r-pad);
}
.card-outer > .card-well {
  background: var(--surface-well);
  border-radius: calc(var(--r-outer) - var(--r-pad)); /* 24px 严格同心 */
  padding: 14px 16px;
}`;
}
