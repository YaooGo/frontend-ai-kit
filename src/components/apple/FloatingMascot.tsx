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
  const [blinking, setBlinking] = useState(false);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const closeTimerRef = useRef<number | null>(null);
  const avatarRef = useRef<HTMLButtonElement>(null);

  // Occasional natural eye blink
  useEffect(() => {
    const id = window.setInterval(() => {
      setBlinking(true);
      window.setTimeout(() => setBlinking(false), 140);
    }, 3800);
    return () => window.clearInterval(id);
  }, []);

  // Gentle cursor-following pupils
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!avatarRef.current) return;
      const r = avatarRef.current.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const maxShift = 2.4;
      setEyeOffset({
        x: (dx / dist) * Math.min(maxShift, dist / 90),
        y: (dy / dist) * Math.min(maxShift, dist / 90),
      });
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

      {/* Floating Cartoon Companion Button */}
      <motion.button
        ref={avatarRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        animate={{ y: open ? -4 : [0, -6, 0] }}
        transition={
          open
            ? { type: 'spring', stiffness: 360, damping: 24 }
            : { repeat: Infinity, duration: 3.4, ease: 'easeInOut' }
        }
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.94 }}
        aria-label="悬停或点击查看已整理的平台与开源组件清单"
        className="group relative flex h-[62px] w-[62px] cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 focus:outline-none"
      >
        {/* Soft floating shadow */}
        <span
          className={`pointer-events-none absolute -bottom-1.5 h-3 w-11 rounded-full blur-md transition-opacity ${
            isDarkZone ? 'bg-sky-400/35' : 'bg-slate-900/20'
          }`}
        />

        {/* Mini tooltip hint badge when idle */}
        {!open && (
          <motion.span
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`pointer-events-none absolute -top-1.5 -right-1 rounded-full px-1.5 py-0.5 font-mono text-[9.5px] font-bold shadow-sm ring-2 ${
              isDarkZone
                ? 'bg-white text-[#1d1d1f] ring-black'
                : 'bg-[#1d1d1f] text-white ring-white'
            }`}
          >
            62
          </motion.span>
        )}

        {/* Cute Expressive Minimalist SVG Mascot */}
        <svg
          viewBox="0 0 72 72"
          className="h-[62px] w-[62px] drop-shadow-[0_10px_18px_rgba(15,23,42,0.18)]"
          fill="none"
        >
          {/* Antenna */}
          <line
            x1="36"
            y1="14"
            x2="36"
            y2="7"
            stroke={isDarkZone ? '#94a3b8' : '#374151'}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle
            cx="36"
            cy="6"
            r="3.4"
            fill={isDarkZone ? '#60a5fa' : '#168356'}
          />

          {/* Little side ears / headphones */}
          <rect
            x="6"
            y="30"
            width="6"
            height="14"
            rx="3"
            fill={isDarkZone ? '#334155' : '#272e3f'}
          />
          <rect
            x="60"
            y="30"
            width="6"
            height="14"
            rx="3"
            fill={isDarkZone ? '#334155' : '#272e3f'}
          />

          {/* Rounded squircle body */}
          <rect
            x="11"
            y="14"
            width="50"
            height="48"
            rx="21"
            fill={isDarkZone ? '#1f2330' : '#ffffff'}
            stroke={isDarkZone ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.12)'}
            strokeWidth="2"
          />

          {/* Subtle top glossy brow reflection */}
          <path
            d="M22 20.5C26 18.2 46 18.2 50 20.5"
            stroke={isDarkZone ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.9)'}
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Face visor screen */}
          <rect
            x="18"
            y="24"
            width="36"
            height="27"
            rx="12"
            fill={isDarkZone ? '#0b0d14' : '#f3f5f9'}
          />

          {/* Rosy cheeks */}
          <ellipse
            cx="24.5"
            cy="42"
            rx="3.2"
            ry="1.8"
            fill={isDarkZone ? 'rgba(244,114,182,0.42)' : 'rgba(244,114,182,0.38)'}
          />
          <ellipse
            cx="47.5"
            cy="42"
            rx="3.2"
            ry="1.8"
            fill={isDarkZone ? 'rgba(244,114,182,0.42)' : 'rgba(244,114,182,0.38)'}
          />

          {/* Expressive Eyes: happy ^ ^ when hovered, blinking line, or cursor-tracking pupils */}
          {open ? (
            <>
              <path
                d="M25.5 36.5C27 33.8 29.8 33.8 31.3 36.5"
                stroke={isDarkZone ? '#ffffff' : '#171c28'}
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M40.7 36.5C42.2 33.8 45 33.8 46.5 36.5"
                stroke={isDarkZone ? '#ffffff' : '#171c28'}
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </>
          ) : blinking ? (
            <>
              <line
                x1="25.5"
                y1="36"
                x2="31"
                y2="36"
                stroke={isDarkZone ? '#ffffff' : '#171c28'}
                strokeWidth="2.3"
                strokeLinecap="round"
              />
              <line
                x1="41"
                y1="36"
                x2="46.5"
                y2="36"
                stroke={isDarkZone ? '#ffffff' : '#171c28'}
                strokeWidth="2.3"
                strokeLinecap="round"
              />
            </>
          ) : (
            <>
              <circle
                cx={28.5 + eyeOffset.x}
                cy={35.8 + eyeOffset.y}
                r="3.2"
                fill={isDarkZone ? '#ffffff' : '#171c28'}
              />
              <circle
                cx={27.5 + eyeOffset.x * 0.8}
                cy={34.6 + eyeOffset.y * 0.8}
                r="1"
                fill={isDarkZone ? '#60a5fa' : '#ffffff'}
              />
              <circle
                cx={43.5 + eyeOffset.x}
                cy={35.8 + eyeOffset.y}
                r="3.2"
                fill={isDarkZone ? '#ffffff' : '#171c28'}
              />
              <circle
                cx={42.5 + eyeOffset.x * 0.8}
                cy={34.6 + eyeOffset.y * 0.8}
                r="1"
                fill={isDarkZone ? '#60a5fa' : '#ffffff'}
              />
            </>
          )}

          {/* Cute Smile */}
          <path
            d={open ? 'M32.5 41.5C34.2 44.5 37.8 44.5 39.5 41.5' : 'M33.2 42.2C34.8 43.8 37.2 43.8 38.8 42.2'}
            stroke={isDarkZone ? '#ffffff' : '#171c28'}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      </motion.button>
    </div>
  );
}
