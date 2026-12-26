import { useState, useCallback, useRef, type PointerEvent } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, LayoutGrid, GalleryHorizontal } from 'lucide-react';
import { toast } from 'sonner';
import { PALETTES, type PaletteItem, type ScenarioRecipe } from '../data/kitData';
import { AppleReveal } from './apple/AppleReveal';
import { ScenarioPresets } from './ScenarioPresets';

interface PaletteGalleryProps {
  activePaletteId: string;
  onSelectPalette: (id: string) => void;
  activeRecipeId: string | null;
  onApplyRecipe: (recipe: ScenarioRecipe) => void;
  darkMode: boolean;
}

const DARK_PALETTE_IDS = new Set([
  'midnight-opera',
  'flux-dark',
  'sky-pink',
  'solix-blue',
  'club-punk',
  'blazing-botanical',
]);

export function PaletteGallery({
  activePaletteId,
  onSelectPalette,
  activeRecipeId,
  onApplyRecipe,
  darkMode,
}: PaletteGalleryProps) {
  const [cat, setCat] = useState<'all' | 'daily' | 'landing' | 'poster'>('all');
  const [mode, setMode] = useState<'carousel' | 'grid'>('carousel');
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start', dragFree: true });
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const driftX = useSpring(useTransform(scrollYProgress, [0, 1], [36, -36]), {
    stiffness: 140,
    damping: 26,
  });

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
        className={`card-fintech flex cursor-pointer flex-col gap-2 rounded-[30px] p-2.5 transition duration-200 hover:-translate-y-1 ${
          selected ? '!border-[#1d1d1f] ring-1 ring-[#1d1d1f]' : ''
        }`}
      >
        <div
          className="relative overflow-hidden rounded-[20px] p-3"
          style={{ background: p.bg }}
        >
          <div
            className="pointer-events-none absolute -top-10 -left-8 h-36 w-36 rounded-full opacity-90 blur-[34px]"
            style={{ background: p.colors[0][0] }}
          />
          <div
            className="pointer-events-none absolute -right-8 -bottom-10 h-36 w-36 rounded-full opacity-90 blur-[34px]"
            style={{ background: p.colors[2][0] }}
          />
          <div
            className="pointer-events-none absolute top-1/3 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full opacity-80 blur-[28px]"
            style={{ background: p.colors[1][0] }}
          />

          <div
            onPointerMove={handleLensMove}
            className={`apple-frost-lens flex flex-col gap-3.5 rounded-[14px] p-3.5 ${
              isDark ? 'apple-frost-dark' : 'apple-frost-light'
            }`}
            style={{ color: ink }}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="truncate text-[14.5px] font-bold tracking-[-0.015em]">{p.name}</div>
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

        <div className="flex items-center justify-between gap-2 px-2 pb-1">
          <p className="m-0 truncate text-[11.5px] text-[#6e6e73]" title={p.use}>
            {p.use}
          </p>
          <span
            className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
              selected ? 'bg-[#1d1d1f] text-white' : 'bg-[#f5f5f7] text-[#1d1d1f]'
            }`}
          >
            {selected ? '已选中' : '选用'}
          </span>
        </div>
      </article>
    );
  };

  return (
    <section
      id="palettes"
      ref={sectionRef}
      className={`w-full py-24 transition-colors duration-500 sm:py-28 ${
        darkMode ? 'bg-[#08080a] text-[#f5f5f7]' : 'bg-[#f5f5f7] text-[#1d1d1f]'
      }`}
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        {/* Frosted Glass Color Specimens */}
        <AppleReveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-2 text-[12px] font-semibold tracking-[0.08em] text-[#0071e3] uppercase">
              CHAPTER 03 · APPLE FROSTED GLASS SPECIMENS
            </div>
            <h2
              className={`m-0 text-[34px] leading-[1.08] font-bold tracking-[-0.038em] sm:text-[50px] ${
                darkMode ? 'apple-headline-dark' : 'apple-headline-light'
              }`}
            >
              十四种情绪，一镜磨砂呈现。
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex gap-1 rounded-full bg-white p-1 shadow-xs">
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
                  className={`cursor-pointer rounded-full px-3 py-1 text-[11.5px] font-semibold transition ${
                    cat === k ? 'bg-[#1d1d1f] text-white' : 'text-[#6e6e73]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="inline-flex gap-1 rounded-full bg-white p-1 shadow-xs">
              <button
                type="button"
                onClick={() => setMode('carousel')}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11.5px] font-semibold ${
                  mode === 'carousel' ? 'bg-[#1d1d1f] text-white' : 'text-[#6e6e73]'
                }`}
              >
                <GalleryHorizontal className="h-3.5 w-3.5" /> 轮播
              </button>
              <button
                type="button"
                onClick={() => setMode('grid')}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11.5px] font-semibold ${
                  mode === 'grid' ? 'bg-[#1d1d1f] text-white' : 'text-[#6e6e73]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" /> 网格
              </button>
            </div>
          </div>
        </AppleReveal>

        {mode === 'carousel' ? (
          <>
            <div className="overflow-hidden" ref={emblaRef}>
              <motion.div style={{ x: driftX }} className="flex gap-4 py-2">
                {list.map((p) => (
                  <div key={p.id} className="min-w-0 flex-[0_0_296px] sm:flex-[0_0_320px]">
                    {renderCard(p)}
                  </div>
                ))}
              </motion.div>
            </div>
            {/* Apple Store signature bottom-right circular carousel controls */}
            <div className="mt-5 flex items-center justify-between">
              <span className="text-[12px] text-[#86868b]">点击色珠复制 Hex · 点击整卡同步 AI 主题</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={scrollPrev}
                  aria-label="上一组配色"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#e8e8ed] text-[#1d1d1f] transition hover:bg-[#dcdce2]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={scrollNext}
                  aria-label="下一组配色"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#e8e8ed] text-[#1d1d1f] transition hover:bg-[#dcdce2]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => renderCard(p))}
          </div>
        )}

        {/* 4 Website Scenario Recipes right below in the same calm Apple Silver chapter */}
        <div className="mt-20">
          <ScenarioPresets activeRecipeId={activeRecipeId} onApplyRecipe={onApplyRecipe} />
        </div>
      </div>
    </section>
  );
}
