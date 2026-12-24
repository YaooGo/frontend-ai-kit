# Frontend AI Kit

> 一套可直接给 AI（Claude / Cursor / Codex / Antigravity）套用的前端审美、液态玻璃配色、现代开源组件栈与大厂布局间距规范合集。

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Live Preview](https://img.shields.io/badge/Live%20Demo-Liquid%20Glass%20Hub-ff6b4a)](https://yaoogo.github.io/frontend-ai-kit/)

- **在线液态玻璃交互预览**：[https://yaoogo.github.io/frontend-ai-kit/](https://yaoogo.github.io/frontend-ai-kit/)

- 点击任意 **13 套液态玻璃色卡** 即可实时切换全站折射主题，并一键复制对应的 **AI 开发指令（Prompt）** 或 **CSS Tokens**。
- 内置全部 **10 个现代前端开源组件库**（GitHub 链接 + 文档 + 安装命令复制）、**6 大设计系统官方布局间距规范**，以及交互式 **同心圆角法则（`r = R - p`）** 演示器。

---

## 目录导航

| 文件 | 说明 |
| :--- | :--- |
| [index.html](./index.html) | 零依赖单页交互展示站（液态玻璃色卡 + 组件库 + 布局规范 + AI 指令生成器） |
| [FRONTEND_AI_SPEC.md](./FRONTEND_AI_SPEC.md) | **AI 前端开发总规范**（直接 `@` 引用或粘贴给 AI 套用） |
| [PALETTES.md](./PALETTES.md) | **13 套精选配色方案图鉴**（60-30-10 角色与防踩坑指南） |
| [DESIGN_SYSTEMS.md](./DESIGN_SYSTEMS.md) | **6 大厂布局与间距规范精要**（Apple / Google / Microsoft / IBM / Atlassian / AntD） |
| [tokens/design-tokens.css](./tokens/design-tokens.css) | 统一 4px/8px 间距、安全区与 13 套 `[data-theme]` 语义 CSS 变量 |
| [tokens/liquid-glass.css](./tokens/liquid-glass.css) | 液态玻璃（Liquid Glass）通用折射与镜面高光工具类 |

---

## 一、10 个现代前端开源组件库（全部 MIT 协议）

偏重 **Headless / Unstyled + TypeScript + 无障碍（a11y）**，可与 Tailwind CSS / `shadcn/ui` 无缝组合：

| # | 分类 | 项目名称 | GitHub 仓库 | 官网 / 文档 | Stars | 框架支持 | 安装命令 |
| :-: | :--- | :--- | :--- | :--- | --: | :--- | :--- |
| 1 | 消息弹窗 | **Sonner** | [emilkowalski/sonner](https://github.com/emilkowalski/sonner) | [sonner.emilkowal.ski](https://sonner.emilkowal.ski) | 13.6k | React | `npm i sonner` |
| 2 | 搜索面板 | **cmdk** | [dip/cmdk](https://github.com/dip/cmdk) \* | — | 13.4k | React | `npm i cmdk` |
| 3 | 验证码输入 | **input-otp** | [guilhermerodz/input-otp](https://github.com/guilhermerodz/input-otp) | [input-otp.rodz.dev](https://input-otp.rodz.dev) | 3.3k | React | `npm i input-otp` |
| 4 | 数字滚动 | **NumberFlow** | [barvian/number-flow](https://github.com/barvian/number-flow) | [number-flow.barvian.me](https://number-flow.barvian.me) | 7.9k | React / Vue / Svelte / JS | `npm i @number-flow/react` |
| 5 | 轮播图 | **Embla Carousel** | [davidjerleke/embla-carousel](https://github.com/davidjerleke/embla-carousel) | [embla-carousel.com](https://www.embla-carousel.com) | 8.6k | Vanilla / React / Vue / Svelte / Solid | `npm i embla-carousel-react` |
| 6 | 拖拽排序 | **dnd kit** | [clauderic/dnd-kit](https://github.com/clauderic/dnd-kit) | [dndkit.com](http://dndkit.com) | 18.0k | React（新版支持多框架） | `npm i @dnd-kit/core @dnd-kit/sortable` |
| 7 | 日历 / 日期 | **React DayPicker** | [gpbl/react-day-picker](https://github.com/gpbl/react-day-picker) | [daypicker.dev](https://daypicker.dev) | 6.9k | React | `npm i react-day-picker` |
| 8 | 文件上传 | **react-dropzone** | [react-dropzone/react-dropzone](https://github.com/react-dropzone/react-dropzone) | [react-dropzone.js.org](https://react-dropzone.js.org/) | 11.0k | React | `npm i react-dropzone` |
| 9 | 表格 / 网格 | **TanStack Table** | [TanStack/table](https://github.com/TanStack/table) | [tanstack.com/table](https://tanstack.com/table) | 28.8k | React / Vue / Svelte / Solid / TS | `npm i @tanstack/react-table` |
| 10 | 气泡 / 定位 | **Floating UI** | [floating-ui/floating-ui](https://github.com/floating-ui/floating-ui) | [floating-ui.com](https://floating-ui.com) | 33.0k | Vanilla / React / Vue / RN | `npm i @floating-ui/react` |

> \* 原 `pacocoursey/cmdk` 已迁移至 `dip/cmdk`，原地址自动跳转。

---

## 二、6 大设计系统：布局与间距规范

详见 [DESIGN_SYSTEMS.md](./DESIGN_SYSTEMS.md)：

| # | 设计系统 | 核心主题 | 官方文档链接 | 核心要点 |
| :-: | :--- | :--- | :--- | :--- |
| 1 | **Apple HIG** | 人机界面布局指南 | [developer.apple.com/design/human-interface-guidelines/layout](https://developer.apple.com/design/human-interface-guidelines/layout) | Safe Area 安全区、视觉层级、对齐/缩进关系、留白分组 |
| 2 | **Google Material Design 3** | 自适应页面布局 | [m3.material.io/foundations/layout/canonical-examples/overview](https://m3.material.io/foundations/layout/canonical-examples/overview) | List-Detail、Supporting Pane、Feed 三大响应式经典骨架 |
| 3 | **Microsoft Fluent 2** | 4px 间距体系 | [fluent2.microsoft.design/layout](https://fluent2.microsoft.design/layout) | 4px 基础阶梯 + `2/6/10px` 光学微调 + 跨端单位映射 |
| 4 | **IBM Carbon** | 组件间距标准 | [carbondesignsystem.com/building-blocks/foundations/spacing/overview](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview) | 13 级 `rem` Token，区分组件内间距/页面间距与流式间距 |
| 5 | **Atlassian Design** | 项目间距管理规范 | [atlassian.design/foundations/spacing](https://atlassian.design/foundations/spacing) | `8px = space.100` 百分比倍数命名，禁止硬编码像素 |
| 6 | **Ant Design** | 24 栏栅格布局系统 | [ant.design/docs/spec/layout](https://ant.design/docs/spec/layout)（[中文版](https://ant.design/docs/spec/layout-cn)） | 8px 模数 + 24 栏动态列宽 + 固定响应式槽宽（Gutter） |

---

## 三、13 套精选配色与液态玻璃效果

完整色值与 60-30-10 使用规则见 [PALETTES.md](./PALETTES.md)，建议直接打开 [在线液态玻璃预览页](https://yaoogo.github.io/frontend-ai-kit/) 体验实时折射效果：

- **日常高可用（5 套）**：`swiss-signal`（冷感工业红）、`matcha-editorial`（羊皮纸抹茶）、`midnight-opera`（午夜电光紫）、`indigo-pop`（深靛蓝朱橘）、`apricot-klein`（暖杏克莱因）
- **现代官网 / AI（4 套）**：`flux-dark`（深空电蓝橙）、`sky-pink`（晴空热粉）、`solix-blue`（深蓝糖粉）、`club-punk`（炽橙荧光朋克）
- **高饱和海报 / 新粗野主义（4 套）**：`brutalist-chrome`（铬黄碳墨）、`sunlit-ginkgo`（银杏骄阳）、`sunset-iris`（落日丁香）、`blazing-botanical`（草木霓虹）

---

## 快速接入（给 AI 或自己的项目）

### 方式 1：直接在前端项目中引入 CSS Tokens

```html
<html data-theme="flux-dark">
  <head>
    <link rel="stylesheet" href="./tokens/design-tokens.css" />
    <link rel="stylesheet" href="./tokens/liquid-glass.css" />
  </head>
</html>
```

### 方式 2：让 AI 写前端时直接套用

将 [FRONTEND_AI_SPEC.md](./FRONTEND_AI_SPEC.md) 加入你的项目上下文，或在 [在线预览页](https://yaoogo.github.io/frontend-ai-kit/#ai-spec) 选定一套液态玻璃配色后点击 **「一键复制当前主题 AI 指令」** 发给 AI 即可。

---

## License

[MIT](./LICENSE)
