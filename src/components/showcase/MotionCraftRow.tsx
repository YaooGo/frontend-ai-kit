import { useState, type PointerEvent } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'motion/react';
import {
  Check,
  Compass,
  Folder,
  Layers,
  Mic,
  MicOff,
  Music2,
  Plus,
  Search,
  Sparkles,
  Terminal,
  Timer,
  Wand2,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import { BentoTile } from '../apple/AppleReveal';

interface MotionCraftRowProps {
  darkMode: boolean;
}

const DOCK_ITEMS = [
  { id: 'finder', label: 'Explore', icon: Compass },
  { id: 'code', label: 'Terminal', icon: Terminal },
  { id: 'layers', label: 'Tokens', icon: Layers },
  { id: 'magic', label: 'Motion', icon: Wand2 },
  { id: 'files', label: 'Assets', icon: Folder },
] as const;

type IslandMode = 'idle' | 'timer' | 'music' | 'deploy';
type OrbMode = 'thinking' | 'searching' | 'streaming';

export function MotionCraftRow({ darkMode }: MotionCraftRowProps) {
  // 1. Motion Primitives state
  const [mpTab, setMpTab] = useState<'magnetic' | 'dock'>('magnetic');
  const [dockHover, setDockHover] = useState<number | null>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const magX = useMotionValue(0);
  const magY = useMotionValue(0);
  const smoothMagX = useSpring(magX, { stiffness: 320, damping: 20, mass: 0.4 });
  const smoothMagY = useSpring(magY, { stiffness: 320, damping: 20, mass: 0.4 });

  // 2. Cult UI state
  const [cultTab, setCultTab] = useState<'island' | 'family'>('island');
  const [islandMode, setIslandMode] = useState<IslandMode>('music');
  const [familyOpen, setFamilyOpen] = useState(false);

  // 3. Libraries.dev state
  const [orbMode, setOrbMode] = useState<OrbMode>('thinking');
  const [voiceActive, setVoiceActive] = useState(true);
  const [gooeyExpanded, setGooeyExpanded] = useState(true);

  const tileTheme = darkMode ? 'dark' : 'light';
  const wellCls = darkMode
    ? 'border border-white/8 bg-[#1d1d22]'
    : 'border border-black/5 bg-[#f5f5f7]';
  const pillGroupCls = darkMode ? 'bg-white/8' : 'bg-[#ececf0]';
  const pillActiveCls = darkMode ? 'bg-white text-[#1d1d1f]' : 'bg-[#1d1d1f] text-white';
  const pillIdleCls = darkMode
    ? 'text-[#a1a1a6] hover:text-white'
    : 'text-[#6e6e73] hover:text-[#1d1d1f]';

  const handleMagneticMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - r.left) / r.width;
    const relY = (e.clientY - r.top) / r.height;
    setSpot({ x: relX * 100, y: relY * 100, active: true });
    magX.set((relX - 0.5) * 34);
    magY.set((relY - 0.5) * 20);
  };

  const handleMagneticLeave = () => {
    setSpot((s) => ({ ...s, active: false }));
    magX.set(0);
    magY.set(0);
  };

  return (
    <div id="motion-craft-trio" className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* 1) MOTION PRIMITIVES (7.4k ★ · MIT) */}
      <BentoTile
        theme={tileTheme}
        eyebrow="Motion Primitives · 7.4k"
        title="克制高级的微交互原语。"
        subtitle="ibelick 出品纯 MIT：光标磁吸按钮、聚光灯卡片与 macOS 邻近放大 Dock。"
        repoUrl="https://github.com/ibelick/motion-primitives"
        docsUrl="https://motion-primitives.com"
        installCmd="npx motion-primitives add magnetic"
        badge="MIT · 2 例可试"
        className="lg:col-span-6"
      >
        <div className="flex flex-col gap-3">
          <div className={`inline-flex w-fit gap-1 rounded-full p-1 ${pillGroupCls}`}>
            {(
              [
                ['magnetic', 'Magnetic 磁吸'],
                ['dock', 'Dock 放大栏'],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setMpTab(k)}
                className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                  mpTab === k ? pillActiveCls : pillIdleCls
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {mpTab === 'magnetic' ? (
            <div
              onPointerMove={handleMagneticMove}
              onPointerLeave={handleMagneticLeave}
              className={`relative flex h-[156px] flex-col items-center justify-center overflow-hidden rounded-[18px] p-4 ${wellCls}`}
            >
              <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: spot.active ? 1 : 0,
                  background: darkMode
                    ? `radial-gradient(150px circle at ${spot.x}% ${spot.y}%, rgba(255,255,255,0.14), transparent 72%)`
                    : `radial-gradient(150px circle at ${spot.x}% ${spot.y}%, rgba(29,29,31,0.08), transparent 72%)`,
                }}
              />
              <motion.button
                type="button"
                style={{ x: smoothMagX, y: smoothMagY }}
                whileTap={{ scale: 0.95 }}
                onClick={() =>
                  toast.success('Magnetic 磁吸交互触发', {
                    description: 'npx motion-primitives add magnetic',
                  })
                }
                className={`relative z-10 inline-flex cursor-pointer items-center gap-1.5 rounded-full px-5 py-2.5 text-[12.5px] font-semibold shadow-sm transition-colors ${
                  darkMode
                    ? 'bg-white text-[#1d1d1f] hover:bg-slate-100'
                    : 'bg-[#1d1d1f] text-white hover:bg-[#323236]'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" /> 靠近我试试磁吸
              </motion.button>
              <span className="mt-3 text-[11px] text-[#86868b]">
                鼠标在区域内移动，按钮与聚光灯实时跟随
              </span>
            </div>
          ) : (
            <div className={`flex h-[156px] flex-col items-center justify-end rounded-[18px] p-4 ${wellCls}`}>
              <div
                onPointerLeave={() => setDockHover(null)}
                className={`flex items-end gap-2 rounded-[20px] border px-3 py-2 backdrop-blur-xl ${
                  darkMode
                    ? 'border-white/12 bg-black/45'
                    : 'border-black/[0.07] bg-white/90 shadow-sm'
                }`}
              >
                {DOCK_ITEMS.map((item, idx) => {
                  const Icon = item.icon;
                  const dist = dockHover === null ? 99 : Math.abs(dockHover - idx);
                  const scale = dist === 0 ? 1.42 : dist === 1 ? 1.18 : 1;
                  const lift = dist === 0 ? -7 : dist === 1 ? -3 : 0;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      onPointerEnter={() => setDockHover(idx)}
                      onClick={() => toast(`Dock · 打开 ${item.label}`)}
                      animate={{ scale, y: lift }}
                      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                      aria-label={item.label}
                      className={`relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-[12px] ${
                        darkMode
                          ? 'bg-white/12 text-white hover:bg-white hover:text-[#1d1d1f]'
                          : 'bg-[#f3f4f6] text-[#1d1d1f] hover:bg-[#1d1d1f] hover:text-white'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </motion.button>
                  );
                })}
              </div>
              <span className="mt-3 text-[11px] text-[#86868b]">
                {dockHover !== null ? `当前聚焦：${DOCK_ITEMS[dockHover].label}` : '悬停图标体验 macOS 邻近放大'}
              </span>
            </div>
          )}
        </div>
      </BentoTile>

      {/* 2) CULT UI (8.3k ★ · MIT) */}
      <BentoTile
        theme={tileTheme}
        eyebrow="Cult UI · 8.3k"
        title="灵动岛与创意交互套件。"
        subtitle="150+ MIT 开源 shadcn + Motion 创意组件：Dynamic Island 灵动岛与 Family 抽屉。"
        repoUrl="https://github.com/nolly-studio/cult-ui"
        docsUrl="https://www.cult-ui.com"
        installCmd="npx shadcn@latest add https://www.cult-ui.com/r/dynamic-island.json"
        badge="MIT · 2 例可试"
        className="lg:col-span-6"
      >
        <div className="flex flex-col gap-3">
          <div className={`inline-flex w-fit gap-1 rounded-full p-1 ${pillGroupCls}`}>
            {(
              [
                ['island', 'Dynamic Island'],
                ['family', 'Family 抽屉'],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setCultTab(k)}
                className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                  cultTab === k ? pillActiveCls : pillIdleCls
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {cultTab === 'island' ? (
            <div className={`flex h-[156px] flex-col items-center justify-between rounded-[18px] p-3.5 ${wellCls}`}>
              {/* Morphing Apple Dynamic Island Pill */}
              <div className="flex flex-1 items-center justify-center">
                <motion.div
                  layout
                  transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                  className="flex items-center justify-between gap-3 overflow-hidden rounded-[24px] bg-[#0b0b0e] px-3.5 py-2 text-white shadow-[0_12px_28px_rgba(0,0,0,0.32)]"
                  style={{
                    minWidth:
                      islandMode === 'idle'
                        ? 112
                        : islandMode === 'timer'
                          ? 192
                          : islandMode === 'music'
                            ? 246
                            : 214,
                  }}
                >
                  {islandMode === 'idle' && (
                    <motion.div layout className="flex w-full items-center justify-between gap-2">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      <span className="font-mono text-[10.5px] text-white/75">Idle · 12:30</span>
                    </motion.div>
                  )}

                  {islandMode === 'timer' && (
                    <motion.div layout className="flex w-full items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-amber-300">
                        <Timer className="h-3.5 w-3.5" /> 专注中
                      </span>
                      <span className="font-mono text-[13px] font-bold tabular-nums text-white">
                        08:42
                      </span>
                    </motion.div>
                  )}

                  {islandMode === 'music' && (
                    <motion.div layout className="flex w-full items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-[7px] bg-gradient-to-br from-emerald-400 to-teal-600">
                          <Music2 className="h-3.5 w-3.5 text-white" />
                        </span>
                        <div className="leading-tight">
                          <div className="text-[11px] font-semibold">Alpine Drift</div>
                          <div className="text-[9.5px] text-white/55">Ambient Radio</div>
                        </div>
                      </div>
                      <div className="flex h-4 items-end gap-[2.5px]">
                        {[0.6, 1, 0.45, 0.85].map((h, i) => (
                          <motion.span
                            key={i}
                            animate={{ scaleY: [0.35, h, 0.5, 1, 0.35] }}
                            transition={{
                              duration: 0.9 + i * 0.15,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                            style={{ originY: 1 }}
                            className="h-3.5 w-[2.5px] rounded-full bg-emerald-400"
                          />
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {islandMode === 'deploy' && (
                    <motion.div layout className="flex w-full items-center justify-between gap-2.5">
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#168356] text-white">
                        <Check className="h-3 w-3 stroke-[2.8]" />
                      </span>
                      <span className="text-[11.5px] font-semibold">Production Live</span>
                      <span className="font-mono text-[10px] text-emerald-300">1.4s</span>
                    </motion.div>
                  )}
                </motion.div>
              </div>

              {/* State triggers */}
              <div className="flex flex-wrap justify-center gap-1">
                {(
                  [
                    ['idle', '待机'],
                    ['timer', '计时'],
                    ['music', '音乐'],
                    ['deploy', '部署'],
                  ] as const
                ).map(([m, lbl]) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setIslandMode(m)}
                    className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold transition ${
                      islandMode === m
                        ? pillActiveCls
                        : darkMode
                          ? 'bg-white/8 text-slate-300 hover:bg-white/15'
                          : 'bg-white text-[#6e6e73] hover:text-[#1d1d1f]'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className={`relative flex h-[156px] flex-col items-center justify-end rounded-[18px] p-4 ${wellCls}`}>
              <motion.div
                layout
                transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                className={`overflow-hidden border shadow-md ${
                  darkMode
                    ? 'border-white/14 bg-[#141418] text-white'
                    : 'border-black/8 bg-white text-[#1d1d1f]'
                }`}
                style={{ borderRadius: familyOpen ? 20 : 9999 }}
              >
                <AnimatePresence initial={false}>
                  {familyOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex w-[196px] flex-col gap-1 p-2 pb-1"
                    >
                      {['新建组件卡片', '导出 Design Tokens', '复制 shadcn CLI'].map((act) => (
                        <button
                          key={act}
                          type="button"
                          onClick={() => {
                            toast.success(`Family Button · ${act}`);
                            setFamilyOpen(false);
                          }}
                          className={`cursor-pointer rounded-[12px] px-3 py-1.5 text-left text-[11.5px] font-semibold transition ${
                            darkMode ? 'hover:bg-white/10' : 'hover:bg-[#f5f5f7]'
                          }`}
                        >
                          {act}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() => setFamilyOpen((v) => !v)}
                  className="flex w-full cursor-pointer items-center justify-center gap-1.5 px-4 py-2 text-[12px] font-semibold"
                >
                  {familyOpen ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                  <span>{familyOpen ? '收起菜单' : '展开 Family 抽屉'}</span>
                </button>
              </motion.div>
            </div>
          )}
        </div>
      </BentoTile>

      {/* 3) LIBRARIES.DEV (5.7k ★ · MIT — Full-width 3-in-1 AI Effects Showcase) */}
      <BentoTile
        theme={tileTheme}
        eyebrow="Libraries.dev · 5.7k"
        title="AI 时代零依赖单包动效全家桶。"
        subtitle="transitions.dev 同作者纯 MIT 单包：Thinking Orbs 思考球、Voice Glow 语音光晕与 Liquid Gooey 液态融合，自带 AI Prompt 一键接入。"
        repoUrl="https://github.com/Jakubantalik/Libraries.dev"
        docsUrl="https://libraries.dev"
        installCmd="npm i thinking-orbs liquid-gooey voice-glow"
        badge="MIT · 3 景同台"
        className="lg:col-span-12"
      >
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
          {/* Sub-demo A: Thinking Orbs */}
          <div className={`flex h-[172px] flex-col items-center justify-between rounded-[18px] p-4 ${wellCls}`}>
            <div className="flex w-full items-center justify-between font-mono text-[10.5px] text-[#86868b]">
              <span>thinking-orbs</span>
              <span>AI 思考球</span>
            </div>
            <div className="flex flex-1 flex-col items-center justify-center gap-2">
              <div className="relative flex h-11 w-24 items-center justify-center">
                {[0, 1, 2].map((idx) => {
                  const colors =
                    orbMode === 'thinking'
                      ? ['#1d1d1f', '#52525b', '#a1a1aa']
                      : orbMode === 'searching'
                        ? ['#168356', '#34d399', '#6ee7b7']
                        : ['#d97706', '#f59e0b', '#fcd34d'];
                  return (
                    <motion.span
                      key={`${orbMode}-${idx}`}
                      animate={
                        orbMode === 'thinking'
                          ? { y: [0, -8, 0], scale: [0.9, 1.15, 0.9] }
                          : orbMode === 'searching'
                            ? {
                                x: [(idx - 1) * 14, (1 - idx) * 14, (idx - 1) * 14],
                                scale: [0.85, 1.15, 0.85],
                              }
                            : { scale: [0.75, 1.25, 0.75], opacity: [0.5, 1, 0.5] }
                      }
                      transition={{
                        duration: orbMode === 'streaming' ? 1.0 : 1.35,
                        delay: idx * 0.16,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      style={{
                        background: darkMode && orbMode === 'thinking' ? '#ffffff' : colors[idx],
                        boxShadow: `0 4px 12px ${colors[idx]}55`,
                      }}
                      className="mx-1.5 h-3.5 w-3.5 rounded-full"
                    />
                  );
                })}
              </div>
              <div className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-[#86868b]">
                {orbMode === 'searching' && <Search className="h-3 w-3" />}
                <span>
                  {orbMode === 'thinking'
                    ? 'Agent thinking…'
                    : orbMode === 'searching'
                      ? 'Searching tokens…'
                      : 'Streaming output…'}
                </span>
              </div>
            </div>
            <div className="flex gap-1">
              {(
                [
                  ['thinking', 'Thinking'],
                  ['searching', 'Searching'],
                  ['streaming', 'Streaming'],
                ] as const
              ).map(([m, lbl]) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setOrbMode(m)}
                  className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold transition ${
                    orbMode === m
                      ? pillActiveCls
                      : darkMode
                        ? 'bg-white/8 text-slate-300'
                        : 'bg-white text-[#6e6e73]'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          {/* Sub-demo B: Voice Glow */}
          <div className="relative flex h-[172px] flex-col items-center justify-between overflow-hidden rounded-[18px] bg-[#0e1015] p-4 text-white">
            <div className="relative z-10 flex w-full items-center justify-between font-mono text-[10.5px] text-white/55">
              <span>voice-glow</span>
              <span>语音光晕</span>
            </div>

            <motion.div
              aria-hidden="true"
              animate={
                voiceActive
                  ? { opacity: [0.55, 0.9, 0.65], scaleY: [0.9, 1.18, 0.95] }
                  : { opacity: 0.12, scaleY: 0.6 }
              }
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                originY: 1,
                background:
                  'radial-gradient(ellipse at 50% 100%, rgba(168, 139, 250, 0.68) 0%, rgba(56, 189, 248, 0.42) 45%, transparent 78%)',
              }}
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 blur-xl"
            />

            <button
              type="button"
              onClick={() => setVoiceActive((v) => !v)}
              className={`relative z-10 inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[11.5px] font-semibold transition ${
                voiceActive
                  ? 'border-white/25 bg-white/14 text-white'
                  : 'border-white/10 bg-white/5 text-white/65'
              }`}
            >
              {voiceActive ? <Mic className="h-3.5 w-3.5 text-emerald-300" /> : <MicOff className="h-3.5 w-3.5" />}
              <span>{voiceActive ? '正在聆听 · 点击静音' : '点击开启 Voice Glow'}</span>
            </button>

            <div className="relative z-10 flex h-5 items-center gap-1">
              {[0.5, 0.9, 1, 0.65, 0.95, 0.7, 0.45].map((h, i) => (
                <motion.span
                  key={i}
                  animate={
                    voiceActive
                      ? { scaleY: [0.25, h, 0.35, h * 0.85, 0.25] }
                      : { scaleY: 0.2 }
                  }
                  transition={{
                    duration: 0.75 + i * 0.08,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="h-4 w-[3px] rounded-full bg-white/85"
                />
              ))}
            </div>
          </div>

          {/* Sub-demo C: Liquid Gooey */}
          <div className={`relative flex h-[172px] flex-col items-center justify-between rounded-[18px] p-4 ${wellCls}`}>
            <div className="flex w-full items-center justify-between font-mono text-[10.5px] text-[#86868b]">
              <span>liquid-gooey</span>
              <span>液态果冻融合</span>
            </div>

            <svg className="absolute h-0 w-0" aria-hidden="true">
              <defs>
                <filter id="kit-liquid-gooey">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="6.5" result="blur" />
                  <feColorMatrix
                    in="blur"
                    mode="matrix"
                    values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
                    result="goo"
                  />
                  <feComposite in="SourceGraphic" in2="goo" operator="atop" />
                </filter>
              </defs>
            </svg>

            <div
              className="relative flex h-16 w-48 items-center justify-center"
              style={{ filter: 'url(#kit-liquid-gooey)' }}
            >
              <motion.span
                animate={{ x: gooeyExpanded ? -44 : 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className={`absolute h-9 w-9 rounded-full ${
                  darkMode ? 'bg-white' : 'bg-[#1d1d1f]'
                }`}
              />
              <motion.span
                animate={{ x: gooeyExpanded ? 44 : 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className={`absolute h-9 w-9 rounded-full ${
                  darkMode ? 'bg-white' : 'bg-[#1d1d1f]'
                }`}
              />
              <button
                type="button"
                onClick={() => setGooeyExpanded((v) => !v)}
                aria-label="切换液态融合"
                className={`relative z-10 h-11 w-11 cursor-pointer rounded-full ${
                  darkMode ? 'bg-white' : 'bg-[#1d1d1f]'
                }`}
              />
            </div>

            <button
              type="button"
              onClick={() => setGooeyExpanded((v) => !v)}
              className="cursor-pointer text-[11px] font-semibold text-[#86868b] underline-offset-2 hover:underline"
            >
              {gooeyExpanded ? '点击融合回液滴' : '点击分离出液态节点'}
            </button>
          </div>
        </div>
      </BentoTile>
    </div>
  );
}
