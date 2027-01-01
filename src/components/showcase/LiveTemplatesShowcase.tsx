import { useState } from 'react';
import { motion } from 'motion/react';
import { Copy, ExternalLink, Mountain, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { AppleReveal } from '../apple/AppleReveal';
import { FourSeasonsTemplate, FOUR_SEASONS_CLONE_PROMPT } from './FourSeasonsTemplate';
import { FinanceDashboardTemplate, OPALINE_CLONE_PROMPT } from './FinanceDashboardTemplate';

type TemplateKey = 'four-seasons' | 'opaline-finance';

interface LiveTemplatesShowcaseProps {
  darkMode: boolean;
  onSelectPalette: (paletteId: string) => void;
}

const TEMPLATE_META: Record<
  TemplateKey,
  {
    id: TemplateKey;
    tabLabel: string;
    eyebrow: string;
    title: string;
    desc: string;
    paletteId: string;
    paletteName: string;
    prompt: string;
    sourceUrl: string;
  }
> = {
  'four-seasons': {
    id: 'four-seasons',
    tabLabel: '四季山径旅程',
    eyebrow: 'LIVE TEMPLATES · ALPINE FOUR SEASONS (MIT FREE)',
    title: '四季更迭与变装旅程。',
    desc: '免登录、纯 MIT 开源——悬浮毛玻璃侧栏 + 春夏秋冬四季光影更迭 + 小人穿搭变装 + 勾选任务沿山径攀登登顶，喜欢直接复制指令让 AI 1:1 复刻。',
    paletteId: 'alpine-seasons',
    paletteName: '松烟四季青',
    prompt: FOUR_SEASONS_CLONE_PROMPT,
    sourceUrl:
      'https://github.com/YaooGo/frontend-ai-kit/blob/main/src/components/showcase/FourSeasonsTemplate.tsx',
  },
  'opaline-finance': {
    id: 'opaline-finance',
    tabLabel: '珠光金融仪表盘',
    eyebrow: 'LIVE TEMPLATES · OPALINE PEARL (MIT FREE)',
    title: '珠光金融仪表盘样板。',
    desc: '免登录、纯 MIT 开源——融合 NumberFlow + Motion + Boring Avatars + 同心圆角，点一点切收支、悬停环形图、试一笔快捷转账，喜欢直接复制指令让 AI 1:1 复刻。',
    paletteId: 'opaline-pearl',
    paletteName: '珠光金融白',
    prompt: OPALINE_CLONE_PROMPT,
    sourceUrl:
      'https://github.com/YaooGo/frontend-ai-kit/blob/main/src/components/showcase/FinanceDashboardTemplate.tsx',
  },
};

export function LiveTemplatesShowcase({
  darkMode,
  onSelectPalette,
}: LiveTemplatesShowcaseProps) {
  const [activeKey, setActiveKey] = useState<TemplateKey>('four-seasons');
  const meta = TEMPLATE_META[activeKey];

  const handleCopyPrompt = () => {
    navigator.clipboard?.writeText(meta.prompt);
    onSelectPalette(meta.paletteId);
    toast.success(`已复制 1:1 复刻指令，并同步选用「${meta.paletteName}」配色`, {
      description: '直接粘贴给 Claude Code / Cursor / Codex / Antigravity',
    });
  };

  return (
    <section
      id="live-template"
      className={`w-full py-20 transition-colors duration-700 sm:py-24 ${
        darkMode ? 'text-[#f5f7fc]' : 'text-[#1d1d1f]'
      }`}
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <AppleReveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[700px]">
            <div className="mb-2 inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.08em] text-[#86868b] uppercase">
              <span>{meta.eyebrow}</span>
            </div>
            <h2
              className={`m-0 text-[32px] leading-[1.08] font-bold tracking-[-0.038em] sm:text-[46px] ${
                darkMode ? 'apple-headline-dark' : 'apple-headline-light'
              }`}
            >
              {meta.title}
            </h2>
            <p
              className={`mt-2.5 mb-0 text-[14.5px] leading-relaxed ${
                darkMode ? 'text-[#a1a1a6]' : 'text-[#6e6e73]'
              }`}
            >
              {meta.desc}
            </p>
          </div>

          <div className="flex flex-col items-start gap-2.5 sm:items-end">
            {/* Template Segmented Switcher */}
            <div
              className={`inline-flex items-center gap-1 rounded-full border p-1 backdrop-blur-xl ${
                darkMode
                  ? 'border-white/14 bg-white/8'
                  : 'border-black/[0.08] bg-white/75 shadow-sm'
              }`}
            >
              {(
                [
                  { id: 'four-seasons', label: '四季山径旅程', icon: Mountain, isNew: true },
                  { id: 'opaline-finance', label: '珠光金融仪表盘', icon: Sparkles, isNew: false },
                ] as const
              ).map((tab) => {
                const act = activeKey === tab.id;
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveKey(tab.id)}
                    className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition ${
                      act
                        ? darkMode
                          ? 'text-[#1d1d1f]'
                          : 'text-white'
                        : darkMode
                          ? 'text-white/70 hover:text-white'
                          : 'text-[#1d1d1f]/65 hover:text-[#1d1d1f]'
                    }`}
                  >
                    {act && (
                      <motion.span
                        layoutId="live-template-switcher-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className={`absolute inset-0 rounded-full ${
                          darkMode ? 'bg-white' : 'bg-[#1d1d1f]'
                        }`}
                      />
                    )}
                    <Icon className="relative z-10 h-3.5 w-3.5" />
                    <span className="relative z-10">{tab.label}</span>
                    {tab.isNew && (
                      <span
                        className={`relative z-10 rounded-full px-1.5 py-[1px] font-mono text-[9px] font-bold uppercase ${
                          act
                            ? darkMode
                              ? 'bg-[#1F3B36] text-white'
                              : 'bg-white/20 text-white'
                            : darkMode
                              ? 'bg-emerald-400/20 text-emerald-300'
                              : 'bg-[#1F3B36]/12 text-[#1F3B36]'
                        }`}
                      >
                        NEW
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Clone Prompt + Source Actions */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyPrompt}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-semibold transition ${
                  darkMode ? 'btn-apple-dark' : 'btn-apple-primary'
                }`}
              >
                <Copy className="h-3.5 w-3.5" /> 复制 1:1 复刻指令给 AI
              </button>
              <a
                href={meta.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1 rounded-full border px-3.5 py-2 text-[12px] font-semibold no-underline transition ${
                  darkMode
                    ? 'border-white/15 bg-white/8 text-white hover:bg-white/15'
                    : 'border-black/10 bg-white/80 text-[#1d1d1f] hover:bg-white'
                }`}
              >
                开源源码 <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </AppleReveal>

        {activeKey === 'four-seasons' ? (
          <FourSeasonsTemplate
            siteDarkMode={darkMode}
            onSelectAlpinePalette={() => onSelectPalette('alpine-seasons')}
          />
        ) : (
          <FinanceDashboardTemplate
            darkMode={darkMode}
            onSelectOpalinePalette={() => onSelectPalette('opaline-pearl')}
            embedded
          />
        )}
      </div>
    </section>
  );
}
