import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Terminal,
  X,
  GitBranch,
  Activity,
} from 'lucide-react';
import { toast } from 'sonner';
import { AI_DESIGN_SKILLS, SKILL_PAIRING_GUIDE } from '../../data/kitData';
import { AppleReveal, BentoTile } from '../apple/AppleReveal';
import { UnslopCompareLab } from './UnslopCompareLab';

interface AiSkillsSectionProps {
  darkMode: boolean;
}

interface ToolCallStep {
  id: string;
  tool: string;
  summary: string;
  duration: string;
  tokens: string;
  args: string;
  result: string;
}

const TOOL_STEPS: ToolCallStep[] = [
  {
    id: 'step-1',
    tool: 'read_spec',
    summary: 'llms.txt · 读取配色与同心圆角规则',
    duration: '42ms',
    tokens: '380 tok',
    args: '{ "path": "public/llms.txt", "mode": "strict" }',
    result: '{ "palette": "fintech-precision", "radiusRule": "r = R - p", "spacing": "4px/8px" }',
  },
  {
    id: 'step-2',
    tool: 'audit_ui',
    summary: 'impeccable critique · 拦截模板味与低对比度',
    duration: '118ms',
    tokens: '610 tok',
    args: '{ "checks": ["contrast>=4.5", "no-ai-slop", "concentric-radius"] }',
    result: '{ "passed": true, "fixes": 0, "contrastMin": 12.6 }',
  },
  {
    id: 'step-3',
    tool: 'apply_motion',
    summary: 'emilkowalski/skills · 注入克制弹簧物理曲线',
    duration: '64ms',
    tokens: '290 tok',
    args: '{ "stiffness": 360, "damping": 30, "respectReducedMotion": true }',
    result: '{ "status": "applied", "components": ["ToolCallCard", "DecisionInbox"] }',
  },
];

interface DecisionItem {
  id: string;
  title: string;
  detail: string;
  approveLabel: string;
  rejectLabel: string;
}

const INITIAL_DECISIONS: DecisionItem[] = [
  {
    id: 'dec-1',
    title: '启用互补 3 件套 Skill 组合？',
    detail: '主基调（按场景 1 选）+ emilkowalski/skills + pbakaus/impeccable，避免 9 个规则互掐。',
    approveLabel: '确认套用',
    rejectLabel: '稍后配置',
  },
  {
    id: 'dec-2',
    title: '通过 shadcn 写入 ToolCallCard.tsx？',
    detail: '单文件零外部 CSS 依赖，直接落盘到 src/components/ui/tool-call-card.tsx。',
    approveLabel: '批准写入',
    rejectLabel: '仅预览',
  },
];

const WATERFALL_SPANS = [
  { id: 'w1', label: 'orchestrator.plan', kind: 'LLM', startPct: 0, widthPct: 24, ms: '180ms', cost: '$0.0021', slow: false },
  { id: 'w2', label: 'read_file(llms.txt)', kind: 'Tool', startPct: 22, widthPct: 12, ms: '42ms', cost: '$0.0000', slow: false },
  { id: 'w3', label: 'subagent.design_audit', kind: 'Agent', startPct: 32, widthPct: 48, ms: '410ms', cost: '$0.0048', slow: true },
  { id: 'w4', label: 'write_file(Hero.tsx)', kind: 'Tool', startPct: 78, widthPct: 22, ms: '148ms', cost: '$0.0015', slow: false },
];

const AGENT_TREE = [
  {
    id: 'root',
    name: 'Frontend Orchestrator',
    role: '主控调度 · claude-sonnet',
    status: 'done',
    cost: '$0.0084',
    time: '780ms',
    children: [
      { id: 'c1', name: 'Palette Researcher', role: '匹配冷静石板白 Tokens', status: 'done', cost: '$0.0018', time: '190ms' },
      { id: 'c2', name: 'Motion Engineer', role: '注入 Motion layout + NumberFlow', status: 'done', cost: '$0.0034', time: '310ms' },
      { id: 'c3', name: 'Visual Auditor', role: 'impeccable 截屏自检（零模板味）', status: 'done', cost: '$0.0032', time: '280ms' },
    ],
  },
];

export function AiSkillsSection({ darkMode }: AiSkillsSectionProps) {
  const [agentView, setAgentView] = useState<'trace' | 'waterfall' | 'tree'>('trace');
  const [treeCollapsed, setTreeCollapsed] = useState(false);
  const [expandedStep, setExpandedStep] = useState<string>('step-1');
  const [replaying, setReplaying] = useState(false);
  const [visibleSteps, setVisibleSteps] = useState<number>(TOOL_STEPS.length);
  const [decisions, setDecisions] = useState<Record<string, 'approved' | 'rejected'>>({});
  const [tierFilter, setTierFilter] = useState<'all' | 'flagship' | 'vertical'>('all');

  const filteredSkills = AI_DESIGN_SKILLS.filter((skill) =>
    tierFilter === 'all' ? true : skill.tier === tierFilter
  );

  const handleReplay = () => {
    if (replaying) return;
    setReplaying(true);
    setVisibleSteps(1);
    setExpandedStep('step-1');
    window.setTimeout(() => {
      setVisibleSteps(2);
      setExpandedStep('step-2');
    }, 340);
    window.setTimeout(() => {
      setVisibleSteps(3);
      setExpandedStep('step-3');
      setReplaying(false);
      toast.success('Agent Trace 回放完成', { description: '3 步工具调用 · 总耗时 224ms' });
    }, 720);
  };

  const handleDecision = (item: DecisionItem, choice: 'approved' | 'rejected') => {
    setDecisions((prev) => ({ ...prev, [item.id]: choice }));
    if (choice === 'approved') {
      toast.success(`已批准：${item.title}`);
    } else {
      toast(`已跳过：${item.title}`);
    }
  };

  const resetDecisions = () => {
    setDecisions({});
    toast('已重置审批收件箱');
  };

  const copySkillLink = (name: string, repoUrl: string) => {
    navigator.clipboard?.writeText(repoUrl);
    toast.success(`已复制 ${name} 仓库地址`, { description: repoUrl });
  };

  const copyTrioCombo = () => {
    const text = [
      '# 推荐防冲突 AI 前端设计 Skills 互补 4 步组合',
      '1. 大牌参考锚点（选 1 份，告别空泛形容词）：',
      '   - https://github.com/VoltAgent/awesome-design-md（挑 1 份 Apple / Linear / Stripe 的 DESIGN.md）',
      '2. 主风格基调（按场景只选 1 个，勿多开）：',
      '   - 落地页/官网：https://github.com/Leonxlnx/taste-skill 或 https://github.com/Nutlope/hallmark',
      '   - 中后台仪表盘：https://github.com/LeoStehlik/no-slop-ui',
      '   - 多端综合 UX：https://github.com/nextlevelbuilder/ui-ux-pro-max-skill',
      '3. 动效与过渡（按需选 1 个）：',
      '   - https://github.com/emilkowalski/skills 或 https://github.com/Jakubantalik/transitions.dev 或 https://github.com/greensock/gsap-skills',
      '4. 交付自查 + 跨会话记忆（常驻）：',
      '   - 自查：https://github.com/pbakaus/impeccable 或 https://github.com/vercel-labs/agent-skills',
      '   - 记忆：https://github.com/Dammyjay93/interface-design',
    ].join('\n');
    navigator.clipboard?.writeText(text);
    toast.success('已复制「防冲突互补 Skills 组合」清单');
  };

  const wellCls = darkMode
    ? 'border border-white/8 bg-[#1d1d22]'
    : 'border border-black/5 bg-[#f5f5f7]';

  const cardInnerCls = darkMode
    ? 'border border-white/10 bg-[#141418]'
    : 'border border-black/6 bg-white';

  const pillActiveCls = darkMode
    ? 'bg-white text-[#1d1d1f]'
    : 'bg-[#1d1d1f] text-white';

  const pillIdleCls = darkMode
    ? 'text-slate-300 hover:bg-white/10'
    : 'text-[#4b5568] hover:bg-black/5';

  const allDecided = INITIAL_DECISIONS.every((d) => Boolean(decisions[d.id]));

  return (
    <section
      id="ai-skills"
      className={`w-full py-24 transition-colors duration-700 sm:py-28 ${
        darkMode ? 'text-[#f5f7fc]' : 'text-[#1d1d1f]'
      }`}
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <AppleReveal className="mb-12 max-w-[760px]">
          <div className="mb-2 text-[12px] font-semibold tracking-[0.08em] text-[#86868b] uppercase">
            CHAPTER 06 · AI AGENT UI &amp; DESIGN SKILLS
          </div>
          <h2
            className={`m-0 text-[34px] leading-[1.08] font-bold tracking-[-0.038em] sm:text-[52px] ${
              darkMode ? 'apple-headline-dark' : 'apple-headline-light'
            }`}
          >
            Agent 交互组件，与 18 个反模板味 Skills。
          </h2>
          <p className={`mt-3 text-[15px] ${darkMode ? 'text-[#86868b]' : 'text-[#6e6e73]'}`}>
            收录专为 AI Agent 打造的 <strong>affectUI</strong>（全站精选开源库共 33 个），内置 <strong>Unslop 五层去 AI 味交互对比实验室</strong>，并系统沉淀 18 个高星前端设计 Skills。
          </p>
        </AppleReveal>

        {/* Spotlight Bento Tile: affectUI Live Agent Showcase (3 Flagship Views!) */}
        <div className="mb-10">
          <BentoTile
            eyebrow="affectUI · Agent UI"
            title="AI Agent 3 大招牌组件：Tool Call / 瀑布追踪 / 协作树"
            subtitle="flohoeller/affectui（2.7k ★）· React 19 单文件组件，支持 shadcn CLI 与 MCP，切换标签直看 3 种核心界面。"
            repoUrl="https://github.com/flohoeller/affectui"
            docsUrl="https://www.affectui.com"
            installCmd="npx shadcn@latest add https://www.affectui.com/r/tool-call-card.json"
            badge="MCP · 3 例可试"
            theme={darkMode ? 'dark' : 'light'}
          >
            <div className="flex flex-col gap-4">
              <div className={`inline-flex w-fit flex-wrap gap-1 rounded-full p-1 ${darkMode ? 'bg-white/8' : 'bg-[#ececf0]'}`}>
                {[
                  ['trace', 'Tool Call & 审批箱'],
                  ['waterfall', 'Trace Waterfall 瀑布图'],
                  ['tree', 'Agent Tree 协作树'],
                ].map(([k, label]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setAgentView(k as typeof agentView)}
                    className={`cursor-pointer rounded-full px-3.5 py-1 text-[11.5px] font-semibold transition ${
                      agentView === k ? pillActiveCls : pillIdleCls
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {agentView === 'trace' && (
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              {/* Left: Expandable Tool Call Cards */}
              <div className={`rounded-[22px] p-4 lg:col-span-7 ${wellCls}`}>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Terminal className="h-3.5 w-3.5 text-[#86868b]" />
                    <span className="font-mono text-[11.5px] font-bold">
                      Tool Call Trace · 3 steps
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                        darkMode
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : 'bg-[#168356]/10 text-[#168356]'
                      }`}
                    >
                      224ms · 1,280 tok
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleReplay}
                    disabled={replaying}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition disabled:opacity-50 ${
                      darkMode
                        ? 'bg-white/10 text-white hover:bg-white/18'
                        : 'bg-white text-[#1d1d1f] shadow-xs hover:bg-[#1d1d1f] hover:text-white'
                    }`}
                  >
                    <RotateCcw className={`h-3 w-3 ${replaying ? 'animate-spin' : ''}`} />
                    回放 Trace
                  </button>
                </div>

                <div className="flex flex-col gap-2">
                  {TOOL_STEPS.slice(0, visibleSteps).map((step) => {
                    const isOpen = expandedStep === step.id;
                    return (
                      <motion.div
                        key={step.id}
                        layout
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`overflow-hidden rounded-[14px] ${cardInnerCls}`}
                      >
                        <button
                          type="button"
                          onClick={() => setExpandedStep(isOpen ? '' : step.id)}
                          className="flex w-full cursor-pointer items-center justify-between gap-2 px-3.5 py-2.5 text-left"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#168356]/14 text-[#168356]">
                              <Check className="h-2.5 w-2.5 stroke-[2.8]" />
                            </span>
                            <code className="shrink-0 font-mono text-[11.5px] font-bold">
                              {step.tool}
                            </code>
                            <span className="truncate text-[12px] text-[#86868b]">
                              {step.summary}
                            </span>
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            <span className="hidden font-mono text-[10.5px] text-[#86868b] sm:inline">
                              {step.duration}
                            </span>
                            <ChevronDown
                              className={`h-3.5 w-3.5 text-[#86868b] transition-transform ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </div>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.22 }}
                              className="overflow-hidden"
                            >
                              <div
                                className={`border-t px-3.5 py-2.5 font-mono text-[11px] leading-relaxed ${
                                  darkMode
                                    ? 'border-white/8 bg-black/35 text-slate-300'
                                    : 'border-black/5 bg-[#f8f9fb] text-[#4b5568]'
                                }`}
                              >
                                <div className="mb-1 flex items-center justify-between text-[10px] text-[#86868b]">
                                  <span>ARGS · {step.tokens}</span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      navigator.clipboard?.writeText(step.result);
                                      toast.success(`已复制 ${step.tool} 返回 JSON`);
                                    }}
                                    className="inline-flex cursor-pointer items-center gap-1 hover:text-current"
                                  >
                                    <Copy className="h-2.5 w-2.5" /> 复制结果
                                  </button>
                                </div>
                                <div className="truncate opacity-85">{step.args}</div>
                                <div className="mt-1.5 text-[10px] text-[#168356]">RESULT</div>
                                <div className="truncate">{step.result}</div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Right: Decision Inbox (Human-in-the-loop Approvals) */}
              <div className={`flex flex-col justify-between gap-3 rounded-[22px] p-4 lg:col-span-5 ${wellCls}`}>
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#86868b]" />
                      <span className="font-mono text-[11.5px] font-bold">
                        Decision Inbox · 审批队列
                      </span>
                    </div>
                    {Object.keys(decisions).length > 0 && (
                      <button
                        type="button"
                        onClick={resetDecisions}
                        className="cursor-pointer text-[11px] font-semibold text-[#86868b] hover:text-current"
                      >
                        重置
                      </button>
                    )}
                  </div>

                  <div className="flex flex-col gap-2.5">
                    {INITIAL_DECISIONS.map((item) => {
                      const state = decisions[item.id];
                      return (
                        <motion.div
                          key={item.id}
                          layout
                          className={`rounded-[14px] p-3 ${cardInnerCls}`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="text-[12.5px] font-bold">{item.title}</div>
                            {state && (
                              <span
                                className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                  state === 'approved'
                                    ? darkMode
                                      ? 'bg-emerald-500/15 text-emerald-400'
                                      : 'bg-[#168356]/10 text-[#168356]'
                                    : darkMode
                                      ? 'bg-white/10 text-slate-300'
                                      : 'bg-[#f5f5f7] text-[#6e6e73]'
                                }`}
                              >
                                {state === 'approved' ? '已批准' : '已跳过'}
                              </span>
                            )}
                          </div>
                          {!state && (
                            <>
                              <p className="mt-1 mb-2.5 text-[11.5px] leading-relaxed text-[#86868b]">
                                {item.detail}
                              </p>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleDecision(item, 'approved')}
                                  className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                                    darkMode
                                      ? 'bg-white text-[#1d1d1f] hover:bg-slate-200'
                                      : 'bg-[#1d1d1f] text-white hover:bg-[#323236]'
                                  }`}
                                >
                                  <Check className="h-3 w-3" /> {item.approveLabel}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDecision(item, 'rejected')}
                                  className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
                                    darkMode
                                      ? 'border-white/12 bg-white/5 text-slate-300 hover:bg-white/12'
                                      : 'border-black/10 bg-[#f5f5f7] text-[#4b5568] hover:bg-[#e8e8ed]'
                                  }`}
                                >
                                  <X className="h-3 w-3" /> {item.rejectLabel}
                                </button>
                              </div>
                            </>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                <div
                  className={`rounded-[12px] px-3 py-2 text-[11px] ${
                    darkMode ? 'bg-white/5 text-[#a1a1a6]' : 'bg-white/80 text-[#6e6e73]'
                  }`}
                >
                  {allDecided
                    ? '✅ 所有待审批项已处理完毕，点击右上角「重置」可再次体验。'
                    : '提示：affectUI 适合搭建 Claude Code / Codex / 多 Agent 协作控制台。'}
                </div>
              </div>
            </div>
              )}

              {agentView === 'waterfall' && (
                <div className={`rounded-[22px] p-4 sm:p-5 ${wellCls}`}>
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Activity className="h-4 w-4 text-[#86868b]" />
                      <span className="font-mono text-[12px] font-bold">Trace Waterfall · 780ms Total</span>
                    </div>
                    <div className="flex items-center gap-2 font-mono text-[11px]">
                      <span className={`rounded-full px-2.5 py-0.5 font-semibold ${darkMode ? 'bg-white/10 text-slate-200' : 'bg-white text-[#1d1d1f]'}`}>
                        4 Spans
                      </span>
                      <span className={`rounded-full px-2.5 py-0.5 font-semibold ${darkMode ? 'bg-emerald-500/15 text-emerald-400' : 'bg-[#168356]/10 text-[#168356]'}`}>
                        Total $0.0084
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    {WATERFALL_SPANS.map((sp) => (
                      <div
                        key={sp.id}
                        className={`grid grid-cols-1 items-center gap-2 rounded-[14px] px-3.5 py-2.5 sm:grid-cols-[200px_1fr_110px] ${cardInnerCls}`}
                      >
                        <div className="flex items-center gap-2">
                          <span className={`rounded px-1.5 py-0.5 font-mono text-[9.5px] font-bold ${darkMode ? 'bg-white/10 text-slate-300' : 'bg-[#f5f5f7] text-[#6e6e73]'}`}>
                            {sp.kind}
                          </span>
                          <span className="truncate font-mono text-[11.5px] font-semibold">{sp.label}</span>
                        </div>

                        <div className={`relative h-5 w-full overflow-hidden rounded-full ${darkMode ? 'bg-white/6' : 'bg-[#f5f5f7]'}`}>
                          <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                            style={{
                              left: `${sp.startPct}%`,
                              width: `${sp.widthPct}%`,
                              transformOrigin: 'left',
                            }}
                            className={`absolute inset-y-1 rounded-full ${
                              sp.slow
                                ? 'bg-amber-500'
                                : darkMode
                                  ? 'bg-white/75'
                                  : 'bg-[#1d1d1f]'
                            }`}
                          />
                        </div>

                        <div className="flex items-center justify-end gap-2 font-mono text-[11px] tabular-nums">
                          <span className={sp.slow ? 'font-bold text-amber-600' : 'text-[#86868b]'}>
                            {sp.ms}
                          </span>
                          <span className="text-[#86868b]">{sp.cost}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 text-[11px] text-[#86868b]">
                    黄色进度条自动标出最慢环节（<code className="font-mono font-semibold">subagent.design_audit · 410ms</code>），一目了然看到时间与 Token 花在哪。
                  </div>
                </div>
              )}

              {agentView === 'tree' && (
                <div className={`rounded-[22px] p-4 sm:p-5 ${wellCls}`}>
                  {AGENT_TREE.map((root) => (
                    <div key={root.id} className="flex flex-col gap-3">
                      <div className={`flex flex-wrap items-center justify-between gap-2 rounded-[16px] p-3.5 ${cardInnerCls}`}>
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#168356]/12 text-[#168356]">
                            <GitBranch className="h-3.5 w-3.5" />
                          </span>
                          <div>
                            <div className="text-[13px] font-bold">{root.name}</div>
                            <div className="text-[11px] text-[#86868b]">{root.role}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 font-mono text-[11px]">
                          <span className="text-[#86868b]">{root.time}</span>
                          <span className={`rounded-full px-2 py-0.5 font-bold ${darkMode ? 'bg-emerald-500/15 text-emerald-400' : 'bg-[#168356]/10 text-[#168356]'}`}>
                            {root.cost}
                          </span>
                          <button
                            type="button"
                            onClick={() => setTreeCollapsed((c) => !c)}
                            className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ${darkMode ? 'bg-white/10 text-white' : 'bg-[#f5f5f7] text-[#1d1d1f]'}`}
                          >
                            {treeCollapsed ? '展开 3 子代理' : '折叠分支'}
                          </button>
                        </div>
                      </div>

                      <AnimatePresence initial={false}>
                        {!treeCollapsed && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="grid grid-cols-1 gap-2.5 overflow-hidden pl-4 sm:grid-cols-3 sm:pl-6"
                          >
                            {root.children.map((child) => (
                              <div key={child.id} className={`flex flex-col justify-between gap-2 rounded-[14px] p-3 ${cardInnerCls}`}>
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-[12.5px] font-bold">{child.name}</span>
                                  <span className="h-2 w-2 rounded-full bg-[#168356]" />
                                </div>
                                <div className="text-[11.5px] text-[#86868b]">{child.role}</div>
                                <div className="flex items-center justify-between border-t border-black/5 pt-2 font-mono text-[10.5px] text-[#86868b]">
                                  <span>{child.time}</span>
                                  <span className="font-semibold text-current">{child.cost}</span>
                                </div>
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </BentoTile>
        </div>

        {/* Spotlight Bento Tile 2: Unslop Dashboard Before -> After 5-Layer Lab */}
        <UnslopCompareLab darkMode={darkMode} />

        {/* 18 AI Frontend Design Skills Directory */}
        <div
          className={`rounded-[32px] p-6 sm:p-8 ${
            darkMode ? 'pro-tile text-[#f5f5f7]' : 'card-fintech text-[#1d1d1f]'
          }`}
        >
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="mb-1 flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-[#86868b]" />
                <span className="font-mono text-[11px] font-bold tracking-[0.06em] text-[#86868b] uppercase">
                  AI FRONTEND DESIGN SKILLS · 18 REPOS
                </span>
              </div>
              <h3 className="m-0 text-[22px] font-bold tracking-[-0.025em] sm:text-[26px]">
                AI 前端设计 Skills 全景（18 个 · 治「AI 模板味」）
              </h3>
              <p className="mt-1 mb-0 text-[13px] text-[#86868b]">
                覆盖大牌参考说明书、中后台去 AI 味手术刀、Vercel / Google / Anthropic 官方规范、GSAP 动效、SVG Logo 与跨会话记忆。
              </p>
            </div>

            <div
              className={`inline-flex gap-1 rounded-full p-1 ${
                darkMode ? 'bg-white/8' : 'bg-[#f5f5f7]'
              }`}
            >
              {[
                ['all', '全部 18'],
                ['flagship', '现象级标杆 11'],
                ['vertical', '专精与垂直 7'],
              ].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTierFilter(key as typeof tierFilter)}
                  className={`cursor-pointer rounded-full px-3.5 py-1 text-[12px] font-semibold transition ${
                    tierFilter === key ? pillActiveCls : pillIdleCls
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* 9 Skill Cards Grid */}
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
            {filteredSkills.map((skill) => (
              <article
                key={skill.id}
                className={`flex flex-col justify-between gap-3 rounded-[22px] p-4 transition hover:-translate-y-0.5 ${wellCls}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold ${
                          darkMode
                            ? 'bg-white/10 text-white'
                            : 'bg-white text-[#1d1d1f] ring-1 ring-black/6'
                        }`}
                      >
                        {skill.focus}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          skill.roleTag === '动效' ||
                          skill.roleTag === '自查' ||
                          skill.roleTag === '参考' ||
                          skill.roleTag === '记忆'
                            ? darkMode
                              ? 'bg-emerald-500/15 text-emerald-400'
                              : 'bg-[#168356]/10 text-[#168356]'
                            : darkMode
                              ? 'bg-white/6 text-slate-300'
                              : 'bg-black/[0.04] text-[#6e6e73]'
                        }`}
                      >
                        {skill.roleTag}
                      </span>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] font-bold text-[#86868b]">
                      ★ {skill.starsLabel}
                    </span>
                  </div>

                  <h4 className="mt-2.5 mb-0.5 text-[15.5px] font-bold tracking-[-0.015em]">
                    {skill.name}
                  </h4>
                  <div className="font-mono text-[11px] text-[#86868b]">{skill.repoName}</div>

                  <p
                    className={`mt-2 mb-0 text-[12.5px] leading-relaxed ${
                      darkMode ? 'text-[#a1a1a6]' : 'text-[#4b5568]'
                    }`}
                  >
                    {skill.desc}
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 pt-1">
                  <div
                    className={`rounded-[12px] px-2.5 py-1.5 text-[11px] ${
                      darkMode
                        ? 'bg-black/35 text-[#a1a1a6]'
                        : 'bg-white text-[#6e6e73] ring-1 ring-black/5'
                    }`}
                  >
                    <span className="font-semibold">适用：</span>
                    {skill.bestFor}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => copySkillLink(skill.name, skill.repo)}
                      className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                        darkMode
                          ? 'bg-white/10 text-slate-200 hover:bg-white/18'
                          : 'bg-white text-[#1d1d1f] ring-1 ring-black/6 hover:bg-[#e8e8ed]'
                      }`}
                    >
                      <Copy className="h-3 w-3" /> 复制链接
                    </button>
                    <a
                      href={skill.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold no-underline transition ${
                        darkMode
                          ? 'bg-white text-[#1d1d1f] hover:bg-slate-200'
                          : 'bg-[#1d1d1f] text-white hover:bg-[#323236]'
                      }`}
                    >
                      GitHub <ExternalLink className="h-2.5 w-2.5" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Anti-Conflict Pairing Guide Callout */}
          <div
            className={`mt-6 rounded-[22px] p-4 sm:p-5 ${
              darkMode
                ? 'border border-white/10 bg-[#141418]'
                : 'border border-black/6 bg-[#f5f5f7]'
            }`}
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-[13.5px] font-bold">
                  防冲突建议：不要把 17 个全部全局启用，按「参考 + 基调 + 动效 + 自查记忆」组合
                </div>
                <div className="text-[12px] text-[#86868b]">
                  审美基调类 Skill 同时生效容易导致排版/色彩指令互相覆盖；每个职责只开 1 个最稳。
                </div>
              </div>
              <button
                type="button"
                onClick={copyTrioCombo}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11.5px] font-semibold transition ${
                  darkMode
                    ? 'bg-white text-[#1d1d1f] hover:bg-slate-200'
                    : 'bg-[#1d1d1f] text-white hover:bg-[#323236]'
                }`}
              >
                <Copy className="h-3 w-3" /> 复制推荐组合
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {SKILL_PAIRING_GUIDE.map((item) => (
                <div
                  key={item.slot}
                  className={`rounded-[14px] px-3.5 py-2.5 ${cardInnerCls}`}
                >
                  <div className="font-mono text-[11px] font-bold">{item.slot}</div>
                  <div className="mt-1 text-[11.5px] leading-relaxed text-[#86868b]">
                    {item.picks}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
