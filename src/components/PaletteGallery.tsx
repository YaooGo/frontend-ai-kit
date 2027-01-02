import { useState, useCallback, useEffect, useRef, type PointerEvent } from 'react';
import { ChevronLeft, ChevronRight, LayoutGrid, GalleryHorizontal, Pause, Play } from 'lucide-react';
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
  const [autoPlay, setAutoPlay] = useState(true);

  const trackRef = useRef<HTMLDivElement>(null);
  const pausedByHoverRef = useRef(false);
  const pausedByInteractRef = useRef(false);
  const resumeTimerRef = useRef<number | null>(null);
  const draggingRef = useRef({ active: false, startX: 0, startScroll: 0, moved: false });

  const list = cat === 'all' ? PALETTES : PALETTES.filter((p) => p.cat === cat);
  const shouldLoop = list.length >= 4;
  const loopItems = shouldLoop ? [...list, ...list] : list;

  // Pause auto-scroll briefly when user swipes via trackpad/touch/buttons, then smoothly resume
  const pauseTemporarily = useCallback((ms = 1600) => {
    pausedByInteractRef.current = true;
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      pausedByInteractRef.current = false;
    }, ms);
  }, []);

  // Reset scroll position neatly when category or mode changes
  useEffect(() => {
    const el = trackRef.current;
    if (!el || mode !== 'carousel') return;
    el.scrollLeft = shouldLoop ? 16 : 0;
  }, [cat, mode, shouldLoop]);

  // Silky frame-rate-independent slow leftward auto-scroll + seamless infinite wrap
  useEffect(() => {
    if (mode !== 'carousel') return;
    let rafId = 0;
    let lastTime = performance.now();
    let carry = 0;

    const tick = (now: number) => {
      const dt = Math.min(48, now - lastTime);
      lastTime = now;
      const el = trackRef.current;

      if (el && shouldLoop) {
        const half = el.scrollWidth / 2;

        // Auto-drift slowly to the left (~36px/sec) when not paused
        if (autoPlay && !pausedByHoverRef.current && !pausedByInteractRef.current && !draggingRef.current.active) {
          carry += (dt / 1000) * 36;
          if (carry >= 1) {
            const step = Math.floor(carry);
            carry -= step;
            el.scrollLeft += step;
          }
        }

        // Seamless infinite loop wrap in both directions (supports leftward & rightward trackpad swipe!)
        if (half > 0) {
          if (el.scrollLeft >= half) {
            el.scrollLeft -= half;
          } else if (el.scrollLeft <= 1 && (pausedByInteractRef.current || draggingRef.current.active)) {
            el.scrollLeft += half;
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    };
  }, [mode, autoPlay, shouldLoop]);

  const scrollByStep = useCallback(
    (delta: number) => {
      const el = trackRef.current;
      if (!el) return;
      pauseTemporarily(1800);
      if (shouldLoop) {
        const half = el.scrollWidth / 2;
        if (delta < 0 && el.scrollLeft + delta <= 2) {
          el.scrollLeft += half;
        }
      }
      el.scrollBy({ left: delta, behavior: 'smooth' });
    },
    [pauseTemporarily, shouldLoop]
  );

  // Native mouse drag support alongside native Mac trackpad two-finger horizontal swipe
  const onTrackPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const el = trackRef.current;
    if (!el) return;
    draggingRef.current = {
      active: true,
      startX: e.clientX,
      startScroll: el.scrollLeft,
      moved: false,
    };
    pauseTemporarily(1800);
  };

  const onTrackPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = draggingRef.current;
    if (!d.active) return;
    const el = trackRef.current;
    if (!el) return;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > 6) d.moved = true;
    if (d.moved) {
      el.scrollLeft = d.startScroll - dx;
    }
  };

  const onTrackPointerUp = () => {
    if (draggingRef.current.active) {
      draggingRef.current.active = false;
      window.setTimeout(() => {
        draggingRef.current.moved = false;
      }, 60);
    }
  };

  const handleLensMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
    e.currentTarget.style.setProperty('--my', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
  };

  const renderCard = (p: PaletteItem, keyStr: string) => {
    const selected = p.id === activePaletteId;
    const isDark = DARK_PALETTE_IDS.has(p.id);
    const ink = isDark ? '#ffffff' : p.fg;

    return (
      <article
        key={keyStr}
        onClick={() => {
          if (draggingRef.current.moved) return;
          onSelectPalette(p.id);
          toast.success(`已选中配色：${p.name}`);
        }}
        className={`flex cursor-pointer select-none flex-col gap-2 rounded-[30px] p-2.5 transition duration-200 hover:-translate-y-1 ${
          darkMode ? 'pro-tile' : 'card-fintech'
        } ${
          selected
            ? darkMode
              ? '!border-white ring-1 ring-white'
              : '!border-[#1d1d1f] ring-1 ring-[#1d1d1f]'
            : ''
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
                    if (draggingRef.current.moved) return;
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
          <p
            className={`m-0 truncate text-[11.5px] ${darkMode ? 'text-[#a1a1a6]' : 'text-[#6e6e73]'}`}
            title={p.use}
          >
            {p.use}
          </p>
          <span
            className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
              selected
                ? darkMode
                  ? 'bg-white text-[#1d1d1f]'
                  : 'bg-[#1d1d1f] text-white'
                : darkMode
                  ? 'bg-white/10 text-slate-200'
                  : 'bg-[#f5f5f7] text-[#1d1d1f]'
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
      className={`w-full py-24 transition-colors duration-700 sm:py-28 ${
        darkMode ? 'text-[#f5f7fc]' : 'text-[#1d1d1f]'
      }`}
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <AppleReveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-2 text-[12px] font-semibold tracking-[0.08em] text-[#86868b] uppercase">
              CHAPTER 03 · APPLE FROSTED GLASS SPECIMENS
            </div>
            <h2
              className={`m-0 text-[34px] leading-[1.08] font-bold tracking-[-0.038em] sm:text-[50px] ${
                darkMode ? 'apple-headline-dark' : 'apple-headline-light'
              }`}
            >
              十六种情绪，一镜磨砂呈现。
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              className={`inline-flex gap-1 rounded-full p-1 shadow-xs ${
                darkMode ? 'bg-white/10' : 'bg-white'
              }`}
            >
              {[
                ['all', '全部 16'],
                ['daily', '极简 / 日常'],
                ['landing', '现代官网'],
                ['poster', '高饱和海报'],
              ].map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setCat(k as typeof cat)}
                  className={`cursor-pointer rounded-full px-3 py-1 text-[11.5px] font-semibold transition ${
                    cat === k
                      ? darkMode
                        ? 'bg-white text-[#1d1d1f]'
                        : 'bg-[#1d1d1f] text-white'
                      : darkMode
                        ? 'text-slate-300'
                        : 'text-[#6e6e73]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div
              className={`inline-flex gap-1 rounded-full p-1 shadow-xs ${
                darkMode ? 'bg-white/10' : 'bg-white'
              }`}
            >
              <button
                type="button"
                onClick={() => setMode('carousel')}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11.5px] font-semibold ${
                  mode === 'carousel'
                    ? darkMode
                      ? 'bg-white text-[#1d1d1f]'
                      : 'bg-[#1d1d1f] text-white'
                    : darkMode
                      ? 'text-slate-300'
                      : 'text-[#6e6e73]'
                }`}
              >
                <GalleryHorizontal className="h-3.5 w-3.5" /> 轮播
              </button>
              <button
                type="button"
                onClick={() => setMode('grid')}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11.5px] font-semibold ${
                  mode === 'grid'
                    ? darkMode
                      ? 'bg-white text-[#1d1d1f]'
                      : 'bg-[#1d1d1f] text-white'
                    : darkMode
                      ? 'text-slate-300'
                      : 'text-[#6e6e73]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" /> 网格
              </button>
            </div>
          </div>
        </AppleReveal>

        {mode === 'carousel' ? (
          <>
            {/* Native trackpad horizontal scroll + slow auto-scroll marquee track */}
            <div
              ref={trackRef}
              onMouseEnter={() => {
                pausedByHoverRef.current = true;
              }}
              onMouseLeave={() => {
                pausedByHoverRef.current = false;
                onTrackPointerUp();
              }}
              onWheel={(e) => {
                // Pause auto-scroll whenever user swipes horizontally on trackpad
                if (Math.abs(e.deltaX) > 2) {
                  pauseTemporarily(1800);
                }
              }}
              onTouchStart={() => pauseTemporarily(2200)}
              onPointerDown={onTrackPointerDown}
              onPointerMove={onTrackPointerMove}
              onPointerUp={onTrackPointerUp}
              onPointerCancel={onTrackPointerUp}
              className="no-scrollbar flex cursor-grab gap-4 overflow-x-auto overscroll-x-contain py-2 active:cursor-grabbing"
              style={{ WebkitOverflowScrolling: 'touch' }}
            >
              {loopItems.map((p, idx) => (
                <div key={`${p.id}-${idx}`} className="min-w-0 flex-[0_0_296px] sm:flex-[0_0_320px]">
                  {renderCard(p, `${p.id}-${idx}`)}
                </div>
              ))}
            </div>

            {/* Bottom Controls: Auto-scroll toggle + Apple circular prev/next */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <span className="text-[12px] text-[#86868b]">
                支持触摸板双指左右滑 / 鼠标拖动 · 悬停自动暂停，移开继续向左漫游
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAutoPlay((v) => !v)}
                  className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-[11.5px] font-semibold transition ${
                    darkMode
                      ? 'bg-white/10 text-white hover:bg-white/18'
                      : 'bg-[#e8e8ed] text-[#1d1d1f] hover:bg-[#dcdce2]'
                  }`}
                >
                  {autoPlay ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  <span>{autoPlay ? '自动左滑中' : '已暂停'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollByStep(-340)}
                  aria-label="上一组配色"
                  className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition ${
                    darkMode
                      ? 'bg-white/10 text-white hover:bg-white/20'
                      : 'bg-[#e8e8ed] text-[#1d1d1f] hover:bg-[#dcdce2]'
                  }`}
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByStep(340)}
                  aria-label="下一组配色"
                  className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition ${
                    darkMode
                      ? 'bg-white/10 text-white hover:bg-white/20'
                      : 'bg-[#e8e8ed] text-[#1d1d1f] hover:bg-[#dcdce2]'
                  }`}
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => renderCard(p, p.id))}
          </div>
        )}

        <div className="mt-20">
          <ScenarioPresets
            activeRecipeId={activeRecipeId}
            onApplyRecipe={onApplyRecipe}
            darkMode={darkMode}
          />
        </div>
      </div>
    </section>
  );
}
