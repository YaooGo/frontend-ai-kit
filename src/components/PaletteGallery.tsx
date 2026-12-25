import { useState, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, LayoutGrid, GalleryHorizontal } from 'lucide-react';
import { toast } from 'sonner';
import { PALETTES, type PaletteItem } from '../data/kitData';

interface PaletteGalleryProps {
  activePaletteId: string;
  onSelectPalette: (id: string) => void;
}

export function PaletteGallery({ activePaletteId, onSelectPalette }: PaletteGalleryProps) {
  const [cat, setCat] = useState<'all' | 'daily' | 'landing' | 'poster'>('all');
  const [mode, setMode] = useState<'carousel' | 'grid'>('carousel');
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start', dragFree: true });

  const list = cat === 'all' ? PALETTES : PALETTES.filter((p) => p.cat === cat);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const renderCard = (p: PaletteItem) => {
    const selected = p.id === activePaletteId;
    return (
      <article
        key={p.id}
        onClick={() => {
          onSelectPalette(p.id);
          toast.success(`已选中配色：${p.name}`);
        }}
        className={`card-fintech flex cursor-pointer flex-col gap-2 rounded-[24px] p-2 transition hover:-translate-y-0.5 ${
          selected ? '!border-[#171c28] ring-1 ring-[#171c28]' : ''
        }`}
      >
        <div className="flex flex-col gap-2.5 rounded-[16px] bg-[#f3f5f9] p-2.5">
          <div className="relative grid h-11 grid-cols-[3fr_1.6fr_1fr] overflow-hidden rounded-[10px] border border-slate-900/8">
            <div style={{ background: p.colors[0][0] }} />
            <div style={{ background: p.colors[1][0] }} />
            <div style={{ background: p.colors[2][0] }} />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-black/5" />
          </div>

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
                className="flex cursor-pointer flex-col items-center gap-1 rounded-[10px] border border-slate-900/7 bg-white px-1 py-1.5 transition hover:border-slate-900/20"
              >
                <span
                  className="h-3.5 w-3.5 rounded-full border border-slate-900/15"
                  style={{ background: hex }}
                />
                <span className="font-mono text-[10px] font-bold text-[#171c28]">{hex}</span>
                <span className="max-w-full truncate text-[9.5px] text-[#7c8698]">{label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 px-1.5 pb-1">
          <div className="min-w-0">
            <h3 className="truncate text-[13.5px] font-bold text-[#171c28]">{p.name}</h3>
            <p className="truncate text-[11px] text-[#7c8698]">{p.use}</p>
          </div>
          <span
            className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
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
            04 · COLOR SPECIMENS (EMBLA CAROUSEL POWERED)
          </div>
          <h2 className="text-[22px] font-bold tracking-[-0.025em] text-[#171c28]">
            14 套配色标本（支持 Embla 丝滑滑动）
          </h2>
          <p className="mt-0.5 text-[13px] text-[#4b5568]">
            克制的画廊式色卡，支持左右拖拽滑屏或展开网格；选中后自动同步到 AI 工作台。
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
              <div key={p.id} className="min-w-0 flex-[0_0_280px] sm:flex-[0_0_296px]">
                {renderCard(p)}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((p) => renderCard(p))}
        </div>
      )}
    </section>
  );
}
