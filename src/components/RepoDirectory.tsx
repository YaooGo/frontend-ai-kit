import { useMemo, useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
  createColumnHelper,
  type SortingState,
} from '@tanstack/react-table';
import { ArrowUpDown, Copy, ExternalLink, LayoutGrid, Table2, Search } from 'lucide-react';
import { toast } from 'sonner';
import { ALL_REPOS, type RepoItem } from '../data/kitData';

const columnHelper = createColumnHelper<RepoItem>();

export function RepoDirectory() {
  const [groupFilter, setGroupFilter] = useState<'all' | 'ux' | 'visual' | 'antibug' | 'motion' | 'resilience' | 'agent' | 'live'>('all');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [globalFilter, setGlobalFilter] = useState('');
  const [sorting, setSorting] = useState<SortingState>([{ id: 'stars', desc: true }]);

  const filteredData = useMemo(() => {
    return ALL_REPOS.filter((item) => {
      if (groupFilter === 'ux') return item.pillar === 'ux';
      if (groupFilter === 'visual') return item.pillar === 'visual';
      if (groupFilter === 'antibug') return item.pillar === 'antibug';
      if (groupFilter === 'resilience') return item.group === 'resilience';
      if (groupFilter === 'agent') return item.group === 'agent';
      if (groupFilter === 'motion') return item.group === 'motion' || item.group === 'both';
      if (groupFilter === 'live') return Boolean(item.usedLive);
      return true;
    });
  }, [groupFilter]);

  const copyCommand = (name: string, cmd: string) => {
    navigator.clipboard?.writeText(cmd);
    toast.success(`已复制 ${name} 命令`, { description: cmd });
  };

  const columns = useMemo(
    () => [
      columnHelper.accessor('name', {
        header: '项目名称',
        cell: (info) => {
          const r = info.row.original;
          return (
            <div>
              <div className="flex items-center gap-1.5 font-bold text-[#171c28]">
                <span>{r.name}</span>
                {r.mcp && (
                  <span className="rounded-full bg-[#168356]/10 px-1.5 py-0.5 text-[10px] font-bold text-[#168356]">
                    MCP
                  </span>
                )}
                {r.usedLive && (
                  <span className="rounded-full bg-[#272e3f]/8 px-1.5 py-0.5 text-[10px] font-semibold text-[#272e3f]">
                    本站已用
                  </span>
                )}
              </div>
              <div className="text-[11px] text-[#7c8698]">{r.role}</div>
            </div>
          );
        },
      }),
      columnHelper.accessor('category', {
        header: '分类',
        cell: (info) => (
          <span className="rounded-full bg-[#f3f5f9] px-2.5 py-0.5 text-[11px] font-semibold text-[#4b5568]">
            {info.getValue()}
          </span>
        ),
      }),
      columnHelper.accessor('stars', {
        header: 'Stars',
        cell: (info) => (
          <span className="font-mono text-[12px] font-bold text-[#171c28]">
            ★ {info.row.original.starsLabel}
          </span>
        ),
      }),
      columnHelper.accessor('cmd', {
        header: '安装 / 接入',
        enableSorting: false,
        cell: (info) => (
          <button
            type="button"
            onClick={() => copyCommand(info.row.original.name, info.getValue())}
            className="inline-flex max-w-[230px] cursor-pointer items-center gap-1.5 truncate rounded-lg bg-[#f3f5f9] px-2.5 py-1 font-mono text-[11px] text-[#4b5568] hover:bg-[#e6eaf3] hover:text-[#171c28]"
          >
            <Copy className="h-3 w-3 shrink-0" />
            <span className="truncate">{info.getValue()}</span>
          </button>
        ),
      }),
      columnHelper.display({
        id: 'links',
        header: '链接',
        cell: (info) => {
          const r = info.row.original;
          return (
            <div className="flex items-center gap-1.5">
              <a
                href={r.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 rounded-lg border border-slate-900/10 bg-white px-2 py-1 text-[11px] font-semibold text-[#4b5568] hover:bg-[#f3f5f9] hover:text-[#171c28]"
              >
                GitHub <ExternalLink className="h-2.5 w-2.5" />
              </a>
              {r.docs && (
                <a
                  href={r.docs}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 rounded-lg border border-slate-900/10 bg-white px-2 py-1 text-[11px] font-semibold text-[#4b5568] hover:bg-[#f3f5f9] hover:text-[#171c28]"
                >
                  文档
                </a>
              )}
            </div>
          );
        },
      }),
    ],
    []
  );

  const table = useReactTable({
    data: filteredData,
    columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  const rows = table.getRowModel().rows;

  return (
    <section id="repos" className="mb-14 scroll-mt-24">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="mb-1 text-[11px] font-bold tracking-[0.08em] text-[#7c8698] uppercase">
            02 · CURATED OPEN-SOURCE STACK (TANSTACK TABLE POWERED)
          </div>
          <h2 className="text-[22px] font-bold tracking-[-0.025em] text-[#171c28]">
            33 个开源组件与工程兜底库
          </h2>
          <p className="mt-0.5 text-[13px] text-[#4b5568]">
            支持卡片网格与 <strong>TanStack Table</strong> 排序表格双视图，标注「本站已用」的库均已在本页面真实运行。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#7c8698]" />
            <input
              value={globalFilter}
              onChange={(e) => setGlobalFilter(e.target.value)}
              placeholder="筛选组件名 / 用途…"
              className="w-44 rounded-[12px] border border-slate-900/10 bg-white py-1.5 pr-3 pl-8 text-[12px] text-[#171c28] outline-none placeholder:text-[#8c95a6] focus:border-[#272e3f]"
            />
          </div>

          <div className="inline-flex flex-wrap gap-1 rounded-[12px] bg-[#eaedf4] p-1">
            {[
              ['all', '全部 33'],
              ['ux', '交互体验 (3)'],
              ['visual', '视觉质感 (5)'],
              ['antibug', '防 AI 写 Bug (5)'],
              ['motion', '微交互动效 (13)'],
              ['resilience', '生产兜底 (10)'],
              ['agent', 'Agent UI (1)'],
              ['live', '本站已用'],
            ].map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setGroupFilter(k as typeof groupFilter)}
                className={`cursor-pointer rounded-[8px] px-2.5 py-1 text-[11.5px] font-semibold transition ${
                  groupFilter === k
                    ? 'bg-white text-[#171c28] shadow-xs'
                    : 'text-[#4b5568] hover:text-[#171c28]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="inline-flex gap-1 rounded-[12px] bg-[#eaedf4] p-1">
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-[8px] px-2.5 py-1 text-[11.5px] font-semibold ${
                viewMode === 'cards' ? 'bg-white text-[#171c28] shadow-xs' : 'text-[#4b5568]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" /> 卡片
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-[8px] px-2.5 py-1 text-[11.5px] font-semibold ${
                viewMode === 'table' ? 'bg-white text-[#171c28] shadow-xs' : 'text-[#4b5568]'
              }`}
            >
              <Table2 className="h-3.5 w-3.5" /> 表格
            </button>
          </div>
        </div>
      </div>

      {viewMode === 'cards' ? (
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
          {rows.map(({ original: c }) => (
            <article
              key={c.id}
              className="card-fintech flex flex-col gap-2 rounded-[24px] p-2 transition hover:-translate-y-0.5"
            >
              <div className="flex flex-1 flex-col gap-2.5 rounded-[16px] bg-[#f3f5f9] p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="flex flex-wrap items-center gap-1.5 text-[15px] font-bold text-[#171c28]">
                      <span>{c.name}</span>
                      {c.mcp && (
                        <span className="rounded-full bg-[#168356]/10 px-2 py-0.5 text-[10px] font-bold text-[#168356]">
                          MCP
                        </span>
                      )}
                      {c.usedLive && (
                        <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#272e3f] ring-1 ring-slate-900/8">
                          本站已用
                        </span>
                      )}
                    </h3>
                    <div className="mt-0.5 text-[11.5px] text-[#7c8698]">{c.role}</div>
                  </div>
                  <span className="shrink-0 rounded-full border border-slate-900/8 bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#4b5568]">
                    ★ {c.starsLabel}
                  </span>
                </div>

                <p className="flex-1 text-[12.5px] leading-relaxed text-[#4b5568]">{c.desc}</p>

                <div className="flex flex-wrap gap-1.5">
                  {c.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-slate-900/7 bg-white/90 px-2 py-0.5 text-[10.5px] font-semibold text-[#4b5568]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 px-1.5 pb-1">
                <button
                  type="button"
                  onClick={() => copyCommand(c.name, c.cmd)}
                  title={c.cmd}
                  className="inline-flex max-w-[60%] cursor-pointer items-center gap-1.5 truncate rounded-[10px] bg-[#f3f5f9] px-2.5 py-1.5 font-mono text-[11px] text-[#4b5568] hover:bg-[#e8ecf4] hover:text-[#171c28]"
                >
                  <Copy className="h-3 w-3 shrink-0" />
                  <span className="truncate">{c.cmd}</span>
                </button>
                <div className="flex shrink-0 items-center gap-1.5">
                  <a
                    href={c.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-[10px] border border-slate-900/10 bg-white px-2.5 py-1 text-[11.5px] font-semibold text-[#4b5568] hover:bg-[#f3f5f9] hover:text-[#171c28]"
                  >
                    GitHub ↗
                  </a>
                  {c.docs && (
                    <a
                      href={c.docs}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-[10px] border border-slate-900/10 bg-white px-2.5 py-1 text-[11.5px] font-semibold text-[#4b5568] hover:bg-[#f3f5f9] hover:text-[#171c28]"
                    >
                      文档
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="card-fintech overflow-hidden rounded-[24px] p-2">
          <div className="overflow-x-auto rounded-[16px] border border-slate-900/7 bg-white">
            <table className="w-full border-collapse text-left text-[12.5px]">
              <thead className="bg-[#f3f5f9] text-[11px] font-bold tracking-[0.04em] text-[#5e677a] uppercase">
                {table.getHeaderGroups().map((hg) => (
                  <tr key={hg.id}>
                    {hg.headers.map((header) => (
                      <th
                        key={header.id}
                        onClick={header.column.getToggleSortingHandler()}
                        className={`px-4 py-3 ${header.column.getCanSort() ? 'cursor-pointer select-none hover:text-[#171c28]' : ''}`}
                      >
                        <div className="inline-flex items-center gap-1">
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {header.column.getCanSort() && <ArrowUpDown className="h-3 w-3 opacity-60" />}
                        </div>
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody className="divide-y divide-slate-900/6">
                {rows.map((row) => (
                  <tr key={row.id} className="transition hover:bg-[#f8f9fc]">
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-4 py-3">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
