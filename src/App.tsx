import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, useMotionValueEvent } from 'motion/react';
import { Toaster, toast } from 'sonner';
import { Search, Sparkles, Command as CommandIcon, ChevronDown } from 'lucide-react';
import { useReward, confetti } from 'react-rewards';
import { PALETTES, buildCssText, buildPromptText, type ScenarioRecipe } from './data/kitData';
import { CommandPalette } from './components/CommandPalette';
import { SendMoneyDemo } from './components/SendMoneyDemo';
import { UxComfortSection } from './components/showcase/UxComfortSection';
import { VisualMotionSection } from './components/showcase/VisualMotionSection';
import { AntiBugSection } from './components/showcase/AntiBugSection';
import { RepoDirectory } from './components/RepoDirectory';
import { ConcentricLab } from './components/ConcentricLab';
import { PaletteGallery } from './components/PaletteGallery';
import { TwilightBridge, FloatingChapterDock } from './components/apple/ScrollEffects';
import { FloatingMascot } from './components/apple/FloatingMascot';

const DEFAULT_STACK = [
  'cmdk（⌘K 全局命令面板）',
  'Sonner（消息通知 Toast）',
  'TanStack Table（复杂数据表格）',
  'NumberFlow（数字过渡动画）',
  'dnd kit（拖拽与看板排序）',
  'Floating UI（智能浮层定位）',
  'interior MCP（点后半秒微交互）',
];

const CHAPTERS = [
  { id: 'top', label: '概览', dark: false },
  { id: 'ux-comfort', label: '01 交互体验', dark: false },
  { id: 'anti-bug', label: '02 零 Bug 组件', dark: false },
  { id: 'palettes', label: '03 磨砂色卡', dark: false },
  { id: 'visual-motion', label: '04 Pro 动效剧场', dark: true },
  { id: 'design-systems', label: '05 规格与 AI', dark: true },
];

export default function App() {
  const [cmdOpen, setCmdOpen] = useState(false);
  const [activePaletteId, setActivePaletteId] = useState(PALETTES[0].id);
  const [activeRecipeId, setActiveRecipeId] = useState<string | null>(null);
  const [stackOrder, setStackOrder] = useState<string[]>(DEFAULT_STACK);
  const [showFullIndex, setShowFullIndex] = useState(false);
  const [activeChapterId, setActiveChapterId] = useState('top');
  const [scrollPercent, setScrollPercent] = useState(0);

  // Global scroll progress
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 280, damping: 32, restDelta: 0.001 });
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setScrollPercent(Math.round(latest * 100));
  });

  // Hero scroll-linked 3D choreography
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroSmooth = useSpring(heroScroll, { stiffness: 180, damping: 28 });
  const titleY = useTransform(heroSmooth, [0, 1], [0, -56]);
  const titleScale = useTransform(heroSmooth, [0, 1], [1, 0.91]);
  const titleOpacity = useTransform(heroSmooth, [0, 0.72], [1, 0.15]);

  const cardY = useTransform(heroSmooth, [0, 0.85], [22, -26]);
  const cardScale = useTransform(heroSmooth, [0, 0.55, 1], [0.95, 1.03, 0.98]);
  const cardRotateX = useTransform(heroSmooth, [0, 0.45], [9, 0]);
  const calloutX = useTransform(heroSmooth, [0, 0.5], [-16, 10]);
  const calloutOpacity = useTransform(heroSmooth, [0, 0.25, 0.8], [0.35, 1, 0.2]);

  // Track active chapter & auto-morph Nav / Dock between light & dark
  useEffect(() => {
    const ids = CHAPTERS.map((c) => c.id);
    const onScroll = () => {
      const marker = window.innerHeight * 0.35;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= marker) current = id;
        }
      }
      setActiveChapterId(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const currentChapter = CHAPTERS.find((c) => c.id === activeChapterId) || CHAPTERS[0];
  const isDarkZone = currentChapter.dark;

  const copyBtnRef = useRef<HTMLButtonElement>(null);
  const { reward: copyReward } = useReward(copyBtnRef, confetti, {
    count: 32,
    spread: 58,
    colors: ['#1d1d1f', '#0071e3', '#168356', '#86868b'],
  });

  const activePalette = useMemo(
    () => PALETTES.find((p) => p.id === activePaletteId) || PALETTES[0],
    [activePaletteId]
  );

  const promptText = useMemo(
    () => buildPromptText(activePalette, stackOrder),
    [activePalette, stackOrder]
  );
  const cssText = useMemo(() => buildCssText(activePalette), [activePalette]);

  const handleApplyRecipe = (recipe: ScenarioRecipe) => {
    setActiveRecipeId(recipe.id);
    setStackOrder(recipe.stackLabels);
    setActivePaletteId(recipe.recommendedPalette);
    toast.success(`已套用「${recipe.name}」组合`, {
      description: `${recipe.libs.join(' + ')} · 已同步至 AI 工作台`,
    });
  };

  const handleCopyPrompt = () => {
    navigator.clipboard?.writeText(promptText);
    copyReward();
    toast.success('已复制完整 AI 开发指令', {
      description: `主题：${activePalette.name}`,
    });
  };

  return (
    <div className="min-h-screen bg-white text-[#1d1d1f]">
      <Toaster position="top-center" offset={60} closeButton />
      <CommandPalette
        open={cmdOpen}
        onOpenChange={setCmdOpen}
        onSelectPalette={(id) => setActivePaletteId(id)}
      />

      {/* Apple 48px Global Nav Bar — auto-morphs smoothly between Frosted White & Frosted Obsidian */}
      <header
        className={`sticky top-0 z-40 w-full border-b backdrop-blur-2xl transition-colors duration-500 ${
          isDarkZone
            ? 'border-white/10 bg-black/75 text-white'
            : 'border-black/[0.06] bg-white/75 text-[#1d1d1f]'
        }`}
      >
        <div className="mx-auto flex h-12 max-w-[1160px] items-center justify-between gap-4 px-5 sm:px-6">
          <a
            href="#top"
            className="inline-flex items-center gap-2 text-[14px] font-bold tracking-[-0.02em] text-current no-underline"
          >
            <span
              className={`inline-flex h-5 w-5 items-center justify-center rounded-[6px] text-[10px] font-bold transition-colors duration-500 ${
                isDarkZone ? 'bg-white text-[#1d1d1f]' : 'bg-[#1d1d1f] text-white'
              }`}
            >
              F
            </span>
            <span>Frontend AI Kit</span>
          </a>

          <nav className="hidden items-center gap-6 text-[12px] font-medium md:flex">
            {CHAPTERS.slice(1).map((ch) => {
              const isAct = activeChapterId === ch.id;
              return (
                <a
                  key={ch.id}
                  href={`#${ch.id}`}
                  className={`no-underline transition ${
                    isAct
                      ? isDarkZone
                        ? 'font-semibold text-white'
                        : 'font-semibold text-[#1d1d1f]'
                      : isDarkZone
                        ? 'text-white/55 hover:text-white'
                        : 'text-[#1d1d1f]/60 hover:text-[#1d1d1f]'
                  }`}
                >
                  {ch.label.replace(/^0\d\s/, '')}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-semibold transition ${
                isDarkZone
                  ? 'bg-white/12 text-white hover:bg-white/20'
                  : 'bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed]'
              }`}
            >
              <Search className="h-3 w-3 opacity-70" />
              <kbd className="inline-flex items-center gap-0.5 font-mono text-[10px] opacity-75">
                <CommandIcon className="h-2.5 w-2.5" />K
              </kbd>
            </button>

            <a
              href="https://github.com/YaooGo/frontend-ai-kit"
              target="_blank"
              rel="noopener noreferrer"
              className={`rounded-full px-3.5 py-1 text-[11.5px] font-semibold no-underline transition ${
                isDarkZone
                  ? 'bg-white text-[#1d1d1f] hover:bg-slate-200'
                  : 'bg-[#1d1d1f] text-white hover:bg-[#323236]'
              }`}
            >
              GitHub
            </a>
          </div>
        </div>
        {/* Precision scroll progress hairline */}
        <motion.div
          style={{ scaleX }}
          className={`h-[1.5px] origin-left transition-colors duration-500 ${
            isDarkZone ? 'bg-white' : 'bg-[#1d1d1f]'
          }`}
        />
      </header>

      {/* =================================================================
          ACT I · DAYLIGHT STUDIO (Seamless White -> Silver -> White -> Silver)
          ================================================================= */}
      <section
        id="top"
        ref={heroRef}
        className="relative overflow-hidden bg-gradient-to-b from-white via-white to-[#f5f5f7] pt-16 pb-24 sm:pt-24 sm:pb-32"
        style={{ perspective: '1200px' }}
      >
        <div className="mx-auto max-w-[1160px] px-5 text-center sm:px-6">
          <motion.div style={{ y: titleY, scale: titleScale, opacity: titleOpacity }}>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-black/6 bg-[#f5f5f7] px-3.5 py-1 text-[12px] font-semibold text-[#6e6e73]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#168356]" />
              <span>19 个开源组件实景运行 · 滑动感受实时交互</span>
            </div>

            <h1 className="apple-headline-light mx-auto m-0 max-w-[840px] text-[42px] leading-[1.04] font-bold tracking-[-0.045em] sm:text-[74px]">
              克制、精密。
              <br />
              给 AI 的前端审美标准。
            </h1>

            <p className="mx-auto mt-5 mb-8 max-w-[560px] text-[16px] leading-relaxed text-[#6e6e73] sm:text-[18px]">
              首页每个模块都是真实可玩的开源组件，向下滑动依次体验明亮工程区与暗场 Pro 动效剧场。
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                ref={copyBtnRef}
                type="button"
                onClick={handleCopyPrompt}
                className="btn-apple-light inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold"
              >
                <Sparkles className="h-4 w-4" /> 一键复制 AI 规范
              </button>
              <button
                type="button"
                onClick={() => setCmdOpen(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-black/12 bg-white px-6 py-3 text-[14px] font-semibold text-[#1d1d1f] transition hover:bg-[#f5f5f7]"
              >
                <Search className="h-4 w-4 text-[#6e6e73]" /> 按 ⌘K 搜索全部
              </button>
            </div>
          </motion.div>

          {/* Scroll-driven 3D tilting & rising SendMoney artifact */}
          <motion.div
            style={{ y: cardY, scale: cardScale, rotateX: cardRotateX, transformStyle: 'preserve-3d' }}
            className="relative mx-auto mt-14 max-w-[440px] text-left"
          >
            <div
              className="pointer-events-none absolute -inset-12 rounded-[48px] opacity-75 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(15,23,42,0.09), rgba(245,245,247,0) 70%)',
              }}
            />

            {/* Scroll-gliding drafting callout annotations */}
            <motion.div
              style={{ x: calloutX, opacity: calloutOpacity }}
              className="pointer-events-none absolute top-5 -right-28 hidden font-mono text-[11px] font-semibold text-[#86868b] lg:flex lg:items-center lg:gap-2"
            >
              <span className="h-px w-8 bg-black/18" />
              <span>R 32</span>
            </motion.div>
            <motion.div
              style={{ x: calloutX, opacity: calloutOpacity }}
              className="pointer-events-none absolute top-[88px] -right-28 hidden font-mono text-[11px] font-semibold text-[#86868b] lg:flex lg:items-center lg:gap-2"
            >
              <span className="h-px w-8 bg-black/18" />
              <span>r 24</span>
            </motion.div>
            <motion.div
              style={{ x: calloutX, opacity: calloutOpacity }}
              className="pointer-events-none absolute bottom-7 -right-28 hidden font-mono text-[11px] font-semibold text-[#86868b] lg:flex lg:items-center lg:gap-2"
            >
              <span className="h-px w-8 bg-black/18" />
              <span>r 12</span>
            </motion.div>

            <div className="relative z-10">
              <SendMoneyDemo />
            </div>
          </motion.div>
        </div>
      </section>

      {/* CHAPTER 01 (#F5F5F7 Silver): Asymmetric Apple Bento — Interaction Craft */}
      <UxComfortSection onOpenGlobalCmdk={() => setCmdOpen(true)} />

      {/* CHAPTER 02 (Smooth #F5F5F7 -> #FFFFFF -> #F5F5F7): Zero-Bug Engineering Foundation */}
      <AntiBugSection
        stackOrder={stackOrder}
        onStackOrderChange={(next) => {
          setStackOrder(next);
          setActiveRecipeId(null);
        }}
      />

      {/* Compact Collapsible 19-Repo Index inside seamless #F5F5F7 */}
      <div className="w-full bg-[#f5f5f7] pb-8">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
          <button
            type="button"
            onClick={() => setShowFullIndex((v) => !v)}
            className="card-fintech flex w-full cursor-pointer items-center justify-between rounded-[24px] px-6 py-4 text-left transition hover:border-black/15"
          >
            <div>
              <div className="text-[14.5px] font-bold text-[#1d1d1f]">
                {showFullIndex ? '收起' : '展开'} 19 个开源库全量索引表（含 Stars 排序与分类筛选）
              </div>
              <div className="text-[12px] text-[#6e6e73]">
                快速对比全部 GitHub 仓库、Stars 与一键安装命令
              </div>
            </div>
            <ChevronDown
              className={`h-4 w-4 text-[#6e6e73] transition-transform ${showFullIndex ? 'rotate-180' : ''}`}
            />
          </button>

          {showFullIndex && (
            <div className="mt-6">
              <RepoDirectory />
            </div>
          )}
        </div>
      </div>

      {/* CHAPTER 03 (#F5F5F7 Silver): Apple Frosted Glass Color Specimens + 4 Scenario Recipes */}
      <PaletteGallery
        activePaletteId={activePaletteId}
        onSelectPalette={setActivePaletteId}
        activeRecipeId={activeRecipeId}
        onApplyRecipe={handleApplyRecipe}
      />

      {/* =================================================================
          SMOOTH SCROLL-DRIVEN TWILIGHT BRIDGE (#F5F5F7 -> #000000)
          ================================================================= */}
      <TwilightBridge />

      {/* =================================================================
          ACT II · OBSIDIAN PRO THEATER (Continuous Pure Black #000000)
          ================================================================= */}
      <VisualMotionSection />

      <ConcentricLab
        activePalette={activePalette}
        promptText={promptText}
        cssText={cssText}
      />

      {/* Minimal Obsidian Footer */}
      <footer className="w-full border-t border-white/10 bg-black pt-10 pb-24 text-center text-[12px] text-[#86868b]">
        <div className="mx-auto max-w-[1160px] px-5">
          开源仓库：
          <a
            href="https://github.com/YaooGo/frontend-ai-kit"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-slate-300 no-underline hover:text-white"
          >
            github.com/YaooGo/frontend-ai-kit
          </a>{' '}
          · MIT License · Crafted with Apple-grade scroll rhythm
        </div>
      </footer>

      {/* Floating Dynamic-Island Chapter & Scroll Progress Dock */}
      <FloatingChapterDock
        activeChapterLabel={currentChapter.label}
        scrollPercent={scrollPercent}
        isDarkZone={isDarkZone}
        onOpenCmdk={() => setCmdOpen(true)}
      />

      {/* Floating Cartoon Companion — hover to inspect all curated platforms & repos */}
      <FloatingMascot isDarkZone={isDarkZone} />
    </div>
  );
}
