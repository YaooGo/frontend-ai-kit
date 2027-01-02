import { useState } from 'react';
import { Copy, Check, ArrowRight, ChevronDown, ExternalLink, MapPin } from 'lucide-react';
import { toast } from 'sonner';
import {
  GEO_MAP_RECIPE,
  GEO_MAP_REPOS,
  SCENARIO_RECIPES,
  type ScenarioRecipe,
} from '../data/kitData';

interface ScenarioPresetsProps {
  activeRecipeId: string | null;
  onApplyRecipe: (recipe: ScenarioRecipe) => void;
  darkMode?: boolean;
}

export function ScenarioPresets({
  activeRecipeId,
  onApplyRecipe,
  darkMode = false,
}: ScenarioPresetsProps) {
  const [showGeoList, setShowGeoList] = useState(false);

  const copyInstall = (e: React.MouseEvent, recipe: ScenarioRecipe) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(recipe.installCmd);
    toast.success(`已复制「${recipe.name}」一键安装命令`, {
      description: recipe.installCmd,
    });
  };

  const geoActive = activeRecipeId === GEO_MAP_RECIPE.id;

  return (
    <section id="recipes" className="mb-14 scroll-mt-24">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="mb-1 text-[11px] font-bold tracking-[0.08em] text-[#86868b] uppercase">
            SCENARIO RECIPES · 按网站类型直接选组合
          </div>
          <h2
            className={`text-[22px] font-bold tracking-[-0.025em] ${
              darkMode ? 'text-[#f5f7fc]' : 'text-[#171c28]'
            }`}
          >
            4 套通用高频组合 + 1 套按需地图全家桶（一键套用）
          </h2>
          <p className={`mt-0.5 text-[13px] ${darkMode ? 'text-[#a1a1a6]' : 'text-[#4b5568]'}`}>
            点击任意场景卡片，自动把对应组合写入「拖拽栈排序」与底部 <strong>AI 开发指令</strong>，也可直接复制一行安装命令。
          </p>
        </div>
      </div>

      {/* 4 General High-Success Website Recipes */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {SCENARIO_RECIPES.map((r) => {
          const active = activeRecipeId === r.id;
          return (
            <article
              key={r.id}
              onClick={() => onApplyRecipe(r)}
              className={`card-fintech flex cursor-pointer flex-col gap-2 rounded-[24px] p-2 text-[#171c28] transition hover:-translate-y-0.5 ${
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

      {/* On-Demand Vertical Pack: Free Open-Source Web Maps & Spatial Visualization (10 Repos) */}
      <article
        id="geo-maps-pack"
        className={`card-fintech mt-4 rounded-[24px] p-2 text-[#171c28] transition ${
          geoActive ? '!border-[#171c28] ring-1 ring-[#171c28]' : ''
        }`}
      >
        <div className="rounded-[16px] bg-[#f3f5f9] p-4 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-[700px]">
              <div className="mb-1.5 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[10.5px] font-semibold text-[#4b5568] ring-1 ring-slate-900/7">
                  <MapPin className="h-3 w-3 text-[#168356]" />
                  {GEO_MAP_RECIPE.badge}
                </span>
                <span className="text-[11px] font-medium text-[#5e677a]">
                  仅做地图 / 轨迹 / 热力 / 选址 / 大屏时按需触发，不打扰普通项目
                </span>
                {geoActive && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#168356]/10 px-2 py-0.5 text-[10px] font-bold text-[#168356]">
                    <Check className="h-3 w-3" /> 已套用
                  </span>
                )}
              </div>

              <h3 className="text-[16px] font-bold text-[#171c28]">{GEO_MAP_RECIPE.name}</h3>
              <p className="mt-1 mb-0 text-[12.5px] leading-relaxed text-[#5e677a]">
                {GEO_MAP_RECIPE.desc}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {GEO_MAP_RECIPE.libs.map((lib) => (
                  <span
                    key={lib}
                    className="rounded-full border border-slate-900/8 bg-white px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#171c28]"
                  >
                    {lib}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={(e) => copyInstall(e, GEO_MAP_RECIPE)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-900/10 bg-white px-3 py-1.5 font-mono text-[11px] font-semibold text-[#4b5568] transition hover:text-[#171c28]"
              >
                <Copy className="h-3 w-3" /> 复制核心安装
              </button>
              <button
                type="button"
                onClick={() => onApplyRecipe(GEO_MAP_RECIPE)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#1d1d1f] px-3.5 py-1.5 text-[11.5px] font-semibold text-white transition hover:bg-[#323236]"
              >
                {geoActive ? '已同步 AI 指令' : '套用地图组合'}
                <ArrowRight className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => setShowGeoList((v) => !v)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-900/10 bg-white px-3 py-1.5 text-[11.5px] font-semibold text-[#171c28] transition hover:bg-[#e8ecf4]"
              >
                <span>{showGeoList ? '收起 10 库清单' : '展开 10 库清单'}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${showGeoList ? 'rotate-180' : ''}`}
                />
              </button>
            </div>
          </div>

          {showGeoList && (
            <div className="mt-4 border-t border-slate-900/8 pt-4">
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
                {GEO_MAP_REPOS.map((repo) => (
                  <div
                    key={repo.id}
                    className="flex flex-col justify-between gap-2 rounded-[14px] border border-slate-900/7 bg-white p-3"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="rounded-full bg-[#f3f5f9] px-2 py-0.5 text-[9.5px] font-semibold text-[#5e677a]">
                          {repo.layer}
                        </span>
                        <span className="font-mono text-[10px] font-semibold text-[#7c8698]">
                          ★ {repo.starsLabel}
                        </span>
                      </div>
                      <div className="mt-1.5 text-[13px] font-bold text-[#171c28]">{repo.name}</div>
                      <div className="font-mono text-[10px] text-[#7c8698]">{repo.license}</div>
                      <p className="mt-1 mb-0 text-[11px] leading-relaxed text-[#5e677a]">
                        {repo.role}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-1.5 border-t border-slate-900/6 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(repo.cmd);
                          toast.success(`已复制 ${repo.name} 命令`, { description: repo.cmd });
                        }}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-md bg-[#f3f5f9] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#4b5568] hover:bg-[#e5eaf2] hover:text-[#171c28]"
                      >
                        <Copy className="h-2.5 w-2.5" /> 复制
                      </button>
                      <a
                        href={repo.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-[10.5px] font-semibold text-[#171c28] no-underline hover:underline"
                      >
                        GitHub <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-3 mb-0 text-[11.5px] text-[#5e677a]">
                <strong>适用提示</strong>：出海产品、数据可视化大屏、物流轨迹、选址分析与内网私有化部署完全 0 费用；若涉及国内公开 C 端精细地址/驾车导航，需留意国内测绘与 GCJ-02 坐标系合规。
              </p>
            </div>
          )}
        </div>
      </article>
    </section>
  );
}
