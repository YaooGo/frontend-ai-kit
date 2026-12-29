import { useCallback, useRef, useState } from 'react';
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
  Wand2,
  Loader2,
  PanelLeftOpen,
  PanelLeftClose,
} from 'lucide-react';
import { AppleReveal, BentoTile } from '../apple/AppleReveal';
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

interface VisualMotionSectionProps {
  darkMode: boolean;
}

export function VisualMotionSection({ darkMode }: VisualMotionSectionProps) {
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
    colors: ['#1d1d1f', '#52525b', '#168356', '#a1a1aa'],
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
  const [panelWide, setPanelWide] = useState(false);
  const [animateSwitch, setAnimateSwitch] = useState(true);
  const [animateBtnState, setAnimateBtnState] = useState<'idle' | 'loading' | 'done'>('idle');
  const [splitKey, setSplitKey] = useState(0);

  const handleAnimateBtn = () => {
    if (animateBtnState === 'loading') return;
    setAnimateBtnState('loading');
    window.setTimeout(() => {
      setAnimateBtnState('done');
      toast.success('Animate UI 状态流转完成');
      window.setTimeout(() => setAnimateBtnState('idle'), 1500);
    }, 650);
  };

  const activeWeather = WEATHERS.find((w) => w.id === weather)!;
  const tileTheme = darkMode ? 'dark' : 'light';
  const wellCls = darkMode
    ? 'border border-white/8 bg-[#1d1d22]'
    : 'border border-black/5 bg-[#f5f5f7]';
  const itemBtnCls = darkMode
    ? 'border border-white/8 bg-[#1d1d22] text-slate-100 hover:bg-white/12'
    : 'border border-black/6 bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#ececf0]';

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
      className="relative w-full overflow-hidden py-24 transition-colors duration-500 sm:py-28"
      style={{
        background: darkMode
          ? 'linear-gradient(180deg, #08080a 0%, #000000 14%, #000000 86%, #08080a 100%)'
          : 'linear-gradient(180deg, #f5f5f7 0%, #ffffff 12%, #ffffff 88%, #f5f5f7 100%)',
      }}
    >
      <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-6">
        <AppleReveal className="mb-12 max-w-[700px]">
          <div className="mb-2 text-[12px] font-semibold tracking-[0.08em] text-[#86868b] uppercase">
            CHAPTER 04 · MOTION &amp; MICRO-INTERACTIONS
          </div>
          <h2
            className={`m-0 text-[34px] leading-[1.08] font-bold tracking-[-0.038em] sm:text-[52px] ${
              darkMode ? 'apple-headline-dark' : 'apple-headline-light'
            }`}
          >
            微交互，精细到半秒。
          </h2>
          <p className={`mt-3 text-[15px] leading-relaxed ${darkMode ? 'text-[#86868b]' : 'text-[#6e6e73]'}`}>
            无需整屏变黑，同样可以优雅展示流光边框、动态图标、撒花奖励、纯 CSS 加载与弹簧惯性。
          </p>
        </AppleReveal>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* 1) interior (6 cols) */}
          <ParallaxSlot offset={16} className="lg:col-span-6">
            <BentoTile
              theme={tileTheme}
              eyebrow="interior"
              title="为点完后的半秒而生。"
              subtitle="零跳动复制、弹簧开关与免费 MCP，AI 可直接调用。"
              repoUrl="https://github.com/ddoemonn/interior"
              docsUrl="https://interior.dev"
              installCmd="claude mcp add --transport http interior https://www.interior.dev/api/mcp"
              badge="MCP"
              className="h-full"
            >
              <div className={`flex flex-col gap-3 rounded-[20px] p-4 ${wellCls}`}>
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-medium">固定宽度无跳动复制</span>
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
                  <span className="text-[13px] font-medium">弹簧物理阻尼开关</span>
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

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.985 }}
                  onClick={handleInteriorSubmit}
                  className={`mt-1 flex h-10 w-full cursor-pointer items-center justify-center rounded-full text-[13px] font-semibold ${
                    darkMode ? 'btn-apple-dark' : 'btn-apple-primary'
                  }`}
                >
                  {submitting ? '正在保存状态…' : '预留空间零抖动提交'}
                </motion.button>
              </div>
            </BentoTile>
          </ParallaxSlot>

          {/* 2) Magic UI + tailwindcss-motion (6 cols — surgical matte charcoal inner card for luminous beam!) */}
          <ParallaxSlot offset={-18} className="lg:col-span-6">
            <BentoTile
              theme={tileTheme}
              eyebrow="Magic UI + tw-motion"
              title="局部暗调流光，高级不刺眼。"
              subtitle="浅色页面里只让流光主角卡用深炭黑托底，视觉聚焦又克制。"
              repoUrl="https://github.com/magicuidesign/magicui"
              docsUrl="https://magicui.design"
              installCmd="npm i -D tailwindcss-motion"
              className="h-full"
            >
              <div className="border-beam-dark">
                <div
                  key={motionKey}
                  className="border-beam-dark-inner motion-preset-pop motion-duration-500 p-5 text-white"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[14px] font-bold text-white">Border Beam · Spotlight</span>
                    <Wand2 className="h-4 w-4 text-sky-400" />
                  </div>
                  <p className="mt-1.5 mb-4 text-[12.5px] leading-relaxed text-[#a1a1a6]">
                    单道冷白至天蓝流光绕边游走，点击按钮可重播 `tailwindcss-motion` 弹簧进场。
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setMotionKey((k) => k + 1)}
                      className="cursor-pointer rounded-full bg-white/14 px-3.5 py-1.5 text-[12px] font-semibold text-white hover:bg-white/22"
                    >
                      重播进场动效 ↻
                    </button>
                    <a
                      href="https://github.com/romboHQ/tailwindcss-motion"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-white/15 px-3 py-1.5 text-[11.5px] font-semibold text-slate-200 no-underline hover:bg-white/10"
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

          {/* 4) lucide-animated (4 cols) */}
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

          {/* 5) Meteocons (4 cols) */}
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

          {/* 6) SpinKit (4 cols) */}
          <BentoTile
            theme={tileTheme}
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
                  className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-[14px] py-3.5 transition ${itemBtnCls}`}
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
            theme={tileTheme}
            eyebrow="SmoothUI + Micron"
            title="弹簧滑块与果冻反馈。"
            repoUrl="https://github.com/educlopez/smoothui"
            docsUrl="https://smoothui.dev"
            installCmd="npm i webkul-micron"
            className="lg:col-span-4"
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
                        ? darkMode
                          ? 'text-[#1d1d1f]'
                          : 'text-[#1d1d1f]'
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
                    className={`cursor-pointer rounded-[12px] py-2.5 text-[11.5px] font-semibold ${itemBtnCls} ${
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
            theme={tileTheme}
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

          {/* 9) Motion — Layout Smooth Reflow (4 cols) */}
          <BentoTile
            theme={tileTheme}
            eyebrow="Motion · 37.6k"
            title="面板改宽，邻居平滑让位。"
            subtitle="一行 layout 属性，告别生硬跳变。"
            repoUrl="https://github.com/motiondivision/motion"
            docsUrl="https://motion.dev"
            installCmd="npm i motion"
            badge="本站引擎"
            className="lg:col-span-4"
          >
            <div className="flex flex-col gap-2.5">
              <div className={`flex h-[112px] items-stretch gap-2 rounded-[16px] p-2.5 ${wellCls}`}>
                <motion.div
                  layout
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className={`flex flex-col justify-between overflow-hidden rounded-[12px] p-3 ${
                    panelWide ? 'w-[66%]' : 'w-[38%]'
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
                  className={`flex flex-1 flex-col justify-between rounded-[12px] p-3 ${
                    darkMode ? 'border border-white/10 bg-black/40' : 'border border-black/6 bg-white'
                  }`}
                >
                  <span className="font-mono text-[10px] text-[#86868b]">SIBLING</span>
                  <span className="truncate text-[11.5px] font-semibold">自动平滑让位</span>
                </motion.div>
              </div>
              <button
                type="button"
                onClick={() => setPanelWide((v) => !v)}
                className={`inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full py-2 text-[12px] font-semibold transition ${
                  darkMode
                    ? 'bg-white/10 text-white hover:bg-white/18'
                    : 'bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed]'
                }`}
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
          </BentoTile>

          {/* 10) Animate UI — Spring Switch & Tri-State Button (4 cols) */}
          <BentoTile
            theme={tileTheme}
            eyebrow="Animate UI · 5.6k"
            title="开关回弹与居中状态按钮。"
            subtitle="无缝升级 shadcn/ui 原语，克制耐看。"
            repoUrl="https://github.com/imskyleen/animate-ui"
            docsUrl="https://animate-ui.com"
            installCmd="npx @animate-ui/cli@latest animate all"
            className="lg:col-span-4"
          >
            <div className={`flex flex-col gap-3 rounded-[16px] p-3.5 ${wellCls}`}>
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
          </BentoTile>

          {/* 11) React Bits — Restrained Split Text & Subtle Grid Backdrop (4 cols) */}
          <BentoTile
            theme={tileTheme}
            eyebrow="React Bits · 55.3k"
            title="克制逐字入场，不抢戏。"
            subtitle="220+ 动效组件，建议只取文字与极低速底图。"
            repoUrl="https://github.com/DavidHDev/react-bits"
            docsUrl="https://reactbits.dev"
            installCmd="npx shadcn@latest add @react-bits/SplitText-TS-TW"
            badge="MCP"
            className="lg:col-span-4"
          >
            <div className="flex flex-col gap-2.5">
              <div
                className={`relative flex h-[112px] flex-col items-center justify-center overflow-hidden rounded-[16px] p-4 ${wellCls}`}
                style={{
                  backgroundImage: darkMode
                    ? 'radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)'
                    : 'radial-gradient(rgba(15,23,42,0.1) 1px, transparent 1px)',
                  backgroundSize: '14px 14px',
                }}
              >
                <div
                  key={splitKey}
                  className="flex flex-wrap justify-center text-[20px] font-bold tracking-[-0.03em]"
                >
                  {'克制，才更高级。'.split('').map((ch, idx) => (
                    <motion.span
                      key={`${splitKey}-${idx}`}
                      initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      transition={{
                        duration: 0.42,
                        delay: idx * 0.045,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {ch}
                    </motion.span>
                  ))}
                </div>
                <span className="mt-1.5 font-mono text-[10px] text-[#86868b]">
                  SplitText · 0.045s stagger
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSplitKey((k) => k + 1)}
                className={`inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full py-2 text-[12px] font-semibold transition ${
                  darkMode
                    ? 'bg-white/10 text-white hover:bg-white/18'
                    : 'bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed]'
                }`}
              >
                重播逐字入场 ↻
              </button>
            </div>
          </BentoTile>
        </div>
      </div>
    </section>
  );
}
