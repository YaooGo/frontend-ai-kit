import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useReward, emoji } from 'react-rewards';
import { ArrowUpRight } from 'lucide-react';
import { toast } from 'sonner';

const CAT_LINES = [
  '喵~ 审美满分！',
  '呼噜呼噜… 很舒服',
  '记得 r = R − p 哦',
  '拒绝紫蓝模板味！',
  '再摸一下给你撒花 🐾',
  '今天也是克制美学~',
];

const NIGHT_WAKE_LINES = [
  '唔… 这么晚还在写前端呀 🐾',
  '被你摸醒啦！喵~',
  '早点休息哦，记得保存代码',
  '呼噜… 再撸一下我就继续睡',
];

interface FloatingMascotProps {
  isDarkZone: boolean;
  localHour: number;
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
    count: '15',
    target: '#visual-motion',
    items: [
      'Motion',
      'React Bits (MCP)',
      'Motion Primitives',
      'Cult UI',
      'Libraries.dev',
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
    count: '1+18',
    target: '#ai-skills',
    items: [
      'affectUI (MCP)',
      'unslop-dashboard',
      'awesome-design-md',
      'vercel/agent-skills',
      'greensock/gsap-skills',
      'google/stitch-skills',
      'logo-design-skill',
      'transitions.dev',
      'interface-design',
      'dimensional-drawing',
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
    title: '配色标本 & 整页样板',
    count: '16+2',
    target: '#palettes',
    items: [
      '冷静石板白（默认）',
      '松烟四季青（Alpine）',
      '珠光金融白（Opaline）',
      '四季山径旅程样板',
      '财务仪表盘整页样板',
      '同心圆角 r = R − p',
    ],
  },
];

export function FloatingMascot({ isDarkZone, localHour }: FloatingMascotProps) {
  const [open, setOpen] = useState(false);
  const [headTilt, setHeadTilt] = useState(0);
  const [petCount, setPetCount] = useState(0);
  const [squishKey, setSquishKey] = useState(0);
  const [meowText, setMeowText] = useState<string | null>(null);
  const [blinking, setBlinking] = useState(false);
  const [awakeOverride, setAwakeOverride] = useState(false);
  const [floatHearts, setFloatHearts] = useState<{ id: number; x: number; symbol: string }[]>([]);
  const closeTimerRef = useRef<number | null>(null);
  const meowTimerRef = useRef<number | null>(null);
  const sleepTimerRef = useRef<number | null>(null);
  const avatarRef = useRef<HTMLButtonElement>(null);

  // Late-night natural sleep hours (22:30 – 06:00), temporarily wakes up when petted!
  const isSleepHour = localHour >= 22.5 || localHour < 6;
  const isSleeping = isSleepHour && !awakeOverride;
  const eyesClosed = isSleeping || blinking;

  const { reward: fireCatReward } = useReward(avatarRef, emoji, {
    emojis: ['🐾', '✨', '💛', '🐱'],
    count: 16,
    spread: 62,
  });

  // Organic random natural blinking while awake (every 3.2s – 5.6s)
  useEffect(() => {
    if (isSleeping) {
      setBlinking(false);
      return;
    }
    let nextTimer = 0;
    let reopenTimer = 0;
    const scheduleBlink = () => {
      const delay = 3200 + Math.random() * 2400;
      nextTimer = window.setTimeout(() => {
        setBlinking(true);
        reopenTimer = window.setTimeout(() => {
          setBlinking(false);
          scheduleBlink();
        }, 170);
      }, delay);
    };
    scheduleBlink();
    return () => {
      window.clearTimeout(nextTimer);
      window.clearTimeout(reopenTimer);
    };
  }, [isSleeping]);

  // Subtle playful cat head tilt toward the cursor (paused peacefully when sleeping)
  useEffect(() => {
    if (isSleeping) {
      setHeadTilt(0);
      return;
    }
    const onMove = (e: PointerEvent) => {
      if (!avatarRef.current) return;
      const r = avatarRef.current.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const dx = e.clientX - cx;
      const tilt = Math.max(-7, Math.min(7, dx / 140));
      setHeadTilt(tilt);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [isSleeping]);

  const handlePetCat = () => {
    const wasSleeping = isSleeping;
    const next = petCount + 1;
    setPetCount(next);
    setSquishKey((k) => k + 1);

    // If poked during late night, wake up adorably for 12s before drifting back to sleep
    if (isSleepHour) {
      setAwakeOverride(true);
      if (sleepTimerRef.current) window.clearTimeout(sleepTimerRef.current);
      sleepTimerRef.current = window.setTimeout(() => {
        setAwakeOverride(false);
      }, 12000);
    }

    // Floating heart / paw micro-particle
    const id = Date.now() + Math.random();
    const symbols = wasSleeping ? ['✨', '🐾', '♡'] : ['🐾', '♡', '✨', '♪'];
    const symbol = symbols[next % symbols.length];
    const x = (Math.random() - 0.5) * 34;
    setFloatHearts((prev) => [...prev.slice(-4), { id, x, symbol }]);
    window.setTimeout(() => {
      setFloatHearts((prev) => prev.filter((item) => item.id !== id));
    }, 950);

    // Speech chirp (special cozy line when woken up at night!)
    const line = wasSleeping
      ? NIGHT_WAKE_LINES[(next - 1) % NIGHT_WAKE_LINES.length]
      : CAT_LINES[(next - 1) % CAT_LINES.length];
    setMeowText(line);
    if (meowTimerRef.current) window.clearTimeout(meowTimerRef.current);
    meowTimerRef.current = window.setTimeout(() => setMeowText(null), 2200);

    // Every 5 pets triggers a joyful paw-confetti burst!
    if (next % 5 === 0) {
      fireCatReward();
      toast.success(`呼噜呼噜~ 小猫已被摸了 ${next} 次！`, {
        description: '审美灵感 +100%，继续开心写页面吧 🐾',
      });
    }
  };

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
                  喵！这是你整理的 76 项清单
                </div>
                <div className={`text-[11px] ${isDarkZone ? 'text-[#86868b]' : 'text-[#6e6e73]'}`}>
                  {isSleeping
                    ? '深夜打盹中 Zzz… 点小猫头可以轻轻叫醒它'
                    : `点下面猫头可以撸猫${petCount > 0 ? `（已撸 ${petCount} 次）` : '，连摸 5 次有彩蛋'}`}
                </div>
              </div>
              <span
                className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[10.5px] font-bold ${
                  isDarkZone
                    ? 'bg-emerald-500/15 text-emerald-400'
                    : 'bg-[#168356]/10 text-[#168356]'
                }`}
              >
                76 项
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

      {/* Floating Frosted Porthole Cat Companion Button */}
      <div className="relative flex flex-col items-end">
        {/* Cute ephemeral meow bubble when petted */}
        <AnimatePresence>
          {meowText && !open && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.88 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 460, damping: 28 }}
              className={`pointer-events-none mb-2 rounded-full px-3 py-1 text-[11.5px] font-semibold whitespace-nowrap backdrop-blur-xl ${
                isDarkZone
                  ? 'border border-white/16 bg-[#17181f]/88 text-white shadow-lg'
                  : 'border border-white/85 bg-white/88 text-[#1d1d1f] shadow-md'
              }`}
            >
              {meowText}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Rising heart / paw particles on pet */}
        <div className="pointer-events-none absolute -top-2 right-7 z-20">
          <AnimatePresence>
            {floatHearts.map((h) => (
              <motion.span
                key={h.id}
                initial={{ opacity: 1, y: 0, x: h.x, scale: 0.7 }}
                animate={{ opacity: 0, y: -44, x: h.x * 1.4, scale: 1.15 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85, ease: 'easeOut' }}
                className="absolute text-[14px] select-none"
              >
                {h.symbol}
              </motion.span>
            ))}
          </AnimatePresence>
        </div>

        {/* Peaceful drifting Zzz particles while sleeping at night */}
        {isSleeping && !open && (
          <div className="pointer-events-none absolute -top-4 left-0 z-20 select-none">
            {['z', 'z', 'Z'].map((letter, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, y: 8, x: 0, scale: 0.7 }}
                animate={{
                  opacity: [0, 0.9, 0.85, 0],
                  y: [8, -6, -18, -28],
                  x: [0, -3 - idx * 3, -6 - idx * 4],
                  scale: [0.7, 0.95, 1.05],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2.8,
                  delay: idx * 0.85,
                  ease: 'easeOut',
                }}
                className={`absolute font-mono font-bold ${
                  idx === 2 ? 'text-[13px]' : idx === 1 ? 'text-[11px]' : 'text-[9.5px]'
                } ${isDarkZone ? 'text-slate-200/85' : 'text-[#4b5568]'}`}
              >
                {letter}
              </motion.span>
            ))}
          </div>
        )}

        <motion.button
          ref={avatarRef}
          type="button"
          onClick={handlePetCat}
          animate={
            open
              ? { y: -4 }
              : isSleeping
                ? { y: [0, -2.5, 0], scaleY: [1, 1.028, 1] }
                : { y: [0, -5, 0], scaleY: 1 }
          }
          transition={
            open
              ? { type: 'spring', stiffness: 360, damping: 22 }
              : isSleeping
                ? { repeat: Infinity, duration: 3.8, ease: 'easeInOut' }
                : { repeat: Infinity, duration: 3.4, ease: 'easeInOut' }
          }
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.92 }}
          aria-label="悬停查看 76 项清单，点击摸摸小猫"
          className="group relative flex h-[72px] w-[72px] cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 focus:outline-none"
        >
          {/* Soft floating ambient shadow */}
          <span
            className={`pointer-events-none absolute -bottom-1.5 h-3.5 w-14 rounded-full blur-md transition-opacity ${
              isDarkZone ? 'bg-black/70' : 'bg-slate-900/22'
            }`}
          />

          {/* Frosted Glass Porthole Ring (gives the cat a cozy frame instead of a disembodied head!) */}
          <span
            className={`pointer-events-none absolute inset-[3px] rounded-full backdrop-blur-2xl transition-colors ${
              isDarkZone
                ? 'border border-white/22 bg-[#1a1c24]/72 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.24),0_12px_28px_-8px_rgba(0,0,0,0.7)]'
                : 'border border-white/90 bg-white/72 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.98),0_12px_28px_-10px_rgba(15,23,42,0.22)]'
            }`}
          />

          {/* Mini count pill badge when idle */}
          {!open && (
            <motion.span
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`pointer-events-none absolute -top-0.5 -right-0.5 z-20 rounded-full px-1.5 py-0.5 font-mono text-[9.5px] font-bold shadow-sm ring-2 ${
                isDarkZone
                  ? 'bg-white text-[#1d1d1f] ring-[#14161c]'
                  : 'bg-[#1d1d1f] text-white ring-white'
              }`}
            >
              76
            </motion.span>
          )}

          {/* Squishable Cat Peeking Out of the Frosted Porthole (with realistic blinking & night sleep eyelids!) */}
          <motion.div
            key={squishKey}
            animate={
              squishKey > 0
                ? { scaleX: [1, 1.14, 0.94, 1], scaleY: [1, 0.84, 1.06, 1], rotate: isSleeping ? 5 : headTilt }
                : { rotate: isSleeping ? 5 : headTilt }
            }
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 -mt-1.5 flex h-[64px] w-[64px] items-center justify-center"
          >
            <div className="relative h-[62px] w-[62px]">
              <img
                src="./mascot-cat.png"
                alt="摸摸小猫"
                draggable={false}
                className="h-full w-full select-none object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.2)]"
              />

              {/* Fur-matched precision SVG eyelids for organic blinking & peaceful night sleeping */}
              <svg
                viewBox="0 0 256 256"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <defs>
                  <linearGradient id="catLidLeft" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#CEB892" />
                    <stop offset="100%" stopColor="#B8A587" />
                  </linearGradient>
                  <linearGradient id="catLidRight" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#B19A7B" />
                    <stop offset="100%" stopColor="#948269" />
                  </linearGradient>
                  <filter id="catLidSoft" x="-15%" y="-15%" width="130%" height="130%">
                    <feGaussianBlur stdDeviation="1.3" />
                  </filter>
                  <clipPath id="leftEyeClip">
                    <ellipse cx="98" cy="116" rx="25" ry="20.5" />
                  </clipPath>
                  <clipPath id="rightEyeClip">
                    <ellipse cx="176" cy="119" rx="22" ry="20.5" />
                  </clipPath>
                </defs>

                {/* Left Eyelid Curtain */}
                <g clipPath="url(#leftEyeClip)">
                  <motion.rect
                    x="70"
                    y="92"
                    width="56"
                    height="48"
                    fill="url(#catLidLeft)"
                    filter="url(#catLidSoft)"
                    initial={false}
                    animate={{ y: eyesClosed ? 0 : -48 }}
                    transition={{ duration: isSleeping ? 0.35 : 0.11, ease: 'easeInOut' }}
                  />
                  <motion.path
                    d="M 79 117 Q 98 128 117 116"
                    fill="none"
                    stroke="#3b2f24"
                    strokeWidth="4.4"
                    strokeLinecap="round"
                    initial={false}
                    animate={{ opacity: eyesClosed ? 0.92 : 0 }}
                    transition={{ duration: isSleeping ? 0.3 : 0.08 }}
                  />
                </g>

                {/* Right Eyelid Curtain */}
                <g clipPath="url(#rightEyeClip)">
                  <motion.rect
                    x="151"
                    y="95"
                    width="50"
                    height="48"
                    fill="url(#catLidRight)"
                    filter="url(#catLidSoft)"
                    initial={false}
                    animate={{ y: eyesClosed ? 0 : -48 }}
                    transition={{ duration: isSleeping ? 0.35 : 0.11, ease: 'easeInOut' }}
                  />
                  <motion.path
                    d="M 159 119 Q 176 130 193 119"
                    fill="none"
                    stroke="#3b2f24"
                    strokeWidth="4.4"
                    strokeLinecap="round"
                    initial={false}
                    animate={{ opacity: eyesClosed ? 0.92 : 0 }}
                    transition={{ duration: isSleeping ? 0.3 : 0.08 }}
                  />
                </g>
              </svg>
            </div>
          </motion.div>

          {/* Two cute little paws holding up a mini "LIKE" sign at the bottom edge */}
          <motion.div
            key={`sign-${squishKey}`}
            animate={
              squishKey > 0
                ? { scale: [1, 1.14, 0.95, 1], rotate: [-2, 3, -2] }
                : { rotate: -2 }
            }
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute -bottom-[6px] left-1/2 z-20 flex -translate-x-1/2 items-center"
          >
            {/* Left little paw gripping the left edge of the sign */}
            <span className="relative z-10 -mr-[5px] flex h-[10px] w-[12px] items-center justify-center rounded-full border border-black/12 bg-[#e8dece] shadow-xs">
              <span className="h-[3px] w-[4.5px] rounded-full bg-[#e4a6a1]/85" />
            </span>

            {/* Crisp miniature placard held by both paws */}
            <span
              className={`relative z-0 inline-flex items-center gap-0.5 rounded-[7px] px-2.5 py-[2.5px] font-mono text-[9.5px] leading-none font-extrabold tracking-[0.12em] shadow-md transition-colors ${
                petCount > 0 && squishKey > 0
                  ? 'border border-rose-300/60 bg-white text-[#1d1d1f]'
                  : isDarkZone
                    ? 'border border-white/80 bg-white text-[#1d1d1f]'
                    : 'border border-black/10 bg-white text-[#1d1d1f]'
              }`}
            >
              <span className={`text-[8.5px] ${petCount > 0 ? 'text-rose-500' : 'text-[#1d1d1f]/65'}`}>
                ♥
              </span>
              <span>LIKE</span>
            </span>

            {/* Right little paw gripping the right edge of the sign */}
            <span className="relative z-10 -ml-[5px] flex h-[10px] w-[12px] items-center justify-center rounded-full border border-black/12 bg-[#e8dece] shadow-xs">
              <span className="h-[3px] w-[4.5px] rounded-full bg-[#e4a6a1]/85" />
            </span>
          </motion.div>
        </motion.button>
      </div>
    </div>
  );
}
