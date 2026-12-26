import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import NumberFlow from '@number-flow/react';
import { Search, ArrowUp } from 'lucide-react';

interface ParallaxSlotProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

/**
 * Continuous 60fps scroll-linked parallax depth wrapper.
 * Moves smoothly while scrolling up and down (not a one-shot animation).
 */
export function ParallaxSlot({ children, offset = 28, className = '' }: ParallaxSlotProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const rawY = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  const y = useSpring(rawY, { stiffness: 160, damping: 28, mass: 0.25 });

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

/**
 * Smooth Apple-style Twilight Bridge transitioning Daylight Silver (#f5f5f7)
 * continuously into Obsidian Black (#000000) driven by live scroll progress.
 */
export function TwilightBridge() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 140, damping: 26 });
  const textScale = useTransform(smoothProgress, [0.15, 0.55, 0.9], [0.84, 1.04, 1.12]);
  const textOpacity = useTransform(smoothProgress, [0.1, 0.42, 0.72, 0.95], [0, 1, 1, 0.2]);
  const textY = useTransform(smoothProgress, [0.15, 0.85], [48, -36]);
  const glowScale = useTransform(smoothProgress, [0.15, 0.65], [0.55, 1.35]);
  const glowOpacity = useTransform(smoothProgress, [0.15, 0.5, 0.9], [0, 0.42, 0.16]);

  return (
    <div
      ref={ref}
      className="relative flex min-h-[420px] w-full items-center justify-center overflow-hidden px-5 py-28 sm:min-h-[500px]"
      style={{
        background:
          'linear-gradient(180deg, #f5f5f7 0%, #e5e5ea 16%, #b4b4bd 34%, #52525b 54%, #18181d 76%, #000000 100%)',
      }}
    >
      {/* Scroll-expanding radial studio spotlight */}
      <motion.div
        style={{ scale: glowScale, opacity: glowOpacity }}
        className="pointer-events-none absolute h-[420px] w-[760px] rounded-full blur-[120px]"
        aria-hidden="true"
      >
        <div
          className="h-full w-full rounded-full"
          style={{ background: 'radial-gradient(circle, #60a5fa 0%, #1e293b 55%, transparent 80%)' }}
        />
      </motion.div>

      <motion.div
        style={{ scale: textScale, opacity: textOpacity, y: textY }}
        className="relative z-10 text-center"
      >
        <div className="mb-3 font-mono text-[11px] font-semibold tracking-[0.22em] text-white/65 uppercase">
          ACT II · PRO MOTION THEATER
        </div>
        <h2 className="m-0 bg-gradient-to-b from-white via-white to-white/45 bg-clip-text text-[38px] leading-[1.06] font-bold tracking-[-0.045em] text-transparent sm:text-[66px]">
          灯光暗下。
          <br />
          动效登场。
        </h2>
      </motion.div>
    </div>
  );
}

interface FloatingChapterDockProps {
  activeChapterLabel: string;
  scrollPercent: number;
  isDarkZone: boolean;
  onOpenCmdk: () => void;
}

/**
 * Floating Apple Dynamic-Island-inspired chapter & progress dock at bottom center.
 * Automatically morphs between light frosted glass and dark obsidian glass.
 */
export function FloatingChapterDock({
  activeChapterLabel,
  scrollPercent,
  isDarkZone,
  onOpenCmdk,
}: FloatingChapterDockProps) {
  const visible = scrollPercent > 3;

  return (
    <motion.div
      initial={false}
      animate={{
        y: visible ? 0 : 72,
        opacity: visible ? 1 : 0,
      }}
      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
      className="pointer-events-none fixed right-0 bottom-5 left-0 z-40 flex justify-center px-4"
    >
      <div
        className={`pointer-events-auto flex items-center gap-2 rounded-full px-2.5 py-1.5 backdrop-blur-2xl transition-colors duration-500 ${
          isDarkZone
            ? 'border border-white/15 bg-[#16161a]/80 text-white shadow-[0_14px_40px_-10px_rgba(0,0,0,0.75)]'
            : 'border border-black/10 bg-white/80 text-[#1d1d1f] shadow-[0_14px_36px_-12px_rgba(0,0,0,0.18)]'
        }`}
      >
        <span className="inline-flex items-center gap-2 pl-2 text-[12px] font-semibold">
          <span
            className={`h-2 w-2 rounded-full transition-colors duration-500 ${
              isDarkZone ? 'bg-sky-400' : 'bg-[#168356]'
            }`}
          />
          <span>{activeChapterLabel}</span>
        </span>

        <span
          className={`rounded-full px-2 py-0.5 font-mono text-[10.5px] font-bold tabular-nums transition-colors duration-500 ${
            isDarkZone ? 'bg-white/10 text-slate-200' : 'bg-[#f5f5f7] text-[#6e6e73]'
          }`}
        >
          <NumberFlow value={scrollPercent} suffix="%" />
        </span>

        <button
          type="button"
          onClick={onOpenCmdk}
          aria-label="打开命令搜索"
          className={`inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold transition ${
            isDarkZone
              ? 'bg-white/12 text-white hover:bg-white/20'
              : 'bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed]'
          }`}
        >
          <Search className="h-3 w-3" />
          <span className="hidden sm:inline">⌘K</span>
        </button>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="返回顶部"
          className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition ${
            isDarkZone
              ? 'bg-white text-[#1d1d1f] hover:bg-slate-200'
              : 'bg-[#1d1d1f] text-white hover:bg-[#323236]'
          }`}
        >
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </motion.div>
  );
}
