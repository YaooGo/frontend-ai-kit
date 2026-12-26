import { useMemo, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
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

const DEFAULT_STACK = [
  'cmdk（⌘K 全局命令面板）',
  'Sonner（消息通知 Toast）',
  'TanStack Table（复杂数据表格）',
  'NumberFlow（数字过渡动画）',
  'dnd kit（拖拽与看板排序）',
  'Floating UI（智能浮层定位）',
  'interior MCP（点后半秒微交互）',
];

export default function App() {
  const [cmdOpen, setCmdOpen] = useState(false);
  const [activePaletteId, setActivePaletteId] = useState(PALETTES[0].id);
  const [activeRecipeId, setActiveRecipeId] = useState<string | null>(null);
  const [stackOrder, setStackOrder] = useState<string[]>(DEFAULT_STACK);
  const [showFullIndex, setShowFullIndex] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 280, damping: 32, restDelta: 0.001 });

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
      <Toaster position="bottom-right" closeButton />
      <CommandPalette
        open={cmdOpen}
        onOpenChange={setCmdOpen}
        onSelectPalette={(id) => setActivePaletteId(id)}
      />

      {/* Apple-grade full-bleed 48px translucent global navigation bar */}
      <header className="sticky top-0 z-40 w-full border-b border-black/[0.06] bg-white/75 backdrop-blur-2xl">
        <div className="mx-auto flex h-12 max-w-[1160px] items-center justify-between gap-4 px-5 sm:px-6">
          <a
            href="#top"
            className="inline-flex items-center gap-2 text-[14px] font-bold tracking-[-0.02em] text-[#1d1d1f] no-underline"
          >
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-[6px] bg-[#1d1d1f] text-[10px] font-bold text-white">
              F
            </span>
            <span>Frontend AI Kit</span>
          </a>

          <nav className="hidden items-center gap-6 text-[12px] font-medium text-[#1d1d1f]/80 md:flex">
            <a href="#ux-comfort" className="no-underline transition hover:text-[#1d1d1f]">
              交互体验
            </a>
            <a href="#visual-motion" className="no-underline transition hover:text-[#1d1d1f]">
              Pro 动效剧场
            </a>
            <a href="#anti-bug" className="no-underline transition hover:text-[#1d1d1f]">
              零 Bug 组件
            </a>
            <a href="#palettes" className="no-underline transition hover:text-[#1d1d1f]">
              磨砂色卡
            </a>
            <a href="#design-systems" className="no-underline transition hover:text-[#1d1d1f]">
              规格与 AI 指令
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#f5f5f7] px-3 py-1 text-[11.5px] font-semibold text-[#1d1d1f] transition hover:bg-[#e8e8ed]"
            >
              <Search className="h-3 w-3 text-[#6e6e73]" />
              <kbd className="inline-flex items-center gap-0.5 font-mono text-[10px] text-[#6e6e73]">
                <CommandIcon className="h-2.5 w-2.5" />K
              </kbd>
            </button>

            <a
              href="https://github.com/YaooGo/frontend-ai-kit"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-apple-light rounded-full px-3.5 py-1 text-[11.5px] font-semibold no-underline"
            >
              GitHub
            </a>
          </div>
        </div>
        {/* Precision scroll progress hairline */}
        <motion.div
          style={{ scaleX }}
          className="h-[1.5px] origin-left bg-[#1d1d1f]"
        />
      </header>

      {/* MONUMENTAL APPLE KEYNOTE HERO (Centered, ultra-clean white -> silver studio) */}
      <section
        id="top"
        className="relative overflow-hidden bg-gradient-to-b from-white via-white to-[#f5f5f7] pt-16 pb-24 sm:pt-24 sm:pb-32"
      >
        <div className="mx-auto max-w-[1160px] px-5 text-center sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-black/6 bg-[#f5f5f7] px-3.5 py-1 text-[12px] font-semibold text-[#6e6e73]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#168356]" />
              <span>19 个开源组件实景运行 · 6 大厂规范 · 14 套苹果磨砂色卡</span>
            </div>

            <h1 className="apple-headline-light mx-auto m-0 max-w-[820px] text-[42px] leading-[1.04] font-bold tracking-[-0.045em] sm:text-[72px]">
              克制、精密。
              <br />
              给 AI 的前端审美标准。
            </h1>

            <p className="mx-auto mt-5 mb-8 max-w-[560px] text-[16px] leading-relaxed text-[#6e6e73] sm:text-[18px]">
              不再是空洞的链接清单——首页每一个模块都是真实运行的开源组件，看中哪套质感，一键复制给 AI 直接落地。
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

          {/* Centered Floating Studio Artifact Stage (Send Money Live Demo + Concentric Callouts) */}
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto mt-14 max-w-[440px] text-left"
          >
            {/* Subtle Apple studio halo behind the artifact */}
            <div
              className="pointer-events-none absolute -inset-10 rounded-[48px] opacity-70 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(15,23,42,0.08), rgba(245,245,247,0) 70%)',
              }}
            />
            {/* Architectural drafting callout pills on desktop */}
            <div className="pointer-events-none absolute top-5 -right-28 hidden font-mono text-[11px] font-semibold text-[#86868b] lg:flex lg:items-center lg:gap-2">
              <span className="h-px w-8 bg-black/15" />
              <span>R 32</span>
            </div>
            <div className="pointer-events-none absolute top-[88px] -right-28 hidden font-mono text-[11px] font-semibold text-[#86868b] lg:flex lg:items-center lg:gap-2">
              <span className="h-px w-8 bg-black/15" />
              <span>r 24</span>
            </div>
            <div className="pointer-events-none absolute bottom-7 -right-28 hidden font-mono text-[11px] font-semibold text-[#86868b] lg:flex lg:items-center lg:gap-2">
              <span className="h-px w-8 bg-black/15" />
              <span>r 12</span>
            </div>

            <div className="relative z-10">
              <SendMoneyDemo />
            </div>
          </motion.div>
        </div>
      </section>

      {/* CHAPTER 01 (#F5F5F7 Silver): Asymmetric Apple Bento — Interaction Craft */}
      <UxComfortSection onOpenGlobalCmdk={() => setCmdOpen(true)} />

      {/* CHAPTER 02 (#000000 Pure Black): Apple Pro Motion Theater */}
      <VisualMotionSection />

      {/* CHAPTER 03 (#FFFFFF White): Zero-Bug Foundation */}
      <AntiBugSection
        stackOrder={stackOrder}
        onStackOrderChange={(next) => {
          setStackOrder(next);
          setActiveRecipeId(null);
        }}
      />

      {/* Compact Collapsible 19-Repo Index inside clean white band */}
      <div className="w-full bg-white pb-16">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
          <button
            type="button"
            onClick={() => setShowFullIndex((v) => !v)}
            className="flex w-full cursor-pointer items-center justify-between rounded-[24px] border border-black/8 bg-[#f5f5f7] px-6 py-4 text-left transition hover:bg-[#efeff2]"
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

      {/* CHAPTER 04 (#F5F5F7 Silver): Apple Frosted Glass Color Specimens + 4 Scenario Recipes */}
      <PaletteGallery
        activePaletteId={activePaletteId}
        onSelectPalette={setActivePaletteId}
        activeRecipeId={activeRecipeId}
        onApplyRecipe={handleApplyRecipe}
      />

      {/* CHAPTER 05 (#000000 Pure Black): Precision Specs, 6 Design Systems & AI Workbench */}
      <ConcentricLab
        activePalette={activePalette}
        promptText={promptText}
        cssText={cssText}
      />

      {/* Minimal Apple Footer */}
      <footer className="w-full border-t border-white/10 bg-black py-10 text-center text-[12px] text-[#86868b]">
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
          · MIT License · Crafted with Apple-grade restraint
        </div>
      </footer>
    </div>
  );
}
