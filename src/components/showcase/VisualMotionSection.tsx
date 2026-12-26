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
import { AppleReveal, BentoTile } from '../apple/AppleReveal';
import { ParallaxSlot } from '../apple/ScrollEffects';

const CAROUSEL_SLIDES = [
  { num: '01', title: 'Swiss-Fintech 秩序感', desc: '高信噪比白灰层级，零多余装饰', tag: 'R32 → r24 → r16' },
  { num: '02', title: '点后半秒阻尼物理', desc: '空间预留、零跳动、键盘同权', tag: 'interior · MCP' },
  { num: '03', title: 'Pro 暗黑流光剧场', desc: '纯黑舞台上的一道克制流光', tag: 'Magic UI' },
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

export function VisualMotionSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start', loop: true });
  const prevSlide = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const nextSlide = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const [copiedState, setCopiedState] = useState(false);
  const [toggled, setToggled] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const confettiRef = useRef<HTMLButtonElement>(null);
  const emojiRef = useRef<HTMLButtonElement>(null);
  const balloonRef = useRef<HTMLButtonElement>(null);
  const { reward: fireConfetti } = useReward(confettiRef, confetti, {
    count: 38,
    spread: 62,
    colors: ['#ffffff', '#60a5fa', '#34d399', '#fbbf24'],
  });
  const { reward: fireEmoji } = useReward(emojiRef, emoji, {
    emojis: ['✨', '🎉', '⚡️', '🚀'],
    count: 18,
    spread: 58,
  });
  const { reward: fireBalloon } = useReward(balloonRef, balloon, { count: 8, spread: 50 });

  const [liked, setLiked] = useState(false);
  const [sent, setSent] = useState(0);
  const [bellCount, setBellCount] = useState(0);
  const [weather, setWeather] = useState<WeatherKind>('sun');
  const [smoothTab, setSmoothTab] = useState(SMOOTH_TABS[0]);
  const [micronCls, setMicronCls] = useState('');
  const [motionKey, setMotionKey] = useState(0);

  const activeWeather = WEATHERS.find((w) => w.id === weather)!;

  const handleInteriorCopy = () => {
    setCopiedState(true);
    navigator.clipboard?.writeText('claude mcp add --transport http interior https://www.interior.dev/api/mcp');
    toast.success('已复制 interior 免费 MCP 命令');
    setTimeout(() => setCopiedState(false), 1400);
  };

  const handleInteriorSubmit = () => {
    if (submitting) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success('提交完成（按钮宽度零跳动）');
    }, 700);
  };

  const triggerMicron = (cls: string) => {
    setMicronCls('');
    requestAnimationFrame(() => setMicronCls(cls));
  };

  return (
    <section
      id="visual-motion"
      className="relative w-full overflow-hidden bg-black pt-6 pb-24 text-[#f5f5f7] sm:pt-10 sm:pb-32"
    >
      <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-6">
        <AppleReveal className="mb-12 text-center">
          <div className="mb-2 text-[12px] font-semibold tracking-[0.1em] text-[#86868b] uppercase">
            CHAPTER 04 · PRO MOTION THEATER
          </div>
          <h2 className="apple-headline-dark m-0 text-[34px] leading-[1.08] font-bold tracking-[-0.04em] sm:text-[52px]">
            微交互，精细到半秒。
          </h2>
          <p className="mx-auto mt-3 max-w-[540px] text-[15px] leading-relaxed text-[#86868b]">
            流光边框、动态图标、撒花奖励、纯 CSS 加载与弹簧惯性——悬停与滑动皆有真实物理反馈。
          </p>
        </AppleReveal>

        {/* Asymmetric Apple Pro Dark Bento Grid with continuous scroll parallax */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* 1) interior (6 cols) */}
          <ParallaxSlot offset={16} className="lg:col-span-6">
            <BentoTile
              theme="dark"
              eyebrow="interior"
              title="为点完后的半秒而生。"
              subtitle="零跳动复制、弹簧开关与免费 MCP，AI 可直接调用。"
              repoUrl="https://github.com/ddoemonn/interior"
              docsUrl="https://interior.dev"
              installCmd="claude mcp add --transport http interior https://www.interior.dev/api/mcp"
              badge="MCP"
              className="h-full"
            >
            <div className="flex flex-col gap-3 rounded-[20px] border border-white/8 bg-[#1d1d22] p-4">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-slate-200">固定宽度无跳动复制</span>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={handleInteriorCopy}
                  className="inline-flex w-[112px] cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/12 bg-white/8 py-1.5 text-[12px] font-semibold text-white hover:bg-white/14"
                >
                  {copiedState ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-slate-300" />
                      <span>Copy MCP</span>
                    </>
                  )}
                </motion.button>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-slate-200">弹簧物理阻尼开关</span>
                <button
                  type="button"
                  onClick={() => setToggled((v) => !v)}
                  className={`flex h-7 w-12 cursor-pointer items-center rounded-full p-0.5 transition-colors ${
                    toggled ? 'justify-end bg-emerald-500' : 'justify-start bg-white/18'
                  }`}
                >
                  <motion.span
                    layout
                    transition={{ type: 'spring', stiffness: 520, damping: 32 }}
                    className="h-6 w-6 rounded-full bg-white shadow"
                  />
                </button>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.985 }}
                onClick={handleInteriorSubmit}
                className="btn-apple-dark mt-1 flex h-10 w-full cursor-pointer items-center justify-center rounded-full text-[13px] font-semibold"
              >
                {submitting ? '正在保存状态…' : '预留空间零抖动提交'}
              </motion.button>
            </div>
          </BentoTile>
          </ParallaxSlot>

          {/* 2) Magic UI + tailwindcss-motion (6 cols) */}
          <ParallaxSlot offset={-18} className="lg:col-span-6">
            <BentoTile
              theme="dark"
              eyebrow="Magic UI + tw-motion"
              title="一道克制的流光，点亮主角。"
              subtitle="在纯黑背景下，流光边框与声明式进场动效更具硬件质感。"
              repoUrl="https://github.com/magicuidesign/magicui"
              docsUrl="https://magicui.design"
              installCmd="npm i -D tailwindcss-motion"
              className="h-full"
            >
            <div className="border-beam-dark">
              <div
                key={motionKey}
                className="border-beam-dark-inner motion-preset-pop motion-duration-500 p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[14px] font-bold text-white">Border Beam · Pro Card</span>
                  <Wand2 className="h-4 w-4 text-sky-400" />
                </div>
                <p className="mt-1.5 mb-4 text-[12.5px] leading-relaxed text-[#a1a1a6]">
                  单道冷白至天蓝流光绕边游走，点击按钮可重播 `tailwindcss-motion` 弹簧进场。
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setMotionKey((k) => k + 1)}
                    className="cursor-pointer rounded-full bg-white/12 px-3.5 py-1.5 text-[12px] font-semibold text-white hover:bg-white/20"
                  >
                    重播进场动效 ↻
                  </button>
                  <a
                    href="https://github.com/romboHQ/tailwindcss-motion"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/12 px-3 py-1.5 text-[11.5px] font-semibold text-slate-300 no-underline hover:bg-white/10"
                  >
                    tailwindcss-motion ↗
                  </a>
                </div>
              </div>
            </div>
          </BentoTile>
          </ParallaxSlot>

          {/* 3) react-rewards (4 cols) */}
          <BentoTile
            theme="dark"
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
                className="flex cursor-pointer flex-col items-center gap-2 rounded-[16px] border border-white/10 bg-[#1d1d22] py-5 text-[12px] font-semibold text-white transition hover:bg-white/12"
              >
                <span className="text-[22px]">🎊</span>
                <span>撒彩带</span>
              </button>
              <button
                ref={emojiRef}
                type="button"
                onClick={() => fireEmoji()}
                className="flex cursor-pointer flex-col items-center gap-2 rounded-[16px] border border-white/10 bg-[#1d1d22] py-5 text-[12px] font-semibold text-white transition hover:bg-white/12"
              >
                <span className="text-[22px]">✨</span>
                <span>撒表情</span>
              </button>
              <button
                ref={balloonRef}
                type="button"
                onClick={() => fireBalloon()}
                className="flex cursor-pointer flex-col items-center gap-2 rounded-[16px] border border-white/10 bg-[#1d1d22] py-5 text-[12px] font-semibold text-white transition hover:bg-white/12"
              >
                <span className="text-[22px]">🎈</span>
                <span>放气球</span>
              </button>
            </div>
          </BentoTile>

          {/* 4) lucide-animated (4 cols) */}
          <BentoTile
            theme="dark"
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
                className="flex cursor-pointer flex-col items-center gap-1.5 rounded-[14px] border border-white/8 bg-[#1d1d22] py-3 text-[11px] text-slate-200"
              >
                <motion.span animate={{ scale: liked ? [1, 1.38, 1] : 1 }}>
                  <Heart className={`h-4 w-4 ${liked ? 'fill-rose-500 text-rose-500' : 'text-slate-300'}`} />
                </motion.span>
                <span>收藏</span>
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                onClick={() => setBellCount((c) => c + 1)}
                className="flex cursor-pointer flex-col items-center gap-1.5 rounded-[14px] border border-white/8 bg-[#1d1d22] py-3 text-[11px] text-slate-200"
              >
                <motion.span
                  key={bellCount}
                  animate={bellCount ? { rotate: [0, -22, 18, -12, 6, 0] } : {}}
                  transition={{ duration: 0.5 }}
                >
                  <Bell className="h-4 w-4 text-slate-300" />
                </motion.span>
                <span>摇铃</span>
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                onClick={() => setSent((c) => c + 1)}
                className="flex cursor-pointer flex-col items-center gap-1.5 rounded-[14px] border border-white/8 bg-[#1d1d22] py-3 text-[11px] text-slate-200"
              >
                <motion.span
                  key={sent}
                  animate={sent ? { x: [0, 8, -3, 0], y: [0, -8, 2, 0] } : {}}
                  transition={{ duration: 0.48 }}
                >
                  <Send className="h-4 w-4 text-slate-300" />
                </motion.span>
                <span>发送</span>
              </motion.button>
              <button
                type="button"
                className="group flex cursor-pointer flex-col items-center gap-1.5 rounded-[14px] border border-white/8 bg-[#1d1d22] py-3 text-[11px] text-slate-200"
              >
                <RefreshCw className="h-4 w-4 text-slate-300 transition-transform duration-500 group-hover:rotate-180" />
                <span>旋转</span>
              </button>
              <button
                type="button"
                className="group flex cursor-pointer flex-col items-center gap-1.5 rounded-[14px] border border-white/8 bg-[#1d1d22] py-3 text-[11px] text-slate-200"
              >
                <Sparkles className="h-4 w-4 text-sky-400 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />
                <span>星光</span>
              </button>
              <button
                type="button"
                className="group flex cursor-pointer flex-col items-center gap-1.5 rounded-[14px] border border-white/8 bg-[#1d1d22] py-3 text-[11px] text-slate-200"
              >
                <Check className="h-4 w-4 text-emerald-400 transition-transform duration-200 group-hover:scale-125" />
                <span>确认</span>
              </button>
            </div>
          </BentoTile>

          {/* 5) Meteocons (4 cols) */}
          <BentoTile
            theme="dark"
            eyebrow="Meteocons"
            title="活起来的天气图标。"
            repoUrl="https://github.com/basmilius/meteocons"
            docsUrl="https://meteocons.com"
            installCmd="npm i @bybas/weather-icons"
            className="lg:col-span-4"
          >
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between rounded-[16px] border border-white/8 bg-[#1d1d22] p-4">
                <div>
                  <div className="text-[11px] font-semibold text-[#86868b]">{activeWeather.city}</div>
                  <div className="text-[32px] leading-tight font-bold text-white">
                    <NumberFlow value={activeWeather.temp} suffix="°C" />
                  </div>
                  <div className="text-[11px] text-[#a1a1a6]">{activeWeather.label}</div>
                </div>
                <div className="flex h-16 w-16 items-center justify-center rounded-[14px] bg-black/50">
                  {weather === 'sun' && (
                    <motion.svg
                      viewBox="0 0 64 64"
                      className="h-12 w-12"
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 16, ease: 'linear' }}
                    >
                      <circle cx="32" cy="32" r="11" fill="#fbbf24" />
                      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                        <line
                          key={deg}
                          x1="32"
                          y1="8"
                          x2="32"
                          y2="14"
                          stroke="#fbbf24"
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
                          fill="#cbd5e1"
                        />
                      </motion.g>
                    </svg>
                  )}
                  {weather === 'rain' && (
                    <svg viewBox="0 0 64 64" className="h-12 w-12">
                      <path
                        d="M19 36h25a8 8 0 0 0 1-15.9A12 12 0 0 0 22 17a9 9 0 0 0-3 19Z"
                        fill="#94a3b8"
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
                        ? 'bg-white text-[#1d1d1f]'
                        : 'bg-white/8 text-slate-300 hover:bg-white/14'
                    }`}
                  >
                    {w.city}
                  </button>
                ))}
              </div>
            </div>
          </BentoTile>

          {/* 6) SpinKit (4 cols) */}
          <BentoTile
            theme="dark"
            eyebrow="SpinKit"
            title="纯 CSS 加载艺术。"
            subtitle="点选任意一款复制 HTML 类名。"
            repoUrl="https://github.com/tobiasahlin/SpinKit"
            docsUrl="http://tobiasahlin.com/spinkit/"
            installCmd="npm i spinkit"
            className="lg:col-span-4"
          >
            <div
              className="grid grid-cols-3 gap-2"
              style={{ ['--sk-color' as string]: '#f5f5f7', ['--sk-size' as string]: '20px' }}
            >
              {SPINKIT_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(item.html);
                    toast.success(`已复制 ${item.label}`);
                  }}
                  className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-[14px] border border-white/8 bg-[#1d1d22] py-3.5 transition hover:bg-white/12"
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

          {/* 7) SmoothUI + Micron (4 cols) */}
          <BentoTile
            theme="dark"
            eyebrow="SmoothUI + Micron"
            title="弹簧滑块与果冻反馈。"
            repoUrl="https://github.com/educlopez/smoothui"
            docsUrl="https://smoothui.dev"
            installCmd="npm i webkul-micron"
            className="lg:col-span-4"
          >
            <div className="flex flex-col gap-3">
              <div className="relative grid grid-cols-3 rounded-full border border-white/10 bg-[#1d1d22] p-1">
                {SMOOTH_TABS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSmoothTab(t)}
                    className={`relative z-10 cursor-pointer rounded-full py-2 text-[12px] font-semibold transition-colors ${
                      smoothTab === t ? 'text-[#1d1d1f]' : 'text-slate-300'
                    }`}
                  >
                    {smoothTab === t && (
                      <motion.span
                        layoutId="appleSmoothPill"
                        transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-white"
                      />
                    )}
                    {t}
                  </button>
                ))}
              </div>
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
                    className={`cursor-pointer rounded-[12px] border border-white/10 bg-[#1d1d22] py-2.5 text-[11.5px] font-semibold text-white hover:bg-white/14 ${
                      micronCls === cls ? cls : ''
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </BentoTile>

          {/* 8) Embla Carousel (4 cols) */}
          <BentoTile
            theme="dark"
            eyebrow="Embla Carousel"
            title="原生级惯性滑屏。"
            subtitle="按住卡片直接左右拖动。"
            repoUrl="https://github.com/davidjerleke/embla-carousel"
            docsUrl="https://www.embla-carousel.com"
            installCmd="npm i embla-carousel-react"
            className="lg:col-span-4"
          >
            <div className="overflow-hidden rounded-[16px]" ref={emblaRef}>
              <div className="flex">
                {CAROUSEL_SLIDES.map((s) => (
                  <div key={s.num} className="min-w-0 flex-[0_0_88%] pr-2.5">
                    <div className="flex h-[132px] select-none flex-col justify-between rounded-[16px] border border-white/10 bg-[#1d1d22] p-4">
                      <div className="flex items-center justify-between font-mono text-[10.5px] text-[#86868b]">
                        <span>{s.num}</span>
                        <span>{s.tag}</span>
                      </div>
                      <div>
                        <div className="text-[15px] font-bold text-white">{s.title}</div>
                        <div className="mt-0.5 text-[11.5px] text-[#a1a1a6]">{s.desc}</div>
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
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="下一张"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </BentoTile>
        </div>
      </div>
    </section>
  );
}
