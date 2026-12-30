import { useState } from 'react';
import { Command } from 'cmdk';
import NumberFlow from '@number-flow/react';
import { toast } from 'sonner';
import {
  useFloating,
  autoUpdate,
  offset,
  flip,
  shift,
  type Placement,
} from '@floating-ui/react';
import {
  Search,
  CheckCircle2,
  Loader2,
  Undo2,
  Layers,
  Command as CommandIcon,
  FileCode2,
  Palette,
  Sparkles,
  Plus,
  Minus,
} from 'lucide-react';
import { AppleReveal, BentoTile } from '../apple/AppleReveal';
import { ParallaxSlot } from '../apple/ScrollEffects';

interface UxComfortSectionProps {
  onOpenGlobalCmdk: () => void;
  darkMode: boolean;
}

const INLINE_ACTIONS = [
  { id: 'copy-tokens', label: '复制 CSS Design Tokens', tag: 'CSS', icon: FileCode2 },
  { id: 'switch-theme', label: '前往苹果磨砂玻璃配色画廊', tag: 'Color', icon: Palette },
  { id: 'jump-lab', label: '跳至零 Bug 硬核组件区', tag: 'Jump', icon: Sparkles },
  { id: 'open-full', label: '打开全屏 ⌘K 命令面板', tag: '⌘K', icon: CommandIcon },
];

const PLACEMENTS: { value: Placement; label: string }[] = [
  { value: 'top', label: 'Top' },
  { value: 'right', label: 'Right' },
  { value: 'bottom', label: 'Bottom' },
  { value: 'left', label: 'Left' },
];

export function UxComfortSection({ onOpenGlobalCmdk, darkMode }: UxComfortSectionProps) {
  const [placement, setPlacement] = useState<Placement>('top');
  const [popoverOpen, setPopoverOpen] = useState(true);
  const [yearly, setYearly] = useState(true);
  const [revenue, setRevenue] = useState(48290);
  const [growth, setGrowth] = useState(14.8);
  const [nfTab, setNfTab] = useState<'pricing' | 'ring' | 'stepper'>('pricing');
  const [ringPct, setRingPct] = useState(74);
  const [seats, setSeats] = useState(8);

  const { refs, floatingStyles, placement: computedPlacement } = useFloating({
    open: popoverOpen,
    placement,
    whileElementsMounted: autoUpdate,
    middleware: [offset(8), flip(), shift({ padding: 8 })],
  });

  const runAction = (id: string, label: string) => {
    if (id === 'open-full') {
      onOpenGlobalCmdk();
      return;
    }
    if (id === 'switch-theme') {
      document.getElementById('palettes')?.scrollIntoView({ behavior: 'smooth' });
    } else if (id === 'jump-lab') {
      document.getElementById('anti-bug')?.scrollIntoView({ behavior: 'smooth' });
    }
    toast.success(`已执行：${label}`);
  };

  return (
    <section
      id="ux-comfort"
      className={`w-full py-24 transition-colors duration-700 sm:py-28 ${
        darkMode ? 'text-[#f5f7fc]' : 'text-[#1d1d1f]'
      }`}
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <AppleReveal className="mb-12 max-w-[700px]">
          <div className="mb-2 text-[12px] font-semibold tracking-[0.08em] text-[#86868b] uppercase">
            CHAPTER 01 · INTERACTION CRAFT
          </div>
          <h2
            className={`m-0 text-[34px] leading-[1.08] font-bold tracking-[-0.038em] sm:text-[52px] ${
              darkMode ? 'apple-headline-dark' : 'apple-headline-light'
            }`}
          >
            每一下点击，
            <br />
            都像原生系统般顺手。
          </h2>
        </AppleReveal>

        {/* Apple Keynote Asymmetric Bento Grid with live scroll parallax */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Tile 1 (Wide 7 cols): cmdk Spotlight Stage */}
          <ParallaxSlot offset={16} className="lg:col-span-7">
            <BentoTile
              theme={darkMode ? 'dark' : 'light'}
              eyebrow="cmdk"
              title="一按 ⌘K，触达一切。"
              subtitle="在下方直接输入关键词测试实时过滤，或一键唤起全屏 Spotlight。"
              repoUrl="https://github.com/dip/cmdk"
              installCmd="npm i cmdk"
              className="h-full"
            >
            <div className="rounded-[20px] bg-[#f5f5f7] p-3 text-[#1d1d1f]">
              <div className="overflow-hidden rounded-[14px] border border-black/6 bg-white shadow-[0_12px_32px_-12px_rgba(0,0,0,0.12)]">
                <Command label="内联 cmdk 演示" className="!rounded-[14px] !border-0 !shadow-none">
                  <div className="flex items-center gap-2.5 border-b border-black/6 px-3.5 py-2.5">
                    <Search className="h-4 w-4 text-[#86868b]" />
                    <Command.Input
                      placeholder="输入关键词：复制 / 配色 / ⌘K…"
                      className="w-full bg-transparent text-[13px] text-[#1d1d1f] outline-none placeholder:text-[#86868b]"
                    />
                    <button
                      type="button"
                      onClick={onOpenGlobalCmdk}
                      className="shrink-0 cursor-pointer rounded-md bg-[#f5f5f7] px-2 py-0.5 font-mono text-[10.5px] font-semibold text-[#1d1d1f] hover:bg-[#e8e8ed]"
                    >
                      全屏 ⌘K
                    </button>
                  </div>
                  <Command.List className="max-h-[184px] overflow-y-auto p-1.5">
                    <Command.Empty className="py-8 text-center text-[12px] text-[#86868b]">
                      无匹配指令
                    </Command.Empty>
                    {INLINE_ACTIONS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Command.Item
                          key={item.id}
                          value={`${item.label} ${item.tag}`}
                          onSelect={() => runAction(item.id, item.label)}
                          className="!rounded-[10px] !px-3 !py-2 !text-[12.5px]"
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <Icon className="h-4 w-4 text-[#6e6e73]" />
                            <span className="font-medium">{item.label}</span>
                          </span>
                          <span className="rounded-md bg-[#f5f5f7] px-2 py-0.5 font-mono text-[10.5px] text-[#6e6e73]">
                            {item.tag}
                          </span>
                        </Command.Item>
                      );
                    })}
                  </Command.List>
                </Command>
              </div>
            </div>
          </BentoTile>
          </ParallaxSlot>

          {/* Tile 2 (5 cols): Sonner Interactive Toast Console */}
          <ParallaxSlot offset={-18} className="lg:col-span-5">
            <BentoTile
              theme={darkMode ? 'dark' : 'light'}
              eyebrow="Sonner"
              title="消息通知优雅堆叠。"
              subtitle="替换 AI 默认生硬弹窗，支持 Promise 流转与手势滑动关闭。"
              repoUrl="https://github.com/emilkowalski/sonner"
              docsUrl="https://sonner.emilkowal.ski"
              installCmd="npm i sonner"
              className="h-full"
            >
            <div className="grid grid-cols-2 gap-2.5 rounded-[20px] bg-[#f5f5f7] p-3">
              <button
                type="button"
                onClick={() =>
                  toast.success('配置已保存', {
                    description: '14 套磨砂配色变量已写入工作台',
                  })
                }
                className="flex cursor-pointer flex-col items-start gap-2 rounded-[14px] bg-white p-3.5 text-left shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition hover:-translate-y-0.5"
              >
                <CheckCircle2 className="h-4 w-4 text-[#168356]" />
                <div>
                  <div className="text-[13px] font-bold text-[#1d1d1f]">成功通知</div>
                  <div className="text-[11px] text-[#86868b]">toast.success</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  const p = new Promise<string>((r) => setTimeout(() => r('设计规范同步完成'), 1000));
                  toast.promise(p, {
                    loading: '正在同步 Tokens…',
                    success: (m) => m,
                    error: '失败',
                  });
                }}
                className="flex cursor-pointer flex-col items-start gap-2 rounded-[14px] bg-white p-3.5 text-left shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition hover:-translate-y-0.5"
              >
                <Loader2 className="h-4 w-4 text-[#1d1d1f]" />
                <div>
                  <div className="text-[13px] font-bold text-[#1d1d1f]">异步流转</div>
                  <div className="text-[11px] text-[#86868b]">toast.promise</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() =>
                  toast('已归档 3 条草稿', {
                    action: { label: '撤销', onClick: () => toast.success('已撤销') },
                  })
                }
                className="flex cursor-pointer flex-col items-start gap-2 rounded-[14px] bg-white p-3.5 text-left shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition hover:-translate-y-0.5"
              >
                <Undo2 className="h-4 w-4 text-[#6e6e73]" />
                <div>
                  <div className="text-[13px] font-bold text-[#1d1d1f]">撤销操作</div>
                  <div className="text-[11px] text-[#86868b]">Action Toast</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  toast.info('1/3 · 同心圆角 r = R − p');
                  setTimeout(() => toast.success('2/3 · 磨砂玻璃就绪'), 180);
                  setTimeout(() => toast.success('3/3 · 悬停右下角展开堆叠'), 360);
                }}
                className="flex cursor-pointer flex-col items-start gap-2 rounded-[14px] bg-white p-3.5 text-left shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition hover:-translate-y-0.5"
              >
                <Layers className="h-4 w-4 text-[#6e6e73]" />
                <div>
                  <div className="text-[13px] font-bold text-[#1d1d1f]">三连堆叠</div>
                  <div className="text-[11px] text-[#86868b]">Stack Demo</div>
                </div>
              </button>
            </div>
          </BentoTile>
          </ParallaxSlot>

          {/* Tile 3 (5 cols): Floating UI Boundary Flip Stage */}
          <ParallaxSlot offset={-14} className="lg:col-span-5">
            <BentoTile
              theme={darkMode ? 'dark' : 'light'}
              eyebrow="Floating UI"
              title="遇边翻转，永不遮挡。"
              subtitle="拖动下方小窗滚动条，观察黑色气泡自动 flip() / shift()。"
              repoUrl="https://github.com/floating-ui/floating-ui"
              docsUrl="https://floating-ui.com"
              installCmd="npm i @floating-ui/react"
              className="h-full"
            >
            <div className="rounded-[20px] bg-[#f5f5f7] p-3 text-[#1d1d1f]">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <div className="inline-flex gap-1 rounded-full bg-white p-1 shadow-xs">
                  {PLACEMENTS.map((pl) => (
                    <button
                      key={pl.value}
                      type="button"
                      onClick={() => setPlacement(pl.value)}
                      className={`cursor-pointer rounded-full px-2.5 py-0.5 font-mono text-[10.5px] font-semibold transition ${
                        placement === pl.value ? 'bg-[#1d1d1f] text-white' : 'text-[#6e6e73]'
                      }`}
                    >
                      {pl.label}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-[11px] text-[#6e6e73]">{computedPlacement}</span>
              </div>

              <div className="relative h-[168px] overflow-auto rounded-[14px] border border-black/6 bg-white">
                <div className="flex h-[270px] w-[420px] items-center justify-center">
                  <button
                    ref={refs.setReference}
                    type="button"
                    onClick={() => setPopoverOpen((o) => !o)}
                    className="btn-apple-light cursor-pointer rounded-full px-4 py-2 text-[12px] font-semibold"
                  >
                    锚点按钮
                  </button>
                  {popoverOpen && (
                    <div
                      ref={refs.setFloating}
                      style={floatingStyles}
                      className="z-10 w-[176px] rounded-[14px] bg-[#1d1d1f] px-3 py-2 text-[11px] text-white shadow-xl"
                    >
                      <div className="font-semibold">智能防遮挡浮层</div>
                      <div className="mt-0.5 text-[10.5px] text-neutral-300">
                        滚动视口看边界自动翻转
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </BentoTile>
          </ParallaxSlot>

          {/* Tile 4 (Wide 7 cols): Monumental NumberFlow Display Odometer (3 Live Demos!) */}
          <ParallaxSlot offset={18} className="lg:col-span-7">
            <BentoTile
              theme={darkMode ? 'dark' : 'light'}
              eyebrow="NumberFlow"
              title="数字流动，如机械表盘般丝滑。"
              subtitle="支持定价切换、进度环百分比与交易步进器 3 种常见场景。"
              repoUrl="https://github.com/barvian/number-flow"
              docsUrl="https://number-flow.barvian.me"
              installCmd="npm i @number-flow/react"
              badge="3 例可试"
              className="h-full"
            >
            <div className="flex flex-col gap-3">
              <div className="inline-flex w-fit gap-1 rounded-full bg-[#e9e9ee] p-1">
                {[
                  ['pricing', '定价切换'],
                  ['ring', '进度环'],
                  ['stepper', '交易步进'],
                ].map(([k, label]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setNfTab(k as typeof nfTab)}
                    className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                      nfTab === k ? 'bg-[#1d1d1f] text-white' : 'text-[#6e6e73] hover:text-[#1d1d1f]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {nfTab === 'pricing' && (
                <div className="flex flex-col justify-between gap-5 rounded-[20px] bg-[#f5f5f7] p-5 text-[#1d1d1f]">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-semibold tracking-[0.06em] text-[#86868b] uppercase">
                        ANNUALIZED REVENUE · LIVE ODOMETER
                      </div>
                      <div className="mt-1 text-[42px] leading-none font-bold tracking-[-0.04em] text-[#1d1d1f] tabular-nums sm:text-[54px]">
                        <NumberFlow
                          value={yearly ? revenue : Math.round(revenue * 1.24)}
                          format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
                        />
                      </div>
                    </div>
                    <span className="rounded-full bg-[#168356]/10 px-3.5 py-1.5 font-mono text-[14px] font-bold text-[#168356]">
                      +
                      <NumberFlow
                        value={growth}
                        format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }}
                      />
                      %
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex rounded-full bg-white p-1 shadow-xs">
                      <button
                        type="button"
                        onClick={() => setYearly(true)}
                        className={`cursor-pointer rounded-full px-4 py-1.5 text-[12px] font-semibold transition ${
                          yearly ? 'bg-[#1d1d1f] text-white' : 'text-[#6e6e73]'
                        }`}
                      >
                        年付方案
                      </button>
                      <button
                        type="button"
                        onClick={() => setYearly(false)}
                        className={`cursor-pointer rounded-full px-4 py-1.5 text-[12px] font-semibold transition ${
                          !yearly ? 'bg-[#1d1d1f] text-white' : 'text-[#6e6e73]'
                        }`}
                      >
                        月付方案
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setRevenue(Math.floor(18000 + Math.random() * 82000));
                        setGrowth(+(4.2 + Math.random() * 24).toFixed(1));
                      }}
                      className="btn-apple-primary cursor-pointer rounded-full px-4 py-2 text-[12.5px] font-semibold"
                    >
                      随机滚动数字 ↻
                    </button>
                  </div>
                </div>
              )}

              {nfTab === 'ring' && (
                <div className="flex flex-wrap items-center justify-between gap-5 rounded-[20px] bg-[#f5f5f7] p-5 text-[#1d1d1f]">
                  <div className="flex items-center gap-5">
                    <div className="relative flex h-24 w-24 items-center justify-center">
                      <svg className="h-24 w-24 -rotate-90" viewBox="0 0 96 96">
                        <circle cx="48" cy="48" r="40" fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth="7" />
                        <circle
                          cx="48"
                          cy="48"
                          r="40"
                          fill="none"
                          stroke={ringPct === 100 ? '#168356' : '#1d1d1f'}
                          strokeWidth="7"
                          strokeLinecap="round"
                          strokeDasharray={251.2}
                          strokeDashoffset={251.2 * (1 - ringPct / 100)}
                          style={{ transition: 'stroke-dashoffset 0.55s cubic-bezier(0.22, 1, 0.36, 1), stroke 0.3s ease' }}
                        />
                      </svg>
                      <span className="absolute font-mono text-[20px] font-bold text-[#1d1d1f] tabular-nums">
                        <NumberFlow value={ringPct} suffix="%" />
                      </span>
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold tracking-[0.06em] text-[#86868b] uppercase">
                        BUILD PIPELINE PROGRESS
                      </div>
                      <div className="mt-1 text-[16px] font-bold text-[#1d1d1f]">
                        {ringPct === 100 ? '全部校验通过 · 已上线' : '正在逐位滚动更新进度'}
                      </div>
                      <div className="mt-0.5 text-[12px] text-[#6e6e73]">
                        百分号稳稳对齐，位数变化绝不抖动
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {[18, 56, 74, 100].map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setRingPct(v)}
                        className={`cursor-pointer rounded-full px-3 py-1.5 font-mono text-[12px] font-semibold transition ${
                          ringPct === v
                            ? 'bg-[#1d1d1f] text-white'
                            : 'bg-white text-[#1d1d1f] shadow-xs hover:bg-[#e8e8ed]'
                        }`}
                      >
                        {v}%
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {nfTab === 'stepper' && (
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-[20px] bg-[#f5f5f7] p-5 text-[#1d1d1f]">
                  <div>
                    <div className="text-[11px] font-semibold tracking-[0.06em] text-[#86868b] uppercase">
                      TEAM SEATS · $29 / SEAT
                    </div>
                    <div className="mt-1 text-[40px] leading-none font-bold tracking-[-0.04em] text-[#1d1d1f] tabular-nums">
                      <NumberFlow
                        value={seats * 29}
                        format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
                      />
                      <span className="ml-1.5 text-[14px] font-medium text-[#86868b]">/ 月</span>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-3 rounded-full bg-white p-1.5 shadow-xs">
                    <button
                      type="button"
                      onClick={() => setSeats((s) => Math.max(1, s - 1))}
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed]"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-[46px] text-center font-mono text-[18px] font-bold text-[#1d1d1f] tabular-nums">
                      <NumberFlow value={seats} suffix=" 人" />
                    </span>
                    <button
                      type="button"
                      onClick={() => setSeats((s) => Math.min(99, s + 1))}
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#1d1d1f] text-white hover:bg-[#323236]"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </BentoTile>
          </ParallaxSlot>
        </div>
      </div>
    </section>
  );
}
