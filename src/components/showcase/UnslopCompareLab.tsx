import { useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Eye,
  EyeOff,
  Filter,
  Plus,
  Search,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { toast } from 'sonner';
import { BentoTile } from '../apple/AppleReveal';

interface UnslopCompareLabProps {
  darkMode: boolean;
}

const SURGERY_STEPS = [
  {
    level: 0,
    short: '0 · AI 味原稿',
    title: '典型 Vibecoded AI 看板（5 大通病并存）',
    reason: '杂乱间距 + 满屏紫蓝渐变与大阴影 + 3 个抢戏的主按钮 + 标题比数字还大 + 假装高级的装饰折线图。',
  },
  {
    level: 1,
    short: '1 · 间距秩序',
    title: 'Step 1 Space：统一 4/6/8/12/20 阶梯，一卡一指标',
    reason: '对齐所有容器左边缘，卡片间距收束到统一 12px，看板列用 6px 紧分组，不再东一块西一块。',
  },
  {
    level: 2,
    short: '2 · 色彩克制',
    title: 'Step 2 Color：白底 + 1px 细描边，一屏只留 1 个主按钮',
    reason: '剥离紫蓝渐变与重阴影；导出/筛选去掉外框变图标纯文字；状态徽章改 4px 小圆角 + WCAG AA 深字。',
  },
  {
    level: 3,
    short: '3 · 2.7× 数字层级',
    title: 'Step 3 Type：标题压小到 18px，核心数字拉到 36px（≈2.7×）',
    reason: '人扫看板先看数字再看标题：主金额强制 600 字重 + tabular-nums，开启「眯眼测试」差距一目了然。',
  },
  {
    level: 4,
    short: '4 · 极简微图表',
    title: 'Step 4 Charts：30 行零依赖 SVG 微图表，只给重点区间上色',
    reason: '活跃度用点阵图（Dot Chart）、趋势峰值用竖线刻度（Tick Bars）、进度用带白标线的粗条，其余统统压灰。',
  },
] as const;

const DOT_SERIES = [2, 3, 2, 4, 3, 2, 4, 3, 5, 4, 5, 5, 4, 5];
const TICK_SERIES = [16, 22, 18, 25, 21, 19, 28, 34, 42, 38, 46, 52, 48, 39, 31, 29, 33, 27];

const INVOICES = [
  {
    id: 'inv-1',
    tag: 'HOUSING',
    title: 'Rent',
    amount: '$1,250.00',
    status: 'Paid',
    statusKind: 'ok' as const,
    due: 'Due Oct 1',
    note: 'Paid Oct 1',
  },
  {
    id: 'inv-2',
    tag: 'INFRA',
    title: 'Cloud Cluster',
    amount: '$640.00',
    status: 'Pending',
    statusKind: 'wait' as const,
    due: 'Due Oct 5',
    note: 'Auto-debit',
  },
  {
    id: 'inv-3',
    tag: 'DESIGN',
    title: 'System Audit',
    amount: '$2,100.00',
    status: 'Overdue',
    statusKind: 'bad' as const,
    due: 'Due Sep 28',
    note: '3 days late',
  },
] as const;

const UNSLOP_PROMPT = `请使用 unslop-dashboard 方法论重设计这个中后台 / 仪表盘（保留所有真实业务数据，绝对不要编造指标）：
1. Step 1 数据契约：动样式前先列出原页面的全部文案、数字、日期、状态、导航和事件，改完逐项核对 100% 一致；空槽位直接删除不凑数。
2. 严格按 5 层顺序修复：Space（4/6/8/12/16/20/24 阶梯，一卡一指标）-> Color（白面 + 1px 细边、零大阴影、一屏只留 1 个主按钮、状态色配 WCAG AA 4.5:1 对比度）-> Icons（统一 18px 1.5px 描边，彩色底块全页<=4 个）-> Type（标题压小到 18px，主数字 36-38px 约为标签 2.7 倍，tabular-nums）-> Charts（活跃度用点阵图、峰值用竖线刻度图、占比用带起始白线的粗进度条，只给重点区间上色，其余压灰）。
3. 交付前做「眯眼测试」：模糊状态下核心数字必须第一眼跳出，状态徽章使用 4px 小圆角区分按钮。
参考：https://github.com/yasirnoori/unslop-dashboard`;

export function UnslopCompareLab({ darkMode }: UnslopCompareLabProps) {
  const [step, setStep] = useState<number>(4);
  const [squint, setSquint] = useState<boolean>(false);

  const hasSpace = step >= 1;
  const hasColor = step >= 2;
  const hasType = step >= 3;
  const hasCharts = step >= 4;
  const currentMeta = SURGERY_STEPS[step];

  const handleCopyPrompt = () => {
    navigator.clipboard?.writeText(UNSLOP_PROMPT);
    toast.success('已复制 Unslop 仪表盘去 AI 味重构指令', {
      description: '包含数据保真契约 + 5 层修复顺序 + 眯眼测试标准',
    });
  };

  return (
    <div id="unslop-lab" className="mb-10 scroll-mt-16">
      <BentoTile
        eyebrow="UNSLOP DASHBOARD · BEFORE → AFTER LAB"
        title="「去 AI 味」五层重构实验室：一眼看懂专业设计的差距"
        subtitle="吸收 yasirnoori/unslop-dashboard（622 ★ · MIT）心法——在同一份真实数据契约上，逐层点击体验 Space → Color → Type → Charts 如何把油腻 AI 看板改成精密产品界面。"
        repoUrl="https://github.com/yasirnoori/unslop-dashboard"
        installCmd="git clone https://github.com/yasirnoori/unslop-dashboard.git ~/.claude/skills/unslop-dashboard"
        badge="5 层手术 + 眯眼测试"
        theme={darkMode ? 'dark' : 'light'}
      >
        <div className="flex flex-col gap-4">
          {/* Controls Strip: 5-Layer Surgery Stepper + Squint Test + Copy Prompt */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div
              className={`inline-flex flex-wrap items-center gap-1 rounded-full p-1 ${
                darkMode ? 'bg-white/8' : 'bg-[#ececf0]'
              }`}
            >
              {SURGERY_STEPS.map((s) => {
                const active = step === s.level;
                return (
                  <button
                    key={s.level}
                    type="button"
                    onClick={() => setStep(s.level)}
                    className={`relative cursor-pointer rounded-full px-3 py-1 text-[11.5px] font-semibold transition ${
                      active
                        ? darkMode
                          ? 'text-[#1d1d1f]'
                          : 'text-white'
                        : darkMode
                          ? 'text-[#a1a1a6] hover:text-white'
                          : 'text-[#6e6e73] hover:text-[#1d1d1f]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="unslop-step-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className={`absolute inset-0 rounded-full ${
                          darkMode ? 'bg-white' : 'bg-[#1d1d1f]'
                        }`}
                      />
                    )}
                    <span className="relative z-10">{s.short}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setStep((prev) => (prev === 0 ? 4 : 0))}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] font-semibold transition ${
                  darkMode
                    ? 'border-white/15 bg-white/8 text-white hover:bg-white/15'
                    : 'border-black/10 bg-white text-[#1d1d1f] hover:bg-[#f5f5f7]'
                }`}
              >
                <Sparkles className="h-3 w-3" />
                {step === 0 ? '一键看精修版' : '对比 AI 原稿'}
              </button>

              <button
                type="button"
                onClick={() => setSquint((v) => !v)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] font-semibold transition ${
                  squint
                    ? darkMode
                      ? 'border-white bg-white text-[#1d1d1f]'
                      : 'border-[#1d1d1f] bg-[#1d1d1f] text-white'
                    : darkMode
                      ? 'border-white/15 bg-white/8 text-white hover:bg-white/15'
                      : 'border-black/10 bg-white text-[#1d1d1f] hover:bg-[#f5f5f7]'
                }`}
              >
                {squint ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                眯眼测试 {squint ? 'ON' : 'OFF'}
              </button>

              <button
                type="button"
                onClick={handleCopyPrompt}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-[11.5px] font-semibold transition ${
                  darkMode ? 'btn-apple-dark' : 'btn-apple-primary'
                }`}
              >
                <Copy className="h-3 w-3" /> 复制改版指令
              </button>
            </div>
          </div>

          {/* Current Layer Diagnosis Banner */}
          <div
            className={`flex flex-wrap items-center justify-between gap-2 rounded-[16px] px-4 py-2.5 text-[12px] ${
              darkMode
                ? 'border border-white/10 bg-white/[0.04] text-slate-200'
                : 'border border-black/[0.06] bg-[#f6f7fa] text-[#1d1d1f]'
            }`}
          >
            <div>
              <span className="font-bold">{currentMeta.title}</span>
              <span className="mx-2 opacity-35">|</span>
              <span className={darkMode ? 'text-[#a1a1a6]' : 'text-[#5e5e60]'}>
                {currentMeta.reason}
              </span>
            </div>
            {squint && (
              <span className="shrink-0 rounded-full bg-[#168356]/15 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#168356]">
                已模糊：观察数字是否第一眼跳出
              </span>
            )}
          </div>

          {/* LIVE TRANSFORMING DASHBOARD CANVAS (explicit light ink so night mode never washes text out) */}
          <div
            className={`overflow-hidden rounded-[22px] border text-[#111111] transition-all duration-500 ${
              hasColor
                ? 'border-[#e5e7eb] bg-white shadow-xs'
                : 'border-indigo-200 bg-gradient-to-br from-[#eef2ff] via-[#f5f3ff] to-[#ecfeff] shadow-[0_18px_40px_-14px_rgba(99,102,241,0.32)]'
            }`}
          >
            <div
              className="transition-all duration-300"
              style={{ filter: squint ? 'blur(3.6px)' : 'none' }}
            >
              {/* Top App Bar */}
              <div
                className={`flex flex-wrap items-center justify-between gap-2.5 border-b transition-all duration-300 ${
                  hasColor
                    ? 'border-[#e5e7eb] bg-white'
                    : 'border-indigo-200/80 bg-white/75 backdrop-blur'
                } ${hasSpace ? 'px-5 py-3' : 'px-3 py-4'}`}
              >
                <div className="flex items-center gap-2 text-[12.5px]">
                  <span className={hasColor ? 'text-[#6b7280]' : 'font-semibold text-indigo-500'}>
                    Workspace
                  </span>
                  <span className="text-[#9ca3af]">/</span>
                  <span className="font-semibold text-[#111111]">Budget Overview</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Search */}
                  <div
                    className={`flex items-center gap-1.5 text-[12px] transition-all ${
                      hasColor
                        ? 'h-8 rounded-[6px] bg-[#f1f3f7] px-2.5 text-[#5e5e60]'
                        : 'h-8 rounded-full border-2 border-indigo-300 bg-white px-3 text-indigo-400 shadow-sm'
                    }`}
                  >
                    <Search className="h-3.5 w-3.5" />
                    <span>Search bills...</span>
                    {hasCharts && (
                      <kbd className="ml-2 rounded-[4px] bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#373d49]">
                        ⌘K
                      </kbd>
                    )}
                  </div>

                  {/* Secondary Actions: Competing bordered buttons in Before -> Quiet ghost icon+text in After */}
                  <span
                    className={`inline-flex items-center gap-1.5 text-[12px] font-medium transition-all ${
                      hasColor
                        ? 'h-8 rounded-[6px] px-2 text-[#5e5e60]'
                        : 'h-8 rounded-lg border border-purple-400 bg-purple-600 px-3 text-white shadow-md'
                    }`}
                  >
                    <Filter className="h-3.5 w-3.5" /> Filter
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 text-[12px] font-medium transition-all ${
                      hasColor
                        ? 'h-8 rounded-[6px] px-2 text-[#5e5e60]'
                        : 'h-8 rounded-lg border border-cyan-500 bg-cyan-600 px-3 text-white shadow-md'
                    }`}
                  >
                    <Download className="h-3.5 w-3.5" /> Export
                  </span>

                  {/* Single Primary CTA */}
                  <span
                    className={`inline-flex items-center gap-1 text-[12px] font-semibold transition-all ${
                      hasColor
                        ? 'h-8 rounded-[6px] bg-[#1d1d1f] px-3 text-white'
                        : 'h-8 rounded-lg bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 px-3.5 text-white shadow-lg'
                    }`}
                  >
                    <Plus className="h-3.5 w-3.5" /> New Bill
                  </span>
                </div>
              </div>

              {/* Page Body */}
              <div className={hasSpace ? 'p-5' : 'px-3 py-5'}>
                {/* Page Head: Loud in AI Slop -> Quiet 18px in Unslop so KPI numbers lead */}
                <div className={hasSpace ? 'mb-4' : 'mb-6 ml-2'}>
                  <h4
                    className={`m-0 transition-all duration-300 ${
                      hasType
                        ? 'text-[18px] font-semibold tracking-[-0.02em] text-[#111111]'
                        : 'bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-[26px] font-black tracking-tight text-transparent'
                    }`}
                  >
                    Monthly Cash & Bills
                  </h4>
                  <p className="mt-0.5 mb-0 text-[13px] text-[#6b7280]">
                    October 2027 · Real-time ledger snapshot
                  </p>
                </div>

                {/* 3 KPI Stat Cards */}
                <div
                  className={`grid grid-cols-1 md:grid-cols-3 ${
                    hasSpace ? 'gap-3' : 'gap-6'
                  }`}
                >
                  {/* KPI 1: Balance Overview + Dot Chart */}
                  <div
                    className={`flex flex-col justify-between transition-all duration-300 ${
                      hasColor
                        ? 'rounded-[16px] border border-[#e5e7eb] bg-white'
                        : 'rounded-[22px] border-2 border-indigo-200 bg-white shadow-[0_14px_28px_-10px_rgba(99,102,241,0.28)]'
                    } ${hasSpace ? 'p-4' : 'p-6'}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#5e5e60]">
                        <TrendingUp
                          className={`h-4 w-4 ${hasColor ? 'text-[#d97706]' : 'text-indigo-500'}`}
                        />
                        Balance overview
                      </span>
                      <span
                        className={`inline-flex items-center gap-0.5 font-mono text-[11.5px] font-medium ${
                          hasColor
                            ? 'rounded-[5px] bg-[#f2f4f7] px-1.5 py-0.5 text-[#111111]'
                            : 'rounded-full bg-emerald-500 px-2.5 py-0.5 text-white shadow'
                        }`}
                      >
                        <span className={hasColor ? 'text-[#187a33]' : 'text-white'}>↑</span>8.2%
                      </span>
                    </div>

                    <div
                      className={`mt-3 font-mono tabular-nums transition-all duration-300 ${
                        hasType
                          ? 'text-[34px] leading-[1.08] font-semibold tracking-[-0.04em] text-[#111111]'
                          : 'text-[21px] font-medium text-indigo-950'
                      }`}
                    >
                      $24,580
                    </div>
                    <div className="mt-1 text-[12.5px] text-[#6b7280]">Total liquid balance</div>

                    {/* Chart slot: Decorative cluttered gradient area -> Unslop Dot Chart */}
                    <div className="mt-4 h-[38px] w-full">
                      {hasCharts ? (
                        <svg
                          viewBox="0 0 140 36"
                          className="h-full w-full"
                          role="img"
                          aria-label="14-day activity dot chart"
                        >
                          {DOT_SERIES.map((v, i) => {
                            const focal = i >= 10;
                            return Array.from({ length: v }, (_, k) => (
                              <circle
                                key={`${i}-${k}`}
                                cx={i * 10 + 5}
                                cy={33 - k * 7}
                                r={2.2}
                                fill={focal ? '#d97706' : '#d6d6d8'}
                              />
                            ));
                          })}
                        </svg>
                      ) : (
                        <svg viewBox="0 0 140 36" className="h-full w-full" aria-hidden="true">
                          <path
                            d="M0 30 Q20 12 40 24 T80 14 T120 22 T140 8 L140 36 L0 36 Z"
                            fill="rgba(99,102,241,0.22)"
                          />
                          <path
                            d="M0 30 Q20 12 40 24 T80 14 T120 22 T140 8"
                            fill="none"
                            stroke="#6366f1"
                            strokeWidth="2.5"
                          />
                        </svg>
                      )}
                    </div>
                  </div>

                  {/* KPI 2: Monthly Spend + Thick Progress Bar with White Marker */}
                  <div
                    className={`flex flex-col justify-between transition-all duration-300 ${
                      hasColor
                        ? 'rounded-[16px] border border-[#e5e7eb] bg-white'
                        : 'rounded-[22px] border-2 border-purple-200 bg-white shadow-[0_14px_28px_-10px_rgba(147,51,234,0.25)]'
                    } ${hasSpace ? 'p-4' : 'px-3 py-6'}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] font-medium text-[#5e5e60]">Monthly spend</span>
                      <span
                        className={`font-mono text-[11.5px] font-medium ${
                          hasColor
                            ? 'rounded-[5px] bg-[#f2f4f7] px-1.5 py-0.5 text-[#111111]'
                            : 'rounded-full bg-purple-600 px-2.5 py-0.5 text-white'
                        }`}
                      >
                        68%
                      </span>
                    </div>

                    <div
                      className={`mt-3 font-mono tabular-nums transition-all duration-300 ${
                        hasType
                          ? 'text-[34px] leading-[1.08] font-semibold tracking-[-0.04em] text-[#111111]'
                          : 'text-[21px] font-medium text-purple-950'
                      }`}
                    >
                      $3,420
                    </div>
                    <div className="mt-1 text-[12.5px] text-[#6b7280]">of $5,000 monthly cap</div>

                    {/* Thick Progress Bar with white start marker */}
                    <div className="mt-4 flex h-[38px] items-end">
                      {hasCharts ? (
                        <div className="relative h-[14px] w-full overflow-hidden rounded-[4px] bg-[#e5e7eb]">
                          <div
                            className="relative h-full rounded-[3px] bg-[#168356]"
                            style={{ width: '68%' }}
                          >
                            <span className="absolute top-[2px] bottom-[2px] left-[2px] w-[10px] rounded-[2px] bg-white/95" />
                          </div>
                        </div>
                      ) : (
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-purple-100">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500"
                            style={{ width: '68%' }}
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* KPI 3: Cash Flow Peak + Tick Bars */}
                  <div
                    className={`flex flex-col justify-between transition-all duration-300 ${
                      hasColor
                        ? 'rounded-[16px] border border-[#e5e7eb] bg-white'
                        : 'rounded-[22px] border-2 border-cyan-200 bg-white shadow-[0_14px_28px_-10px_rgba(6,182,212,0.25)]'
                    } ${hasSpace ? 'p-4' : 'p-5'}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] font-medium text-[#5e5e60]">Cash flow peak</span>
                      <span
                        className={`text-[11px] font-medium ${
                          hasColor
                            ? 'text-[#6b7280]'
                            : 'rounded-full bg-cyan-500 px-2 py-0.5 text-white'
                        }`}
                      >
                        Peak Thu
                      </span>
                    </div>

                    <div
                      className={`mt-3 font-mono tabular-nums transition-all duration-300 ${
                        hasType
                          ? 'text-[34px] leading-[1.08] font-semibold tracking-[-0.04em] text-[#111111]'
                          : 'text-[21px] font-medium text-cyan-950'
                      }`}
                    >
                      $6,840
                    </div>
                    <div className="mt-1 text-[12.5px] text-[#6b7280]">18-day settlement window</div>

                    {/* Tick Bars Chart */}
                    <div className="mt-4 h-[38px] w-full">
                      {hasCharts ? (
                        <svg
                          viewBox="0 0 126 38"
                          className="h-full w-full"
                          role="img"
                          aria-label="18-day cash flow tick bars"
                        >
                          {TICK_SERIES.map((v, i) => {
                            const h = Math.max(4, Math.round((v / 52) * 34));
                            const focal = i >= 8 && i <= 12;
                            return (
                              <line
                                key={i}
                                x1={i * 7 + 3.5}
                                x2={i * 7 + 3.5}
                                y1={37}
                                y2={37 - h}
                                stroke={focal ? '#1d1d1f' : '#cfcfd2'}
                                strokeWidth="2.2"
                                strokeLinecap="round"
                              />
                            );
                          })}
                        </svg>
                      ) : (
                        <div className="flex h-full items-end gap-1">
                          {TICK_SERIES.slice(0, 12).map((v, i) => (
                            <span
                              key={i}
                              className="flex-1 rounded-t bg-gradient-to-t from-cyan-500 to-indigo-400"
                              style={{ height: `${Math.round((v / 52) * 100)}%` }}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Board Column: Soft #f9f9fb grouping + 4px WCAG AA status pills */}
                <div
                  className={`mt-4 transition-all duration-300 ${
                    hasColor
                      ? 'rounded-[12px] bg-[#f9f9fb] p-2'
                      : 'rounded-[20px] border-2 border-dashed border-indigo-300 bg-white/60 p-4'
                  }`}
                >
                  <div className="mb-2 flex items-center justify-between px-1.5">
                    <div className="flex items-center gap-2 text-[13px] font-semibold text-[#111111]">
                      <span>Active Bills</span>
                      <span
                        className={`inline-flex h-[18px] min-w-[18px] items-center justify-center px-1.5 font-mono text-[10px] font-semibold ${
                          hasColor
                            ? 'rounded-[5px] border border-[#e5e7eb] bg-white text-[#374151]'
                            : 'rounded-full bg-indigo-600 text-white'
                        }`}
                      >
                        3
                      </span>
                    </div>
                    <span className="text-[11.5px] text-[#6b7280]">Sorted by due date</span>
                  </div>

                  <div className={`grid grid-cols-1 md:grid-cols-3 ${hasSpace ? 'gap-2' : 'gap-5'}`}>
                    {INVOICES.map((inv) => {
                      const pillCls = hasColor
                        ? inv.statusKind === 'ok'
                          ? 'rounded-[4px] bg-[#e4f9eb] text-[#187a33]'
                          : inv.statusKind === 'wait'
                            ? 'rounded-[4px] bg-[#fef3c7] text-[#a15600]'
                            : 'rounded-[4px] bg-[#ffe9ea] text-[#c4262e]'
                        : inv.statusKind === 'ok'
                          ? 'rounded-full bg-green-500 text-white shadow'
                          : inv.statusKind === 'wait'
                            ? 'rounded-full bg-amber-400 text-white shadow'
                            : 'rounded-full bg-rose-500 text-white shadow';

                      const StatusIcon =
                        inv.statusKind === 'ok'
                          ? CheckCircle2
                          : inv.statusKind === 'wait'
                            ? Clock
                            : AlertCircle;

                      return (
                        <article
                          key={inv.id}
                          className={`transition-all duration-300 ${
                            hasColor
                              ? 'rounded-[10px] border border-[#e5e7eb] bg-white p-3'
                              : 'rounded-[18px] border-2 border-indigo-200 bg-white p-4 shadow-md'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[11px] font-medium tracking-[0.04em] text-[#6b7280] uppercase">
                              {inv.tag}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 px-1.5 py-0.5 text-[11px] font-medium ${pillCls}`}
                            >
                              <StatusIcon className="h-3 w-3" />
                              {inv.status}
                            </span>
                          </div>

                          <div className="mt-3 text-[14.5px] font-normal text-[#5e5e60]">
                            {inv.title}
                          </div>
                          <div
                            className={`mt-1 font-mono tabular-nums ${
                              hasType
                                ? 'text-[20px] font-semibold tracking-[-0.02em] text-[#111111]'
                                : 'text-[15px] font-medium text-indigo-900'
                            }`}
                          >
                            {inv.amount}
                          </div>

                          <div className="mt-3 flex items-center justify-between border-t border-[#e5e7eb] pt-2.5 text-[11.5px]">
                            <span className="font-medium text-[#111111]">{inv.due}</span>
                            <span className="text-[#6b7280]">{inv.note}</span>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Data Fidelity Contract Verification Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[#86868b]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#168356]" />
              数据保真契约：3 项 KPI + 3 条账单金额 / 状态 / 日期在 5 步重构中 100% 零篡改 · 0 编造指标
            </span>
            <span className="font-mono text-[10.5px]">
              来源：yasirnoori/unslop-dashboard（MIT）
            </span>
          </div>
        </div>
      </BentoTile>
    </div>
  );
}
