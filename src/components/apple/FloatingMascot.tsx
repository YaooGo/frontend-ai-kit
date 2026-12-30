import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

interface FloatingMascotProps {
  isDarkZone: boolean;
}

const INVENTORY_GROUPS = [
  {
    id: 'core',
    title: '核心 Headless 组件',
    count: '10',
    target: '#ux-comfort',
    items: [
      'cmdk',
      'Sonner',
      'Floating UI',
      'NumberFlow',
      'Embla',
      'TanStack Table',
      'dnd kit',
      'Dropzone',
      'DayPicker',
      'Input OTP',
    ],
  },
  {
    id: 'motion',
    title: '微交互与动效库',
    count: '12',
    target: '#visual-motion',
    items: [
      'Motion',
      'React Bits (MCP)',
      'Animate UI',
      'interior (MCP)',
      'react-rewards',
      'SpinKit',
      'lucide-animated',
      'Meteocons',
      'Micron',
      'Magic UI',
      'SmoothUI',
      'tw-motion',
    ],
  },
  {
    id: 'resilience',
    title: '生产韧性与体验兜底',
    count: '10',
    target: '#resilience',
    items: [
      'ThumbHash',
      'react-hot-toast',
      'TanStack Query',
      'Uppy',
      'ErrorBoundary',
      'Fuse.js',
      'Zod',
      'Zundo',
      'IdleTimer',
      'Boring Avatars',
    ],
  },
  {
    id: 'ai-skills',
    title: 'AI Agent UI & 设计 Skills',
    count: '1+9',
    target: '#ai-skills',
    items: [
      'affectUI (MCP)',
      'anthropics/skills',
      'ui-ux-pro-max',
      'taste-skill',
      'impeccable',
      'hallmark',
      'emilkowalski/skills',
      'no-slop-ui',
      'design-anti-slop',
      'no-slop-design',
    ],
  },
  {
    id: 'platforms',
    title: '大厂设计规范平台',
    count: '6',
    target: '#design-systems',
    items: [
      'Apple HIG',
      'Material Design 3',
      'Microsoft Fluent 2',
      'IBM Carbon',
      'Atlassian Design',
      'Ant Design',
    ],
  },
  {
    id: 'palettes',
    title: '配色标本 & 场景组合',
    count: '14+4',
    target: '#palettes',
    items: [
      '冷静石板白（默认）',
      '13 套磨砂玻璃配色',
      'SaaS 后台组合',
      '产品官网组合',
      '同心圆角 r = R − p',
    ],
  },
];

export function FloatingMascot({ isDarkZone }: FloatingMascotProps) {
  const [open, setOpen] = useState(false);
  const [headTilt, setHeadTilt] = useState(0);
  const closeTimerRef = useRef<number | null>(null);
  const avatarRef = useRef<HTMLButtonElement>(null);

  // Subtle playful cat head tilt toward the cursor
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!avatarRef.current) return;
      const r = avatarRef.current.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const dx = e.clientX - cx;
      const tilt = Math.max(-8, Math.min(8, dx / 120));
      setHeadTilt(tilt);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const handleEnter = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpen(true);
  };

  const handleLeave = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setOpen(false);
    }, 180);
  };

  const jumpTo = (selector: string) => {
    setOpen(false);
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="fixed right-5 bottom-5 z-50 flex flex-col items-end sm:right-7 sm:bottom-7"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      {/* Floating Speech Inventory Bubble */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            className={`mb-3 w-[332px] max-w-[calc(100vw-32px)] origin-bottom-right rounded-[26px] p-4 backdrop-blur-2xl sm:w-[376px] ${
              isDarkZone
                ? 'border border-white/16 bg-[#151519]/92 text-[#f5f5f7] shadow-[0_24px_64px_-16px_rgba(0,0,0,0.85)]'
                : 'border border-black/8 bg-white/92 text-[#1d1d1f] shadow-[0_24px_60px_-18px_rgba(15,23,42,0.22)]'
            }`}
          >
            {/* Header */}
            <div className="mb-3 flex items-center justify-between gap-2">
              <div>
                <div className="text-[13.5px] font-bold tracking-[-0.015em]">
                  嗨！这是你目前整理的清单
                </div>
                <div className={`text-[11px] ${isDarkZone ? 'text-[#86868b]' : 'text-[#6e6e73]'}`}>
                  33 开源组件 · 9 AI Skills · 6 大厂平台 · 14 色卡
                </div>
              </div>
              <span
                className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[10.5px] font-bold ${
                  isDarkZone
                    ? 'bg-emerald-500/15 text-emerald-400'
                    : 'bg-[#168356]/10 text-[#168356]'
                }`}
              >
                62 项
              </span>
            </div>

            {/* Clean Scannable Groups */}
            <div className="flex max-h-[62vh] flex-col gap-2 overflow-y-auto pr-0.5">
              {INVENTORY_GROUPS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => jumpTo(g.target)}
                  className={`group/row flex w-full cursor-pointer flex-col gap-1.5 rounded-[16px] p-2.5 text-left transition ${
                    isDarkZone
                      ? 'border border-white/8 bg-white/[0.04] hover:bg-white/[0.09]'
                      : 'border border-black/5 bg-[#f5f5f7] hover:bg-[#ececf0]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-bold">
                      <span>{g.title}</span>
                      <span
                        className={`rounded-full px-1.5 py-0.2 font-mono text-[10px] font-semibold ${
                          isDarkZone ? 'bg-white/10 text-slate-300' : 'bg-white text-[#6e6e73]'
                        }`}
                      >
                        {g.count}
                      </span>
                    </span>
                    <ArrowUpRight
                      className={`h-3.5 w-3.5 transition-transform group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5 ${
                        isDarkZone ? 'text-slate-400' : 'text-[#86868b]'
                      }`}
                    />
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {g.items.map((name) => (
                      <span
                        key={name}
                        className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                          isDarkZone
                            ? 'bg-white/8 text-slate-200'
                            : 'border border-black/5 bg-white text-[#4b5568]'
                        }`}
                      >
                        {name}
                      </span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Cat Head Companion Button */}
      <motion.button
        ref={avatarRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        animate={{ y: open ? -5 : [0, -6, 0], rotate: open ? -6 : headTilt }}
        transition={
          open
            ? { type: 'spring', stiffness: 360, damping: 22 }
            : {
                y: { repeat: Infinity, duration: 3.4, ease: 'easeInOut' },
                rotate: { type: 'spring', stiffness: 180, damping: 20 },
              }
        }
        whileHover={{ scale: 1.1, rotate: -7 }}
        whileTap={{ scale: 0.94 }}
        aria-label="悬停或点击小猫查看已整理的平台与开源组件清单"
        className="group relative flex h-[70px] w-[70px] cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 focus:outline-none"
      >
        {/* Soft floating ambient shadow */}
        <span
          className={`pointer-events-none absolute -bottom-1 h-3 w-12 rounded-full blur-md transition-opacity ${
            isDarkZone ? 'bg-black/65' : 'bg-slate-900/22'
          }`}
        />

        {/* Mini tooltip hint badge when idle */}
        {!open && (
          <motion.span
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`pointer-events-none absolute -top-1 -right-1 z-10 rounded-full px-1.5 py-0.5 font-mono text-[9.5px] font-bold shadow-sm ring-2 ${
              isDarkZone
                ? 'bg-white text-[#1d1d1f] ring-[#0e1932]'
                : 'bg-[#1d1d1f] text-white ring-white'
            }`}
          >
            62
          </motion.span>
        )}

        {/* Transparent Cutout Cat Head Sticker */}
        <img
          src="./mascot-cat.png"
          alt="小猫助手"
          draggable={false}
          className={`h-[68px] w-[68px] select-none object-contain ${
            isDarkZone
              ? 'drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]'
              : 'drop-shadow-[0_10px_18px_rgba(15,23,42,0.22)]'
          }`}
        />
      </motion.button>
    </div>
  );
}
