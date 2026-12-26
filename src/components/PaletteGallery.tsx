import { useState, useCallback, type PointerEvent } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, LayoutGrid, GalleryHorizontal } from 'lucide-react';
import { toast } from 'sonner';
import { PALETTES, type PaletteItem } from '../data/kitData';

interface PaletteGalleryProps {
  activePaletteId: string;
  onSelectPalette: (id: string) => void;
}

const DARK_PALETTE_IDS = new Set([
  'midnight-opera',
  'flux-dark',
  'sky-pink',
  'solix-blue',
  'club-punk',
  'blazing-botanical',
]);

export function PaletteGallery({ activePaletteId, onSelectPalette }: PaletteGalleryProps) {
  const [cat, setCat] = useState<'all' | 'daily' | 'landing' | 'poster'>('all');
  const [mode, setMode] = useState<'carousel' | 'grid'>('carousel');
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start', dragFree: true });

  const list = cat === 'all' ? PALETTES : PALETTES.filter((p) => p.cat === cat);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const handleLensMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
    e.currentTarget.style.setProperty('--my', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
  };

  const renderCard = (p: PaletteItem) => {
    const selected = p.id === activePaletteId;
    const isDark = DARK_PALETTE_IDS.has(p.id);
    const ink = isDark ? '#ffffff' : p.fg;

    return (
      <article
        key={p.id}
        onClick={() => {
          onSelectPalette(p.id);
          toast.success(`已选中配色：${p.name}`);
        }}
        className={`card-fintech flex cursor-pointer flex-col gap-2 rounded-[28px] p-2 transition hover:-translate-y-0.5 ${
          selected ? '!border-[#171c28] ring-1 ring-[#171c28]' : ''
        }`}
      >
        {/* Concentric Frosted Glass Specimen Stage (R28 - p8 = r20 -> p8 -> r12) */}
        <div
          className="relative overflow-hidden rounded-[20px] p-2.5"
          style={{ background: p.bg }}
        >
          {/* Soft ambient refracted color orbs behind the Apple frosted glass */}
          <div
            className="pointer-events-none absolute -top-10 -left-8 h-36 w-36 rounded-full opacity-90 blur-[32px]"
            style={{ background: p.colors[0][0] }}
          />
          <div
            className="pointer-events-none absolute -right-8 -bottom-10 h-36 w-36 rounded-full opacity-90 blur-[32px]"
            style={{ background: p.colors[2][0] }}
          />
          <div
            className="pointer-events-none absolute top-1/3 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full opacity-80 blur-[26px]"
            style={{ background: p.colors[1][0] }}
          />

          {/* Apple Frosted Glass Lens (r = 20 - 10 = 10~12px concentric) */}
          <div
            onPointerMove={handleLensMove}
            className={`apple-frost-lens flex flex-col gap-3 rounded-[14px] p-3 ${
              isDark ? 'apple-frost-dark' : 'apple-frost-light'
            }`}
            style={{ color: ink }}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="truncate text-[14px] font-bold tracking-[-0.015em]">{p.name}</div>
                <div className="font-mono text-[10px] opacity-75">{p.id}</div>
              </div>
              <span
                className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold"
                style={{
                  background: isDark ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.62)',
                  border: isDark
                    ? '1px solid rgba(255,255,255,0.22)'
                    : '1px solid rgba(255,255,255,0.85)',
                }}
              >
                磨砂玻璃
              </span>
            </div>

            {/* 3 Frosted Satin Glass Color Capsules */}
            <div className="grid grid-cols-3 gap-1.5">
              {p.colors.map(([hex, label]) => (
                <button
                  key={hex + label}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigator.clipboard?.writeText(hex);
                    toast.success(`已复制色值 ${hex}`, { description: `${p.name} · ${label}` });
                  }}
                  className="flex cursor-pointer flex-col items-center gap-1 rounded-[10px] px-1 py-1.5 transition hover:-translate-y-0.5"
                  style={{
                    color: ink,
                    background: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.58)',
                    border: isDark
                      ? '1px solid rgba(255,255,255,0.20)'
                      : '1px solid rgba(255,255,255,0.84)',
                    boxShadow: isDark
                      ? 'inset 0 1px 0.5px rgba(255,255,255,0.34)'
                      : 'inset 0 1px 0.5px rgba(255,255,255,0.92)',
                  }}
                >
                  <span
                    className="apple-frost-orb h-5 w-5 rounded-full"
                    style={{ background: hex }}
                  />
                  <span className="font-mono text-[9.5px] font-bold leading-none">{hex}</span>
                  <span className="max-w-full truncate text-[9px] opacity-80">{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Calm Swiss-Fintech Footer Strip */}
        <div className="flex items-center justify-between gap-2 px-2 pb-1">
          <p className="m-0 truncate text-[11px] text-[#5e677a]" title={p.use}>
            {p.use}
          </p>
          <span
            className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
              selected ? 'bg-[#171c28] text-white' : 'bg-[#f3f5f9] text-[#4b5568]'
            }`}
          >
            {selected ? '已选中' : '选用'}
          </span>
        </div>
      </article>
    );
  };

  return (
    <section id="palettes" className="mb-14 scroll-mt-24">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="mb-1 text-[11px] font-bold tracking-[0.08em] text-[#7c8698] uppercase">
            COLOR SPECIMENS · APPLE FROSTED GLASS
          </div>
          <h2 className="text-[22px] font-bold tracking-[-0.025em] text-[#171c28]">
            14 套苹果磨砂玻璃配色标本（Embla 滑屏）
          </h2>
          <p className="mt-0.5 text-[13px] text-[#4b5568]">
            外框保持冷静极简，色卡内部采用 Apple 风格蚀刻磨砂玻璃漫反射 + 丝绒高光棱线；点击色珠复制 Hex。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex gap-1 rounded-[12px] bg-[#eaedf4] p-1">
            {[
              ['all', '全部 14'],
              ['daily', '极简 / 日常'],
              ['landing', '现代官网'],
              ['poster', '高饱和海报'],
            ].map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setCat(k as typeof cat)}
                className={`cursor-pointer rounded-[8px] px-2.5 py-1 text-[11.5px] font-semibold ${
                  cat === k ? 'bg-white text-[#171c28] shadow-xs' : 'text-[#4b5568]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="inline-flex gap-1 rounded-[12px] bg-[#eaedf4] p-1">
            <button
              type="button"
              onClick={() => setMode('carousel')}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-[8px] px-2.5 py-1 text-[11.5px] font-semibold ${
                mode === 'carousel' ? 'bg-white text-[#171c28] shadow-xs' : 'text-[#4b5568]'
              }`}
            >
              <GalleryHorizontal className="h-3.5 w-3.5" /> 轮播
            </button>
            <button
              type="button"
              onClick={() => setMode('grid')}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-[8px] px-2.5 py-1 text-[11.5px] font-semibold ${
                mode === 'grid' ? 'bg-white text-[#171c28] shadow-xs' : 'text-[#4b5568]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" /> 网格
            </button>
          </div>

          {mode === 'carousel' && (
            <div className="inline-flex gap-1">
              <button
                type="button"
                onClick={scrollPrev}
                aria-label="上一组"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[10px] border border-slate-900/10 bg-white text-[#4b5568] hover:text-[#171c28]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={scrollNext}
                aria-label="下一组"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[10px] border border-slate-900/10 bg-white text-[#4b5568] hover:text-[#171c28]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {mode === 'carousel' ? (
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-3.5 py-1">
            {list.map((p) => (
              <div key={p.id} className="min-w-0 flex-[0_0_288px] sm:flex-[0_0_304px]">
                {renderCard(p)}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => renderCard(p))}
        </div>
      )}
    </section>
  );
}
