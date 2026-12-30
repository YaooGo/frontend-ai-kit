import { useCallback, useMemo, useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
  createColumnHelper,
  type SortingState,
} from '@tanstack/react-table';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { OTPInput, type SlotProps } from 'input-otp';
import { DayPicker, type DateRange } from 'react-day-picker';
import { useDropzone } from 'react-dropzone';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { ArrowRight, ArrowUpDown, GripVertical, Search, UploadCloud, X } from 'lucide-react';
import { AppleReveal, BentoTile } from '../apple/AppleReveal';
import { ParallaxSlot } from '../apple/ScrollEffects';

interface TxRow {
  id: string;
  recipient: string;
  channel: string;
  amount: number;
  status: '已完成' | '处理中';
  date: string;
}

const TX_DATA: TxRow[] = [
  { id: 'TX-901', recipient: 'Sarah Chen', channel: 'Monzo ••42', amount: 987.36, status: '已完成', date: '12-26' },
  { id: 'TX-902', recipient: 'Stripe Payout', channel: 'Mercury ••18', amount: 4280.0, status: '已完成', date: '12-25' },
  { id: 'TX-903', recipient: 'Vercel Inc.', channel: 'Visa ••88', amount: 120.0, status: '处理中', date: '12-25' },
  { id: 'TX-904', recipient: 'Linear Orbit', channel: 'Visa ••88', amount: 64.0, status: '已完成', date: '12-24' },
  { id: 'TX-905', recipient: 'Cloudflare', channel: 'Mercury ••18', amount: 315.5, status: '处理中', date: '12-23' },
];

const col = createColumnHelper<TxRow>();

function OTPSlot(props: SlotProps) {
  return (
    <div
      className={`flex h-12 w-10 items-center justify-center rounded-[12px] border font-mono text-[18px] font-bold transition ${
        props.isActive
          ? 'border-[#1d1d1f] bg-white text-[#1d1d1f] shadow-[0_0_0_3px_rgba(29,29,31,0.12)]'
          : 'border-black/10 bg-white text-[#1d1d1f]'
      }`}
    >
      {props.char !== null ? props.char : <span className="text-neutral-300">•</span>}
    </div>
  );
}

function SortableItem({ id, idx }: { id: string; idx: number }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });
  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`flex items-center justify-between gap-2 rounded-[14px] border bg-white px-3.5 py-2.5 text-[12.5px] transition ${
        isDragging ? 'z-20 border-[#1d1d1f] shadow-lg' : 'border-black/6 shadow-[0_1px_2px_rgba(0,0,0,0.03)]'
      }`}
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <button
          type="button"
          {...attributes}
          {...listeners}
          aria-label={`拖拽 ${id}`}
          className="flex h-6 w-6 shrink-0 cursor-grab items-center justify-center rounded-md bg-[#f5f5f7] text-[#6e6e73] active:cursor-grabbing"
        >
          <GripVertical className="h-3.5 w-3.5" />
        </button>
        <span className="font-mono text-[11px] font-bold text-[#86868b]">0{idx + 1}</span>
        <span className="truncate font-semibold text-[#1d1d1f]">{id}</span>
      </div>
      <span className="shrink-0 font-mono text-[10px] text-[#86868b]">drag</span>
    </div>
  );
}

interface AntiBugSectionProps {
  stackOrder: string[];
  onStackOrderChange: (next: string[]) => void;
  darkMode: boolean;
}

export function AntiBugSection({ stackOrder, onStackOrderChange, darkMode }: AntiBugSectionProps) {
  const [sorting, setSorting] = useState<SortingState>([{ id: 'amount', desc: true }]);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | '已完成' | '处理中'>('all');

  const tableData = useMemo(
    () => (statusFilter === 'all' ? TX_DATA : TX_DATA.filter((r) => r.status === statusFilter)),
    [statusFilter]
  );

  const columns = useMemo(
    () => [
      col.accessor('recipient', {
        header: '收款方',
        cell: (info) => (
          <div>
            <div className="font-semibold text-[#1d1d1f]">{info.getValue()}</div>
            <div className="text-[11px] text-[#86868b]">{info.row.original.channel}</div>
          </div>
        ),
      }),
      col.accessor('amount', {
        header: '金额',
        cell: (info) => (
          <span className="font-mono font-bold text-[#1d1d1f]">
            ${info.getValue().toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </span>
        ),
      }),
      col.accessor('status', {
        header: '状态',
        cell: (info) => (
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
              info.getValue() === '已完成'
                ? 'bg-[#168356]/10 text-[#168356]'
                : 'bg-amber-500/10 text-amber-700'
            }`}
          >
            {info.getValue()}
          </span>
        ),
      }),
      col.accessor('date', {
        header: '日期',
        cell: (info) => <span className="font-mono text-[11.5px] text-[#86868b]">{info.getValue()}</span>,
      }),
    ],
    []
  );

  const table = useReactTable({
    data: tableData,
    columns,
    state: { sorting, globalFilter: query },
    onSortingChange: setSorting,
    onGlobalFilterChange: setQuery,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );
  const handleDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (over && active.id !== over.id) {
      const oldIdx = stackOrder.indexOf(String(active.id));
      const newIdx = stackOrder.indexOf(String(over.id));
      onStackOrderChange(arrayMove(stackOrder, oldIdx, newIdx));
      toast.success('已更新顺序并同步至 AI 指令工作台');
    }
  };

  const [otp, setOtp] = useState('2481');
  const [dndTab, setDndTab] = useState<'stack' | 'kanban'>('stack');
  const [kanbanTasks, setKanbanTasks] = useState<
    { id: string; title: string; tag: string; col: 'todo' | 'done' }[]
  >([
    { id: 'k1', title: '统一 4px/8px 间距模数', tag: 'Layout', col: 'todo' },
    { id: 'k2', title: '替换原生弹窗为 Sonner', tag: 'UX', col: 'todo' },
    { id: 'k3', title: '落实同心圆角 r = R − p', tag: 'Geometry', col: 'done' },
    { id: 'k4', title: '接入 Zod 表单校验', tag: 'Safety', col: 'done' },
  ]);

  const toggleKanbanTask = (id: string) => {
    setKanbanTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, col: t.col === 'todo' ? 'done' : 'todo' } : t))
    );
  };
  const [range, setRange] = useState<DateRange | undefined>({
    from: new Date(2026, 11, 24),
    to: new Date(2026, 11, 28),
  });
  const [files, setFiles] = useState<{ name: string; size: number }[]>([
    { name: 'design-tokens.css', size: 4200 },
  ]);
  const onDrop = useCallback((accepted: File[]) => {
    const mapped = accepted.map((f) => ({ name: f.name, size: f.size }));
    setFiles((prev) => [...mapped, ...prev].slice(0, 3));
    toast.success(`已接收 ${mapped.length} 个文件`);
  }, []);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, maxFiles: 3 });

  return (
    <section
      id="anti-bug"
      className="w-full py-24 transition-colors duration-500 sm:py-28"
      style={{
        background: darkMode
          ? 'linear-gradient(180deg, #08080a 0%, #000000 14%, #000000 86%, #08080a 100%)'
          : 'linear-gradient(180deg, #f5f5f7 0%, #ffffff 12%, #ffffff 88%, #f5f5f7 100%)',
      }}
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <AppleReveal className="mb-12 max-w-[700px]">
          <div className="mb-2 text-[12px] font-semibold tracking-[0.08em] text-[#86868b] uppercase">
            CHAPTER 02 · ZERO-BUG FOUNDATION
          </div>
          <h2
            className={`m-0 text-[34px] leading-[1.08] font-bold tracking-[-0.038em] sm:text-[52px] ${
              darkMode ? 'apple-headline-dark' : 'apple-headline-light'
            }`}
          >
            复杂交互，稳如原生。
          </h2>
          <p className={`mt-3 text-[15px] ${darkMode ? 'text-[#86868b]' : 'text-[#6e6e73]'}`}>
            这 5 类功能最容易让 AI 手搓出焦点错乱与边界 Bug——直接上成熟 Headless 引擎。
          </p>
        </AppleReveal>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Full-width 12-col TanStack Table macOS Window */}
          <BentoTile
            theme={darkMode ? 'dark' : 'light'}
            eyebrow="TanStack Table"
            title="百万行级表格引擎，样式完全由你掌控。"
            subtitle="试试搜索收款方、点击「金额/日期」表头排序、按状态筛选。"
            repoUrl="https://github.com/TanStack/table"
            docsUrl="https://tanstack.com/table"
            installCmd="npm i @tanstack/react-table"
            className={`${darkMode ? '' : '!bg-[#f5f5f7] !shadow-none'} lg:col-span-12`}
          >
            <div className="rounded-[20px] border border-black/6 bg-white p-4 shadow-[0_12px_32px_-16px_rgba(0,0,0,0.08)]">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-2 font-mono text-[11px] text-[#86868b]">Ledger · Live Table</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#86868b]" />
                    <input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="搜索收款方 / 渠道…"
                      className="w-44 rounded-full border border-black/8 bg-[#f5f5f7] py-1.5 pr-3 pl-8 text-[12px] text-[#1d1d1f] outline-none focus:bg-white"
                    />
                  </div>
                  <div className="inline-flex gap-1 rounded-full bg-[#f5f5f7] p-1">
                    {(['all', '已完成', '处理中'] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStatusFilter(st)}
                        className={`cursor-pointer rounded-full px-3 py-0.5 text-[11.5px] font-semibold ${
                          statusFilter === st ? 'bg-[#1d1d1f] text-white' : 'text-[#6e6e73]'
                        }`}
                      >
                        {st === 'all' ? '全部' : st}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto rounded-[14px] border border-black/6">
                <table className="w-full border-collapse text-left text-[13px]">
                  <thead className="bg-[#f5f5f7] text-[11px] font-semibold text-[#6e6e73]">
                    {table.getHeaderGroups().map((hg) => (
                      <tr key={hg.id}>
                        {hg.headers.map((h) => (
                          <th
                            key={h.id}
                            onClick={h.column.getToggleSortingHandler()}
                            className="cursor-pointer px-4 py-2.5 select-none hover:text-[#1d1d1f]"
                          >
                            <span className="inline-flex items-center gap-1">
                              {flexRender(h.column.columnDef.header, h.getContext())}
                              <ArrowUpDown className="h-3 w-3 opacity-55" />
                            </span>
                          </th>
                        ))}
                      </tr>
                    ))}
                  </thead>
                  <tbody className="divide-y divide-black/6">
                    {table.getRowModel().rows.map((row) => (
                      <tr key={row.id} className="hover:bg-[#fafafa]">
                        {row.getVisibleCells().map((cell) => (
                          <td key={cell.id} className="px-4 py-2.5">
                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </BentoTile>

          {/* Row 2: 7 + 5 asymmetric pair with opposing scroll parallax */}
          <ParallaxSlot offset={16} className="lg:col-span-7">
            <BentoTile
              theme={darkMode ? 'dark' : 'light'}
              eyebrow="dnd kit"
              title="丝滑拖拽排序 & 迷你看板流转。"
              subtitle="支持拖拽改写 AI 栈顺序，或切换迷你看板点击跨列丝滑流转。"
              repoUrl="https://github.com/clauderic/dnd-kit"
              docsUrl="http://dndkit.com"
              installCmd="npm i @dnd-kit/core @dnd-kit/sortable"
              badge="2 例可试"
              className={`h-full ${darkMode ? '' : '!bg-[#f5f5f7] !shadow-none'}`}
            >
            <div className="flex flex-col gap-3">
              <div className={`inline-flex w-fit gap-1 rounded-full p-1 ${darkMode ? 'bg-white/10' : 'bg-white shadow-xs'}`}>
                {[
                  ['stack', 'AI 栈拖拽排序'],
                  ['kanban', '跨列迷你看板'],
                ].map(([k, label]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setDndTab(k as typeof dndTab)}
                    className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                      dndTab === k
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

              {dndTab === 'stack' ? (
                <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                  <SortableContext items={stackOrder} strategy={verticalListSortingStrategy}>
                    <div className="flex flex-col gap-2">
                      {stackOrder.slice(0, 5).map((item, idx) => (
                        <SortableItem key={item} id={item} idx={idx} />
                      ))}
                    </div>
                  </SortableContext>
                </DndContext>
              ) : (
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {(['todo', 'done'] as const).map((colKey) => {
                    const items = kanbanTasks.filter((t) => t.col === colKey);
                    return (
                      <div
                        key={colKey}
                        className="flex min-h-[190px] flex-col gap-2 rounded-[16px] border border-black/6 bg-white/85 p-3"
                      >
                        <div className="flex items-center justify-between px-1">
                          <span className="text-[11.5px] font-bold text-[#1d1d1f]">
                            {colKey === 'todo' ? '待优化 · To Do' : '已达标 · Done'}
                          </span>
                          <span className="rounded-full bg-[#f5f5f7] px-2 py-0.5 font-mono text-[10px] font-bold text-[#6e6e73]">
                            {items.length}
                          </span>
                        </div>
                        <div className="flex flex-col gap-1.5">
                          {items.map((task) => (
                            <motion.button
                              key={task.id}
                              layout
                              layoutId={`kanban-${task.id}`}
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              type="button"
                              onClick={() => toggleKanbanTask(task.id)}
                              className="group flex cursor-pointer items-center justify-between gap-2 rounded-[12px] border border-black/6 bg-white px-3 py-2.5 text-left shadow-xs hover:border-black/15"
                            >
                              <div className="min-w-0">
                                <div className="truncate text-[12px] font-semibold text-[#1d1d1f]">
                                  {task.title}
                                </div>
                                <span className="font-mono text-[10px] text-[#86868b]">{task.tag}</span>
                              </div>
                              <ArrowRight
                                className={`h-3.5 w-3.5 shrink-0 text-[#86868b] transition group-hover:text-[#1d1d1f] ${
                                  colKey === 'done' ? 'rotate-180' : ''
                                }`}
                              />
                            </motion.button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </BentoTile>
          </ParallaxSlot>

          <ParallaxSlot offset={-18} className="lg:col-span-5">
            <BentoTile
              theme={darkMode ? 'dark' : 'light'}
              eyebrow="Input OTP"
              title="Apple ID 级验证码体验。"
              subtitle="自动跳格、整串粘贴、无障碍朗读一步到位。"
              repoUrl="https://github.com/guilhermerodz/input-otp"
              docsUrl="https://input-otp.rodz.dev"
              installCmd="npm i input-otp"
              className={`h-full ${darkMode ? '' : '!bg-[#f5f5f7] !shadow-none'}`}
            >
            <div className="flex flex-1 flex-col items-center justify-center gap-5 rounded-[20px] border border-black/6 bg-white px-4 py-7">
              <div className="text-center">
                <div className="text-[14px] font-bold text-[#1d1d1f]">双重认证验证码</div>
                <div className="mt-0.5 text-[11.5px] text-[#86868b]">输入或直接粘贴 6 位数字</div>
              </div>
              <OTPInput
                maxLength={6}
                value={otp}
                onChange={(val) => {
                  setOtp(val);
                  if (val.length === 6) toast.success(`验证码 ${val} 校验通过`);
                }}
                render={({ slots }) => (
                  <div className="flex items-center gap-1.5">
                    {slots.slice(0, 3).map((s, i) => (
                      <OTPSlot key={i} {...s} />
                    ))}
                    <span className="text-neutral-300">—</span>
                    {slots.slice(3).map((s, i) => (
                      <OTPSlot key={i + 3} {...s} />
                    ))}
                  </div>
                )}
              />
              <div className="flex items-center gap-2 text-[11.5px]">
                <button
                  type="button"
                  onClick={() => {
                    setOtp('890412');
                    toast.success('已填入示例码 890412');
                  }}
                  className="cursor-pointer rounded-full bg-[#f5f5f7] px-3.5 py-1 font-semibold text-[#1d1d1f] hover:bg-[#e8e8ed]"
                >
                  填入示例码
                </button>
                <button
                  type="button"
                  onClick={() => setOtp('')}
                  className="cursor-pointer rounded-full px-2.5 py-1 text-[#86868b] hover:text-[#1d1d1f]"
                >
                  清空
                </button>
              </div>
            </div>
          </BentoTile>
          </ParallaxSlot>

          {/* Row 3: 5 + 7 asymmetric pair with opposing scroll parallax */}
          <ParallaxSlot offset={-14} className="lg:col-span-5">
            <BentoTile
              theme={darkMode ? 'dark' : 'light'}
              eyebrow="React DayPicker"
              title="优雅的日期区间选择。"
              repoUrl="https://github.com/gpbl/react-day-picker"
              docsUrl="https://daypicker.dev"
              installCmd="npm i react-day-picker"
              className={`h-full ${darkMode ? '' : '!bg-[#f5f5f7] !shadow-none'}`}
            >
            <div className="flex justify-center overflow-x-auto rounded-[20px] border border-black/6 bg-white p-2.5">
              <DayPicker
                mode="range"
                selected={range}
                onSelect={(next) => {
                  setRange(next);
                  if (next?.from && next?.to) {
                    toast.success(
                      `已选区间：${next.from.toISOString().slice(5, 10)} → ${next.to.toISOString().slice(5, 10)}`
                    );
                  }
                }}
              />
            </div>
          </BentoTile>
          </ParallaxSlot>

          <ParallaxSlot offset={16} className="lg:col-span-7">
            <BentoTile
              theme={darkMode ? 'dark' : 'light'}
              eyebrow="React Dropzone"
              title="像 AirDrop 一样自然的文件拖入。"
              subtitle="自动识别文件名、大小与类型校验，省去大量重复上传交互代码。"
              repoUrl="https://github.com/react-dropzone/react-dropzone"
              docsUrl="https://react-dropzone.js.org/"
              installCmd="npm i react-dropzone"
              className={`h-full ${darkMode ? '' : '!bg-[#f5f5f7] !shadow-none'}`}
            >
            <div className="flex flex-1 flex-col justify-between gap-3">
              <div
                {...getRootProps()}
                className={`flex flex-1 cursor-pointer flex-col items-center justify-center gap-2.5 rounded-[20px] border border-dashed px-6 py-12 text-center transition ${
                  isDragActive
                    ? 'border-[#1d1d1f] bg-white shadow-sm'
                    : 'border-black/15 bg-white/85 hover:border-black/30 hover:bg-white'
                }`}
              >
                <input {...getInputProps()} />
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f5f5f7]">
                  <UploadCloud className="h-5 w-5 text-[#1d1d1f]" />
                </div>
                <div className="text-[14px] font-semibold text-[#1d1d1f]">
                  {isDragActive ? '松开即可识别文件' : '将桌面任意文件拖到此处，或点击选择'}
                </div>
                <div className="text-[11.5px] text-[#86868b]">纯浏览器本地演示，不上传任何数据</div>
              </div>

              {files.length > 0 && (
                <div className="flex flex-col gap-1.5">
                  {files.map((f) => (
                    <div
                      key={f.name}
                      className="flex items-center justify-between gap-2 rounded-[12px] border border-black/6 bg-white px-3.5 py-2 font-mono text-[11.5px] text-[#1d1d1f]"
                    >
                      <span className="truncate">{f.name}</span>
                      <div className="flex shrink-0 items-center gap-2 text-[#86868b]">
                        <span>{(f.size / 1024).toFixed(1)} KB</span>
                        <button
                          type="button"
                          onClick={() => setFiles((prev) => prev.filter((x) => x.name !== f.name))}
                          className="cursor-pointer hover:text-[#1d1d1f]"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </BentoTile>
          </ParallaxSlot>
        </div>
      </div>
    </section>
  );
}
