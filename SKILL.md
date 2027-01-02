---
name: frontend-ai-kit
description: >-
  AI Frontend Aesthetic Engine & Component Standard for building or redesigning web apps,
  SaaS dashboards, landing pages, and AI agent interfaces. Use whenever creating or polishing
  frontend UI to eliminate generic AI slop, enforce restrained Apple/Linear-grade visual taste
  (color silence, typography hierarchy, whitespace rhythm, concentric border radius r = R - p,
  4px/8px spacing), run a 4-question aesthetic intake, choose from 33 curated open-source
  components instead of hand-rolling fragile UI, and perform a mandatory screenshot self-critique
  before shipping.
---

# Frontend AI Kit — AI Frontend Aesthetic Engine (`SKILL.md`)

> **Core Philosophy**: AI does not understand vague adjectives like *"modern"*, *"clean"*, or *"Apple-style"*. Real frontend taste comes from **subtraction over addition**, **quantified geometry**, **concrete visual anchors**, **battle-tested interaction craft**, and **inspecting the rendered pixels before shipping**.

Reference hub: `https://yaoogo.github.io/frontend-ai-kit/` · Tokens: `tokens/design-tokens.css`

---

## Step 1: Reference-First Aesthetic Intake (Ask First, Code Second)

Before generating UI for a new page or project, **do NOT jump straight into coding** unless the user already gave all preferences. Proactively ask 4 concise questions (respond in Chinese if the user writes in Chinese) — plus ask if they have a **reference screenshot / site they admire** to anchor the taste:

1. **网站类型与核心交互组合（选 1 项，或自定义）**
   - `A. SaaS 后台管理系统` → `cmdk` + `TanStack Table` + `Sonner` + `React DayPicker` (+ `Zod` / `TanStack Query`)
   - `B. 产品官网 / 展示页` → `NumberFlow` + `Embla Carousel` + `Floating UI` (+ `ThumbHash`)
   - `C. 项目管理 / 协作看板` → `dnd kit` + `React DayPicker` + `TanStack Table` (+ `Zundo`)
   - `D. 登录注册 & 文件管理` → `Input OTP` + `React Dropzone` / `Uppy` + `Sonner` (+ `Zod`)
   - `E. AI Agent 控制台 / 工作台` → `affectUI` + `cmdk` + `Sonner` + `react-error-boundary`
   - `F. 0 元地图 & 空间可视化（垂直按需，仅涉及地图/轨迹/热力/大屏/选址时启用）` → `MapLibre GL` + `react-map-gl` + `deck.gl` + `Supercluster` + `Terra Draw` + `Turf.js` + `h3-js` + `ngraph.path` + `PMTiles` + `Overture Maps Data`
2. **整体明暗基调（选 1 项，禁止页面中途生硬黑白硬切）**
   - `A. 轻盈白银极简（推荐默认）`：`#FFFFFF` / `#F5F5F7` 画布 + `#1D1D1F` 石墨黑结构
   - `B. 曜石暗黑 Pro`：`#000000` / `#141416` 舞台 + 纯白文字
   - `C. 统一浅色默认 + 顶栏支持一键切换暗黑`
3. **配色标本（默认推荐 `fintech-precision`，共 16 套可选；或提供你喜欢的参考图）**
   - **极简 / 日常（推荐）**：`fintech-precision`（冷静石板白 `#F4F5F8/#FFFFFF/#272E3F`）、`opaline-pearl`（珠光金融白 `#F3F4F7/#1D1D1F/#B998FF`，适合个人财务仪表盘）、`swiss-signal`（冷感工业红）、`matcha-editorial`（羊皮纸抹茶）、`midnight-opera`（午夜电光紫）、`indigo-pop`（深靛蓝朱橘）、`apricot-klein`（暖杏克莱因）
   - **现代官网**：`flux-dark`（深空电蓝橙）、`sky-pink`（晴空热粉）、`solix-blue`（深蓝糖粉）、`club-punk`（炽橙荧光朋克）
   - **高饱和海报（仅限 Hero / 卡片局部点缀，勿铺满正文）**：`brutalist-chrome`、`sunlit-ginkgo`、`sunset-iris`、`blazing-botanical`
4. **视觉材质与微交互强度（选 1 项）**
   - `A. 克制实用（推荐）`：平静表面层级 + 同心圆角 `r = R − p` + `Sonner` / `NumberFlow` / 轻弹簧过渡
   - `B. 苹果磨砂玻璃 + 完整微交互`：叠加蚀刻磨砂玻璃（`blur(36px) saturate(175%)`）+ `interior` MCP + `lucide-animated` + `SpinKit` + `react-rewards` + `Magic UI` 局部流光边框

---

## Step 2: The 4 Laws of Visual Taste (Pure Aesthetics Constitution)

### Law 1 — Color Silence & Surface Discipline (90-8-2 Rule)
- **90% Neutral Canvas & Negative Space**: Let clean daylight silver (`#FFFFFF` / `#F5F5F7`) or matte obsidian (`#000000` / `#141416`) carry the page.
- **8% Structural Ink**: Crisp matte graphite (`#1D1D1F`) for primary typography & primary buttons; muted slate (`#6E6E73` / `#86868B`) for secondary metadata.
- **≤2% Intentional Accent**: Reserve semantic green (`#168356`) strictly for real online/success/approval states, or a single disciplined brand accent.
- **Surface Hierarchy Over Borders**: Separate layers with subtle luminance steps (`#F5F5F7` canvas → `#FFFFFF` card → `#F3F5F9` inner well) and whisper-thin `1px` hairlines (`rgba(15, 23, 42, 0.07)`) instead of thick boxes or muddy drop shadows.
- **Cohesive Light/Dark Rhythm**: Never slam a full-width pure-black section directly beneath a white section without transition; keep one unified page tone (with a global toggle if needed), reserving dark charcoal only for deliberate technical blueprint cards.
- **WCAG AA Contrast (`>= 4.5:1`)**: Non-negotiable for all readable text and controls.

### Law 2 — Typography & Information Density
- **Monumental Contrast**: Large display headlines use tight negative tracking (`-0.035em` to `-0.045em`) and crisp leading (`1.04–1.12`); body copy uses `15–17px`, generous leading (`1.55–1.65`), and comfortable line width (`52–65ch`).
- **Eyebrow Discipline**: Small section kickers (`11–12px`, uppercase, `+0.08em` tracking, muted `#86868B`) anchor hierarchy without shouting in bright blue.
- **Tabular Figures (`font-variant-numeric: tabular-nums`)**: Mandatory for prices, KPIs, tables, countdowns, and percentages so columns align and digits never jitter horizontally.
- **One Focal Anchor Per Card & Dashboard Squint Test**: Every card gets **1 clear visual anchor** (headline, metric, or live mini-control) + at most 2 concise supporting lines. For dashboards, keep page titles restrained (`18px/600`) so KPI figures (`36–38px/600`, ~2.7× label size) dominate the visual hierarchy, keep **one primary button per screen** (demote secondary actions to icon + text), use **`4px` status pills** (distinct from buttons) with WCAG AA text, and pick minimal semantic micro-charts (dot matrix for activity, hairline tick bars for peaks, thick bar + white start marker for progress — color only the focal range, mute the rest).
- **Redesign Data Fidelity Contract (Inspired by `unslop-dashboard`)**: When redesigning an existing UI, inventory every label, number, date, status, route, and handler **before touching styles**, then fix strictly in order (`Space → Color → Icons → Type → Charts`) and verify 100% data parity at delivery. Never fabricate metrics to fill space — remove empty slots instead.

### Law 3 — Geometric Precision (Concentric Radius & 4px/8px Grid)
- **Concentric Border Radius (`r = R − p`) — STRICT**: Every nested card, input well, pill, or CTA button MUST satisfy `inner-radius = max(0, outer-radius - padding)`:
  - Standard ladder: `R32 / p8 → r24 / p8 → r16`, bottom CTA `r12`.
  - CSS formula: `border-radius: calc(var(--r-outer) - var(--r-pad));`
- **4px / 8px Spacing Ramp (Zero Magic Numbers)**: Never write `13px`, `17px`, `22px`.
  - Inside components: `4 / 8 / 12 / 16px` (optical icon alignment nudges: `2 / 6 / 10px`).
  - Between modules & sections: `24 / 32 / 48 / 64px`.
- **Canonical Responsive Skeletons**: Pick Material Design 3's `List-Detail`, `Supporting Pane`, or `Feed` before writing breakpoints; use Ant Design's 24-column fixed-gutter grid (`xs: 8 / sm: 16 / md: 24px`) for dense dashboards; respect Apple HIG safe areas (`env(safe-area-inset-*)`).

### Law 4 — Anti-AI-Slop Red Flags (10 Instant Rejects)
Never ship any of these hallmarks of low-taste AI output:
1. ❌ Generic purple-to-blue glowing Hero gradients or floating neon aurora blobs
2. ❌ Heavy corporate blue (`#0071e3` / `#0a84ff`) smeared across eyebrows, pills, sliders, and CTAs
3. ❌ Mismatched nested border radii (e.g., `rounded-2xl` inside `rounded-2xl` with padding)
4. ❌ Cliché 3-column "colored icon circle + buzzword title + 3 lines of filler" SaaS cards
5. ❌ Abrupt white-to-pitch-black mid-page section slams
6. ❌ Static fake cards or placeholder boxes where a real interactive component belongs
7. ❌ Hand-rolling fragile tables, OTP inputs, calendars, toasts, uploaders, or floating tooltips
8. ❌ Muddy low-contrast grey-on-grey body text (`< 4.5:1`)
9. ❌ Emoji spam decorating every heading, tab, and button
10. ❌ Shipping the first draft without visually inspecting a rendered browser screenshot

---

## Step 3: Engineering Craft That Protects Your Aesthetics (36 Curated Libraries)

Good taste collapses the moment an interaction feels janky or breaks. Always use these proven open-source libraries instead of hand-rolling fragile UI:

- **Interaction UX (3)**: `cmdk` (`⌘K` palette), `Sonner` (stacked toasts), `Floating UI` (collision-aware popovers/tooltips)
- **Visual Craft & Micro-Interactions (17)**: `Motion` (`npm i motion`, spring physics & `layout` smooth reflow), `React Bits` (`reactbits.dev` + MCP — **use with strict restraint**: crisp text entrance / ultra-subtle low-speed backdrop only, never noisy particles over body copy), `Motion Primitives` (`ibelick/motion-primitives` · MIT, restrained `Magnetic` / `Dock` / `MorphingDialog` / `Spotlight`), `Cult UI` (`nolly-studio/cult-ui` · MIT, 150+ shadcn + Motion components like `Dynamic Island` & `FamilyButton`), `Libraries.dev` (`Jakubantalik/Libraries.dev` · MIT UI packs: `thinking-orbs` / `liquid-gooey` / `voice-glow` / `metal-fx` / `img-fx` with built-in AI prompts), `Animate UI` (`npx @animate-ui/cli@latest animate all`, animated Radix/Base UI/shadcn drop-in primitives), `NumberFlow` (odometer digits), `Embla Carousel` (inertia slider), `interior` (post-click micro-interactions + free MCP), `react-rewards` (confetti/emoji bursts), `SpinKit` (CSS loaders), `lucide-animated` (hover-animated icons), `Meteocons` (animated weather SVG), `Micron` (CSS attribute micro-interactions), `Magic UI` (Border Beam), `SmoothUI` (spring UI), `tailwindcss-motion` (declarative Tailwind motion)
- **Zero-Bug Complex UI (5 — NEVER Hand-Roll)**: `TanStack Table`, `dnd kit`, `react-dropzone`, `React DayPicker`, `input-otp`
- **Production Resilience & Polish (10)**: `ThumbHash` (~25B zero-CLS blur placeholder), `react-hot-toast`, `TanStack Query` (offline retry & cache), `Uppy` (Tus resumable uploads), `react-error-boundary` (localized crash recovery), `Fuse.js` (fuzzy search), `Zod` (TS schema validation), `Zundo` (<700B Undo/Redo), `react-idle-timer` (inactivity lock), `Boring Avatars` (palette-synced SVG avatars)
- **AI Agent UI (1)**: `affectUI` (`flohoeller/affectui` · single-file React 19 Tool Call Card / Decision Inbox / Trace Waterfall via shadcn or MCP)
- **On-Demand Vertical Pack — Free Open-Source Web Maps & Spatial Visualization (10 Repos, load ONLY for map/geo/logistics/spatial dashboards)**:
  - Render & React: `maplibre/maplibre-gl-js` (BSD-3, vector tiles & 3D buildings), `visgl/react-map-gl` (MIT, React wrapper), `visgl/deck.gl` (MIT, WebGL2 arcs/trips/3D heatmaps)
  - Interaction & Spatial Math: `mapbox/supercluster` (ISC, clustering), `JamesLMilner/terra-draw` (MIT, draw circles/polygons), `Turfjs/turf` (MIT, distance/area/nearest), `uber/h3-js` (Apache-2.0, hexagonal indexing)
  - Serverless Tiles & Routing: `anvaka/ngraph.path` (MIT, graph shortest path), `protomaps/PMTiles` (BSD-3, single-file static map tiles on R2/S3/OSS), `OvertureMaps/data` (MIT/ODbL, open global buildings/roads/POI)
  - *Note*: Zero per-request API billing for global/export SaaS, data screens, logistics & intranet; for China public consumer address/turn-by-turn navigation, observe GCJ-02 compliance.

---

## Step 4: Complementary Anti-Conflict Skill Pairing (18 Curated Skills)

Never activate multiple competing aesthetic skills at once. Pair cleanly by non-overlapping roles:
1. **Brand Reference Anchor (Pick 1)**: `VoltAgent/awesome-design-md` (drop 1 real brand `DESIGN.md` like Apple / Linear / Stripe) or `google-labs-code/stitch-skills` (generate structured `DESIGN.md` first).
2. **Primary Aesthetic & Component Standard (Pick 1)**: `frontend-ai-kit` (this skill), optionally with one vertical lens (`taste-skill` / `hallmark` for brand landings, `yasirnoori/unslop-dashboard` or `no-slop-ui` for dense admin dashboards).
3. **Motion & Transitions (Pick 1)**: `emilkowalski/skills` (spring physics & feel), `Jakubantalik/transitions.dev` (66 crafted UI transitions), or `greensock/gsap-skills` (official GSAP scroll/timeline choreography).
4. **Pre-Ship Audit & Cross-Session Memory (Always-On)**: `pbakaus/impeccable` or `vercel-labs/agent-skills` (`web-design-guidelines` review) + `Dammyjay93/interface-design` (remember spacing/color/hierarchy decisions across sessions).
5. **On-Demand Specialty Skills**: `kaankiziltug/logo-design-skill` (SVG brand logos) & `enesozturk/dimensional-drawing` (Apple-style UI component dimensional spec diagrams).

---

## Step 5: Mandatory Screenshot Self-Critique Loop (Before Declaring Done)

**Never stop at the first code generation pass.** Start the dev server, render the actual page in a browser, inspect screenshots at **desktop (`1440px`)** and **mobile (`390px`)**, and audit 6 questions honestly:

- [ ] **5-Second Quietness Test**: Squint at the screenshot — does anything scream, clash, look muddy, or feel like a generic AI template? If yes, **subtract before adding**.
- [ ] **Concentric Corners (`r = R − p`)**: Zoom into every nested card/input/button corner — are outer and inner arcs visually parallel with uniform gap thickness?
- [ ] **Typography & Spacing Rhythm**: Are headlines crisp (`-0.035em`), numbers `tabular-nums`, body text `>= 4.5:1` contrast, and all spacing strictly on the `4px / 8px` ramp?
- [ ] **Surface & Theme Cohesion**: Are borders whisper-thin (`1px`), surfaces cleanly stepped, and light/dark transitions cohesive?
- [ ] **Real Components, Zero Hand-Rolled Fragility**: Are tables, toasts, OTP, calendars, uploaders, popovers, validation, and error boundaries backed by the whitelisted libraries?
- [ ] **Interactive States Complete**: Are hover, `focus-visible`, loading, empty, and error states polished with zero horizontal overflow?
