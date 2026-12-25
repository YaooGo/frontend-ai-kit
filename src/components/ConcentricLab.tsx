import { useState } from 'react';
import NumberFlow from '@number-flow/react';
import { toast } from 'sonner';
import { DESIGN_SYSTEMS, RAMP } from '../data/kitData';

const PRESETS = [
  { r: 32, p: 8, label: '32 − 8 = 24' },
  { r: 32, p: 16, label: '32 − 16 = 16' },
  { r: 24, p: 8, label: '24 − 8 = 16' },
  { r: 16, p: 8, label: '16 − 8 = 8' },
];

export function ConcentricLab() {
  const [R, setR] = useState(32);
  const [p, setP] = useState(8);
  const [showBad, setShowBad] = useState(false);

  const exactR = Math.max(0, R - p);
  const displayR = showBad ? Math.max(4, Math.min(R, exactR === R ? R - 4 : R)) : exactR;
  const btnR = Math.max(6, displayR - 8);

  const copyCss = () => {
    const css = `.outer {\n  --r-outer: ${R}px;\n  --r-pad: ${p}px;\n  border-radius: var(--r-outer);\n  padding: var(--r-pad);\n}\n.inner {\n  border-radius: calc(var(--r-outer) - var(--r-pad)); /* ${exactR}px */\n}`;
    navigator.clipboard?.writeText(css);
    toast.success('已复制同心圆角 CSS');
  };

  return (
    <section id="design-systems" className="mb-14 scroll-mt-24">
      <div className="mb-4">
        <div className="mb-1 text-[11px] font-bold tracking-[0.08em] text-[#7c8698] uppercase">
          03 · LAYOUT, SPACING &amp; GEOMETRY
        </div>
        <h2 className="text-[22px] font-bold tracking-[-0.025em] text-[#171c28]">
          6 大厂布局间距规范 &amp; 同心圆角法则
        </h2>
        <p className="mt-0.5 text-[13px] text-[#4b5568]">
          直达 Apple / Google / Microsoft / IBM / Atlassian / Ant Design 官方布局文档，并结合 NumberFlow 实时演算同心圆角。
        </p>
      </div>

      {/* 6 Design System Cards */}
      <div className="mb-5 grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
        {DESIGN_SYSTEMS.map((d) => (
          <article key={d.name} className="card-fintech flex flex-col gap-2 rounded-[24px] p-2">
            <div className="flex flex-1 flex-col gap-2.5 rounded-[16px] bg-[#f3f5f9] p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-[15px] font-bold text-[#171c28]">{d.name}</h3>
                  <div className="mt-0.5 text-[11.5px] text-[#7c8698]">{d.focus}</div>
                </div>
                <span className="shrink-0 rounded-full border border-slate-900/8 bg-white px-2.5 py-0.5 text-[10.5px] font-semibold text-[#4b5568]">
                  {d.unit}
                </span>
              </div>
              <ul className="m-0 flex list-disc flex-col gap-1 pl-4 text-[12px] text-[#4b5568]">
                {d.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
            <div className="flex items-center justify-between px-2 pb-1">
              <span className="font-mono text-[10.5px] text-[#7c8698]">Official Spec</span>
              <div className="flex gap-1.5">
                <a
                  href={d.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-[10px] border border-slate-900/10 bg-white px-2.5 py-1 text-[11.5px] font-semibold text-[#4b5568] hover:bg-[#f3f5f9] hover:text-[#171c28]"
                >
                  官方文档 ↗
                </a>
                {d.urlCn && (
                  <a
                    href={d.urlCn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-[10px] border border-slate-900/10 bg-white px-2.5 py-1 text-[11.5px] font-semibold text-[#4b5568] hover:bg-[#f3f5f9] hover:text-[#171c28]"
                  >
                    中文版 ↗
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Matte Charcoal Spec Blueprint (R32 -> p12 -> r20 concentric) */}
      <div className="flex flex-col gap-3 rounded-[32px] border border-white/8 bg-[#111318] p-3 text-[#edf0f7] shadow-[0_24px_48px_-20px_rgba(15,23,42,0.35)]">
        <div className="grid grid-cols-1 items-center gap-6 rounded-[20px] border border-white/9 bg-[#1a1e28] p-5 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <span className="mb-2 inline-block rounded-md bg-white/8 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-300">
              01
            </span>
            <h3 className="text-[19px] font-bold tracking-[-0.02em] text-white">
              Inner radius = outer − padding
            </h3>
            <p className="mt-1 mb-3.5 text-[12.5px] text-[#939db2]">
              拖动滑块观察 <code className="font-mono text-white">r = R − p</code> 的实时同心几何变化（数值由 NumberFlow 驱动）。
            </p>

            <div className="mb-3.5 flex flex-wrap gap-1.5">
              {PRESETS.map((pr) => (
                <button
                  key={pr.label}
                  type="button"
                  onClick={() => {
                    setR(pr.r);
                    setP(pr.p);
                    setShowBad(false);
                  }}
                  className={`cursor-pointer rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                    R === pr.r && p === pr.p && !showBad
                      ? 'border-white bg-white text-[#111318]'
                      : 'border-white/10 bg-white/6 text-slate-300 hover:bg-white/12'
                  }`}
                >
                  {pr.label}
                </button>
              ))}
            </div>

            <div className="mb-2 grid grid-cols-[76px_1fr_48px] items-center gap-2.5 text-[12px] text-slate-300">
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

            <div className="grid grid-cols-[76px_1fr_48px] items-center gap-2.5 text-[12px] text-slate-300">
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

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-[12px] border border-white/10 bg-white/5 px-3 py-2 font-mono text-[12px]">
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
                  className={`cursor-pointer rounded-md border px-2 py-0.5 text-[11px] font-semibold ${
                    showBad
                      ? 'border-white bg-white text-[#111318]'
                      : 'border-white/15 bg-white/8 text-slate-200 hover:bg-white/15'
                  }`}
                >
                  {showBad ? '恢复同心' : '对比非同心'}
                </button>
                <button
                  type="button"
                  onClick={copyCss}
                  className="cursor-pointer rounded-md border border-white/15 bg-white/8 px-2 py-0.5 text-[11px] font-semibold text-slate-200 hover:bg-white/15"
                >
                  复制 CSS
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div
              className="w-full max-w-[330px] border-[1.5px] border-pink-400/75 bg-white text-[#171c28] shadow-2xl transition-all duration-150"
              style={{ borderRadius: R, padding: p }}
            >
              <div
                className="flex flex-col gap-2.5 border-[1.5px] border-sky-400/75 bg-[#f3f5f9] p-3.5 transition-all duration-150"
                style={{ borderRadius: displayR }}
              >
                <div className="flex items-center justify-between gap-2">
                  <strong className="text-[13px]">{showBad ? '非同心反例（拐角发胀）' : '严格同心圆角'}</strong>
                  <span className="font-mono text-[11px] text-[#5e677a]">
                    R{R} · p{p} · r{displayR}
                  </span>
                </div>
                <p className="m-0 text-[11.5px] text-[#5e677a]">
                  观察粉色外弧与蓝色内弧在四角斜向间隙是否与直线边距一致。
                </p>
                <div
                  className="btn-fintech py-2 text-center text-[12px] font-semibold transition-all duration-150"
                  style={{ borderRadius: btnR }}
                >
                  主操作按钮 (r = {btnR}px)
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[20px] border border-white/9 bg-[#1a1e28] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-white/8 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-300">
                02
              </span>
              <strong className="text-[14px] text-white">
                统一 4px / 8px 间距阶梯（含 Fluent 2 光学微调 2 / 6 / 10px）
              </strong>
            </div>
            <span className="font-mono text-[11.5px] text-[#939db2]">tokens/design-tokens.css</span>
          </div>
          <div className="mt-3 grid grid-cols-5 items-end gap-2.5 sm:grid-cols-10">
            {RAMP.map((r) => (
              <div key={r.px} className="flex flex-col items-center gap-1.5">
                <div
                  className="w-full rounded-[6px] border border-white/15 bg-gradient-to-b from-white/25 to-white/8"
                  style={{ height: r.h }}
                />
                <span className="font-mono text-[11px] font-semibold text-slate-200">{r.px}px</span>
                <span className="text-center text-[10px] text-[#939db2]">{r.note}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
