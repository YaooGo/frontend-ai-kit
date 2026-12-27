import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, useMotionValueEvent } from 'motion/react';
import { Toaster, toast } from 'sonner';
import { Search, Sparkles, Command as CommandIcon, ChevronDown, Sun, Moon } from 'lucide-react';
import { useReward, confetti } from 'react-rewards';
import { PALETTES, buildCssText, buildPromptText, type ScenarioRecipe } from './data/kitData';
import { CommandPalette } from './components/CommandPalette';
import { SendMoneyDemo } from './components/SendMoneyDemo';
import { UxComfortSection } from './components/showcase/UxComfortSection';
import { VisualMotionSection } from './components/showcase/VisualMotionSection';
import { AntiBugSection } from './components/showcase/AntiBugSection';
import { ResilienceSection } from './components/showcase/ResilienceSection';
import { AiSkillsSection } from './components/showcase/AiSkillsSection';
import { RepoDirectory } from './components/RepoDirectory';
import { ConcentricLab } from './components/ConcentricLab';
import { PaletteGallery } from './components/PaletteGallery';
import { FloatingChapterDock } from './components/apple/ScrollEffects';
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
  { id: 'top', label: '概览' },
  { id: 'ux-comfort', label: '01 交互体验' },
  { id: 'anti-bug', label: '02 零 Bug 组件' },
  { id: 'palettes', label: '03 磨砂色卡' },
  { id: 'visual-motion', label: '04 动效微交互' },
  { id: 'resilience', label: '05 生产兜底' },
  { id: 'ai-skills', label: '06 AI Skills' },
  { id: 'design-systems', label: '07 规格与 AI' },
];

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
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
  const titleY = useTransform(heroSmooth, [0, 1], [0, -52]);
  const titleScale = useTransform(heroSmooth, [0, 1], [1, 0.92]);
  const titleOpacity = useTransform(heroSmooth, [0, 0.72], [1, 0.18]);

  const cardY = useTransform(heroSmooth, [0, 0.85], [20, -24]);
  const cardScale = useTransform(heroSmooth, [0, 0.55, 1], [0.95, 1.03, 0.98]);
  const cardRotateX = useTransform(heroSmooth, [0, 0.45], [9, 0]);
  const calloutX = useTransform(heroSmooth, [0, 0.5], [-16, 10]);
  const calloutOpacity = useTransform(heroSmooth, [0, 0.25, 0.8], [0.35, 1, 0.2]);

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

  const copyBtnRef = useRef<HTMLButtonElement>(null);
  const { reward: copyReward } = useReward(copyBtnRef, confetti, {
    count: 32,
    spread: 58,
    colors: ['#1d1d1f', '#52525b', '#168356', '#a1a1aa'],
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

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const next = !prev;
      toast(next ? '已切换至曜石暗黑模式' : '已切换至轻盈白银模式');
      return next;
    });
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        darkMode ? 'bg-black text-[#f5f5f7]' : 'bg-white text-[#1d1d1f]'
      }`}
    >
      <Toaster position="top-center" offset={60} closeButton />
      <CommandPalette
        open={cmdOpen}
        onOpenChange={setCmdOpen}
        onSelectPalette={(id) => setActivePaletteId(id)}
      />

      {/* Apple 48px Global Nav Bar with 1-Click Light/Dark Theme Switch */}
      <header
        className={`sticky top-0 z-40 w-full border-b backdrop-blur-2xl transition-colors duration-500 ${
          darkMode
            ? 'border-white/10 bg-black/75 text-white'
            : 'border-black/[0.06] bg-white/78 text-[#1d1d1f]'
        }`}
      >
        <div className="mx-auto flex h-12 max-w-[1160px] items-center justify-between gap-4 px-5 sm:px-6">
          <a
            href="#top"
            className="inline-flex items-center gap-2 text-[14px] font-bold tracking-[-0.02em] text-current no-underline"
          >
            <span
              className={`inline-flex h-5 w-5 items-center justify-center rounded-[6px] text-[10px] font-bold transition-colors duration-500 ${
                darkMode ? 'bg-white text-[#1d1d1f]' : 'bg-[#1d1d1f] text-white'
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
                      ? darkMode
                        ? 'font-semibold text-white'
                        : 'font-semibold text-[#1d1d1f]'
                      : darkMode
                        ? 'text-white/50 hover:text-white'
                        : 'text-[#1d1d1f]/55 hover:text-[#1d1d1f]'
                  }`}
                >
                  {ch.label.replace(/^0\d\s/, '')}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleDarkMode}
              title={darkMode ? '切换为轻盈浅色模式' : '切换为曜石暗黑模式'}
              aria-label="切换浅色或暗黑模式"
              className={`inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full px-2.5 text-[11.5px] font-semibold transition ${
                darkMode
                  ? 'bg-white/12 text-white hover:bg-white/20'
                  : 'bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed]'
              }`}
            >
              {darkMode ? <Sun className="h-3.5 w-3.5 text-amber-300" /> : <Moon className="h-3.5 w-3.5 text-[#4b5568]" />}
              <span className="hidden sm:inline">{darkMode ? '浅色' : '暗黑'}</span>
            </button>

            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className={`inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full px-2.5 text-[11.5px] font-semibold transition ${
                darkMode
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
                darkMode
                  ? 'bg-white text-[#1d1d1f] hover:bg-slate-200'
                  : 'bg-[#1d1d1f] text-white hover:bg-[#323236]'
              }`}
            >
              GitHub
            </a>
          </div>
        </div>
        {/* Subtle graphite / white scroll progress hairline */}
        <motion.div
          style={{ scaleX }}
          className={`h-[1.5px] origin-left transition-colors duration-500 ${
            darkMode ? 'bg-white' : 'bg-[#1d1d1f]'
          }`}
        />
      </header>

      {/* MONUMENTAL APPLE KEYNOTE HERO */}
      <section
        id="top"
        ref={heroRef}
        className="relative overflow-hidden pt-16 pb-24 transition-colors duration-500 sm:pt-24 sm:pb-32"
        style={{
          perspective: '1200px',
          background: darkMode
            ? 'linear-gradient(180deg, #000000 0%, #000000 65%, #08080a 100%)'
            : 'linear-gradient(180deg, #ffffff 0%, #ffffff 65%, #f5f5f7 100%)',
        }}
      >
        {/* Ultra-subtle neutral studio light halo */}
        <div
          className="pointer-events-none absolute top-0 left-1/2 h-[320px] w-[720px] -translate-x-1/2 rounded-full blur-[120px]"
          style={{
            background: darkMode
              ? 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 72%)'
              : 'radial-gradient(circle, rgba(15,23,42,0.04) 0%, transparent 72%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1160px] px-5 text-center sm:px-6">
          <motion.div style={{ y: titleY, scale: titleScale, opacity: titleOpacity }}>
            <div
              className={`mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[12px] font-semibold ${
                darkMode
                  ? 'border-white/10 bg-white/6 text-slate-300'
                  : 'border-black/6 bg-[#f5f5f7] text-[#6e6e73]'
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#168356]" />
              <span>30 个实景开源组件 · 9 个 AI 设计 Skills · 6 大厂规范 · 14 套磨砂色卡</span>
            </div>

            <h1
              className={`mx-auto m-0 max-w-[840px] text-[42px] leading-[1.04] font-bold tracking-[-0.045em] sm:text-[74px] ${
                darkMode ? 'apple-headline-dark' : 'apple-headline-light'
              }`}
            >
              克制、精密。
              <br />
              给 AI 的前端审美标准。
            </h1>

            <p
              className={`mx-auto mt-5 mb-8 max-w-[560px] text-[16px] leading-relaxed sm:text-[18px] ${
                darkMode ? 'text-[#86868b]' : 'text-[#6e6e73]'
              }`}
            >
              全站统一轻盈白银秩序（顶栏支持一键切换曜石暗黑），每个模块都是真实运行的开源组件，看中直接复制给 AI 落地。
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                ref={copyBtnRef}
                type="button"
                onClick={handleCopyPrompt}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold transition ${
                  darkMode ? 'btn-apple-dark' : 'btn-apple-primary'
                }`}
              >
                <Sparkles className="h-4 w-4" /> 一键复制 AI 规范
              </button>
              <button
                type="button"
                onClick={() => setCmdOpen(true)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-6 py-3 text-[14px] font-semibold transition ${
                  darkMode
                    ? 'border-white/15 bg-white/8 text-white hover:bg-white/14'
                    : 'border-black/12 bg-white text-[#1d1d1f] hover:bg-[#f5f5f7]'
                }`}
              >
                <Search className="h-4 w-4 opacity-70" /> 按 ⌘K 搜索全部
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
                background: darkMode
                  ? 'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.09), transparent 70%)'
                  : 'radial-gradient(circle at 50% 45%, rgba(15,23,42,0.09), rgba(245,245,247,0) 70%)',
              }}
            />

            <motion.div
              style={{ x: calloutX, opacity: calloutOpacity }}
              className="pointer-events-none absolute top-5 -right-28 hidden font-mono text-[11px] font-semibold text-[#86868b] lg:flex lg:items-center lg:gap-2"
            >
              <span className={`h-px w-8 ${darkMode ? 'bg-white/25' : 'bg-black/18'}`} />
              <span>R 32</span>
            </motion.div>
            <motion.div
              style={{ x: calloutX, opacity: calloutOpacity }}
              className="pointer-events-none absolute top-[88px] -right-28 hidden font-mono text-[11px] font-semibold text-[#86868b] lg:flex lg:items-center lg:gap-2"
            >
              <span className={`h-px w-8 ${darkMode ? 'bg-white/25' : 'bg-black/18'}`} />
              <span>r 24</span>
            </motion.div>
            <motion.div
              style={{ x: calloutX, opacity: calloutOpacity }}
              className="pointer-events-none absolute bottom-7 -right-28 hidden font-mono text-[11px] font-semibold text-[#86868b] lg:flex lg:items-center lg:gap-2"
            >
              <span className={`h-px w-8 ${darkMode ? 'bg-white/25' : 'bg-black/18'}`} />
              <span>r 12</span>
            </motion.div>

            <div className="relative z-10">
              <SendMoneyDemo />
            </div>
          </motion.div>
        </div>
      </section>

      {/* CHAPTER 01: Interaction Craft */}
      <UxComfortSection onOpenGlobalCmdk={() => setCmdOpen(true)} darkMode={darkMode} />

      {/* CHAPTER 02: Zero-Bug Engineering Foundation */}
      <AntiBugSection
        stackOrder={stackOrder}
        onStackOrderChange={(next) => {
          setStackOrder(next);
          setActiveRecipeId(null);
        }}
        darkMode={darkMode}
      />

      {/* Compact Collapsible 19-Repo Index */}
      <div className={`w-full pb-8 transition-colors duration-500 ${darkMode ? 'bg-[#08080a]' : 'bg-[#f5f5f7]'}`}>
        <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
          <button
            type="button"
            onClick={() => setShowFullIndex((v) => !v)}
            className={`flex w-full cursor-pointer items-center justify-between rounded-[24px] px-6 py-4 text-left transition ${
              darkMode
                ? 'pro-tile text-white hover:border-white/20'
                : 'card-fintech text-[#1d1d1f] hover:border-black/15'
            }`}
          >
            <div>
              <div className="text-[14.5px] font-bold">
                {showFullIndex ? '收起' : '展开'} 30 个开源库全量索引表（含 Stars 排序与分类筛选）
              </div>
              <div className="text-[12px] text-[#86868b]">
                快速对比全部 GitHub 仓库、Stars 与一键安装命令
              </div>
            </div>
            <ChevronDown
              className={`h-4 w-4 text-[#86868b] transition-transform ${showFullIndex ? 'rotate-180' : ''}`}
            />
          </button>

          {showFullIndex && (
            <div className="mt-6">
              <RepoDirectory />
            </div>
          )}
        </div>
      </div>

      {/* CHAPTER 03: Apple Frosted Glass Color Specimens + 4 Scenario Recipes */}
      <PaletteGallery
        activePaletteId={activePaletteId}
        onSelectPalette={setActivePaletteId}
        activeRecipeId={activeRecipeId}
        onApplyRecipe={handleApplyRecipe}
        darkMode={darkMode}
      />

      {/* CHAPTER 04: Motion & Micro-Interactions (seamless cohesive theme!) */}
      <VisualMotionSection darkMode={darkMode} />

      {/* CHAPTER 05: Production Resilience & Polish (10 gap-filling libraries) */}
      <ResilienceSection darkMode={darkMode} activePalette={activePalette} />

      {/* CHAPTER 06: AI Agent UI (affectUI) & 9 Frontend Design Skills */}
      <AiSkillsSection darkMode={darkMode} />

      {/* CHAPTER 07: Precision Specs, 6 Design Systems & AI Workbench */}
      <ConcentricLab
        activePalette={activePalette}
        promptText={promptText}
        cssText={cssText}
        darkMode={darkMode}
      />

      {/* Clean Footer */}
      <footer
        className={`w-full border-t pt-10 pb-24 text-center text-[12px] transition-colors duration-500 ${
          darkMode
            ? 'border-white/10 bg-black text-[#86868b]'
            : 'border-black/6 bg-white text-[#6e6e73]'
        }`}
      >
        <div className="mx-auto max-w-[1160px] px-5">
          开源仓库：
          <a
            href="https://github.com/YaooGo/frontend-ai-kit"
            target="_blank"
            rel="noopener noreferrer"
            className={`font-semibold no-underline hover:underline ${
              darkMode ? 'text-slate-200' : 'text-[#1d1d1f]'
            }`}
          >
            github.com/YaooGo/frontend-ai-kit
          </a>{' '}
          · MIT License · Quiet Graphite &amp; Silver
        </div>
      </footer>

      <FloatingChapterDock
        activeChapterLabel={currentChapter.label}
        scrollPercent={scrollPercent}
        isDarkZone={darkMode}
        onOpenCmdk={() => setCmdOpen(true)}
      />

      <FloatingMascot isDarkZone={darkMode} />
    </div>
  );
}
