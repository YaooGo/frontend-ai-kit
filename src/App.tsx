import { useMemo, useRef, useState } from 'react';
import { Toaster, toast } from 'sonner';
import { Search, Copy, Sparkles, Command as CommandIcon } from 'lucide-react';
import { useReward, confetti } from 'react-rewards';
import { ALL_REPOS, PALETTES, buildCssText, buildPromptText, type ScenarioRecipe } from './data/kitData';
import { CommandPalette } from './components/CommandPalette';
import { SendMoneyDemo } from './components/SendMoneyDemo';
import { ScenarioPresets } from './components/ScenarioPresets';
import { ComponentLab } from './components/ComponentLab';
import { RepoDirectory } from './components/RepoDirectory';
import { ConcentricLab } from './components/ConcentricLab';
import { PaletteGallery } from './components/PaletteGallery';

const DEFAULT_STACK = [
  'Sonner（消息弹窗）',
  'cmdk（⌘K 命令面板）',
  'NumberFlow（数字滚动）',
  'TanStack Table（数据表格）',
  'Floating UI（浮层定位）',
  'dnd kit（拖拽排序）',
  'interior MCP（点后半秒微交互）',
];

export default function App() {
  const [cmdOpen, setCmdOpen] = useState(false);
  const [activePaletteId, setActivePaletteId] = useState(PALETTES[0].id);
  const [activeRecipeId, setActiveRecipeId] = useState<string | null>(null);
  const [stackOrder, setStackOrder] = useState<string[]>(DEFAULT_STACK);
  const [wbTab, setWbTab] = useState<'prompt' | 'css'>('prompt');

  const handleApplyRecipe = (recipe: ScenarioRecipe) => {
    setActiveRecipeId(recipe.id);
    setStackOrder(recipe.stackLabels);
    setActivePaletteId(recipe.recommendedPalette);
    toast.success(`已套用「${recipe.name}」组合`, {
      description: `${recipe.libs.join(' + ')} · 已同步到 AI 指令工作台`,
    });
  };

  const copyBtnRef = useRef<HTMLButtonElement>(null);
  const { reward: copyReward } = useReward(copyBtnRef, confetti, {
    count: 30,
    spread: 55,
    colors: ['#171c28', '#373f54', '#168356', '#94a3b8'],
  });

  const activePalette = useMemo(
    () => PALETTES.find((p) => p.id === activePaletteId) || PALETTES[0],
    [activePaletteId]
  );

  const liveCount = useMemo(() => ALL_REPOS.filter((r) => r.usedLive).length, []);
  const promptText = useMemo(
    () => buildPromptText(activePalette, stackOrder),
    [activePalette, stackOrder]
  );
  const cssText = useMemo(() => buildCssText(activePalette), [activePalette]);

  const handleCopyPrompt = () => {
    navigator.clipboard?.writeText(promptText);
    copyReward();
    toast.success('已复制完整 AI 开发指令', {
      description: `主题：${activePalette.name} · 已同步拖拽组件顺序`,
    });
  };

  const handleCopyWorkbench = () => {
    const content = wbTab === 'prompt' ? promptText : cssText;
    navigator.clipboard?.writeText(content);
    toast.success(wbTab === 'prompt' ? '已复制完整 AI 开发指令' : '已复制 CSS Tokens');
  };

  return (
    <div className="min-h-screen bg-[#f4f5f8] text-[#171c28]">
      <Toaster position="bottom-right" closeButton />
      <CommandPalette
        open={cmdOpen}
        onOpenChange={setCmdOpen}
        onSelectPalette={(id) => setActivePaletteId(id)}
      />

      <div className="mx-auto max-w-[1140px] px-5 pt-4 pb-20">
        {/* Sticky Frosted White Navigation Dock */}
        <div className="sticky top-3 z-40 mb-7">
          <nav className="flex flex-wrap items-center justify-between gap-2.5 rounded-[20px] border border-slate-900/8 bg-white/85 px-3 py-2 pl-4 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_10px_28px_-12px_rgba(15,23,42,0.09)] backdrop-blur-xl">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-[14px] font-bold tracking-[-0.015em] text-[#171c28] no-underline"
            >
              <span className="btn-fintech inline-flex h-[22px] w-[22px] items-center justify-center rounded-[7px] text-[11px] font-bold">
                F
              </span>
              <span>Frontend AI Kit</span>
            </a>

            <div className="flex flex-wrap items-center gap-1">
              <a
                href="#recipes"
                className="rounded-[12px] px-2.5 py-1.5 text-[12.5px] font-medium text-[#4b5568] no-underline transition hover:bg-[#f3f5f9] hover:text-[#171c28]"
              >
                场景组合
              </a>
              <a
                href="#lab"
                className="rounded-[12px] px-2.5 py-1.5 text-[12.5px] font-medium text-[#4b5568] no-underline transition hover:bg-[#f3f5f9] hover:text-[#171c28]"
              >
                组件实验室
              </a>
              <a
                href="#repos"
                className="rounded-[12px] px-2.5 py-1.5 text-[12.5px] font-medium text-[#4b5568] no-underline transition hover:bg-[#f3f5f9] hover:text-[#171c28]"
              >
                19 个开源库
              </a>
              <a
                href="#design-systems"
                className="rounded-[12px] px-2.5 py-1.5 text-[12.5px] font-medium text-[#4b5568] no-underline transition hover:bg-[#f3f5f9] hover:text-[#171c28]"
              >
                布局与圆角
              </a>
              <a
                href="#palettes"
                className="rounded-[12px] px-2.5 py-1.5 text-[12.5px] font-medium text-[#4b5568] no-underline transition hover:bg-[#f3f5f9] hover:text-[#171c28]"
              >
                配色标本
              </a>
              <a
                href="#ai-spec"
                className="rounded-[12px] px-2.5 py-1.5 text-[12.5px] font-medium text-[#4b5568] no-underline transition hover:bg-[#f3f5f9] hover:text-[#171c28]"
              >
                AI 工作台
              </a>

              <button
                type="button"
                onClick={() => setCmdOpen(true)}
                className="ml-1 inline-flex cursor-pointer items-center gap-1.5 rounded-[12px] border border-slate-900/10 bg-[#f3f5f9] px-2.5 py-1.5 text-[12px] font-semibold text-[#4b5568] transition hover:bg-[#e8ecf4] hover:text-[#171c28]"
              >
                <Search className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">搜索</span>
                <kbd className="inline-flex items-center gap-0.5 rounded bg-white px-1.5 py-0.5 font-mono text-[10px] text-[#7c8698]">
                  <CommandIcon className="h-2.5 w-2.5" />K
                </kbd>
              </button>

              <a
                href="https://github.com/YaooGo/frontend-ai-kit"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-fintech ml-1 rounded-[12px] px-3 py-1.5 text-[12px] font-semibold no-underline"
              >
                GitHub ↗
              </a>
            </div>
          </nav>
        </div>

        {/* Hero */}
        <header id="top" className="mb-14 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.12fr_0.88fr]">
          <div>
            <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-slate-900/8 bg-white px-3 py-1 text-[11.5px] font-semibold text-[#4b5568] shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
              <span className="h-2 w-2 rounded-full bg-[#168356]" />
              <span>本站已真实集成 {liveCount} 个清单开源库 · 全部可直接交互体验</span>
            </div>

            <h1 className="m-0 mb-3.5 text-[30px] leading-[1.14] font-bold tracking-[-0.035em] text-[#171c28] sm:text-[40px]">
              克制、精准、真实跑起来的
              <br />
              前端组件与 AI 规范工作台
            </h1>

            <p className="m-0 mb-5 max-w-[520px] text-[14.5px] leading-relaxed text-[#4b5568]">
              右侧卡片与下方交互实验室直接运行着清单里的真实组件：
              <strong className="text-[#171c28]">
                Sonner · cmdk · NumberFlow · TanStack Table · Floating UI · dnd-kit · Embla · input-otp · DayPicker · Dropzone · react-rewards · SpinKit
              </strong>
              ，全部统一在极简石板白与 <code className="font-mono text-[#171c28]">r = R − p</code> 同心圆角体系下。
            </p>

            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <button
                ref={copyBtnRef}
                type="button"
                onClick={handleCopyPrompt}
                className="btn-fintech inline-flex cursor-pointer items-center gap-2 rounded-[12px] px-4 py-2.5 text-[13px] font-semibold"
              >
                <Sparkles className="h-4 w-4" /> 一键复制完整 AI 开发指令
              </button>

              <button
                type="button"
                onClick={() => setCmdOpen(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-[12px] border border-slate-900/12 bg-white px-4 py-2.5 text-[13px] font-semibold text-[#171c28] shadow-[0_1px_2px_rgba(15,23,42,0.05)] transition hover:bg-[#f3f5f9]"
              >
                <Search className="h-3.5 w-3.5 text-[#5e677a]" /> 打开 ⌘K 命令搜索
              </button>
            </div>

            <div className="flex flex-wrap gap-5 text-[12px] text-[#7c8698]">
              <span>
                <strong className="font-bold text-[#171c28]">19</strong> 去重开源组件与动效库
              </span>
              <span>
                <strong className="font-bold text-[#171c28]">6</strong> 大厂布局间距规范
              </span>
              <span>
                <strong className="font-bold text-[#171c28]">r = R − p</strong> 同心圆角体系
              </span>
              <span>
                <strong className="font-bold text-[#171c28]">14</strong> 配色标本
              </span>
            </div>
          </div>

          {/* Live Fintech "Send money" Card powered by 6 real libraries */}
          <SendMoneyDemo />
        </header>

        {/* Scenario Recipes: 4 one-click website combinations */}
        <ScenarioPresets activeRecipeId={activeRecipeId} onApplyRecipe={handleApplyRecipe} />

        {/* Section 1: Real Interactive Component Lab */}
        <ComponentLab
          stackOrder={stackOrder}
          onStackOrderChange={(next) => {
            setStackOrder(next);
            setActiveRecipeId(null);
          }}
        />

        {/* Section 2: 19 Repos Directory (Card Grid + TanStack Table) */}
        <RepoDirectory />

        {/* Section 3: 6 Design Systems + Matte Charcoal Concentric Lab */}
        <ConcentricLab />

        {/* Section 4: 14 Palettes (Embla Carousel + Grid) */}
        <PaletteGallery activePaletteId={activePaletteId} onSelectPalette={setActivePaletteId} />

        {/* Section 5: AI Workbench (Concentric R28 -> p12 -> r16) */}
        <section id="ai-spec" className="mb-10 scroll-mt-24">
          <div className="mb-4">
            <div className="mb-1 text-[11px] font-bold tracking-[0.08em] text-[#7c8698] uppercase">
              05 · AI DIRECT APPLY WORKBENCH
            </div>
            <h2 className="text-[22px] font-bold tracking-[-0.025em] text-[#171c28]">
              AI 一键套用工作台
            </h2>
            <p className="mt-0.5 text-[13px] text-[#4b5568]">
              已自动同步当前选中配色（<strong className="text-[#171c28]">{activePalette.name}</strong>）与你在 dnd-kit 中拖拽排好的默认组件栈顺序。
            </p>
          </div>

          <div className="card-fintech rounded-[28px] p-3">
            <div className="flex flex-wrap items-center justify-between gap-3 px-1.5 pt-1 pb-3">
              <div className="inline-flex gap-1 rounded-[12px] bg-[#eaedf4] p-1">
                <button
                  type="button"
                  onClick={() => setWbTab('prompt')}
                  className={`cursor-pointer rounded-[8px] px-3 py-1.5 text-[12px] font-semibold ${
                    wbTab === 'prompt' ? 'bg-white text-[#171c28] shadow-xs' : 'text-[#4b5568]'
                  }`}
                >
                  完整 AI 开发指令（Prompt）
                </button>
                <button
                  type="button"
                  onClick={() => setWbTab('css')}
                  className={`cursor-pointer rounded-[8px] px-3 py-1.5 text-[12px] font-semibold ${
                    wbTab === 'css' ? 'bg-white text-[#171c28] shadow-xs' : 'text-[#4b5568]'
                  }`}
                >
                  CSS Tokens + 同心圆角
                </button>
              </div>

              <button
                type="button"
                onClick={handleCopyWorkbench}
                className="btn-fintech inline-flex cursor-pointer items-center gap-1.5 rounded-[12px] px-3.5 py-2 text-[12.5px] font-semibold"
              >
                <Copy className="h-3.5 w-3.5" /> 复制当前内容
              </button>
            </div>

            <pre className="m-0 overflow-x-auto rounded-[16px] bg-[#111318] p-5 font-mono text-[12px] leading-[1.68] whitespace-pre-wrap break-words text-[#e5eaf3]">
              {wbTab === 'prompt' ? promptText : cssText}
            </pre>
          </div>
        </section>

        <footer className="mt-8 text-center text-[12px] text-[#7c8698]">
          开源仓库：
          <a
            href="https://github.com/YaooGo/frontend-ai-kit"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#4b5568] no-underline hover:text-[#171c28]"
          >
            github.com/YaooGo/frontend-ai-kit
          </a>{' '}
          · MIT License · React + Vite + Tailwind + 15 个真实运行的开源组件库
        </footer>
      </div>
    </div>
  );
}
