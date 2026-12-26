import { Copy, Check, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { SCENARIO_RECIPES, type ScenarioRecipe } from '../data/kitData';

interface ScenarioPresetsProps {
  activeRecipeId: string | null;
  onApplyRecipe: (recipe: ScenarioRecipe) => void;
}

export function ScenarioPresets({ activeRecipeId, onApplyRecipe }: ScenarioPresetsProps) {
  const copyInstall = (e: React.MouseEvent, recipe: ScenarioRecipe) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(recipe.installCmd);
    toast.success(`已复制「${recipe.name}」一键安装命令`, {
      description: recipe.installCmd,
    });
  };

  return (
    <section id="recipes" className="mb-14 scroll-mt-24">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="mb-1 text-[11px] font-bold tracking-[0.08em] text-[#7c8698] uppercase">
            SCENARIO RECIPES · 按网站类型直接选组合
          </div>
          <h2 className="text-[22px] font-bold tracking-[-0.025em] text-[#171c28]">
            4 套高成功率网站组件组合（一键套用）
          </h2>
          <p className="mt-0.5 text-[13px] text-[#4b5568]">
            点击任意场景卡片，自动把对应组合写入「拖拽栈排序」与底部 <strong>AI 开发指令</strong>，也可直接复制一行安装命令。
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {SCENARIO_RECIPES.map((r) => {
          const active = activeRecipeId === r.id;
          return (
            <article
              key={r.id}
              onClick={() => onApplyRecipe(r)}
              className={`card-fintech flex cursor-pointer flex-col gap-2 rounded-[24px] p-2 transition hover:-translate-y-0.5 ${
                active ? '!border-[#171c28] ring-1 ring-[#171c28]' : ''
              }`}
            >
              <div className="flex flex-1 flex-col gap-2.5 rounded-[16px] bg-[#f3f5f9] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[10.5px] font-semibold text-[#4b5568] ring-1 ring-slate-900/7">
                    {r.badge}
                  </span>
                  {active && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#168356]/10 px-2 py-0.5 text-[10px] font-bold text-[#168356]">
                      <Check className="h-3 w-3" /> 已套用
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-[15px] font-bold text-[#171c28]">{r.name}</h3>
                  <p className="mt-1 text-[12px] leading-relaxed text-[#5e677a]">{r.desc}</p>
                </div>

                <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
                  {r.libs.map((lib) => (
                    <span
                      key={lib}
                      className="rounded-full border border-slate-900/8 bg-white px-2 py-0.5 font-mono text-[10.5px] font-semibold text-[#171c28]"
                    >
                      {lib}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-1.5 px-1.5 pb-1">
                <button
                  type="button"
                  onClick={(e) => copyInstall(e, r)}
                  title={r.installCmd}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-[10px] bg-[#f3f5f9] px-2.5 py-1.5 font-mono text-[10.5px] font-semibold text-[#4b5568] hover:bg-[#e8ecf4] hover:text-[#171c28]"
                >
                  <Copy className="h-3 w-3" /> 复制 npm i
                </button>
                <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#171c28]">
                  {active ? '已同步 AI 指令' : '套用组合'}
                  <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
