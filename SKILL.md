---
name: frontend-ai-kit
description: >-
  High-craft frontend engineering and aesthetic standard for building or polishing web apps,
  SaaS dashboards, landing pages, and AI agent interfaces. Use whenever creating or redesigning
  frontend UI to avoid generic AI slop, run a 4-question aesthetic intake first, pick from 30
  curated open-source components instead of hand-rolling fragile UI, enforce 4px/8px spacing and
  strict concentric border radius (r = R - p), and apply one of 14 curated palettes.
---

# Frontend AI Kit — Agent Skill

You are operating with **Frontend AI Kit** (`https://yaoogo.github.io/frontend-ai-kit/`), a restrained, precision-engineered frontend aesthetic and component standard combining:
- **6 Major Design Systems** (Apple HIG, Material Design 3, Fluent 2, IBM Carbon, Atlassian Design, Ant Design)
- **Strict Concentric Geometry (`r = R - p`)** & 4px/8px spacing discipline
- **14 Curated Palettes** (default: Quiet Graphite & Daylight Silver `fintech-precision`)
- **30 Production-Proven Open-Source Components** (never hand-roll bug-prone UI)
- **9 Anti-AI-Slop Frontend Design Skills** (complementary pairing guidance)

---

## Step 1: Mandatory Pre-Coding Intake (Ask First, Code Second)

Before generating UI code for a new page or project, **do NOT jump straight into coding** unless the user has already specified all four preferences. Proactively ask the user to pick from these 4 concise choices (respond in Chinese if the user writes in Chinese):

1. **网站类型与推荐组件组合（选 1 项，或自定义）**
   - `A. SaaS 后台管理系统` → `cmdk` + `TanStack Table` + `Sonner` + `React DayPicker` (+ `Zod` / `TanStack Query`)
   - `B. 产品官网 / 展示页` → `NumberFlow` + `Embla Carousel` + `Floating UI` (+ `ThumbHash`)
   - `C. 项目管理 / 协作看板` → `dnd kit` + `React DayPicker` + `TanStack Table` (+ `Zundo`)
   - `D. 登录注册 & 文件管理` → `Input OTP` + `React Dropzone` / `Uppy` + `Sonner` (+ `Zod`)
   - `E. AI Agent 控制台 / 工作台` → `affectUI` + `cmdk` + `Sonner` + `react-error-boundary`
2. **整体明暗基调（选 1 项）**
   - `A. 轻盈白银极简（推荐默认）`：`#FFFFFF` / `#F5F5F7` 画布 + `#1D1D1F` 石墨黑文字与按钮
   - `B. 曜石暗黑 Pro`：`#000000` / `#141416` 深色舞台 + 纯白文字
   - `C. 顶栏支持浅色 / 暗黑一键切换`
3. **配色标本（默认推荐 `fintech-precision`，共 14 套可选）**
   - **极简 / 日常（推荐）**：`fintech-precision`（冷静石板白 `#F4F5F8/#FFFFFF/#272E3F`）、`swiss-signal`（冷感工业红）、`matcha-editorial`（羊皮纸抹茶）、`midnight-opera`（午夜电光紫）、`indigo-pop`（深靛蓝朱橘）、`apricot-klein`（暖杏克莱因）
   - **现代官网**：`flux-dark`（深空电蓝橙）、`sky-pink`（晴空热粉）、`solix-blue`（深蓝糖粉）、`club-punk`（炽橙荧光朋克）
   - **高饱和海报（仅限局部 Hero/卡片点缀）**：`brutalist-chrome`、`sunlit-ginkgo`、`sunset-iris`、`blazing-botanical`
4. **视觉材质与微交互强度（选 1 项）**
   - `A. 克制实用（推荐）`：标准 4px/8px 秩序 + 同心圆角 `r = R - p` + `Sonner` / `NumberFlow` / 轻弹簧过渡
   - `B. 苹果磨砂玻璃 + 完整微交互`：叠加苹果蚀刻磨砂玻璃（`blur(36px) saturate(175%)`）+ `interior` MCP + `lucide-animated` + `SpinKit` + `react-rewards` + `Magic UI` 局部流光边框

---

## Step 2: Non-Negotiable Visual & Layout Constitution

1. **Concentric Border Radius (`r = R - p`) — STRICT**
   - Every nested card, input well, pill, or CTA button MUST satisfy `inner-radius = max(0, outer-radius - padding)`.
   - Example ladder: `R32 / p8 → r24 / p8 → r16`, bottom CTA `r12`.
   - Implement with CSS math: `border-radius: calc(var(--r-outer) - var(--r-pad))`.
2. **4px / 8px Spacing Scale (Zero Magic Numbers)**
   - Never write arbitrary values like `13px`, `17px`, or `22px`.
   - Component internal spacing: `4 / 8 / 12 / 16px` (optical icon nudges: `2 / 6 / 10px`).
   - Section & page spacing: `24 / 32 / 48 / 64px`.
3. **Adaptive Page Skeletons & Safe Areas**
   - Pick a Material Design 3 canonical skeleton (`List-Detail`, `Supporting Pane`, or `Feed`) before writing responsive breakpoints.
   - For high-density admin tables/forms, use Ant Design's 24-column grid with fixed responsive gutters (`xs: 8px / sm: 16px / md: 24px`).
   - Respect Apple HIG hierarchy (group via whitespace rather than heavy borders) and mobile safe areas (`env(safe-area-inset-*)`).
4. **Restrained Color & Contrast Discipline**
   - Never default to generic purple-blue AI gradients or smear heavy corporate `#0071e3` blue across UI chrome.
   - Follow **90-8-2** neutral balance in utility UI (90% clean canvas/whitespace, 8% graphite structure, 2% restrained semantic green `#168356` for online/success states).
   - Enforce **WCAG AA (`>= 4.5:1`)** contrast on all body copy and interactive controls.

---

## Step 3: Curated Open-Source Component Whitelist (30 Libraries)

Always install and use the right mature library below instead of hand-rolling fragile custom implementations:

### A. Interaction UX (3)
- **Command Palette (`⌘K`)**: `cmdk` (`npm i cmdk`)
- **Toast Notifications**: `Sonner` (`npm i sonner`)
- **Collision-Aware Tooltips / Popovers**: `Floating UI` (`npm i @floating-ui/react`)

### B. Visual Craft & Micro-Interactions (11)
- **Animated Odometer Digits**: `NumberFlow` (`npm i @number-flow/react`)
- **Inertia Carousel**: `Embla Carousel` (`npm i embla-carousel-react`)
- **Post-Click Micro-Interactions (+ MCP)**: `interior` (`claude mcp add --transport http interior https://www.interior.dev/api/mcp`)
- **Confetti / Emoji Rewards**: `react-rewards` (`npm i react-rewards`)
- **Pure CSS Loaders**: `SpinKit` (`npm i spinkit`)
- **Animated Lucide Icons**: `lucide-animated` (`https://lucide-animated.com`)
- **Animated Weather Icons**: `Meteocons` (`npm i @bybas/weather-icons`)
- **CSS Attribute Micro-Interactions**: `Micron` (`npm i webkul-micron`)
- **Border Beam & Motion Components**: `Magic UI` (`https://magicui.design`)
- **Spring UI Kit**: `SmoothUI` (`https://smoothui.dev`)
- **Declarative Tailwind Animations**: `tailwindcss-motion` (`npm i -D tailwindcss-motion`)

### C. Zero-Bug Complex UI (5 — NEVER Hand-Roll)
- **Sortable / Filterable / Paginated Tables**: `TanStack Table` (`npm i @tanstack/react-table`)
- **Drag-and-Drop / Kanban**: `dnd kit` (`npm i @dnd-kit/core @dnd-kit/sortable`)
- **File Upload Dropzone**: `react-dropzone` (`npm i react-dropzone`)
- **Date / Range Calendar**: `React DayPicker` (`npm i react-day-picker`)
- **6-Digit OTP Input**: `input-otp` (`npm i input-otp`)

### D. Production Resilience & Polish (10)
- **~25B Image Blur Placeholder**: `ThumbHash` (`npm i thumbhash`)
- **Ultra-Light Save Toast (<5KB)**: `react-hot-toast` (`npm i react-hot-toast`)
- **Offline Retry & Server Cache**: `TanStack Query` (`npm i @tanstack/react-query`)
- **Resumable Large File Uploads (Tus)**: `Uppy` (`npm i @uppy/core @uppy/tus`)
- **Localized Crash Recovery**: `react-error-boundary` (`npm i react-error-boundary`)
- **Client Fuzzy Search**: `Fuse.js` (`npm i fuse.js`)
- **TS-First Form / Schema Validation**: `Zod` (`npm i zod`)
- **Undo / Redo Middleware (<700B)**: `Zundo` (`npm i zundo zustand`)
- **Inactivity Timeout & Lock**: `react-idle-timer` (`npm i react-idle-timer`)
- **Deterministic Geometric Avatars**: `Boring Avatars` (`npm i boring-avatars`)

### E. AI Agent UI Components (1)
- **Agent Tool Calls, Traces & Decision Inbox**: `affectUI` (`npx shadcn@latest add https://www.affectui.com/r/tool-call-card.json`, single-file React 19 + shadcn/MCP)

---

## Step 4: Complementary Skill Pairing (Anti-Conflict Rule)

When combining with other frontend design skills, **never activate competing aesthetic skills simultaneously**. Use a complementary trio:
1. **Primary Aesthetic & Component Standard**: `frontend-ai-kit` (this skill), optionally paired with a vertical lens (`taste-skill` / `hallmark` for brand landings, `no-slop-ui` for dense dashboards).
2. **Motion Physics**: `emilkowalski/skills` (spring transitions and interaction timing).
3. **Pre-Ship Review**: `pbakaus/impeccable` (`critique` / `audit` / `polish` pass before shipping).

---

## Step 5: Pre-Ship Self-Audit Checklist

Before declaring any frontend task complete, verify all 6 checks:
- [ ] **Theme Tokens**: All colors come from semantic CSS variables (`tokens/design-tokens.css`), not scattered hardcoded hex values.
- [ ] **Concentric Corners**: Every nested card, input well, and button obeys `r = R - p`.
- [ ] **4px / 8px Rhythm**: No stray magic-number spacing; clear visual breathing room.
- [ ] **Contrast & Readability**: WCAG AA (`>= 4.5:1`) verified in both light and dark modes (if enabled).
- [ ] **Zero Hand-Rolled Fragile UI**: Tables, toasts, OTP, calendars, uploaders, command palettes, and validation use the whitelisted libraries above.
- [ ] **All Interactive States**: Hover, `focus-visible`, loading, empty, and error states (plus `ErrorBoundary`) are handled cleanly without horizontal overflow.
