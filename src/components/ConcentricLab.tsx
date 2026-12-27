import { useState } from 'react';
import NumberFlow from '@number-flow/react';
import { Copy, ExternalLink, Bot } from 'lucide-react';
import { toast } from 'sonner';
import { DESIGN_SYSTEMS, RAMP, type PaletteItem } from '../data/kitData';
import { AppleReveal } from './apple/AppleReveal';

const PRESETS = [
  { r: 32, p: 8, label: '32 − 8 = 24' },
  { r: 32, p: 16, label: '32 − 16 = 16' },
  { r: 24, p: 8, label: '24 − 8 = 16' },
  { r: 16, p: 8, label: '16 − 8 = 8' },
];

interface ConcentricLabProps {
  activePalette: PaletteItem;
  promptText: string;
  cssText: string;
  darkMode: boolean;
}

export function ConcentricLab({ activePalette, promptText, cssText, darkMode }: ConcentricLabProps) {
  const [R, setR] = useState(32);
  const [p, setP] = useState(8);
  const [showBad, setShowBad] = useState(false);
  const [wbTab, setWbTab] = useState<'prompt' | 'css'>('prompt');

  const exactR = Math.max(0, R - p);
  const displayR = showBad ? Math.max(4, Math.min(R, exactR === R ? R - 4 : R)) : exactR;
  const btnR = Math.max(6, displayR - 8);

  const copyCss = () => {
    const css = `.outer {\n  --r-outer: ${R}px;\n  --r-pad: ${p}px;\n  border-radius: var(--r-outer);\n  padding: var(--r-pad);\n}\n.inner {\n  border-radius: calc(var(--r-outer) - var(--r-pad)); /* ${exactR}px */\n}`;
    navigator.clipboard?.writeText(css);
    toast.success('已复制同心圆角 CSS');
  };

  const copyWorkbench = () => {
    const content = wbTab === 'prompt' ? promptText : cssText;
    navigator.clipboard?.writeText(content);
    toast.success(wbTab === 'prompt' ? '已复制完整 AI 开发指令' : '已复制 CSS Tokens');
  };

  const copyAiLinkPrompt = () => {
    const msg =
      '请先读取 https://yaoogo.github.io/frontend-ai-kit/llms.txt 中的 Frontend AI Kit 规范，按里面的要求先反问我确认网站类型、明暗模式、配色方案和微交互强度，再开始帮我写前端。';
    navigator.clipboard?.writeText(msg);
    toast.success('已复制「直接丢网址给 AI」开场白', {
      description: 'AI 读取 llms.txt 后会主动反问你选配色与组件组合',
    });
  };

  return (
    <section
      id="design-systems"
      className={`w-full py-24 transition-colors duration-500 sm:py-28 ${
        darkMode ? 'bg-[#08080a] text-[#f5f5f7]' : 'bg-[#f5f5f7] text-[#1d1d1f]'
      }`}
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <AppleReveal className="mb-12 max-w-[700px]">
          <div className="mb-2 text-[12px] font-semibold tracking-[0.08em] text-[#86868b] uppercase">
            CHAPTER 07 · PRECISION SPECS &amp; AI WORKBENCH
          </div>
          <h2
            className={`m-0 text-[34px] leading-[1.08] font-bold tracking-[-0.038em] sm:text-[52px] ${
              darkMode ? 'apple-headline-dark' : 'apple-headline-light'
            }`}
          >
            精密规格，一字不差。
          </h2>
          <p className={`mt-3 text-[15px] ${darkMode ? 'text-[#86868b]' : 'text-[#6e6e73]'}`}>
            同心圆角蓝图、4px/8px 模数、6 大厂设计系统索引与一键给 AI 套用的完整指令。
          </p>
        </AppleReveal>

        {/* 01 Concentric Geometry Blueprint — keeps signature matte charcoal diagram card */}
        <div className="pro-tile mb-6 rounded-[32px] p-6 text-[#f5f5f7] sm:p-8">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <span className="mb-3 inline-block rounded-md bg-white/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-slate-300">
                01 · CONCENTRIC RADIUS
              </span>
              <h3 className="m-0 text-[24px] font-bold tracking-[-0.025em] text-white sm:text-[28px]">
                Inner radius = outer − padding
              </h3>
              <p className="mt-2 mb-5 text-[13.5px] text-[#a1a1a6]">
                拖动滑块感受 <code className="font-mono text-white">r = R − p</code> 的同心几何秩序，一键切换非同心反例对比。
              </p>

              <div className="mb-4 flex flex-wrap gap-1.5">
                {PRESETS.map((pr) => (
                  <button
                    key={pr.label}
                    type="button"
                    onClick={() => {
                      setR(pr.r);
                      setP(pr.p);
                      setShowBad(false);
                    }}
                    className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[11px] font-semibold transition ${
                      R === pr.r && p === pr.p && !showBad
                        ? 'border-white bg-white text-[#1d1d1f]'
                        : 'border-white/12 bg-white/6 text-slate-300 hover:bg-white/14'
                    }`}
                  >
                    {pr.label}
                  </button>
                ))}
              </div>

              <div className="mb-2.5 grid grid-cols-[76px_1fr_52px] items-center gap-3 text-[12.5px] text-slate-300">
                <span>外圆角 R</span>
                <input
                  type="range"
                  min={12}
                  max={44}
                  step={2}
                  value={R}
                  onChange={(e) => setR(Number(e.target.value))}
                  className="w-full cursor-pointer accent-white"
                />
                <span className="text-right font-mono font-semibold text-white">
                  <NumberFlow value={R} suffix="px" />
                </span>
              </div>

              <div className="grid grid-cols-[76px_1fr_52px] items-center gap-3 text-[12.5px] text-slate-300">
                <span>内边距 p</span>
                <input
                  type="range"
                  min={4}
                  max={24}
                  step={2}
                  value={p}
                  onChange={(e) => setP(Number(e.target.value))}
                  className="w-full cursor-pointer accent-white"
                />
                <span className="text-right font-mono font-semibold text-white">
                  <NumberFlow value={p} suffix="px" />
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-[14px] border border-white/10 bg-white/5 px-3.5 py-2.5 font-mono text-[12px]">
                <span>
                  {showBad ? (
                    <>❌ 非同心：R{R} / r{displayR}</>
                  ) : (
                    <>
                      ✅ r = <NumberFlow value={R} /> − <NumberFlow value={p} /> ={' '}
                      <strong className="text-white">
                        <NumberFlow value={exactR} suffix="px" />
                      </strong>
                    </>
                  )}
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setShowBad((b) => !b)}
                    className={`cursor-pointer rounded-full border px-3 py-0.5 text-[11px] font-semibold ${
                      showBad
                        ? 'border-white bg-white text-[#1d1d1f]'
                        : 'border-white/15 bg-white/8 text-slate-200 hover:bg-white/16'
                    }`}
                  >
                    {showBad ? '恢复同心' : '对比非同心'}
                  </button>
                  <button
                    type="button"
                    onClick={copyCss}
                    className="cursor-pointer rounded-full border border-white/15 bg-white/8 px-3 py-0.5 text-[11px] font-semibold text-slate-200 hover:bg-white/16"
                  >
                    复制 CSS
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center">
              <div
                className="w-full max-w-[340px] border-[1.5px] border-pink-400/80 bg-white text-[#1d1d1f] shadow-2xl transition-all duration-150"
                style={{ borderRadius: R, padding: p }}
              >
                <div
                  className="flex flex-col gap-3 border-[1.5px] border-sky-400/80 bg-[#f5f5f7] p-4 transition-all duration-150"
                  style={{ borderRadius: displayR }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <strong className="text-[13px]">{showBad ? '非同心反例（拐角发胀）' : '严格同心圆角'}</strong>
                    <span className="font-mono text-[11px] text-[#6e6e73]">
                      R{R} · p{p} · r{displayR}
                    </span>
                  </div>
                  <p className="m-0 text-[12px] text-[#6e6e73]">
                    观察粉色外弧与蓝色内弧在四角斜向间隙是否与直线边距完全等距。
                  </p>
                  <div
                    className="btn-fintech py-2.5 text-center text-[12px] font-semibold transition-all duration-150"
                    style={{ borderRadius: btnR }}
                  >
                    主操作按钮 (r = {btnR}px)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 02 Spacing Ramp + 6 Official Design Systems */}
        <div
          className={`mb-6 rounded-[32px] p-6 sm:p-8 ${
            darkMode ? 'pro-tile text-[#f5f5f7]' : 'card-fintech text-[#1d1d1f]'
          }`}
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span
                className={`mr-2 rounded-md px-2 py-0.5 font-mono text-[11px] font-bold ${
                  darkMode ? 'bg-white/10 text-slate-300' : 'bg-[#f5f5f7] text-[#6e6e73]'
                }`}
              >
                02 · 6 DESIGN SYSTEMS
              </span>
              <strong className="text-[16px]">大厂布局间距规范 &amp; 4px/8px 阶梯</strong>
            </div>
            <span className="font-mono text-[11.5px] text-[#86868b]">tokens/design-tokens.css</span>
          </div>

          <div className="mb-7 grid grid-cols-5 items-end gap-2.5 sm:grid-cols-10">
            {RAMP.map((r) => (
              <div key={r.px} className="flex flex-col items-center gap-1.5">
                <div
                  className={`w-full rounded-[6px] ${
                    darkMode
                      ? 'border border-white/14 bg-gradient-to-b from-white/28 to-white/8'
                      : 'border border-black/8 bg-gradient-to-b from-[#1d1d1f]/20 to-[#1d1d1f]/6'
                  }`}
                  style={{ height: r.h }}
                />
                <span className="font-mono text-[11px] font-semibold">{r.px}px</span>
                <span className="text-center text-[10px] text-[#86868b]">{r.note}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {DESIGN_SYSTEMS.map((d) => (
              <div
                key={d.name}
                className={`flex flex-col justify-between gap-3 rounded-[20px] p-4 ${
                  darkMode
                    ? 'border border-white/8 bg-[#1d1d22]'
                    : 'border border-black/5 bg-[#f5f5f7]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="m-0 text-[15px] font-bold">{d.name}</h4>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                        darkMode ? 'bg-white/8 text-slate-300' : 'bg-white text-[#6e6e73]'
                      }`}
                    >
                      {d.unit}
                    </span>
                  </div>
                  <div className="mt-0.5 text-[12px] text-[#86868b]">{d.focus}</div>
                  <ul
                    className={`mt-2.5 mb-0 flex list-disc flex-col gap-1 pl-4 text-[11.5px] ${
                      darkMode ? 'text-[#a1a1a6]' : 'text-[#4b5568]'
                    }`}
                  >
                    {d.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <a
                    href={d.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold no-underline transition ${
                      darkMode
                        ? 'bg-white/10 text-white hover:bg-white/18'
                        : 'bg-white text-[#1d1d1f] shadow-xs hover:bg-[#1d1d1f] hover:text-white'
                    }`}
                  >
                    官方文档 <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                  {d.urlCn && (
                    <a
                      href={d.urlCn}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold no-underline ${
                        darkMode
                          ? 'border border-white/12 text-slate-300 hover:bg-white/10'
                          : 'border border-black/8 bg-white text-[#4b5568] hover:text-[#1d1d1f]'
                      }`}
                    >
                      中文版 ↗
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 03 AI Direct-Apply Workbench */}
        <div
          id="ai-spec"
          className={`scroll-mt-20 rounded-[32px] p-6 sm:p-8 ${
            darkMode ? 'pro-tile text-[#f5f5f7]' : 'card-fintech text-[#1d1d1f]'
          }`}
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span
                className={`mr-2 rounded-md px-2 py-0.5 font-mono text-[11px] font-bold ${
                  darkMode ? 'bg-white/10 text-slate-300' : 'bg-[#f5f5f7] text-[#6e6e73]'
                }`}
              >
                03 · AI WORKBENCH
              </span>
              <strong className="text-[18px]">一键给 AI 套用的完整指令与 Tokens</strong>
              <div className="mt-1 text-[12.5px] text-[#86868b]">
                当前已同步主题：<span className={`font-semibold ${darkMode ? 'text-white' : 'text-[#1d1d1f]'}`}>{activePalette.name}</span> · 直接粘贴给 Claude / Cursor / Codex / Antigravity
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                className={`inline-flex gap-1 rounded-full p-1 ${
                  darkMode ? 'bg-white/8' : 'bg-[#f5f5f7]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setWbTab('prompt')}
                  className={`cursor-pointer rounded-full px-3.5 py-1 text-[12px] font-semibold ${
                    wbTab === 'prompt'
                      ? 'bg-[#1d1d1f] text-white'
                      : darkMode
                        ? 'text-slate-300'
                        : 'text-[#6e6e73]'
                  }`}
                >
                  AI 指令（Prompt）
                </button>
                <button
                  type="button"
                  onClick={() => setWbTab('css')}
                  className={`cursor-pointer rounded-full px-3.5 py-1 text-[12px] font-semibold ${
                    wbTab === 'css'
                      ? 'bg-[#1d1d1f] text-white'
                      : darkMode
                        ? 'text-slate-300'
                        : 'text-[#6e6e73]'
                  }`}
                >
                  CSS Tokens
                </button>
              </div>
              <button
                type="button"
                onClick={copyAiLinkPrompt}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition ${
                  darkMode
                    ? 'border-white/15 bg-white/8 text-white hover:bg-white/15'
                    : 'border-black/10 bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed]'
                }`}
              >
                <Bot className="h-3.5 w-3.5" /> 复制 AI 网址指令
              </button>
              <button
                type="button"
                onClick={copyWorkbench}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-[12.5px] font-semibold ${
                  darkMode ? 'btn-apple-dark' : 'btn-apple-primary'
                }`}
              >
                <Copy className="h-3.5 w-3.5" /> 复制
              </button>
            </div>
          </div>

          <pre className="m-0 overflow-x-auto rounded-[20px] border border-white/8 bg-[#111318] p-5 font-mono text-[12px] leading-[1.7] whitespace-pre-wrap break-words text-slate-200">
            {wbTab === 'prompt' ? promptText : cssText}
          </pre>
        </div>
      </div>
    </section>
  );
}
