import { useEffect } from 'react';
import { Command } from 'cmdk';
import { Search, Copy, ExternalLink, Palette, Layers, Sparkles, Bot } from 'lucide-react';
import { toast } from 'sonner';
import {
  AI_DESIGN_SKILLS,
  ALL_REPOS,
  DESIGN_SYSTEMS,
  GEO_MAP_REPOS,
  PALETTES,
} from '../data/kitData';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectPalette: (id: string) => void;
}

export function CommandPalette({ open, onOpenChange, onSelectPalette }: CommandPaletteProps) {
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === 'Escape' && open) {
        onOpenChange(false);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [open, onOpenChange]);

  if (!open) return null;

  const copyCmd = (label: string, cmd: string) => {
    navigator.clipboard?.writeText(cmd);
    toast.success(`已复制 ${label} 安装命令`, { description: cmd });
    onOpenChange(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#111318]/35 px-4 pt-[14vh] backdrop-blur-[6px]"
      onClick={() => onOpenChange(false)}
    >
      <div className="w-full max-w-[560px]" onClick={(e) => e.stopPropagation()}>
        <Command label="全局命令搜索（cmdk）">
          <div className="flex items-center gap-2.5 border-b border-slate-900/8 px-4 py-3">
            <Search className="h-4 w-4 text-[#7c8698]" />
            <Command.Input
              autoFocus
              placeholder="搜索 36 个开源组件、18 个 AI 设计 Skills、6 大设计系统、16 套配色…"
              className="w-full bg-transparent text-[13.5px] text-[#171c28] outline-none placeholder:text-[#8c95a6]"
            />
            <kbd className="rounded-md bg-[#f3f5f9] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#7c8698]">
              ESC
            </kbd>
          </div>

          <Command.List className="max-h-[380px] overflow-y-auto p-2">
            <Command.Empty className="py-10 text-center text-[13px] text-[#7c8698]">
              没有找到匹配的资源
            </Command.Empty>

            <Command.Group heading="开源组件与微交互（回车复制安装命令）">
              {ALL_REPOS.map((repo) => (
                <Command.Item
                  key={repo.id}
                  value={`${repo.name} ${repo.role} ${repo.category} ${repo.tags.join(' ')}`}
                  onSelect={() => copyCmd(repo.name, repo.cmd)}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#5e677a]" />
                    <div className="min-w-0">
                      <div className="truncate font-semibold">{repo.name}</div>
                      <div className="truncate text-[11px] text-[#7c8698]">{repo.role}</div>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#f3f5f9] px-2 py-0.5 font-mono text-[10.5px] text-[#4b5568]">
                    <Copy className="h-3 w-3" /> 复制命令
                  </span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="AI 前端设计 Skills（18 个 · 回车打开 GitHub）">
              {AI_DESIGN_SKILLS.map((skill) => (
                <Command.Item
                  key={skill.id}
                  value={`${skill.name} ${skill.repoName} ${skill.focus} ${skill.roleTag} ${skill.bestFor}`}
                  onSelect={() => {
                    window.open(skill.repo, '_blank', 'noopener');
                    onOpenChange(false);
                  }}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Bot className="h-3.5 w-3.5 shrink-0 text-[#5e677a]" />
                    <div className="min-w-0">
                      <div className="truncate font-semibold">
                        {skill.name} · <span className="text-[#7c8698]">{skill.focus}</span>
                      </div>
                      <div className="truncate font-mono text-[10.5px] text-[#7c8698]">
                        {skill.repoName} · ★ {skill.starsLabel}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#7c8698]" />
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="0 元地图与空间可视化（垂直按需 · 10 库 · 回车复制命令）">
              {GEO_MAP_REPOS.map((repo) => (
                <Command.Item
                  key={repo.id}
                  value={`地图 map geo 空间可视化 ${repo.name} ${repo.repoName} ${repo.layer} ${repo.role}`}
                  onSelect={() => {
                    navigator.clipboard?.writeText(repo.cmd);
                    toast.success(`已复制 ${repo.name} 安装命令`, { description: repo.cmd });
                    onOpenChange(false);
                  }}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#168356]" />
                    <div className="min-w-0">
                      <div className="truncate font-semibold">
                        {repo.name} · <span className="text-[#7c8698]">{repo.layer}</span>
                      </div>
                      <div className="truncate text-[11px] text-[#7c8698]">
                        {repo.role} · ★ {repo.starsLabel}
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#f3f5f9] px-2 py-0.5 font-mono text-[10.5px] text-[#4b5568]">
                    <Copy className="h-3 w-3" /> 复制命令
                  </span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="配色标本（回车选中并同步 AI 工作台）">
              {PALETTES.map((pal) => (
                <Command.Item
                  key={pal.id}
                  value={`${pal.name} ${pal.id} ${pal.use}`}
                  onSelect={() => {
                    onSelectPalette(pal.id);
                    toast.success(`已选中配色：${pal.name}`);
                    onOpenChange(false);
                    document.getElementById('palettes')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <Palette className="h-3.5 w-3.5 text-[#5e677a]" />
                    <span>{pal.name}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {pal.colors.map(([hex]) => (
                      <span
                        key={hex}
                        className="h-3 w-3 rounded-full border border-slate-900/15"
                        style={{ background: hex }}
                      />
                    ))}
                  </div>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="大厂布局与间距规范（回车打开官方文档）">
              {DESIGN_SYSTEMS.map((ds) => (
                <Command.Item
                  key={ds.name}
                  value={`${ds.name} ${ds.focus} ${ds.unit}`}
                  onSelect={() => {
                    window.open(ds.url, '_blank', 'noopener');
                    onOpenChange(false);
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <Layers className="h-3.5 w-3.5 text-[#5e677a]" />
                    <span>
                      {ds.name} · <span className="text-[#7c8698]">{ds.focus}</span>
                    </span>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 text-[#7c8698]" />
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>

          <div className="flex items-center justify-between border-t border-slate-900/8 bg-[#f8f9fc] px-4 py-2 text-[11px] text-[#7c8698]">
            <span>Powered by cmdk</span>
            <span>↑↓ 切换 · Enter 执行 · ⌘K 开关</span>
          </div>
        </Command>
      </div>
    </div>
  );
}
