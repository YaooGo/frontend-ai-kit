import type { ReactNode, PointerEvent } from 'react';
import { motion } from 'motion/react';
import { Copy, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';

interface AppleRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function AppleReveal({ children, delay = 0, className = '' }: AppleRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface BentoTileProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  repoUrl: string;
  docsUrl?: string;
  installCmd: string;
  badge?: string;
  theme?: 'light' | 'dark';
  className?: string;
  children: ReactNode;
}

export function BentoTile({
  eyebrow,
  title,
  subtitle,
  repoUrl,
  docsUrl,
  installCmd,
  badge,
  theme = 'light',
  className = '',
  children,
}: BentoTileProps) {
  const isDark = theme === 'dark';

  const copyCmd = () => {
    navigator.clipboard?.writeText(installCmd);
    toast.success(`已复制 ${eyebrow} 安装命令`, { description: installCmd });
  };

  const handleMove = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--sx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--sy', `${e.clientY - r.top}px`);
  };

  return (
    <motion.article
      onPointerMove={handleMove}
      initial={{ opacity: 0, y: 26, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
      className={`group/tile relative flex flex-col justify-between gap-5 overflow-hidden rounded-[32px] p-6 sm:p-7 ${
        isDark ? 'pro-tile text-[#f5f5f7]' : 'card-fintech text-[#1d1d1f]'
      } ${className}`}
    >
      {/* Subtle interactive cursor spotlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/tile:opacity-100"
        style={{
          background: isDark
            ? 'radial-gradient(360px circle at var(--sx, 50%) var(--sy, 20%), rgba(255,255,255,0.07), transparent 65%)'
            : 'radial-gradient(360px circle at var(--sx, 50%) var(--sy, 20%), rgba(15,23,42,0.035), transparent 65%)',
        }}
      />

      <div className="relative z-10 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`font-mono text-[11px] font-semibold tracking-[0.06em] uppercase ${
                isDark ? 'text-[#86868b]' : 'text-[#6e6e73]'
              }`}
            >
              {eyebrow}
            </span>
            {badge && (
              <span
                className={`shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  isDark ? 'bg-emerald-500/15 text-emerald-400' : 'bg-[#168356]/10 text-[#168356]'
                }`}
              >
                {badge}
              </span>
            )}
          </div>
          <h3
            className={`mt-1.5 text-[20px] leading-[1.2] font-bold tracking-[-0.025em] sm:text-[22px] ${
              isDark ? 'text-white' : 'text-[#1d1d1f]'
            }`}
          >
            {title}
          </h3>
          {subtitle && (
            <p
              className={`mt-1 mb-0 text-[13px] leading-relaxed ${
                isDark ? 'text-[#a1a1a6]' : 'text-[#6e6e73]'
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={copyCmd}
            title={installCmd}
            className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10.5px] font-semibold transition ${
              isDark
                ? 'bg-white/10 text-slate-200 hover:bg-white/18'
                : 'bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed]'
            }`}
          >
            <Copy className="h-3 w-3" />
            <span className="hidden sm:inline">复制</span>
          </button>
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${eyebrow} GitHub`}
            className={`inline-flex items-center gap-0.5 rounded-full px-2.5 py-1 text-[10.5px] font-semibold no-underline transition ${
              isDark
                ? 'border border-white/12 bg-white/6 text-slate-200 hover:bg-white/14'
                : 'border border-black/8 bg-white text-[#1d1d1f] hover:bg-[#f5f5f7]'
            }`}
          >
            GitHub <ExternalLink className="h-2.5 w-2.5" />
          </a>
          {docsUrl && (
            <a
              href={docsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden items-center rounded-full px-2.5 py-1 text-[10.5px] font-semibold no-underline transition sm:inline-flex ${
                isDark
                  ? 'border border-white/12 bg-white/6 text-slate-200 hover:bg-white/14'
                  : 'border border-black/8 bg-white text-[#1d1d1f] hover:bg-[#f5f5f7]'
              }`}
            >
              文档
            </a>
          )}
        </div>
      </div>

      <div className="relative z-10 flex flex-1 flex-col justify-end">{children}</div>
    </motion.article>
  );
}
