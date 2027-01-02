import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import NumberFlow from '@number-flow/react';
import useEmblaCarousel from 'embla-carousel-react';
import { motion, AnimatePresence } from 'motion/react';
import { useReward, confetti, emoji, balloon } from 'react-rewards';
import { toast } from 'sonner';
import {
  Bell,
  Heart,
  Send,
  RefreshCw,
  Check,
  Sparkles,
  Copy,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Wand2,
  Loader2,
  PanelLeftOpen,
  PanelLeftClose,
  Trash2,
  Layers,
  Command,
  Cpu,
  ShieldCheck,
  Plus,
  Minus,
  Move,
  X,
} from 'lucide-react';
import { AppleReveal, BentoTile } from '../apple/AppleReveal';
import { MotionCraftRow } from './MotionCraftRow';
import { ParallaxSlot } from '../apple/ScrollEffects';

const CAROUSEL_SLIDES = [
  { num: '01', title: 'Swiss-Fintech 秩序感', desc: '高信噪比白灰层级，零多余装饰', tag: 'R32 → r24 → r16' },
  { num: '02', title: '点后半秒阻尼物理', desc: '空间预留、零跳动、键盘同权', tag: 'interior · MCP' },
  { num: '03', title: '克制流光卡片', desc: '局部炭黑焦点上的一道微光', tag: 'Magic UI' },
  { num: '04', title: '零依赖触屏惯性', desc: '丝滑如原生 iOS 卡片滑动', tag: 'Embla Carousel' },
];

const SPINKIT_ITEMS = [
  { id: 'sk-wave', label: 'sk-wave', html: '<div class="sk-wave">...</div>' },
  { id: 'sk-flow', label: 'sk-flow', html: '<div class="sk-flow">...</div>' },
  { id: 'sk-pulse', label: 'sk-pulse', html: '<div class="sk-pulse"></div>' },
  { id: 'sk-bounce', label: 'sk-bounce', html: '<div class="sk-bounce">...</div>' },
  { id: 'sk-swing', label: 'sk-swing', html: '<div class="sk-swing">...</div>' },
  { id: 'sk-grid', label: 'sk-grid', html: '<div class="sk-grid">...</div>' },
];

const SMOOTH_TABS = ['Overview', 'Motion', 'Physics'];

type WeatherKind = 'sun' | 'cloud' | 'rain';
const WEATHERS: { id: WeatherKind; city: string; temp: number; label: string }[] = [
  { id: 'sun', city: 'Tokyo', temp: 22, label: '晴朗 · 太阳自转' },
  { id: 'cloud', city: 'London', temp: 14, label: '多云 · 云层漂浮' },
  { id: 'rain', city: 'Seattle', temp: 11, label: '小雨 · 雨滴循环' },
];

const MARQUEE_ROW_1 = ['cmdk ⌘K', 'Sonner', 'NumberFlow', 'Motion', 'React Bits', 'Magic UI', 'TanStack Table'];
const MARQUEE_ROW_2 = ['Animate UI', 'dnd kit', 'Floating UI', 'affectUI', 'Zod', 'ThumbHash', 'interior MCP'];

const DECRYPT_TARGET = 'CRAFTED FOR TASTE';
const DECRYPT_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%*';

const ACCORDION_ITEMS = [
  {
    id: 'acc-1',
    q: '为什么 Animate UI 适合日常 SaaS？',
    a: '它直接包在 Radix UI / Base UI / shadcn 原语外层，不破坏无障碍和配色，一行 CLI 即可让全站原语丝滑起来。',
  },
  {
    id: 'acc-2',
    q: '手风琴高度变化如何做到不卡顿？',
    a: '使用 Motion 物理弹簧驱动 height 与 opacity 同步过渡，收起和展开都不会出现内容瞬间闪现。',
  },
];

const SHARED_CARDS = [
  { id: 'c1', tag: '01 · RADIUS', title: '同心圆角', summary: 'r = R − p，拐角厚度处处一致。' },
  { id: 'c2', tag: '02 · SPACING', title: '4px 模数', summary: '彻底告别 13px / 17px 魔法数字。' },
  { id: 'c3', tag: '03 · COLOR', title: '90-8-2 克制', summary: '删掉一半装饰，高级感立现。' },
];

const SPRING_PRESETS = {
  snappy: { label: '紧致', stiffness: 520, damping: 32 },
  apple: { label: '苹果', stiffness: 320, damping: 24 },
  bouncy: { label: '果冻', stiffness: 260, damping: 12 },
} as const;

interface VisualMotionSectionProps {
  darkMode: boolean;
}

export function VisualMotionSection({ darkMode }: VisualMotionSectionProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start', loop: true });
  const prevSlide = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const nextSlide = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  // interior states (+ Hold to Confirm!)
  const [copiedState, setCopiedState] = useState(false);
  const [toggled, setToggled] = useState(true);
  const [holdPct, setHoldPct] = useState(0);
  const [holdDone, setHoldDone] = useState(false);
  const holdRafRef = useRef<number | null>(null);

  // Magic UI 4-demo switcher
  const [magicTab, setMagicTab] = useState<'beam' | 'shimmer' | 'marquee' | 'orbit'>('beam');
  const [motionKey, setMotionKey] = useState(0);

  // React Bits 4-demo switcher
  const [bitsTab, setBitsTab] = useState<'split' | 'decrypt' | 'shiny' | 'tilt'>('split');
  const [splitKey, setSplitKey] = useState(0);
  const [decrypted, setDecrypted] = useState(DECRYPT_TARGET);
  const [decryptTick, setDecryptTick] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  // Motion 3-demo switcher
  const [motionTab, setMotionTab] = useState<'layout' | 'shared' | 'spring'>('layout');
  const [panelWide, setPanelWide] = useState(false);
  const [activeSharedId, setActiveSharedId] = useState<string | null>(null);
  const [springPreset, setSpringPreset] = useState<keyof typeof SPRING_PRESETS>('apple');

  // Animate UI 3-demo switcher
  const [animateTab, setAnimateTab] = useState<'switch' | 'accordion' | 'counter'>('switch');
  const [animateSwitch, setAnimateSwitch] = useState(true);
  const [animateBtnState, setAnimateBtnState] = useState<'idle' | 'loading' | 'done'>('idle');
  const [openAcc, setOpenAcc] = useState<string>('acc-1');
  const [animCount, setAnimCount] = useState(12);
  const [animCopied, setAnimCopied] = useState(false);

  // react-rewards
  const confettiRef = useRef<HTMLButtonElement>(null);
  const emojiRef = useRef<HTMLButtonElement>(null);
  const balloonRef = useRef<HTMLButtonElement>(null);
  const { reward: fireConfetti } = useReward(confettiRef, confetti, {
    count: 38,
    spread: 62,
    colors: ['#1d1d1f', '#52525b', '#168356', '#a1a1aa'],
  });
  const { reward: fireEmoji } = useReward(emojiRef, emoji, {
    emojis: ['✨', '🎉', '⚡️', '🚀'],
    count: 18,
    spread: 58,
  });
  const { reward: fireBalloon } = useReward(balloonRef, balloon, { count: 8, spread: 50 });

  // lucide-animated / meteocons / smoothui / micron
  const [liked, setLiked] = useState(false);
  const [sent, setSent] = useState(0);
  const [bellCount, setBellCount] = useState(0);
  const [weather, setWeather] = useState<WeatherKind>('sun');
  const [smoothTab, setSmoothTab] = useState(SMOOTH_TABS[0]);
  const [micronCls, setMicronCls] = useState('');

  // DecryptedText scramble effect
  useEffect(() => {
    if (bitsTab !== 'decrypt') return;
    let frame = 0;
    const totalFrames = DECRYPT_TARGET.length * 2;
    const id = window.setInterval(() => {
      frame += 1;
      const locked = Math.floor(frame / 2);
      const next = DECRYPT_TARGET.split('')
        .map((ch, idx) => {
          if (ch === ' ') return ' ';
          if (idx < locked) return ch;
          return DECRYPT_CHARS[Math.floor(Math.random() * DECRYPT_CHARS.length)];
        })
        .join('');
      setDecrypted(next);
      if (frame >= totalFrames) {
        setDecrypted(DECRYPT_TARGET);
        window.clearInterval(id);
      }
    }, 34);
    return () => window.clearInterval(id);
  }, [bitsTab, decryptTick]);

  // Hold-to-Confirm handlers
  const startHold = () => {
    if (holdDone) return;
    const start = performance.now();
    const duration = 750;
    const step = (now: number) => {
      const pct = Math.min(100, ((now - start) / duration) * 100);
      setHoldPct(pct);
      if (pct >= 100) {
        setHoldDone(true);
        toast.success('长按确认触发成功（防误触已解锁）');
        window.setTimeout(() => {
          setHoldDone(false);
          setHoldPct(0);
        }, 1500);
      } else {
        holdRafRef.current = requestAnimationFrame(step);
      }
    };
    holdRafRef.current = requestAnimationFrame(step);
  };

  const cancelHold = () => {
    if (holdRafRef.current) {
      cancelAnimationFrame(holdRafRef.current);
      holdRafRef.current = null;
    }
    if (!holdDone) setHoldPct(0);
  };

  const handleTiltMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setTilt({
      rx: (0.5 - py) * 16,
      ry: (px - 0.5) * 18,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handleAnimateBtn = () => {
    if (animateBtnState === 'loading') return;
    setAnimateBtnState('loading');
    window.setTimeout(() => {
      setAnimateBtnState('done');
      toast.success('Animate UI 三态切换完成');
      window.setTimeout(() => setAnimateBtnState('idle'), 1400);
    }, 620);
  };

  const activeWeather = WEATHERS.find((w) => w.id === weather)!;
  const tileTheme = darkMode ? 'dark' : 'light';
  const wellCls = darkMode
    ? 'border border-white/8 bg-[#1d1d22]'
    : 'border border-black/5 bg-[#f5f5f7]';
  const cardSurfaceCls = darkMode
    ? 'border border-white/10 bg-[#141418] text-white'
    : 'border border-black/6 bg-white text-[#1d1d1f]';
  const itemBtnCls = darkMode
    ? 'border border-white/8 bg-[#1d1d22] text-slate-100 hover:bg-white/12'
    : 'border border-black/6 bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#ececf0]';

  const tabBarCls = darkMode ? 'bg-white/8' : 'bg-[#ececf0]';
  const tabActiveCls = darkMode ? 'bg-white text-[#1d1d1f]' : 'bg-[#1d1d1f] text-white';
  const tabIdleCls = darkMode ? 'text-slate-300 hover:text-white' : 'text-[#6e6e73] hover:text-[#1d1d1f]';

  const handleInteriorCopy = () => {
    setCopiedState(true);
    navigator.clipboard?.writeText('claude mcp add --transport http interior https://www.interior.dev/api/mcp');
    toast.success('已复制 interior 免费 MCP 命令');
    setTimeout(() => setCopiedState(false), 1400);
  };

  const triggerMicron = (cls: string) => {
    setMicronCls('');
    requestAnimationFrame(() => setMicronCls(cls));
  };

  const activeSharedCard = SHARED_CARDS.find((c) => c.id === activeSharedId) || null;

  return (
    <section
      id="visual-motion"
      className={`relative w-full overflow-hidden py-24 transition-colors duration-700 sm:py-28 ${
        darkMode ? 'text-[#f5f7fc]' : 'text-[#1d1d1f]'
      }`}
    >
      <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-6">
        <AppleReveal className="mb-12 max-w-[740px]">
          <div className="mb-2 text-[12px] font-semibold tracking-[0.08em] text-[#86868b] uppercase">
            CHAPTER 04 · MOTION &amp; MICRO-INTERACTIONS PLAYGROUND
          </div>
          <h2
            className={`m-0 text-[34px] leading-[1.08] font-bold tracking-[-0.038em] sm:text-[52px] ${
              darkMode ? 'apple-headline-dark' : 'apple-headline-light'
            }`}
          >
            招牌动效，站内直接试全套。
          </h2>
          <p className={`mt-3 text-[15px] leading-relaxed ${darkMode ? 'text-[#86868b]' : 'text-[#6e6e73]'}`}>
            不用挨个跳去 GitHub 找 Demo——每个主流库都在卡片内预置了 3~4 个最吸睛的招牌例子，点顶部标签直接切换体验。
          </p>
        </AppleReveal>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Row 1 Left: interior (6 cols) */}
          <ParallaxSlot offset={14} className="lg:col-span-6">
            <BentoTile
              theme={tileTheme}
              eyebrow="interior"
              title="为点完后的半秒而生。"
              subtitle="零跳动复制、弹簧开关与长按防误触按钮，支持免费 MCP。"
              repoUrl="https://github.com/ddoemonn/interior"
              docsUrl="https://interior.dev"
              installCmd="claude mcp add --transport http interior https://www.interior.dev/api/mcp"
              badge="MCP · 3 例"
              className="h-full"
            >
              <div className={`flex flex-col gap-3 rounded-[20px] p-4 ${wellCls}`}>
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-medium">① 固定宽度零跳动复制</span>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={handleInteriorCopy}
                    className={`inline-flex w-[112px] cursor-pointer items-center justify-center gap-1.5 rounded-full py-1.5 text-[12px] font-semibold ${
                      darkMode
                        ? 'border border-white/12 bg-white/10 text-white'
                        : 'border border-black/8 bg-white text-[#1d1d1f] shadow-xs'
                    }`}
                  >
                    {copiedState ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#168356]" />
                        <span className="text-[#168356]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 opacity-65" />
                        <span>Copy MCP</span>
                      </>
                    )}
                  </motion.button>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-medium">② 弹簧物理阻尼开关</span>
                  <button
                    type="button"
                    onClick={() => setToggled((v) => !v)}
                    className={`flex h-7 w-12 cursor-pointer items-center rounded-full p-0.5 transition-colors ${
                      toggled ? 'justify-end bg-[#168356]' : darkMode ? 'justify-start bg-white/18' : 'justify-start bg-black/15'
                    }`}
                  >
                    <motion.span
                      layout
                      transition={{ type: 'spring', stiffness: 520, damping: 32 }}
                      className="h-6 w-6 rounded-full bg-white shadow"
                    />
                  </button>
                </div>

                {/* ③ Hold-to-Confirm micro-interaction */}
                <button
                  type="button"
                  onPointerDown={startHold}
                  onPointerUp={cancelHold}
                  onPointerLeave={cancelHold}
                  onPointerCancel={cancelHold}
                  className={`relative mt-1 flex h-11 w-full cursor-pointer select-none items-center justify-center overflow-hidden rounded-full text-[12.5px] font-semibold transition ${
                    holdDone
                      ? 'bg-[#168356] text-white'
                      : darkMode
                        ? 'border border-white/12 bg-[#141418] text-white'
                        : 'border border-black/10 bg-white text-[#1d1d1f]'
                  }`}
                >
                  {!holdDone && (
                    <span
                      className="pointer-events-none absolute inset-y-0 left-0 bg-rose-500/18 transition-[width] duration-75"
                      style={{ width: `${holdPct}%` }}
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {holdDone ? (
                      <>
                        <Check className="h-3.5 w-3.5" /> 已安全确认删除
                      </>
                    ) : (
                      <>
                        <Trash2 className="h-3.5 w-3.5 text-rose-500" />
                        ③ 按住 0.8 秒确认删除（松手即取消）
                      </>
                    )}
                  </span>
                </button>
              </div>
            </BentoTile>
          </ParallaxSlot>

          {/* Row 1 Right: Magic UI 4-Demo Showcase (6 cols) */}
          <ParallaxSlot offset={-14} className="lg:col-span-6">
            <BentoTile
              theme={tileTheme}
              eyebrow="Magic UI · 24.5k"
              title="4 个招牌动效，一键切换。"
              subtitle="流光边框、扫光按钮、双行无限跑马灯、极简星环。"
              repoUrl="https://github.com/magicuidesign/magicui"
              docsUrl="https://magicui.design"
              installCmd="npx shadcn@latest add @magicui/border-beam"
              badge="4 例可试"
              className="h-full"
            >
              <div className="flex flex-col gap-3">
                <div className={`inline-flex w-fit flex-wrap gap-1 rounded-full p-1 ${tabBarCls}`}>
                  {[
                    ['beam', '流光边框'],
                    ['shimmer', '扫光按钮'],
                    ['marquee', '跑马灯'],
                    ['orbit', '星环轨道'],
                  ].map(([k, label]) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setMagicTab(k as typeof magicTab)}
                      className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                        magicTab === k ? tabActiveCls : tabIdleCls
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {magicTab === 'beam' && (
                  <div className="border-beam-dark">
                    <div
                      key={motionKey}
                      className="border-beam-dark-inner motion-preset-pop motion-duration-500 p-4 text-white"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[13.5px] font-bold">Border Beam · Spotlight</span>
                        <Wand2 className="h-4 w-4 text-slate-300" />
                      </div>
                      <p className="mt-1.5 mb-3.5 text-[12px] leading-relaxed text-[#a1a1a6]">
                        单道冷白微光绕暗炭黑卡片边缘游走，叠加 tailwindcss-motion 弹簧入场。
                      </p>
                      <button
                        type="button"
                        onClick={() => setMotionKey((k) => k + 1)}
                        className="cursor-pointer rounded-full bg-white/14 px-3.5 py-1.5 text-[11.5px] font-semibold text-white hover:bg-white/22"
                      >
                        重播入场动效 ↻
                      </button>
                    </div>
                  </div>
                )}

                {magicTab === 'shimmer' && (
                  <div className={`flex h-[142px] flex-col items-center justify-center gap-3 rounded-[20px] p-4 ${wellCls}`}>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => toast.success('Shimmer Button 触发成功')}
                      className="relative inline-flex h-11 cursor-pointer items-center gap-2 overflow-hidden rounded-full bg-[#141418] px-7 text-[13px] font-semibold text-white shadow-[0_12px_28px_-10px_rgba(0,0,0,0.5)] ring-1 ring-white/15"
                    >
                      <span className="shimmer-sweep-bar pointer-events-none absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Shimmer 金属扫光主按钮</span>
                    </motion.button>
                    <span className="text-[11px] text-[#86868b]">适合 Hero 首屏核心 CTA，一道微光即显高级感</span>
                  </div>
                )}

                {magicTab === 'marquee' && (
                  <div className={`marquee-group flex h-[142px] flex-col justify-center gap-2.5 overflow-hidden rounded-[20px] py-3 ${wellCls}`}>
                    <div className="marquee-track flex gap-2">
                      {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, i) => (
                        <span
                          key={`r1-${i}`}
                          className={`shrink-0 rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${cardSurfaceCls}`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <div className="marquee-track-reverse flex gap-2">
                      {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, i) => (
                        <span
                          key={`r2-${i}`}
                          className={`shrink-0 rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${cardSurfaceCls}`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <div className="text-center text-[10.5px] text-[#86868b]">鼠标悬停自动暂停 · 适合客户 Logo / 技术栈墙</div>
                  </div>
                )}

                {magicTab === 'orbit' && (
                  <div className={`relative flex h-[142px] items-center justify-center overflow-hidden rounded-[20px] ${wellCls}`}>
                    {/* Outer Orbit Ring */}
                    <div className={`orbit-cw absolute h-28 w-28 rounded-full border border-dashed ${darkMode ? 'border-white/18' : 'border-black/14'}`}>
                      <span className={`absolute -top-3 left-1/2 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full shadow-xs ${cardSurfaceCls}`}>
                        <Layers className="h-3 w-3" />
                      </span>
                      <span className={`absolute -bottom-3 left-1/2 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full shadow-xs ${cardSurfaceCls}`}>
                        <Command className="h-3 w-3" />
                      </span>
                    </div>
                    {/* Inner Orbit Ring */}
                    <div className={`orbit-ccw absolute h-16 w-16 rounded-full border ${darkMode ? 'border-white/14' : 'border-black/10'}`}>
                      <span className={`absolute top-1/2 -right-3 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full shadow-xs ${cardSurfaceCls}`}>
                        <ShieldCheck className="h-3 w-3 text-[#168356]" />
                      </span>
                    </div>
                    {/* Center Core */}
                    <div className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full shadow-sm ${darkMode ? 'bg-white text-[#1d1d1f]' : 'bg-[#1d1d1f] text-white'}`}>
                      <Cpu className="h-4 w-4" />
                    </div>
                  </div>
                )}
              </div>
            </BentoTile>
          </ParallaxSlot>

          {/* Row 2 Left: React Bits 4-Demo Showcase (6 cols) */}
          <ParallaxSlot offset={12} className="lg:col-span-6">
            <BentoTile
              theme={tileTheme}
              eyebrow="React Bits · 55.3k"
              title="4 个高人气文字与 3D 动效。"
              subtitle="逐字模糊入场、矩阵解码字、金属扫光字、鼠标 3D 视差卡。"
              repoUrl="https://github.com/DavidHDev/react-bits"
              docsUrl="https://reactbits.dev"
              installCmd="npx shadcn@latest add @react-bits/SplitText-TS-TW"
              badge="MCP · 4 例"
              className="h-full"
            >
              <div className="flex flex-col gap-3">
                <div className={`inline-flex w-fit flex-wrap gap-1 rounded-full p-1 ${tabBarCls}`}>
                  {[
                    ['split', 'SplitText'],
                    ['decrypt', '矩阵解码'],
                    ['shiny', '金属扫光'],
                    ['tilt', '3D 视差卡'],
                  ].map(([k, label]) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => {
                        setBitsTab(k as typeof bitsTab);
                        if (k === 'split') setSplitKey((v) => v + 1);
                        if (k === 'decrypt') setDecryptTick((v) => v + 1);
                      }}
                      className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                        bitsTab === k ? tabActiveCls : tabIdleCls
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {bitsTab === 'split' && (
                  <div
                    className={`relative flex h-[146px] flex-col items-center justify-center gap-2.5 overflow-hidden rounded-[20px] p-4 ${wellCls}`}
                    style={{
                      backgroundImage: darkMode
                        ? 'radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)'
                        : 'radial-gradient(rgba(15,23,42,0.1) 1px, transparent 1px)',
                      backgroundSize: '14px 14px',
                    }}
                  >
                    <div key={splitKey} className="flex flex-wrap justify-center text-[24px] font-bold tracking-[-0.035em]">
                      {'克制，才更高级。'.split('').map((ch, idx) => (
                        <motion.span
                          key={`${splitKey}-${idx}`}
                          initial={{ opacity: 0, y: 14, filter: 'blur(5px)' }}
                          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                          transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                        >
                          {ch}
                        </motion.span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setSplitKey((k) => k + 1)}
                      className={`cursor-pointer rounded-full px-3.5 py-1 text-[11px] font-semibold ${cardSurfaceCls}`}
                    >
                      重播 SplitText ↻
                    </button>
                  </div>
                )}

                {bitsTab === 'decrypt' && (
                  <div className={`flex h-[146px] flex-col items-center justify-center gap-3 rounded-[20px] p-4 ${wellCls}`}>
                    <div className="font-mono text-[22px] font-bold tracking-[0.06em]">
                      {decrypted}
                    </div>
                    <button
                      type="button"
                      onClick={() => setDecryptTick((v) => v + 1)}
                      className={`cursor-pointer rounded-full px-3.5 py-1 text-[11px] font-semibold ${cardSurfaceCls}`}
                    >
                      重新解码揭示 ↻
                    </button>
                  </div>
                )}

                {bitsTab === 'shiny' && (
                  <div className={`flex h-[146px] flex-col items-center justify-center gap-2 rounded-[20px] p-4 ${wellCls}`}>
                    <div
                      className={`text-center text-[28px] font-bold tracking-[-0.04em] ${
                        darkMode ? 'shiny-text-dark' : 'shiny-text-light'
                      }`}
                    >
                      Apple Grade Precision
                    </div>
                    <span className="text-[11px] text-[#86868b]">纯 CSS 金属光泽扫过文字，适合发布会级 Slogan</span>
                  </div>
                )}

                {bitsTab === 'tilt' && (
                  <div
                    className={`flex h-[146px] items-center justify-center rounded-[20px] p-3 ${wellCls}`}
                    style={{ perspective: '700px' }}
                  >
                    <div
                      onPointerMove={handleTiltMove}
                      onPointerLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })}
                      style={{
                        transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                        transition: 'transform 120ms ease-out',
                      }}
                      className="relative flex h-[116px] w-[260px] cursor-pointer flex-col justify-between overflow-hidden rounded-[18px] bg-[#141418] p-4 text-white shadow-xl ring-1 ring-white/14"
                    >
                      <div
                        className="pointer-events-none absolute inset-0 opacity-60"
                        style={{
                          background: `radial-gradient(160px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.22), transparent 65%)`,
                        }}
                      />
                      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-slate-400">
                        <span>TILTED CARD · 3D</span>
                        <span>R 18</span>
                      </div>
                      <div className="relative z-10">
                        <div className="text-[14px] font-bold">移动鼠标感受 3D 视差</div>
                        <div className="text-[11px] text-slate-400">镜面反光实时追随光标角度</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </BentoTile>
          </ParallaxSlot>

          {/* Row 2 Right: Motion 3-Demo Showcase (6 cols) */}
          <ParallaxSlot offset={-12} className="lg:col-span-6">
            <BentoTile
              theme={tileTheme}
              eyebrow="Motion · 37.6k"
              title="3 个招牌物理动效。"
              subtitle="面板改宽平滑让位、layoutId 原地放大、可调阻尼弹簧拖拽。"
              repoUrl="https://github.com/motiondivision/motion"
              docsUrl="https://motion.dev"
              installCmd="npm i motion"
              badge="3 例可试"
              className="h-full"
            >
              <div className="flex flex-col gap-3">
                <div className={`inline-flex w-fit flex-wrap gap-1 rounded-full p-1 ${tabBarCls}`}>
                  {[
                    ['layout', 'Layout 让位'],
                    ['shared', '卡片原地展开'],
                    ['spring', '弹簧拖拽调参'],
                  ].map(([k, label]) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setMotionTab(k as typeof motionTab)}
                      className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                        motionTab === k ? tabActiveCls : tabIdleCls
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {motionTab === 'layout' && (
                  <div className="flex flex-col gap-2">
                    <div className={`flex h-[106px] items-stretch gap-2 rounded-[18px] p-2.5 ${wellCls}`}>
                      <motion.div
                        layout
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className={`flex flex-col justify-between overflow-hidden rounded-[12px] p-3 ${
                          panelWide ? 'w-[66%]' : 'w-[36%]'
                        } ${darkMode ? 'bg-white text-[#1d1d1f]' : 'bg-[#1d1d1f] text-white'}`}
                      >
                        <span className="font-mono text-[10px] opacity-70">PANEL</span>
                        <span className="truncate text-[12px] font-bold">
                          {panelWide ? '已展开 · 66% 宽度' : '紧凑态'}
                        </span>
                      </motion.div>
                      <motion.div
                        layout
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className={`flex flex-1 flex-col justify-between rounded-[12px] p-3 ${cardSurfaceCls}`}
                      >
                        <span className="font-mono text-[10px] text-[#86868b]">SIBLING</span>
                        <span className="truncate text-[12px] font-semibold">相邻元素自动平滑让位</span>
                      </motion.div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPanelWide((v) => !v)}
                      className={`inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full py-1.5 text-[11.5px] font-semibold transition ${itemBtnCls}`}
                    >
                      {panelWide ? (
                        <>
                          <PanelLeftClose className="h-3.5 w-3.5" /> 收起左侧面板
                        </>
                      ) : (
                        <>
                          <PanelLeftOpen className="h-3.5 w-3.5" /> 展开左侧面板看让位
                        </>
                      )}
                    </button>
                  </div>
                )}

                {motionTab === 'shared' && (
                  <div className={`relative h-[146px] rounded-[18px] p-3 ${wellCls}`}>
                    <div className="grid h-full grid-cols-3 gap-2">
                      {SHARED_CARDS.map((card) => (
                        <motion.button
                          key={card.id}
                          layoutId={`shared-card-${card.id}`}
                          type="button"
                          onClick={() => setActiveSharedId(card.id)}
                          className={`flex cursor-pointer flex-col justify-between rounded-[14px] p-3 text-left transition hover:-translate-y-0.5 ${cardSurfaceCls}`}
                        >
                          <span className="font-mono text-[9.5px] text-[#86868b]">{card.tag}</span>
                          <div>
                            <div className="text-[12.5px] font-bold">{card.title}</div>
                            <div className="mt-0.5 text-[10px] text-[#86868b]">点击展开 →</div>
                          </div>
                        </motion.button>
                      ))}
                    </div>

                    <AnimatePresence>
                      {activeSharedCard && (
                        <motion.div
                          layoutId={`shared-card-${activeSharedCard.id}`}
                          className={`absolute inset-2 z-20 flex flex-col justify-between rounded-[16px] p-4 shadow-xl ${cardSurfaceCls}`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="font-mono text-[10px] text-[#86868b]">{activeSharedCard.tag}</span>
                              <div className="mt-0.5 text-[15px] font-bold">{activeSharedCard.title}</div>
                            </div>
                            <button
                              type="button"
                              onClick={() => setActiveSharedId(null)}
                              className={`flex h-6 w-6 cursor-pointer items-center justify-center rounded-full ${itemBtnCls}`}
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="m-0 text-[12px] text-[#86868b]">{activeSharedCard.summary}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}

                {motionTab === 'spring' && (
                  <div className="flex flex-col gap-2">
                    <div className={`relative flex h-[106px] items-center justify-center overflow-hidden rounded-[18px] ${wellCls}`}>
                      <motion.div
                        drag
                        dragSnapToOrigin
                        dragElastic={0.45}
                        whileDrag={{ scale: 1.08 }}
                        transition={{
                          type: 'spring',
                          stiffness: SPRING_PRESETS[springPreset].stiffness,
                          damping: SPRING_PRESETS[springPreset].damping,
                        }}
                        className={`flex cursor-grab items-center gap-1.5 rounded-[14px] px-4 py-2.5 text-[12px] font-bold shadow-md active:cursor-grabbing ${
                          darkMode ? 'bg-white text-[#1d1d1f]' : 'bg-[#1d1d1f] text-white'
                        }`}
                      >
                        <Move className="h-3.5 w-3.5 opacity-70" /> 拖我松手看回弹
                      </motion.div>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(Object.keys(SPRING_PRESETS) as (keyof typeof SPRING_PRESETS)[]).map((k) => (
                        <button
                          key={k}
                          type="button"
                          onClick={() => setSpringPreset(k)}
                          className={`cursor-pointer rounded-full py-1 text-[11px] font-semibold transition ${
                            springPreset === k ? tabActiveCls : itemBtnCls
                          }`}
                        >
                          {SPRING_PRESETS[k].label} ({SPRING_PRESETS[k].stiffness}/{SPRING_PRESETS[k].damping})
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </BentoTile>
          </ParallaxSlot>

          {/* Row 3 Left: Animate UI 3-Demo Showcase (6 cols) */}
          <BentoTile
            theme={tileTheme}
            eyebrow="Animate UI · 5.6k"
            title="3 套 shadcn 原语丝滑动效。"
            subtitle="阻尼开关与三态按钮、弹簧手风琴、弹性计数器与形变复制。"
            repoUrl="https://github.com/imskyleen/animate-ui"
            docsUrl="https://animate-ui.com"
            installCmd="npx @animate-ui/cli@latest animate all"
            badge="3 例可试"
            className="lg:col-span-6"
          >
            <div className="flex flex-col gap-3">
              <div className={`inline-flex w-fit flex-wrap gap-1 rounded-full p-1 ${tabBarCls}`}>
                {[
                  ['switch', '开关与三态按钮'],
                  ['accordion', '弹簧手风琴'],
                  ['counter', '计数器 & 复制'],
                ].map(([k, label]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setAnimateTab(k as typeof animateTab)}
                    className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                      animateTab === k ? tabActiveCls : tabIdleCls
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {animateTab === 'switch' && (
                <div className={`flex flex-col gap-3 rounded-[18px] p-4 ${wellCls}`}>
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[12.5px] font-semibold">阻尼回弹开关</div>
                      <div className="text-[10.5px] text-[#86868b]">
                        {animateSwitch ? '已启用物理弹簧' : '已关闭'}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAnimateSwitch((v) => !v)}
                      aria-label="切换阻尼回弹开关"
                      className={`flex h-7 w-13 cursor-pointer items-center rounded-full p-0.5 transition-colors ${
                        animateSwitch
                          ? 'justify-end bg-[#168356]'
                          : darkMode
                            ? 'justify-start bg-white/16'
                            : 'justify-start bg-black/15'
                      }`}
                    >
                      <motion.span
                        layout
                        transition={{ type: 'spring', stiffness: 560, damping: 28 }}
                        className="h-6 w-6 rounded-full bg-white shadow-sm"
                      />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAnimateBtn}
                    className={`relative flex h-10 w-full cursor-pointer items-center justify-center overflow-hidden rounded-full text-[12.5px] font-semibold transition ${
                      animateBtnState === 'done'
                        ? 'bg-[#168356] text-white'
                        : darkMode
                          ? 'btn-apple-dark'
                          : 'btn-apple-primary'
                    }`}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {animateBtnState === 'idle' && (
                        <motion.span
                          key="idle"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.18 }}
                        >
                          点击体验等待 → 完成态
                        </motion.span>
                      )}
                      {animateBtnState === 'loading' && (
                        <motion.span
                          key="loading"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.18 }}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Loader2 className="h-3.5 w-3.5 animate-spin" /> 同步状态中…
                        </motion.span>
                      )}
                      {animateBtnState === 'done' && (
                        <motion.span
                          key="done"
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ duration: 0.2 }}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Check className="h-3.5 w-3.5 stroke-[2.6]" /> 图标居中完成
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              )}

              {animateTab === 'accordion' && (
                <div className={`flex flex-col gap-2 rounded-[18px] p-3 ${wellCls}`}>
                  {ACCORDION_ITEMS.map((item) => {
                    const isOpen = openAcc === item.id;
                    return (
                      <div key={item.id} className={`overflow-hidden rounded-[12px] ${cardSurfaceCls}`}>
                        <button
                          type="button"
                          onClick={() => setOpenAcc(isOpen ? '' : item.id)}
                          className="flex w-full cursor-pointer items-center justify-between gap-2 px-3.5 py-2.5 text-left text-[12.5px] font-semibold"
                        >
                          <span>{item.q}</span>
                          <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.22 }}>
                            <ChevronDown className="h-3.5 w-3.5 text-[#86868b]" />
                          </motion.span>
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="px-3.5 pb-3 text-[11.5px] leading-relaxed text-[#86868b]">
                                {item.a}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              )}

              {animateTab === 'counter' && (
                <div className={`flex flex-wrap items-center justify-between gap-3 rounded-[18px] p-4 ${wellCls}`}>
                  <div className={`inline-flex items-center gap-3 rounded-full p-1.5 ${cardSurfaceCls}`}>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.88 }}
                      onClick={() => setAnimCount((c) => Math.max(0, c - 1))}
                      className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full ${itemBtnCls}`}
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </motion.button>
                    <span className="min-w-[36px] text-center font-mono text-[18px] font-bold tabular-nums">
                      <NumberFlow value={animCount} />
                    </span>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.88 }}
                      onClick={() => setAnimCount((c) => c + 1)}
                      className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full ${itemBtnCls}`}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </motion.button>
                  </div>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => {
                      navigator.clipboard?.writeText('npx @animate-ui/cli@latest animate all');
                      setAnimCopied(true);
                      toast.success('已复制 Animate UI 命令');
                      window.setTimeout(() => setAnimCopied(false), 1400);
                    }}
                    className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-full px-4 text-[12px] font-semibold ${cardSurfaceCls}`}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {animCopied ? (
                        <motion.span
                          key="ok"
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.5, opacity: 0 }}
                          className="inline-flex items-center gap-1.5 text-[#168356]"
                        >
                          <Check className="h-3.5 w-3.5" /> 已复制 CLI
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.5, opacity: 0 }}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Copy className="h-3.5 w-3.5 opacity-70" /> 图标形变复制
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </div>
              )}
            </div>
          </BentoTile>

          {/* Row 3 Right: SmoothUI + Micron (6 cols) */}
          <BentoTile
            theme={tileTheme}
            eyebrow="SmoothUI + Micron"
            title="弹簧滑块与纯 CSS 果冻反馈。"
            subtitle="共享 layoutId 药丸滑块 + data-micron 属性微交互。"
            repoUrl="https://github.com/educlopez/smoothui"
            docsUrl="https://smoothui.dev"
            installCmd="npm i webkul-micron"
            className="lg:col-span-6"
          >
            <div className="flex flex-col gap-3">
              <div className={`relative grid grid-cols-3 rounded-full p-1 ${wellCls}`}>
                {SMOOTH_TABS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSmoothTab(t)}
                    className={`relative z-10 cursor-pointer rounded-full py-2 text-[12px] font-semibold transition-colors ${
                      smoothTab === t
                        ? 'text-[#1d1d1f]'
                        : darkMode
                          ? 'text-slate-300'
                          : 'text-[#6e6e73]'
                    }`}
                  >
                    {smoothTab === t && (
                      <motion.span
                        layoutId="appleSmoothPill"
                        transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-white shadow-xs"
                      />
                    )}
                    {t}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  ['animate-micron-jelly', '果冻 Jelly'],
                  ['animate-micron-shake', '抖动 Shake'],
                  ['animate-micron-pop', '弹出 Pop'],
                ].map(([cls, label]) => (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => triggerMicron(cls)}
                    className={`cursor-pointer rounded-[14px] py-3.5 text-[12px] font-semibold ${itemBtnCls} ${
                      micronCls === cls ? cls : ''
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </BentoTile>

          {/* Row 4: react-rewards (4) + lucide-animated (4) + Meteocons (4) */}
          <BentoTile
            theme={tileTheme}
            eyebrow="react-rewards"
            title="小动作，大奖励。"
            repoUrl="https://github.com/thedevelobear/react-rewards"
            docsUrl="https://thedevelobear.github.io/react-rewards/"
            installCmd="npm i react-rewards"
            className="lg:col-span-4"
          >
            <div className="grid grid-cols-3 gap-2">
              <button
                ref={confettiRef}
                type="button"
                onClick={() => fireConfetti()}
                className={`flex cursor-pointer flex-col items-center gap-2 rounded-[16px] py-5 text-[12px] font-semibold transition ${itemBtnCls}`}
              >
                <span className="text-[22px]">🎊</span>
                <span>撒彩带</span>
              </button>
              <button
                ref={emojiRef}
                type="button"
                onClick={() => fireEmoji()}
                className={`flex cursor-pointer flex-col items-center gap-2 rounded-[16px] py-5 text-[12px] font-semibold transition ${itemBtnCls}`}
              >
                <span className="text-[22px]">✨</span>
                <span>撒表情</span>
              </button>
              <button
                ref={balloonRef}
                type="button"
                onClick={() => fireBalloon()}
                className={`flex cursor-pointer flex-col items-center gap-2 rounded-[16px] py-5 text-[12px] font-semibold transition ${itemBtnCls}`}
              >
                <span className="text-[22px]">🎈</span>
                <span>放气球</span>
              </button>
            </div>
          </BentoTile>

          <BentoTile
            theme={tileTheme}
            eyebrow="lucide-animated"
            title="悬浮即动的图标。"
            repoUrl="https://github.com/pqoqubbw/icons"
            docsUrl="https://lucide-animated.com"
            installCmd="npx shadcn@latest add https://lucide-animated.com/r/sparkles.json"
            className="lg:col-span-4"
          >
            <div className="grid grid-cols-3 gap-2">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                onClick={() => setLiked((v) => !v)}
                className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-[14px] py-3 text-[11px] font-semibold ${itemBtnCls}`}
              >
                <motion.span animate={{ scale: liked ? [1, 1.38, 1] : 1 }}>
                  <Heart className={`h-4 w-4 ${liked ? 'fill-rose-500 text-rose-500' : 'opacity-75'}`} />
                </motion.span>
                <span>收藏</span>
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                onClick={() => setBellCount((c) => c + 1)}
                className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-[14px] py-3 text-[11px] font-semibold ${itemBtnCls}`}
              >
                <motion.span
                  key={bellCount}
                  animate={bellCount ? { rotate: [0, -22, 18, -12, 6, 0] } : {}}
                  transition={{ duration: 0.5 }}
                >
                  <Bell className="h-4 w-4 opacity-75" />
                </motion.span>
                <span>摇铃</span>
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                onClick={() => setSent((c) => c + 1)}
                className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-[14px] py-3 text-[11px] font-semibold ${itemBtnCls}`}
              >
                <motion.span
                  key={sent}
                  animate={sent ? { x: [0, 8, -3, 0], y: [0, -8, 2, 0] } : {}}
                  transition={{ duration: 0.48 }}
                >
                  <Send className="h-4 w-4 opacity-75" />
                </motion.span>
                <span>发送</span>
              </motion.button>
              <button
                type="button"
                className={`group flex cursor-pointer flex-col items-center gap-1.5 rounded-[14px] py-3 text-[11px] font-semibold ${itemBtnCls}`}
              >
                <RefreshCw className="h-4 w-4 opacity-75 transition-transform duration-500 group-hover:rotate-180" />
                <span>旋转</span>
              </button>
              <button
                type="button"
                className={`group flex cursor-pointer flex-col items-center gap-1.5 rounded-[14px] py-3 text-[11px] font-semibold ${itemBtnCls}`}
              >
                <Sparkles className="h-4 w-4 opacity-80 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />
                <span>星光</span>
              </button>
              <button
                type="button"
                className={`group flex cursor-pointer flex-col items-center gap-1.5 rounded-[14px] py-3 text-[11px] font-semibold ${itemBtnCls}`}
              >
                <Check className="h-4 w-4 text-[#168356] transition-transform duration-200 group-hover:scale-125" />
                <span>确认</span>
              </button>
            </div>
          </BentoTile>

          <BentoTile
            theme={tileTheme}
            eyebrow="Meteocons"
            title="活起来的天气图标。"
            repoUrl="https://github.com/basmilius/meteocons"
            docsUrl="https://meteocons.com"
            installCmd="npm i @bybas/weather-icons"
            className="lg:col-span-4"
          >
            <div className="flex flex-col gap-2.5">
              <div className={`flex items-center justify-between rounded-[16px] p-4 ${wellCls}`}>
                <div>
                  <div className="text-[11px] font-semibold text-[#86868b]">{activeWeather.city}</div>
                  <div className="text-[32px] leading-tight font-bold">
                    <NumberFlow value={activeWeather.temp} suffix="°C" />
                  </div>
                  <div className="text-[11px] opacity-70">{activeWeather.label}</div>
                </div>
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-[14px] ${
                    darkMode ? 'bg-black/45' : 'bg-white shadow-xs'
                  }`}
                >
                  {weather === 'sun' && (
                    <motion.svg
                      viewBox="0 0 64 64"
                      className="h-12 w-12"
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 16, ease: 'linear' }}
                    >
                      <circle cx="32" cy="32" r="11" fill="#f59e0b" />
                      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                        <line
                          key={deg}
                          x1="32"
                          y1="8"
                          x2="32"
                          y2="14"
                          stroke="#f59e0b"
                          strokeWidth="3"
                          strokeLinecap="round"
                          transform={`rotate(${deg} 32 32)`}
                        />
                      ))}
                    </motion.svg>
                  )}
                  {weather === 'cloud' && (
                    <svg viewBox="0 0 64 64" className="h-12 w-12">
                      <motion.g
                        animate={{ x: [-3, 3, -3] }}
                        transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                      >
                        <path
                          d="M20 44h25a9 9 0 0 0 1-17.9A13 13 0 0 0 21 23a10 10 0 0 0-1 21Z"
                          fill="#94a3b8"
                        />
                      </motion.g>
                    </svg>
                  )}
                  {weather === 'rain' && (
                    <svg viewBox="0 0 64 64" className="h-12 w-12">
                      <path
                        d="M19 36h25a8 8 0 0 0 1-15.9A12 12 0 0 0 22 17a9 9 0 0 0-3 19Z"
                        fill="#64748b"
                      />
                      {[23, 32, 41].map((x, idx) => (
                        <motion.line
                          key={x}
                          x1={x}
                          y1="40"
                          x2={x - 2}
                          y2="49"
                          stroke="#60a5fa"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                          animate={{ y: [0, 7, 0], opacity: [0.2, 1, 0.2] }}
                          transition={{ repeat: Infinity, duration: 1.1, delay: idx * 0.25 }}
                        />
                      ))}
                    </svg>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {WEATHERS.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setWeather(w.id)}
                    className={`cursor-pointer rounded-full py-1.5 text-[11px] font-semibold transition ${
                      weather === w.id
                        ? darkMode
                          ? 'bg-white text-[#1d1d1f]'
                          : 'bg-[#1d1d1f] text-white'
                        : darkMode
                          ? 'bg-white/8 text-slate-300 hover:bg-white/14'
                          : 'bg-[#f5f5f7] text-[#4b5568] hover:bg-[#e8e8ed]'
                    }`}
                  >
                    {w.city}
                  </button>
                ))}
              </div>
            </div>
          </BentoTile>

          {/* Row 5: SpinKit (6) + Embla Carousel (6) */}
          <BentoTile
            theme={tileTheme}
            eyebrow="SpinKit"
            title="纯 CSS 加载艺术（6 款直点复制）。"
            repoUrl="https://github.com/tobiasahlin/SpinKit"
            docsUrl="http://tobiasahlin.com/spinkit/"
            installCmd="npm i spinkit"
            className="lg:col-span-6"
          >
            <div
              className="grid grid-cols-3 gap-2"
              style={{ ['--sk-color' as string]: darkMode ? '#f5f5f7' : '#1d1d1f', ['--sk-size' as string]: '20px' }}
            >
              {SPINKIT_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(item.html);
                    toast.success(`已复制 ${item.label}`);
                  }}
                  className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-[14px] py-4 transition ${itemBtnCls}`}
                >
                  {item.id === 'sk-wave' && (
                    <div className="sk-wave">
                      <div className="sk-wave-rect" />
                      <div className="sk-wave-rect" />
                      <div className="sk-wave-rect" />
                      <div className="sk-wave-rect" />
                      <div className="sk-wave-rect" />
                    </div>
                  )}
                  {item.id === 'sk-flow' && (
                    <div className="sk-flow">
                      <div className="sk-flow-dot" />
                      <div className="sk-flow-dot" />
                      <div className="sk-flow-dot" />
                    </div>
                  )}
                  {item.id === 'sk-pulse' && <div className="sk-pulse" />}
                  {item.id === 'sk-bounce' && (
                    <div className="sk-bounce">
                      <div className="sk-bounce-dot" />
                      <div className="sk-bounce-dot" />
                    </div>
                  )}
                  {item.id === 'sk-swing' && (
                    <div className="sk-swing">
                      <div className="sk-swing-dot" />
                      <div className="sk-swing-dot" />
                    </div>
                  )}
                  {item.id === 'sk-grid' && (
                    <div className="sk-grid">
                      {Array.from({ length: 9 }).map((_, idx) => (
                        <div key={idx} className="sk-grid-cube" />
                      ))}
                    </div>
                  )}
                  <span className="font-mono text-[10px] text-[#86868b]">{item.label}</span>
                </button>
              ))}
            </div>
          </BentoTile>

          <BentoTile
            theme={tileTheme}
            eyebrow="Embla Carousel"
            title="原生级触屏惯性滑屏。"
            subtitle="按住卡片直接左右拖动，或点箭头循环切换。"
            repoUrl="https://github.com/davidjerleke/embla-carousel"
            docsUrl="https://www.embla-carousel.com"
            installCmd="npm i embla-carousel-react"
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-[16px]" ref={emblaRef}>
              <div className="flex">
                {CAROUSEL_SLIDES.map((s) => (
                  <div key={s.num} className="min-w-0 flex-[0_0_78%] pr-2.5">
                    <div className={`flex h-[132px] select-none flex-col justify-between rounded-[16px] p-4 ${wellCls}`}>
                      <div className="flex items-center justify-between font-mono text-[10.5px] text-[#86868b]">
                        <span>{s.num}</span>
                        <span>{s.tag}</span>
                      </div>
                      <div>
                        <div className="text-[15px] font-bold">{s.title}</div>
                        <div className="mt-0.5 text-[11.5px] opacity-70">{s.desc}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-3 flex justify-end gap-1.5">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="上一张"
                className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition ${
                  darkMode ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed]'
                }`}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="下一张"
                className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition ${
                  darkMode ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed]'
                }`}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </BentoTile>
        </div>

        {/* Newly Curated MIT Motion Trio: Motion Primitives / Cult UI / Libraries.dev */}
        <MotionCraftRow darkMode={darkMode} />
      </div>
    </section>
  );
}
