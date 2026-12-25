export interface RepoItem {
  id: string;
  name: string;
  role: string;
  group: 'motion' | 'base' | 'both';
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

  // Base Headless Components (9 additional, + NumberFlow = 10)
  {
    id: 'sonner',
    name: 'Sonner',
    role: '消息弹窗（Toast）',
    group: 'base',
    category: '反馈与浮层',
    stars: 13614,
    starsLabel: '13.6k',
    repo: 'https://github.com/emilkowalski/sonner',
    docs: 'https://sonner.emilkowal.ski',
    cmd: 'npm i sonner',
    tags: ['React', 'shadcn/ui', 'Promise 状态'],
    desc: '堆叠动效与滑动关闭手感极佳，支持 Promise loading → success / error 自动流转。',
    usedLive: true,
  },
  {
    id: 'cmdk',
    name: 'cmdk',
    role: '命令搜索面板（⌘K）',
    group: 'base',
    category: '输入与表单',
    stars: 13404,
    starsLabel: '13.4k',
    repo: 'https://github.com/dip/cmdk',
    cmd: 'npm i cmdk',
    tags: ['React', 'Unstyled', '模糊搜索'],
    desc: '原 pacocoursey/cmdk，内置模糊过滤排序、键盘上下导航、分组与嵌套子菜单。',
    usedLive: true,
  },
  {
    id: 'input-otp',
    name: 'input-otp',
    role: '验证码输入（OTP）',
    group: 'base',
    category: '输入与表单',
    stars: 3303,
    starsLabel: '3.3k',
    repo: 'https://github.com/guilhermerodz/input-otp',
    docs: 'https://input-otp.rodz.dev',
    cmd: 'npm i input-otp',
    tags: ['React', 'Unstyled', '无障碍'],
    desc: '单原生 <input> 驱动视觉多格渲染，避开粘贴、回删与移动端短信自动填充坑。',
    usedLive: true,
  },
  {
    id: 'embla-carousel',
    name: 'Embla Carousel',
    role: '轮播图引擎',
    group: 'base',
    category: '数据与动效',
    stars: 8590,
    starsLabel: '8.6k',
    repo: 'https://github.com/davidjerleke/embla-carousel',
    docs: 'https://www.embla-carousel.com',
    cmd: 'npm i embla-carousel-react',
    tags: ['多框架/零依赖', 'Headless', '插件化'],
    desc: '零外部依赖、体积极轻，移动端触摸滑动物理感与精准度极佳，插件按需扩展。',
    usedLive: true,
  },
  {
    id: 'dnd-kit',
    name: 'dnd kit',
    role: '拖拽排序工具箱',
    group: 'base',
    category: '拖拽排序',
    stars: 17988,
    starsLabel: '18.0k',
    repo: 'https://github.com/clauderic/dnd-kit',
    docs: 'http://dndkit.com',
    cmd: 'npm i @dnd-kit/core @dnd-kit/sortable',
    tags: ['React', '看板/排序', '无障碍'],
    desc: '支持鼠标/触摸/键盘全无障碍拖拽与多种碰撞检测，适合列表、网格与跨容器看板。',
    usedLive: true,
  },
  {
    id: 'react-day-picker',
    name: 'React DayPicker',
    role: '日历 / 日期选择器',
    group: 'base',
    category: '输入与表单',
    stars: 6884,
    starsLabel: '6.9k',
    repo: 'https://github.com/gpbl/react-day-picker',
    docs: 'https://daypicker.dev',
    cmd: 'npm i react-day-picker',
    tags: ['React', 'Range 选择', '国际化'],
    desc: '支持单选、多选、日期范围与多月展示，轻松与 Tailwind / shadcn/ui 结合。',
    usedLive: true,
  },
  {
    id: 'react-dropzone',
    name: 'react-dropzone',
    role: '拖拽上传文件',
    group: 'base',
    category: '输入与表单',
    stars: 11039,
    starsLabel: '11.0k',
    repo: 'https://github.com/react-dropzone/react-dropzone',
    docs: 'https://react-dropzone.js.org/',
    cmd: 'npm i react-dropzone',
    tags: ['React Hook', 'MIME 校验', '无 UI 耦合'],
    desc: '基于 HTML5 Drag & Drop 的轻量 useDropzone Hook，内置类型、大小与数量校验。',
    usedLive: true,
  },
  {
    id: 'tanstack-table',
    name: 'TanStack Table',
    role: '表格 / 数据网格',
    group: 'base',
    category: '数据与动效',
    stars: 28772,
    starsLabel: '28.8k',
    repo: 'https://github.com/TanStack/table',
    docs: 'https://tanstack.com/table',
    cmd: 'npm i @tanstack/react-table',
    tags: ['React/Vue/Svelte/Solid', 'Headless', 'TS'],
    desc: '业内最强 Headless 表格逻辑引擎，排序/筛选/分组/分页/列固定/虚拟滚动全覆盖。',
    usedLive: true,
  },
  {
    id: 'floating-ui',
    name: 'Floating UI',
    role: '气泡提示 / 浮层定位',
    group: 'base',
    category: '反馈与浮层',
    stars: 33003,
    starsLabel: '33.0k',
    repo: 'https://github.com/floating-ui/floating-ui',
    docs: 'https://floating-ui.com',
    cmd: 'npm i @floating-ui/react',
    tags: ['多框架', '碰撞翻转', '交互 Hook'],
    desc: 'Popper.js 继任者，负责 Tooltip / Popover / Dropdown 的智能定位与无障碍交互。',
    usedLive: true,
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

4. 完整开源选型清单（19 个 MIT 库）
   - 基础组件：sonner | cmdk | input-otp | @number-flow/react | embla-carousel-react | @dnd-kit/core | react-day-picker | react-dropzone | @tanstack/react-table | @floating-ui/react
   - 微交互动效：interior (含免费 MCP) | react-rewards | spinkit | lucide-animated | meteocons | webkul-micron | Magic UI | SmoothUI | tailwindcss-motion`;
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
