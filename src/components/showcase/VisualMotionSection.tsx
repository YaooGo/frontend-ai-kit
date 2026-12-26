import { useCallback, useRef, useState } from 'react';
import NumberFlow from '@number-flow/react';
import useEmblaCarousel from 'embla-carousel-react';
import { motion } from 'motion/react';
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
  Wand2,
} from 'lucide-react';
import { WidgetCard } from './WidgetCard';

const CAROUSEL_SLIDES = [
  { tag: '01 · Precision', title: 'Swiss-Fintech 中性层次', metric: 'R32 → r24 → r16', accent: '#171c28' },
  { tag: '02 · Motion', title: '点完后半秒的阻尼反馈', metric: 'Spring 320 / 24', accent: '#168356' },
  { tag: '03 · Zero Bug', title: 'Headless 逻辑与样式解耦', metric: '19 MIT Repos', accent: '#2e4980' },
  { tag: '04 · AI Ready', title: '一键同步规范与 Tokens', metric: 'Copy & Apply', accent: '#d53740' },
];

const SPINKIT_ITEMS = [
  { id: 'sk-wave', label: 'sk-wave', html: '<div class="sk-wave">...</div>' },
  { id: 'sk-flow', label: 'sk-flow', html: '<div class="sk-flow">...</div>' },
  { id: 'sk-pulse', label: 'sk-pulse', html: '<div class="sk-pulse"></div>' },
  { id: 'sk-bounce', label: 'sk-bounce', html: '<div class="sk-bounce">...</div>' },
  { id: 'sk-swing', label: 'sk-swing', html: '<div class="sk-swing">...</div>' },
  { id: 'sk-grid', label: 'sk-grid', html: '<div class="sk-grid">...</div>' },
];

const SMOOTH_TABS = ['Overview', 'Tokens', 'Motion'];

type WeatherKind = 'sun' | 'cloud' | 'rain';
const WEATHERS: { id: WeatherKind; city: string; temp: number; label: string }[] = [
  { id: 'sun', city: 'Tokyo', temp: 22, label: '晴朗 · 太阳自转' },
  { id: 'cloud', city: 'London', temp: 14, label: '多云 · 云层漂浮' },
  { id: 'rain', city: 'Seattle', temp: 11, label: '小雨 · 雨滴循环' },
];

export function VisualMotionSection() {
  // 1) NumberFlow live KPI
  const [yearly, setYearly] = useState(true);
  const [revenue, setRevenue] = useState(48290);
  const [growth, setGrowth] = useState(14.8);

  // 2) Embla Carousel
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start', loop: true });
  const prevSlide = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const nextSlide = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  // 3) interior "half-second after click" micro-interactions
  const [copiedState, setCopiedState] = useState(false);
  const [toggled, setToggled] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // 4) react-rewards (3 distinct effects: confetti, emoji, balloon)
  const confettiRef = useRef<HTMLButtonElement>(null);
  const emojiRef = useRef<HTMLButtonElement>(null);
  const balloonRef = useRef<HTMLButtonElement>(null);
  const { reward: fireConfetti } = useReward(confettiRef, confetti, {
    count: 34,
    spread: 60,
    colors: ['#171c28', '#373f54', '#168356', '#94a3b8'],
  });
  const { reward: fireEmoji } = useReward(emojiRef, emoji, {
    emojis: ['✨', '🎉', '⚡️', '🚀'],
    count: 16,
    spread: 55,
  });
  const { reward: fireBalloon } = useReward(balloonRef, balloon, {
    count: 8,
    spread: 50,
  });

  // 5) lucide-animated icons
  const [liked, setLiked] = useState(false);
  const [sent, setSent] = useState(0);
  const [bellCount, setBellCount] = useState(0);

  // 6) Meteocons animated SVG weather
  const [weather, setWeather] = useState<WeatherKind>('sun');
  const activeWeather = WEATHERS.find((w) => w.id === weather)!;

  // 7) SmoothUI spring tabs + Micron + tailwindcss-motion
  const [smoothTab, setSmoothTab] = useState(SMOOTH_TABS[0]);
  const [micronCls, setMicronCls] = useState('');
  const [motionKey, setMotionKey] = useState(0);

  const handleInteriorCopy = () => {
    setCopiedState(true);
    navigator.clipboard?.writeText('claude mcp add --transport http interior https://www.interior.dev/api/mcp');
    toast.success('已复制 interior MCP 命令');
    setTimeout(() => setCopiedState(false), 1400);
  };

  const handleInteriorSubmit = () => {
    if (submitting) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success('提交完成（按钮宽度全程零跳动）');
    }, 750);
  };

  const triggerMicron = (cls: string) => {
    setMicronCls('');
    requestAnimationFrame(() => setMicronCls(cls));
  };

  return (
    <section id="visual-motion" className="mb-14 scroll-mt-24">
      <div className="mb-4">
        <div className="mb-1 text-[11px] font-bold tracking-[0.08em] text-[#7c8698] uppercase">
          02 · VISUAL CRAFT &amp; MICRO-INTERACTIONS
        </div>
        <h2 className="text-[22px] font-bold tracking-[-0.025em] text-[#171c28]">
          二、提升页面视觉质感与微交互动效（全套直接上手玩）
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
        {/* 1) NumberFlow */}
        <WidgetCard
          name="NumberFlow"
          subtitle="数字滚动过渡 · 价格、行情与数据看板"
          repoUrl="https://github.com/barvian/number-flow"
          docsUrl="https://number-flow.barvian.me"
          installCmd="npm i @number-flow/react"
        >
          <div className="flex flex-col gap-3 rounded-[12px] border border-slate-900/8 bg-white p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-[#7c8698]">月度经常性收入 (MRR)</span>
              <span className="rounded-full bg-[#168356]/10 px-2 py-0.5 font-mono text-[11px] font-bold text-[#168356]">
                +<NumberFlow value={growth} format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }} />%
              </span>
            </div>
            <div className="text-[30px] leading-none font-bold tracking-[-0.035em] text-[#171c28] tabular-nums">
              <NumberFlow
                value={yearly ? revenue : Math.round(revenue * 1.2)}
                format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
              />
            </div>
            <div className="flex items-center justify-between gap-2 pt-1">
              <div className="inline-flex rounded-[9px] bg-[#f3f5f9] p-0.5 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setYearly(true)}
                  className={`cursor-pointer rounded-[7px] px-2.5 py-1 ${yearly ? 'bg-white text-[#171c28] shadow-xs' : 'text-[#5e677a]'}`}
                >
                  年付
                </button>
                <button
                  type="button"
                  onClick={() => setYearly(false)}
                  className={`cursor-pointer rounded-[7px] px-2.5 py-1 ${!yearly ? 'bg-white text-[#171c28] shadow-xs' : 'text-[#5e677a]'}`}
                >
                  月付
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setRevenue(Math.floor(18000 + Math.random() * 82000));
                  setGrowth(+(4 + Math.random() * 24).toFixed(1));
                }}
                className="cursor-pointer rounded-[9px] border border-slate-900/10 bg-[#f3f5f9] px-2.5 py-1 text-[11px] font-semibold text-[#171c28] hover:bg-[#e6eaf3]"
              >
                随机刷新数字 ↻
              </button>
            </div>
          </div>
        </WidgetCard>

        {/* 2) Embla Carousel */}
        <WidgetCard
          name="Embla Carousel"
          subtitle="零依赖惯性轮播 · 支持鼠标/触屏直接拖动"
          repoUrl="https://github.com/davidjerleke/embla-carousel"
          docsUrl="https://www.embla-carousel.com"
          installCmd="npm i embla-carousel-react"
        >
          <div className="overflow-hidden rounded-[12px]" ref={emblaRef}>
            <div className="flex">
              {CAROUSEL_SLIDES.map((s) => (
                <div key={s.tag} className="min-w-0 flex-[0_0_88%] pr-2.5">
                  <div className="flex h-[126px] select-none flex-col justify-between rounded-[12px] border border-slate-900/8 bg-white p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10.5px] font-semibold text-[#7c8698]">{s.tag}</span>
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.accent }} />
                    </div>
                    <div>
                      <div className="text-[14px] font-bold text-[#171c28]">{s.title}</div>
                      <div className="mt-1 font-mono text-[11px] text-[#5e677a]">{s.metric}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#7c8698]">
            <span>按住卡片左右拖动试试惯性</span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={prevSlide}
                className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md bg-white text-[#4b5568] ring-1 ring-slate-900/8 hover:text-[#171c28]"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md bg-white text-[#4b5568] ring-1 ring-slate-900/8 hover:text-[#171c28]"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </WidgetCard>

        {/* 3) interior — half-second micro-interactions + MCP */}
        <WidgetCard
          name="interior"
          subtitle="点完那半秒的微交互 · 零跳动 + 免费 MCP"
          repoUrl="https://github.com/ddoemonn/interior"
          docsUrl="https://interior.dev"
          installCmd="claude mcp add --transport http interior https://www.interior.dev/api/mcp"
          badge="MCP"
        >
          <div className="flex flex-col gap-2.5 rounded-[12px] border border-slate-900/8 bg-white p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-semibold text-[#171c28]">固定宽度无跳动复制</span>
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={handleInteriorCopy}
                className="inline-flex w-[104px] cursor-pointer items-center justify-center gap-1.5 rounded-[9px] border border-slate-900/10 bg-[#f3f5f9] py-1.5 text-[11.5px] font-semibold text-[#171c28]"
              >
                {copiedState ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#168356]" />
                    <span className="text-[#168356]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#5e677a]" />
                    <span>Copy MCP</span>
                  </>
                )}
              </motion.button>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-semibold text-[#171c28]">弹簧开关（物理阻尼）</span>
              <button
                type="button"
                onClick={() => setToggled((v) => !v)}
                className={`flex h-6 w-11 cursor-pointer items-center rounded-full p-0.5 transition-colors ${
                  toggled ? 'justify-end bg-[#171c28]' : 'justify-start bg-slate-200'
                }`}
              >
                <motion.span
                  layout
                  transition={{ type: 'spring', stiffness: 520, damping: 32 }}
                  className="h-5 w-5 rounded-full bg-white shadow-sm"
                />
              </button>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.985 }}
              onClick={handleInteriorSubmit}
              className="btn-fintech flex h-9 w-full cursor-pointer items-center justify-center rounded-[10px] text-[12px] font-semibold"
            >
              {submitting ? '正在保存状态…' : '预留空间的零抖动提交'}
            </motion.button>
          </div>
        </WidgetCard>

        {/* 4) react-rewards */}
        <WidgetCard
          name="react-rewards"
          subtitle="完成小动作就撒花、撒表情、放气球"
          repoUrl="https://github.com/thedevelobear/react-rewards"
          docsUrl="https://thedevelobear.github.io/react-rewards/"
          installCmd="npm i react-rewards"
        >
          <div className="grid grid-cols-3 gap-2">
            <button
              ref={confettiRef}
              type="button"
              onClick={() => fireConfetti()}
              className="flex cursor-pointer flex-col items-center gap-1.5 rounded-[12px] border border-slate-900/8 bg-white py-5 text-[12px] font-bold text-[#171c28] transition hover:-translate-y-0.5"
            >
              <span className="text-[20px]">🎊</span>
              <span>撒彩带</span>
            </button>
            <button
              ref={emojiRef}
              type="button"
              onClick={() => fireEmoji()}
              className="flex cursor-pointer flex-col items-center gap-1.5 rounded-[12px] border border-slate-900/8 bg-white py-5 text-[12px] font-bold text-[#171c28] transition hover:-translate-y-0.5"
            >
              <span className="text-[20px]">✨</span>
              <span>撒表情</span>
            </button>
            <button
              ref={balloonRef}
              type="button"
              onClick={() => fireBalloon()}
              className="flex cursor-pointer flex-col items-center gap-1.5 rounded-[12px] border border-slate-900/8 bg-white py-5 text-[12px] font-bold text-[#171c28] transition hover:-translate-y-0.5"
            >
              <span className="text-[20px]">🎈</span>
              <span>放气球</span>
            </button>
          </div>
          <div className="mt-2.5 text-[11px] text-[#7c8698]">
            三个按钮分别绑定真实 `confetti` / `emoji` / `balloon` 粒子效果。
          </div>
        </WidgetCard>

        {/* 5) lucide-animated */}
        <WidgetCard
          name="lucide-animated"
          subtitle="会动的 Lucide 图标 · 悬浮或点击看小动作"
          repoUrl="https://github.com/pqoqubbw/icons"
          docsUrl="https://lucide-animated.com"
          installCmd="npx shadcn@latest add https://lucide-animated.com/r/sparkles.json"
        >
          <div className="grid grid-cols-3 gap-2">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              onClick={() => setLiked((v) => !v)}
              className="flex cursor-pointer flex-col items-center gap-1.5 rounded-[12px] border border-slate-900/8 bg-white py-3.5 text-[11px] font-semibold text-[#171c28]"
            >
              <motion.span animate={{ scale: liked ? [1, 1.35, 1] : 1 }} transition={{ duration: 0.3 }}>
                <Heart className={`h-4 w-4 ${liked ? 'fill-rose-500 text-rose-500' : 'text-[#4b5568]'}`} />
              </motion.span>
              <span>收藏</span>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              onClick={() => setBellCount((c) => c + 1)}
              className="flex cursor-pointer flex-col items-center gap-1.5 rounded-[12px] border border-slate-900/8 bg-white py-3.5 text-[11px] font-semibold text-[#171c28]"
            >
              <motion.span
                key={bellCount}
                animate={bellCount ? { rotate: [0, -20, 18, -12, 6, 0] } : {}}
                transition={{ duration: 0.5 }}
              >
                <Bell className="h-4 w-4 text-[#4b5568]" />
              </motion.span>
              <span>摇铃</span>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              onClick={() => setSent((c) => c + 1)}
              className="flex cursor-pointer flex-col items-center gap-1.5 rounded-[12px] border border-slate-900/8 bg-white py-3.5 text-[11px] font-semibold text-[#171c28]"
            >
              <motion.span
                key={sent}
                animate={sent ? { x: [0, 8, -3, 0], y: [0, -8, 2, 0] } : {}}
                transition={{ duration: 0.48 }}
              >
                <Send className="h-4 w-4 text-[#4b5568]" />
              </motion.span>
              <span>发送</span>
            </motion.button>

            <button
              type="button"
              className="group flex cursor-pointer flex-col items-center gap-1.5 rounded-[12px] border border-slate-900/8 bg-white py-3 text-[11px] font-semibold text-[#171c28]"
            >
              <RefreshCw className="h-4 w-4 text-[#4b5568] transition-transform duration-500 group-hover:rotate-180" />
              <span>悬停旋转</span>
            </button>

            <button
              type="button"
              className="group flex cursor-pointer flex-col items-center gap-1.5 rounded-[12px] border border-slate-900/8 bg-white py-3 text-[11px] font-semibold text-[#171c28]"
            >
              <Sparkles className="h-4 w-4 text-[#4b5568] transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />
              <span>星光放大</span>
            </button>

            <button
              type="button"
              className="group flex cursor-pointer flex-col items-center gap-1.5 rounded-[12px] border border-slate-900/8 bg-white py-3 text-[11px] font-semibold text-[#171c28]"
            >
              <Check className="h-4 w-4 text-[#168356] transition-transform duration-200 group-hover:scale-125" />
              <span>勾选确认</span>
            </button>
          </div>
        </WidgetCard>

        {/* 6) Meteocons animated SVG weather */}
        <WidgetCard
          name="Meteocons"
          subtitle="动态天气图标 · 太阳转、云飘、雨滴落"
          repoUrl="https://github.com/basmilius/meteocons"
          docsUrl="https://meteocons.com"
          installCmd="npm i @bybas/weather-icons"
        >
          <div className="flex items-center justify-between gap-3 rounded-[12px] border border-slate-900/8 bg-white p-3.5">
            <div>
              <div className="text-[11px] font-semibold text-[#7c8698]">{activeWeather.city}</div>
              <div className="text-[28px] leading-tight font-bold text-[#171c28]">
                <NumberFlow value={activeWeather.temp} suffix="°C" />
              </div>
              <div className="text-[11px] text-[#5e677a]">{activeWeather.label}</div>
            </div>

            {/* Animated SVG Weather Icon */}
            <div className="flex h-16 w-16 items-center justify-center rounded-[14px] bg-[#f3f5f9]">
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
                      stroke="#3b82f6"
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

          <div className="mt-2.5 grid grid-cols-3 gap-1.5">
            {WEATHERS.map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => setWeather(w.id)}
                className={`cursor-pointer rounded-[9px] py-1.5 text-[11px] font-semibold transition ${
                  weather === w.id
                    ? 'bg-[#171c28] text-white'
                    : 'border border-slate-900/8 bg-white text-[#4b5568]'
                }`}
              >
                {w.city}
              </button>
            ))}
          </div>
        </WidgetCard>

        {/* 7) SpinKit 6 CSS loaders */}
        <WidgetCard
          name="SpinKit"
          subtitle="纯 CSS 加载动画 · 点击直接复制类名"
          repoUrl="https://github.com/tobiasahlin/SpinKit"
          docsUrl="http://tobiasahlin.com/spinkit/"
          installCmd="npm i spinkit"
        >
          <div
            className="grid grid-cols-3 gap-2"
            style={{ ['--sk-color' as string]: '#272e3f', ['--sk-size' as string]: '20px' }}
          >
            {SPINKIT_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(item.html);
                  toast.success(`已复制 ${item.label}`);
                }}
                className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-[12px] border border-slate-900/8 bg-white py-3.5 transition hover:border-slate-900/20"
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
                <span className="font-mono text-[10px] text-[#7c8698]">{item.label}</span>
              </button>
            ))}
          </div>
        </WidgetCard>

        {/* 8) Magic UI + tailwindcss-motion */}
        <WidgetCard
          name="Magic UI + tw-motion"
          subtitle="流光边框 + Tailwind 免写 keyframes 进场"
          repoUrl="https://github.com/magicuidesign/magicui"
          docsUrl="https://magicui.design"
          installCmd="npm i -D tailwindcss-motion"
        >
          <div className="border-beam-wrap">
            <div
              key={motionKey}
              className="border-beam-inner motion-preset-pop motion-duration-500 p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-bold text-[#171c28]">Border Beam Card</span>
                <Wand2 className="h-4 w-4 text-[#168356]" />
              </div>
              <p className="mt-1 mb-0 text-[11.5px] text-[#5e677a]">
                克制单色流光环绕边框，点击下方按钮重播 `tailwindcss-motion` 弹簧弹出。
              </p>
            </div>
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setMotionKey((k) => k + 1)}
              className="flex-1 cursor-pointer rounded-[10px] border border-slate-900/10 bg-white py-1.5 text-[11.5px] font-semibold text-[#171c28] hover:bg-slate-50"
            >
              重播 motion-preset-pop ↻
            </button>
            <a
              href="https://github.com/romboHQ/tailwindcss-motion"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[10px] border border-slate-900/10 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#5e677a] no-underline hover:text-[#171c28]"
            >
              tw-motion ↗
            </a>
          </div>
        </WidgetCard>

        {/* 9) SmoothUI + Micron */}
        <WidgetCard
          name="SmoothUI + Micron"
          subtitle="共享布局弹簧滑块 + 纯 CSS 果冻/抖动"
          repoUrl="https://github.com/educlopez/smoothui"
          docsUrl="https://smoothui.dev"
          installCmd="npm i webkul-micron"
        >
          <div className="flex flex-col gap-3">
            {/* SmoothUI style shared-layout spring pill tabs */}
            <div className="rounded-[12px] border border-slate-900/8 bg-white p-2.5">
              <div className="mb-2 text-[10.5px] font-semibold text-[#7c8698]">
                SmoothUI 风格弹簧滑块（点切感受阻尼）
              </div>
              <div className="relative grid grid-cols-3 rounded-[10px] bg-[#f3f5f9] p-1">
                {SMOOTH_TABS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSmoothTab(t)}
                    className={`relative z-10 cursor-pointer rounded-[8px] py-1.5 text-[11.5px] font-semibold transition-colors ${
                      smoothTab === t ? 'text-[#171c28]' : 'text-[#5e677a]'
                    }`}
                  >
                    {smoothTab === t && (
                      <motion.span
                        layoutId="smoothPillIndicator"
                        transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-[8px] bg-white shadow-xs"
                      />
                    )}
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Micron pure CSS micro-interactions */}
            <div className="grid grid-cols-3 gap-1.5">
              {[
                ['animate-micron-jelly', '果冻 Jelly'],
                ['animate-micron-shake', '抖动 Shake'],
                ['animate-micron-pop', '弹出 Pop'],
              ].map(([cls, label]) => (
                <button
                  key={cls}
                  type="button"
                  onClick={() => triggerMicron(cls)}
                  className={`cursor-pointer rounded-[10px] border border-slate-900/8 bg-white py-2 text-[11px] font-semibold text-[#171c28] ${
                    micronCls === cls ? cls : ''
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </WidgetCard>
      </div>
    </section>
  );
}
