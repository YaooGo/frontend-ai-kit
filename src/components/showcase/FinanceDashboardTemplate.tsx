import { useState, type PointerEvent } from 'react';
import NumberFlow from '@number-flow/react';
import { motion } from 'motion/react';
import Avatar from 'boring-avatars';
import { toast } from 'sonner';
import { ArrowUpRight, Copy, ExternalLink, Plus, Send, Sparkles } from 'lucide-react';
import { AppleReveal } from '../apple/AppleReveal';

interface FinanceDashboardTemplateProps {
  darkMode: boolean;
  onSelectOpalinePalette: () => void;
  embedded?: boolean;
}

const NAV_TABS = ['Overview', 'Cash flow', 'Cards', 'Budget'] as const;
const BALANCE_MODES = [
  {
    id: 'general',
    label: 'General',
    net: 4160,
    delta: 13.0,
    bars: [42, 58, 48, 72, 66, 88],
    orbAngle: '132deg',
  },
  {
    id: 'expenses',
    label: 'Expenses',
    net: 2138,
    delta: -4.2,
    bars: [65, 52, 74, 46, 58, 44],
    orbAngle: '215deg',
  },
  {
    id: 'income',
    label: 'Income',
    net: 8120,
    delta: 18.6,
    bars: [54, 62, 68, 76, 82, 96],
    orbAngle: '48deg',
  },
] as const;

const SPENDING_SLICES = [
  { id: 'home', label: 'Home', amount: 719, color: '#9B8AFB' },
  { id: 'groceries', label: 'Groceries', amount: 520, color: '#6CC4A1' },
  { id: 'dining', label: 'Dining', amount: 410, color: '#F6A57B' },
  { id: 'shopping', label: 'Shopping', amount: 300, color: '#7BB6F9' },
  { id: 'transport', label: 'Transport', amount: 189, color: '#E28CC9' },
];

const CONTACTS = [
  { name: 'Sarah', handle: 'Monzo ••42' },
  { name: 'Leo', handle: 'Wise ••19' },
  { name: 'Maya', handle: 'Mercury ••88' },
  { name: 'Alex', handle: 'Chase ••04' },
  { name: 'Mina', handle: 'Revolut ••73' },
];

interface ActivityRow {
  id: string;
  merchant: string;
  category: string;
  amount: number;
  time: string;
}

const INITIAL_ACTIVITY: ActivityRow[] = [
  { id: 'a1', merchant: 'Linear Orbit', category: 'Software', amount: -16.0, time: 'Today' },
  { id: 'a2', merchant: 'Stripe Payout', category: 'Income', amount: 1240.0, time: 'Yesterday' },
  { id: 'a3', merchant: 'Blue Bottle', category: 'Dining', amount: -14.5, time: 'Dec 30' },
];

export const OPALINE_CLONE_PROMPT = `请按 Frontend AI Kit 的「珠光金融白（opaline-pearl）」整页样板 1:1 复刻一个个人财务仪表盘：
1. 视觉规范：雾白画布 #F3F4F7 + 纯白大圆角卡片 #FFFFFF + 1px 细描边 + 严格同心圆角（R28 -> p8 -> r20 -> r12）与 4px/8px 间距；顶部使用哑光石墨黑胶囊激活态（#1D1D1F），仅在银行卡与珠光球处克制点缀柔珠光粉紫渐变（#E8C5F8 / #B998FF / #F7C7A8），正文严格满足 WCAG AA。
2. 必用开源组件栈（禁止手搓）：
   - 数字滚动：@number-flow/react（余额、预算剩余、分类支出金额，强制 tabular-nums）
   - 胶囊滑块与图表过渡：motion（layoutId 顶栏切换、柱状图与珠光球平滑形变）
   - 快捷转账头像：boring-avatars（联动主题色生成）
   - 交互回执：sonner（转账与新建操作堆叠提示）
3. 三栏 Bento 骨架：左栏 Balance（珠光球 + General/Expenses/Income 切换 + 柱状图）、中栏 Monthly Budget 进度条 + 可点击高亮的 Spending 环形图、右栏珠光渐变 Debit Card（带光标 3D 反光）+ Quick Transfer 快捷转账 + Recent Activity 实时流水。
4. 源码参考：https://github.com/YaooGo/frontend-ai-kit/blob/main/src/components/showcase/FinanceDashboardTemplate.tsx`;

export function FinanceDashboardTemplate({
  darkMode,
  onSelectOpalinePalette,
  embedded = false,
}: FinanceDashboardTemplateProps) {
  const [navTab, setNavTab] = useState<(typeof NAV_TABS)[number]>('Overview');
  const [balMode, setBalMode] = useState<(typeof BALANCE_MODES)[number]['id']>('general');
  const [activeSlice, setActiveSlice] = useState<string | null>(null);
  const [selectedContact, setSelectedContact] = useState(CONTACTS[0].name);
  const [cardBalance, setCardBalance] = useState(4862.4);
  const [budgetSpent, setBudgetSpent] = useState(2138);
  const [activity, setActivity] = useState<ActivityRow[]>(INITIAL_ACTIVITY);
  const [cardTilt, setCardTilt] = useState({ rx: 0, ry: 0, gx: 30, gy: 25 });

  const currentBal = BALANCE_MODES.find((b) => b.id === balMode)!;
  const totalSpending = SPENDING_SLICES.reduce((acc, s) => acc + s.amount, 0);
  const highlightedSlice = SPENDING_SLICES.find((s) => s.id === activeSlice) || null;
  const budgetLimit = 4000;
  const budgetPct = Math.min(100, Math.round((budgetSpent / budgetLimit) * 100));

  const handleCardMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setCardTilt({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 12,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handleQuickSend = () => {
    const sendAmt = 120;
    setCardBalance((b) => Math.max(0, +(b - sendAmt).toFixed(2)));
    setBudgetSpent((s) => s + sendAmt);
    setActivity((prev) => [
      {
        id: `tx-${Date.now()}`,
        merchant: `Transfer · ${selectedContact}`,
        category: 'Quick Transfer',
        amount: -sendAmt,
        time: 'Just now',
      },
      ...prev.slice(0, 2),
    ]);
    toast.success(`已向 ${selectedContact} 转账 $${sendAmt}.00`, {
      description: '余额、预算进度与流水已通过 NumberFlow 实时同步',
    });
  };

  const copyClonePrompt = () => {
    navigator.clipboard?.writeText(OPALINE_CLONE_PROMPT);
    onSelectOpalinePalette();
    toast.success('已复制 1:1 复刻指令，并同步选用「珠光金融白」配色', {
      description: '直接粘贴给 Claude Code / Cursor / Codex / Antigravity',
    });
  };

  // Compute SVG donut segments (circumference = 2 * pi * 42 = 263.89)
  const C = 263.89;
  let offsetAcc = 0;
  const donutSegments = SPENDING_SLICES.map((s) => {
    const len = (s.amount / totalSpending) * C;
    const seg = { ...s, len: Math.max(6, len - 4), dashOffset: -offsetAcc };
    offsetAcc += len;
    return seg;
  });

  const dashboardFrame = (
    /* Crisp Light Opaline Pearl Dashboard Frame (explicit ink so night sky never washes text out) */
    <div className="overflow-hidden rounded-[32px] border border-white/75 bg-[#f3f4f7] p-3 text-[#1d1d1f] shadow-[0_30px_70px_-28px_rgba(15,23,42,0.32)] sm:p-4">
          {/* Top App Navigation Strip */}
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3 rounded-[22px] border border-black/[0.05] bg-white px-4 py-2.5">
            <div className="flex items-center gap-2.5">
              <span
                className="h-6 w-6 rounded-full shadow-inner"
                style={{
                  background: 'conic-gradient(from 120deg, #e8c5f8, #b998ff, #f7c7a8, #c2e7ff, #e8c5f8)',
                }}
              />
              <span className="text-[14px] font-bold tracking-[-0.02em] text-[#1d1d1f]">opaline</span>
              <span className="hidden rounded-full bg-[#f3f4f7] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#6e6e73] sm:inline">
                MIT · 1:1 Template
              </span>
            </div>

            {/* Motion Shared-Pill Segmented Nav */}
            <div className="inline-flex flex-wrap items-center gap-0.5 rounded-full bg-[#f3f4f7] p-1">
              {NAV_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setNavTab(tab)}
                  className={`relative z-10 cursor-pointer rounded-full px-3 py-1 text-[11.5px] font-semibold transition-colors ${
                    navTab === tab ? 'text-white' : 'text-[#6e6e73] hover:text-[#1d1d1f]'
                  }`}
                >
                  {navTab === tab && (
                    <motion.span
                      layoutId="opalineNavPill"
                      transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#1d1d1f]"
                    />
                  )}
                  {tab}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setCardBalance((b) => +(b + 250).toFixed(2));
                toast.success('模拟入账 +$250.00');
              }}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#1d1d1f] px-3.5 py-1.5 text-[11.5px] font-semibold text-white transition hover:bg-[#323236]"
            >
              <Plus className="h-3.5 w-3.5" /> New
            </button>
          </div>

          {/* 3-Column Bento Dashboard Grid */}
          <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-12">
            {/* Column 1 (4 cols): Balance + Iridescent Pearl Orb + Bars */}
            <div className="flex flex-col justify-between gap-4 rounded-[24px] border border-black/[0.05] bg-white p-5 lg:col-span-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[12px] font-semibold text-[#6e6e73]">Balance · {navTab}</div>
                  <div className="mt-1 text-[32px] leading-none font-bold tracking-[-0.04em] text-[#1d1d1f] tabular-nums">
                    <NumberFlow
                      locales="en-US"
                      value={currentBal.net}
                      format={{ style: 'currency', currency: 'USD', minimumFractionDigits: 2 }}
                    />
                  </div>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-bold ${
                    currentBal.delta >= 0
                      ? 'bg-[#168356]/10 text-[#168356]'
                      : 'bg-amber-500/12 text-amber-700'
                  }`}
                >
                  {currentBal.delta >= 0 ? '+' : ''}
                  <NumberFlow value={currentBal.delta} format={{ minimumFractionDigits: 1 }} />%
                </span>
              </div>

              {/* Morphing Iridescent Opaline Pearl Orb */}
              <div className="flex items-center justify-center py-2">
                <motion.div
                  animate={{
                    rotate: balMode === 'general' ? 0 : balMode === 'expenses' ? 95 : 190,
                    scale: balMode === 'income' ? 1.05 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 180, damping: 20 }}
                  className="relative flex h-24 w-24 items-center justify-center rounded-full shadow-[0_18px_36px_-14px_rgba(147,112,219,0.45)]"
                  style={{
                    background: `conic-gradient(from ${currentBal.orbAngle}, #f6d5f7, #b998ff, #f9c6a3, #c8e5ff, #f6d5f7)`,
                  }}
                >
                  <div className="h-11 w-11 rounded-full bg-white shadow-[inset_0_2px_6px_rgba(15,23,42,0.12)]" />
                  <Sparkles className="pointer-events-none absolute -top-1 -right-1 h-4 w-4 text-[#9B8AFB]" />
                </motion.div>
              </div>

              {/* Mode Switcher + Animated Mini Bar Chart */}
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-3 gap-1 rounded-full bg-[#f3f4f7] p-1">
                  {BALANCE_MODES.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setBalMode(m.id)}
                      className={`cursor-pointer rounded-full py-1 text-[11px] font-semibold transition ${
                        balMode === m.id
                          ? 'bg-white text-[#1d1d1f] shadow-xs'
                          : 'text-[#6e6e73] hover:text-[#1d1d1f]'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                <div className="grid h-16 grid-cols-6 items-end gap-2 px-1">
                  {currentBal.bars.map((val, idx) => (
                    <div key={idx} className="flex h-full flex-col items-center justify-end gap-1">
                      <motion.div
                        animate={{ height: `${val}%` }}
                        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                        className={`w-full rounded-t-[6px] ${
                          idx === 5 ? 'bg-[#1d1d1f]' : 'bg-[#e5e7ef]'
                        }`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Column 2 (4 cols): Monthly Budget + Interactive Spending Donut */}
            <div className="flex flex-col gap-3.5 lg:col-span-4">
              {/* Monthly Budget */}
              <div className="rounded-[24px] border border-black/[0.05] bg-white p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] font-bold">Monthly budget</span>
                    <span className="rounded-full bg-[#168356]/10 px-2 py-0.5 text-[10px] font-bold text-[#168356]">
                      On pace
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-[#6e6e73] tabular-nums">{budgetPct}%</span>
                </div>

                <div className="mt-2.5 flex items-baseline justify-between font-mono tabular-nums">
                  <div>
                    <span className="text-[18px] font-bold text-[#1d1d1f]">
                      <NumberFlow locales="en-US" value={budgetSpent} format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }} />
                    </span>
                    <span className="text-[11.5px] text-[#86868b]"> / $4,000</span>
                  </div>
                  <div className="text-right text-[11px] text-[#6e6e73]">
                    余{' '}
                    <strong className="text-[#1d1d1f]">
                      <NumberFlow
                        locales="en-US"
                        value={Math.max(0, budgetLimit - budgetSpent)}
                        format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
                      />
                    </strong>
                  </div>
                </div>

                <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[#f3f4f7]">
                  <motion.div
                    animate={{ width: `${budgetPct}%` }}
                    transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                    className="h-full rounded-full"
                    style={{
                      background: 'linear-gradient(90deg, #9B8AFB 0%, #F6A57B 100%)',
                    }}
                  />
                </div>
              </div>

              {/* Spending Donut */}
              <div className="flex flex-1 flex-col justify-between gap-4 rounded-[24px] border border-black/[0.05] bg-white p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[13.5px] font-bold">Spending breakdown</div>
                    <div className="text-[11px] text-[#86868b]">悬停或点选分类高亮环形弧</div>
                  </div>
                  <span className="rounded-full bg-[#f3f4f7] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#4b5568]">
                    December
                  </span>
                </div>

                <div className="my-auto flex items-center justify-between gap-4 py-2">
                  <div className="relative flex h-32 w-32 shrink-0 items-center justify-center">
                    <svg viewBox="0 0 112 112" className="h-32 w-32 -rotate-90">
                      {donutSegments.map((seg) => {
                        const isDimmed = activeSlice !== null && activeSlice !== seg.id;
                        return (
                          <circle
                            key={seg.id}
                            cx="56"
                            cy="56"
                            r="42"
                            fill="none"
                            stroke={seg.color}
                            strokeWidth={activeSlice === seg.id ? 13 : 10}
                            strokeLinecap="round"
                            strokeDasharray={`${seg.len} ${C}`}
                            strokeDashoffset={seg.dashOffset}
                            opacity={isDimmed ? 0.25 : 1}
                            onMouseEnter={() => setActiveSlice(seg.id)}
                            onMouseLeave={() => setActiveSlice(null)}
                            className="cursor-pointer transition-all duration-200"
                          />
                        );
                      })}
                    </svg>
                    <div className="pointer-events-none absolute text-center">
                      <div className="text-[10px] font-semibold text-[#86868b]">
                        {highlightedSlice ? highlightedSlice.label : 'Total'}
                      </div>
                      <div className="font-mono text-[15px] font-bold text-[#1d1d1f] tabular-nums">
                        <NumberFlow
                          locales="en-US"
                          value={highlightedSlice ? highlightedSlice.amount : totalSpending}
                          format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col gap-1.5">
                    {SPENDING_SLICES.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onMouseEnter={() => setActiveSlice(s.id)}
                        onMouseLeave={() => setActiveSlice(null)}
                        onClick={() => setActiveSlice((cur) => (cur === s.id ? null : s.id))}
                        className={`flex cursor-pointer items-center justify-between rounded-[9px] px-2.5 py-1.5 text-[12px] transition ${
                          activeSlice === s.id ? 'bg-[#f3f4f7] font-semibold' : 'hover:bg-[#f8f9fb]'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5 text-[#4b5568]">
                          <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
                          {s.label}
                        </span>
                        <span className="font-mono font-semibold text-[#1d1d1f] tabular-nums">
                          ${s.amount}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-[14px] bg-[#f6f7fa] px-3.5 py-2 text-[11px] text-[#6e6e73]">
                  <span>同比上月节省</span>
                  <span className="font-mono font-bold text-[#168356]">+$312.00</span>
                </div>
              </div>
            </div>

            {/* Column 3 (4 cols): Opaline Pearl Debit Card + Quick Transfer + Activity */}
            <div className="flex flex-col gap-3.5 lg:col-span-4">
              {/* Iridescent Opaline Pearl Debit Card */}
              <div style={{ perspective: '700px' }}>
                <div
                  onPointerMove={handleCardMove}
                  onPointerLeave={() => setCardTilt({ rx: 0, ry: 0, gx: 30, gy: 25 })}
                  style={{
                    transform: `rotateX(${cardTilt.rx}deg) rotateY(${cardTilt.ry}deg)`,
                    transition: 'transform 140ms ease-out',
                    background:
                      'linear-gradient(135deg, #fbe0cb 0%, #e4c6f6 48%, #b9a4ff 100%)',
                  }}
                  className="relative overflow-hidden rounded-[22px] p-4 text-[#1d1d1f] shadow-[0_18px_36px_-18px_rgba(139,92,246,0.45)] ring-1 ring-white/80"
                >
                  <div
                    className="pointer-events-none absolute inset-0 opacity-75"
                    style={{
                      background: `radial-gradient(200px circle at ${cardTilt.gx}% ${cardTilt.gy}%, rgba(255,255,255,0.65), transparent 68%)`,
                    }}
                  />
                  <div className="relative z-10 flex items-center justify-between text-[11px] font-semibold">
                    <span className="opacity-80">Everyday Debit</span>
                    <span className="rounded-full bg-white/55 px-2 py-0.5 font-mono text-[10px] font-bold backdrop-blur">
                      opaline
                    </span>
                  </div>
                  <div className="relative z-10 mt-4 font-mono text-[26px] leading-none font-bold tracking-[-0.03em] tabular-nums">
                    <NumberFlow
                      locales="en-US"
                      value={cardBalance}
                      format={{ style: 'currency', currency: 'USD', minimumFractionDigits: 2 }}
                    />
                  </div>
                  <div className="relative z-10 mt-4 flex items-center justify-between font-mono text-[11px] opacity-80">
                    <span>•••• 8941</span>
                    <span>04 / 29</span>
                  </div>
                </div>
              </div>

              {/* Quick Transfer (Boring Avatars + Live Send) */}
              <div className="rounded-[24px] border border-black/[0.05] bg-white p-4">
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="text-[12.5px] font-bold">Quick transfer</span>
                  <span className="font-mono text-[10.5px] text-[#86868b]">{selectedContact}</span>
                </div>
                <div className="mb-3 flex items-center justify-between gap-1.5">
                  {CONTACTS.map((c) => {
                    const active = selectedContact === c.name;
                    return (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setSelectedContact(c.name)}
                        title={`${c.name} · ${c.handle}`}
                        className={`flex cursor-pointer flex-col items-center gap-1 rounded-full p-0.5 transition ${
                          active ? 'scale-105 ring-2 ring-[#1d1d1f]' : 'opacity-75 hover:opacity-100'
                        }`}
                      >
                        <Avatar
                          size={34}
                          name={c.name}
                          variant="beam"
                          colors={['#1d1d1f', '#b998ff', '#f6a57b', '#6cc4a1', '#f3f4f7']}
                        />
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={handleQuickSend}
                  className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-[12px] bg-[#1d1d1f] py-2 text-[12px] font-semibold text-white transition hover:bg-[#323236]"
                >
                  <Send className="h-3.5 w-3.5" /> 给 {selectedContact} 快捷转账 $120
                </button>
              </div>

              {/* Recent Activity */}
              <div className="rounded-[24px] border border-black/[0.05] bg-white p-3.5">
                <div className="mb-2 flex items-center justify-between px-1">
                  <span className="text-[12px] font-bold">Last transactions</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#86868b]" />
                </div>
                <div className="flex flex-col gap-1.5">
                  {activity.map((row) => (
                    <div
                      key={row.id}
                      className="flex items-center justify-between rounded-[12px] bg-[#f6f7fa] px-3 py-1.5 text-[11.5px]"
                    >
                      <div className="min-w-0">
                        <div className="truncate font-semibold text-[#1d1d1f]">{row.merchant}</div>
                        <div className="text-[10px] text-[#86868b]">{row.time}</div>
                      </div>
                      <span
                        className={`shrink-0 font-mono font-bold tabular-nums ${
                          row.amount > 0 ? 'text-[#168356]' : 'text-[#1d1d1f]'
                        }`}
                      >
                        {row.amount > 0 ? '+' : '-'}${Math.abs(row.amount).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
  );

  if (embedded) {
    return dashboardFrame;
  }

  return (
    <section
      id="live-template"
      className={`w-full py-20 transition-colors duration-700 sm:py-24 ${
        darkMode ? 'text-[#f5f7fc]' : 'text-[#1d1d1f]'
      }`}
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <AppleReveal className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[720px]">
            <div className="mb-2 inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.08em] text-[#86868b] uppercase">
              <span>LIVE TEMPLATE · OPALINE PEARL (MIT FREE)</span>
            </div>
            <h2
              className={`m-0 text-[32px] leading-[1.08] font-bold tracking-[-0.038em] sm:text-[46px] ${
                darkMode ? 'apple-headline-dark' : 'apple-headline-light'
              }`}
            >
              珠光金融仪表盘样板。
            </h2>
            <p className={`mt-2.5 mb-0 text-[14.5px] leading-relaxed ${darkMode ? 'text-[#a1a1a6]' : 'text-[#6e6e73]'}`}>
              免登录、纯 MIT 开源——融合 <strong>NumberFlow + Motion + Boring Avatars + 同心圆角</strong>，点一点切收支、悬停环形图、试一笔快捷转账，喜欢直接复制指令让 AI 1:1 复刻。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={copyClonePrompt}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-semibold transition ${
                darkMode ? 'btn-apple-dark' : 'btn-apple-primary'
              }`}
            >
              <Copy className="h-3.5 w-3.5" /> 复制 1:1 复刻指令给 AI
            </button>
            <a
              href="https://github.com/YaooGo/frontend-ai-kit/blob/main/src/components/showcase/FinanceDashboardTemplate.tsx"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1 rounded-full border px-3.5 py-2 text-[12px] font-semibold no-underline transition ${
                darkMode
                  ? 'border-white/15 bg-white/8 text-white hover:bg-white/15'
                  : 'border-black/10 bg-white/80 text-[#1d1d1f] hover:bg-white'
              }`}
            >
              开源源码 <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </AppleReveal>
        {dashboardFrame}
      </div>
    </section>
  );
}
