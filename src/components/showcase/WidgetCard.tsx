import type { ReactNode } from 'react';
import { Copy, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';

interface WidgetCardProps {
  name: string;
  subtitle: string;
  repoUrl: string;
  docsUrl?: string;
  installCmd: string;
  badge?: string;
  className?: string;
  children: ReactNode;
}

export function WidgetCard({
  name,
  subtitle,
  repoUrl,
  docsUrl,
  installCmd,
  badge,
  className = '',
  children,
}: WidgetCardProps) {
  const copyCmd = () => {
    navigator.clipboard?.writeText(installCmd);
    toast.success(`已复制 ${name} 接入命令`, { description: installCmd });
  };

  return (
    <article className={`card-fintech flex flex-col gap-2 rounded-[24px] p-2 ${className}`}>
      {/* Header strip */}
      <div className="flex items-center justify-between gap-2 px-2.5 pt-1.5">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <h3 className="truncate text-[14.5px] font-bold tracking-[-0.015em] text-[#171c28]">
              {name}
            </h3>
            {badge && (
              <span className="shrink-0 rounded-full bg-[#168356]/10 px-2 py-0.5 text-[10px] font-bold text-[#168356]">
                {badge}
              </span>
            )}
          </div>
          <p className="m-0 truncate text-[11.5px] text-[#7c8698]">{subtitle}</p>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={copyCmd}
            title={installCmd}
            className="inline-flex cursor-pointer items-center gap-1 rounded-[9px] bg-[#f3f5f9] px-2 py-1 font-mono text-[10.5px] font-semibold text-[#4b5568] transition hover:bg-[#e6eaf3] hover:text-[#171c28]"
          >
            <Copy className="h-3 w-3" />
            <span className="hidden sm:inline">复制</span>
          </button>
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 rounded-[9px] border border-slate-900/8 bg-white px-2 py-1 text-[10.5px] font-semibold text-[#4b5568] no-underline transition hover:bg-[#f3f5f9] hover:text-[#171c28]"
          >
            GitHub <ExternalLink className="h-2.5 w-2.5" />
          </a>
          {docsUrl && (
            <a
              href={docsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center rounded-[9px] border border-slate-900/8 bg-white px-2 py-1 text-[10.5px] font-semibold text-[#4b5568] no-underline transition hover:bg-[#f3f5f9] hover:text-[#171c28] sm:inline-flex"
            >
              文档
            </a>
          )}
        </div>
      </div>

      {/* Concentric interactive well (R24 - p8 = r16) */}
      <div className="flex flex-1 flex-col justify-between rounded-[16px] bg-[#f3f5f9] p-3.5">
        {children}
      </div>
    </article>
  );
}
