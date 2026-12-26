import { useState } from 'react';
import { Command } from 'cmdk';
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
} from 'lucide-react';
import { WidgetCard } from './WidgetCard';

interface UxComfortSectionProps {
  onOpenGlobalCmdk: () => void;
}

const INLINE_ACTIONS = [
  { id: 'copy-tokens', label: '复制 CSS Design Tokens', tag: 'CSS', icon: FileCode2 },
  { id: 'switch-theme', label: '查看 14 套配色标本', tag: 'Color', icon: Palette },
  { id: 'jump-lab', label: '跳至防 AI 写 Bug 组件区', tag: 'Jump', icon: Sparkles },
  { id: 'open-full', label: '打开全屏 ⌘K 搜索面板', tag: '⌘K', icon: CommandIcon },
];

const PLACEMENTS: { value: Placement; label: string }[] = [
  { value: 'top', label: 'Top' },
  { value: 'right', label: 'Right' },
  { value: 'bottom', label: 'Bottom' },
  { value: 'left', label: 'Left' },
];

export function UxComfortSection({ onOpenGlobalCmdk }: UxComfortSectionProps) {
  const [placement, setPlacement] = useState<Placement>('top');
  const [popoverOpen, setPopoverOpen] = useState(true);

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

  const triggerPromiseToast = () => {
    const p = new Promise<string>((resolve) => setTimeout(() => resolve('设计规范已同步完成'), 1100));
    toast.promise(p, {
      loading: '正在同步 Design Tokens…',
      success: (msg) => msg,
      error: '同步失败',
    });
  };

  const triggerUndoToast = () => {
    toast('已归档 3 条草稿组件', {
      description: '点击右侧按钮可立即撤销',
      action: {
        label: '撤销',
        onClick: () => toast.success('已撤销归档'),
      },
    });
  };

  const triggerStackToasts = () => {
    toast.info('1/3 · 已校验同心圆角 r = R − p');
    setTimeout(() => toast.success('2/3 · Tailwind Tokens 已加载'), 180);
    setTimeout(() => toast.success('3/3 · 全部组件就绪（悬停可展开堆叠）'), 360);
  };

  return (
    <section id="ux-comfort" className="mb-14 scroll-mt-24">
      <div className="mb-4">
        <div className="mb-1 text-[11px] font-bold tracking-[0.08em] text-[#7c8698] uppercase">
          01 · COMFORTABLE INTERACTION
        </div>
        <h2 className="text-[22px] font-bold tracking-[-0.025em] text-[#171c28]">
          一、让网站交互体验更舒服（直接点着试）
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-3">
        {/* 1) cmdk inline playable command palette */}
        <WidgetCard
          name="cmdk"
          subtitle="全局命令面板 · 支持直接打字过滤与回车执行"
          repoUrl="https://github.com/dip/cmdk"
          installCmd="npm i cmdk"
        >
          <div className="overflow-hidden rounded-[12px] border border-slate-900/8 bg-white shadow-xs">
            <Command label="内联 cmdk 演示" className="!rounded-[12px] !border-0 !shadow-none">
              <div className="flex items-center gap-2 border-b border-slate-900/8 px-3 py-2">
                <Search className="h-3.5 w-3.5 text-[#7c8698]" />
                <Command.Input
                  placeholder="试着输入：复制 / 配色 / ⌘K…"
                  className="w-full bg-transparent text-[12px] text-[#171c28] outline-none placeholder:text-[#8c95a6]"
                />
              </div>
              <Command.List className="max-h-[164px] overflow-y-auto p-1.5">
                <Command.Empty className="py-6 text-center text-[11.5px] text-[#7c8698]">
                  无匹配指令
                </Command.Empty>
                {INLINE_ACTIONS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Command.Item
                      key={item.id}
                      value={`${item.label} ${item.tag}`}
                      onSelect={() => runAction(item.id, item.label)}
                      className="!rounded-[9px] !px-2.5 !py-1.5 !text-[12px]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Icon className="h-3.5 w-3.5 text-[#5e677a]" />
                        <span>{item.label}</span>
                      </span>
                      <span className="rounded bg-[#f3f5f9] px-1.5 py-0.5 font-mono text-[10px] text-[#7c8698]">
                        {item.tag}
                      </span>
                    </Command.Item>
                  );
                })}
              </Command.List>
            </Command>
          </div>
          <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#7c8698]">
            <span>键盘 ↑↓ 选择 · Enter 触发</span>
            <button
              type="button"
              onClick={onOpenGlobalCmdk}
              className="cursor-pointer font-semibold text-[#171c28] underline decoration-slate-300 underline-offset-2"
            >
              全屏 ⌘K 体验 →
            </button>
          </div>
        </WidgetCard>

        {/* 2) Sonner interactive toast console */}
        <WidgetCard
          name="Sonner"
          subtitle="丝滑堆叠消息通知 · 替换 AI 默认丑弹窗"
          repoUrl="https://github.com/emilkowalski/sonner"
          docsUrl="https://sonner.emilkowal.ski"
          installCmd="npm i sonner"
        >
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() =>
                toast.success('配置已保存', {
                  description: '所有 14 套配色变量已写入本地',
                })
              }
              className="flex cursor-pointer flex-col items-start gap-1.5 rounded-[12px] border border-slate-900/8 bg-white p-3 text-left transition hover:border-slate-900/20"
            >
              <CheckCircle2 className="h-4 w-4 text-[#168356]" />
              <div className="text-[12.5px] font-bold text-[#171c28]">成功通知</div>
              <div className="text-[10.5px] text-[#7c8698]">toast.success</div>
            </button>

            <button
              type="button"
              onClick={triggerPromiseToast}
              className="flex cursor-pointer flex-col items-start gap-1.5 rounded-[12px] border border-slate-900/8 bg-white p-3 text-left transition hover:border-slate-900/20"
            >
              <Loader2 className="h-4 w-4 text-[#272e3f]" />
              <div className="text-[12.5px] font-bold text-[#171c28]">异步流转</div>
              <div className="text-[10.5px] text-[#7c8698]">toast.promise</div>
            </button>

            <button
              type="button"
              onClick={triggerUndoToast}
              className="flex cursor-pointer flex-col items-start gap-1.5 rounded-[12px] border border-slate-900/8 bg-white p-3 text-left transition hover:border-slate-900/20"
            >
              <Undo2 className="h-4 w-4 text-[#4b5568]" />
              <div className="text-[12.5px] font-bold text-[#171c28]">带撤销按钮</div>
              <div className="text-[10.5px] text-[#7c8698]">Action Toast</div>
            </button>

            <button
              type="button"
              onClick={triggerStackToasts}
              className="flex cursor-pointer flex-col items-start gap-1.5 rounded-[12px] border border-slate-900/8 bg-white p-3 text-left transition hover:border-slate-900/20"
            >
              <Layers className="h-4 w-4 text-[#4b5568]" />
              <div className="text-[12.5px] font-bold text-[#171c28]">三连堆叠</div>
              <div className="text-[10.5px] text-[#7c8698]">右下角悬停展开</div>
            </button>
          </div>
          <p className="mt-2.5 mb-0 text-[11px] text-[#7c8698]">
            点击任意卡片观察右下角真实 Sonner 动画，支持直接向右滑走关闭。
          </p>
        </WidgetCard>

        {/* 3) Floating UI live flip & shift boundary demo */}
        <WidgetCard
          name="Floating UI"
          subtitle="智能浮层定位 · 滚动或换边自动翻转防遮挡"
          repoUrl="https://github.com/floating-ui/floating-ui"
          docsUrl="https://floating-ui.com"
          installCmd="npm i @floating-ui/react"
        >
          <div className="mb-2 flex items-center justify-between gap-1.5">
            <div className="inline-flex gap-1 rounded-[10px] bg-white p-1 ring-1 ring-slate-900/6">
              {PLACEMENTS.map((pl) => (
                <button
                  key={pl.value}
                  type="button"
                  onClick={() => setPlacement(pl.value)}
                  className={`cursor-pointer rounded-[7px] px-2 py-0.5 font-mono text-[10.5px] font-semibold transition ${
                    placement === pl.value
                      ? 'bg-[#171c28] text-white'
                      : 'text-[#5e677a] hover:text-[#171c28]'
                  }`}
                >
                  {pl.label}
                </button>
              ))}
            </div>
            <span className="font-mono text-[10.5px] text-[#7c8698]">
              实际：{computedPlacement}
            </span>
          </div>

          {/* Scrollable bounded viewport to visibly demonstrate flip() & shift() */}
          <div className="relative h-[160px] overflow-auto rounded-[12px] border border-slate-900/8 bg-white">
            <div className="flex h-[270px] w-[420px] items-center justify-center">
              <button
                ref={refs.setReference}
                type="button"
                onClick={() => setPopoverOpen((o) => !o)}
                className="btn-fintech cursor-pointer rounded-[10px] px-3.5 py-2 text-[12px] font-semibold"
              >
                锚点元素（点击显隐）
              </button>

              {popoverOpen && (
                <div
                  ref={refs.setFloating}
                  style={floatingStyles}
                  className="z-10 w-[178px] rounded-[12px] border border-slate-900/10 bg-[#171c28] px-3 py-2 text-[11px] text-white shadow-lg"
                >
                  <div className="font-semibold">智能定位浮层</div>
                  <div className="mt-0.5 text-[10.5px] text-slate-300">
                    滚动这个小框试试，贴边时自动 flip() 翻转！
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-2 text-[11px] text-[#7c8698]">
            上下/左右拖动上方小视口滚动条，观察黑色浮层自动避让边界。
          </div>
        </WidgetCard>
      </div>
    </section>
  );
}
