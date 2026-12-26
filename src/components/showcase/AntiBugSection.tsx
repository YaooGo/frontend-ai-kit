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
import { toast } from 'sonner';
import { ArrowUpDown, GripVertical, Search, UploadCloud, X } from 'lucide-react';
import { WidgetCard } from './WidgetCard';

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
      className={`flex h-11 w-10 items-center justify-center rounded-[11px] border font-mono text-[16px] font-bold transition ${
        props.isActive
          ? 'border-[#272e3f] bg-white text-[#171c28] shadow-[0_0_0_3px_rgba(39,46,63,0.12)]'
          : 'border-slate-900/10 bg-white text-[#171c28]'
      }`}
    >
      {props.char !== null ? props.char : <span className="text-slate-300">•</span>}
    </div>
  );
}

function SortableItem({ id, idx }: { id: string; idx: number }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });
  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`flex items-center justify-between gap-2 rounded-[12px] border bg-white px-3 py-2 text-[12px] transition ${
        isDragging ? 'z-20 border-[#272e3f] shadow-lg' : 'border-slate-900/8'
      }`}
    >
      <div className="flex min-w-0 items-center gap-2">
        <button
          type="button"
          {...attributes}
          {...listeners}
          aria-label={`拖拽 ${id}`}
          className="flex h-6 w-6 shrink-0 cursor-grab items-center justify-center rounded-md bg-[#f3f5f9] text-[#5e677a] active:cursor-grabbing"
        >
          <GripVertical className="h-3.5 w-3.5" />
        </button>
        <span className="font-mono text-[10.5px] font-bold text-[#7c8698]">0{idx + 1}</span>
        <span className="truncate font-semibold text-[#171c28]">{id}</span>
      </div>
      <span className="shrink-0 font-mono text-[10px] text-[#7c8698]">drag</span>
    </div>
  );
}

interface AntiBugSectionProps {
  stackOrder: string[];
  onStackOrderChange: (next: string[]) => void;
}

export function AntiBugSection({ stackOrder, onStackOrderChange }: AntiBugSectionProps) {
  // 1) TanStack Table state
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
            <div className="font-semibold text-[#171c28]">{info.getValue()}</div>
            <div className="text-[10.5px] text-[#7c8698]">{info.row.original.channel}</div>
          </div>
        ),
      }),
      col.accessor('amount', {
        header: '金额',
        cell: (info) => (
          <span className="font-mono font-bold text-[#171c28]">
            ${info.getValue().toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </span>
        ),
      }),
      col.accessor('status', {
        header: '状态',
        cell: (info) => (
          <span
            className={`rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${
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
        cell: (info) => <span className="font-mono text-[11px] text-[#7c8698]">{info.getValue()}</span>,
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

  // 2) dnd-kit sensors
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

  // 3) input-otp
  const [otp, setOtp] = useState('2481');

  // 4) DayPicker (Range mode)
  const [range, setRange] = useState<DateRange | undefined>({
    from: new Date(2026, 11, 24),
    to: new Date(2026, 11, 28),
  });

  // 5) react-dropzone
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
    <section id="anti-bug" className="mb-14 scroll-mt-24">
      <div className="mb-4">
        <div className="mb-1 text-[11px] font-bold tracking-[0.08em] text-[#7c8698] uppercase">
          03 · ZERO-BUG COMPLEX INTERACTIONS
        </div>
        <h2 className="text-[22px] font-bold tracking-[-0.025em] text-[#171c28]">
          三、解决最容易让 AI 写出 Bug 的 5 大功能（全部真跑）
        </h2>
      </div>

      {/* Top row: TanStack Table (span 2) + dnd-kit (span 1) */}
      <div className="mb-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
        <WidgetCard
          name="TanStack Table"
          subtitle="复杂数据表格 · 点击表头排序、实时搜索与状态筛选"
          repoUrl="https://github.com/TanStack/table"
          docsUrl="https://tanstack.com/table"
          installCmd="npm i @tanstack/react-table"
          className="lg:col-span-2"
        >
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="relative flex-1 min-w-[160px]">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#7c8698]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索收款方 / 渠道…"
                className="w-full rounded-[10px] border border-slate-900/8 bg-white py-1.5 pr-3 pl-8 text-[12px] text-[#171c28] outline-none placeholder:text-[#8c95a6]"
              />
            </div>
            <div className="inline-flex gap-1 rounded-[10px] bg-white p-0.5 ring-1 ring-slate-900/6">
              {(['all', '已完成', '处理中'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`cursor-pointer rounded-[8px] px-2.5 py-1 text-[11px] font-semibold ${
                    statusFilter === st ? 'bg-[#171c28] text-white' : 'text-[#5e677a]'
                  }`}
                >
                  {st === 'all' ? '全部' : st}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto rounded-[12px] border border-slate-900/8 bg-white">
            <table className="w-full border-collapse text-left text-[12px]">
              <thead className="bg-[#f8f9fc] text-[10.5px] font-bold text-[#7c8698] uppercase">
                {table.getHeaderGroups().map((hg) => (
                  <tr key={hg.id}>
                    {hg.headers.map((h) => (
                      <th
                        key={h.id}
                        onClick={h.column.getToggleSortingHandler()}
                        className="cursor-pointer px-3 py-2.5 select-none hover:text-[#171c28]"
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
              <tbody className="divide-y divide-slate-900/6">
                {table.getRowModel().rows.map((row) => (
                  <tr key={row.id} className="hover:bg-[#f8f9fc]">
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-3 py-2">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </WidgetCard>

        <WidgetCard
          name="dnd kit"
          subtitle="拖拽排序 · 拖动直接改变底部 AI 栈优先级"
          repoUrl="https://github.com/clauderic/dnd-kit"
          docsUrl="http://dndkit.com"
          installCmd="npm i @dnd-kit/core @dnd-kit/sortable"
        >
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={stackOrder} strategy={verticalListSortingStrategy}>
              <div className="flex flex-col gap-1.5">
                {stackOrder.slice(0, 5).map((item, idx) => (
                  <SortableItem key={item} id={item} idx={idx} />
                ))}
              </div>
            </SortableContext>
          </DndContext>
          <div className="mt-2.5 text-[11px] text-[#7c8698]">
            支持鼠标拖动与键盘无障碍排序，顺序实时同步 AI Prompt。
          </div>
        </WidgetCard>
      </div>

      {/* Bottom row: DayPicker + React Dropzone + Input OTP */}
      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
        <WidgetCard
          name="React DayPicker"
          subtitle="日期区间选择 · 账单查询与排期日历"
          repoUrl="https://github.com/gpbl/react-day-picker"
          docsUrl="https://daypicker.dev"
          installCmd="npm i react-day-picker"
        >
          <div className="flex justify-center overflow-x-auto rounded-[12px] border border-slate-900/8 bg-white p-1.5">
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
        </WidgetCard>

        <WidgetCard
          name="React Dropzone"
          subtitle="拖拽文件上传 · 自动识别文件名与大小"
          repoUrl="https://github.com/react-dropzone/react-dropzone"
          docsUrl="https://react-dropzone.js.org/"
          installCmd="npm i react-dropzone"
        >
          <div
            {...getRootProps()}
            className={`flex flex-1 cursor-pointer flex-col items-center justify-center gap-2 rounded-[12px] border border-dashed px-4 py-8 text-center transition ${
              isDragActive
                ? 'border-[#171c28] bg-white'
                : 'border-slate-900/18 bg-white/85 hover:border-slate-900/35 hover:bg-white'
            }`}
          >
            <input {...getInputProps()} />
            <UploadCloud className="h-6 w-6 text-[#5e677a]" />
            <div className="text-[12.5px] font-semibold text-[#171c28]">
              {isDragActive ? '松开即可识别文件' : '把本地文件拖到这里，或点击选择'}
            </div>
            <div className="text-[11px] text-[#7c8698]">纯前端演示，不上传任何数据</div>
          </div>

          {files.length > 0 && (
            <div className="mt-2.5 flex flex-col gap-1">
              {files.map((f) => (
                <div
                  key={f.name}
                  className="flex items-center justify-between gap-2 rounded-[9px] bg-white px-2.5 py-1.5 font-mono text-[11px] text-[#171c28]"
                >
                  <span className="truncate">{f.name}</span>
                  <div className="flex shrink-0 items-center gap-1.5 text-[#7c8698]">
                    <span>{(f.size / 1024).toFixed(1)} KB</span>
                    <button
                      type="button"
                      onClick={() => setFiles((prev) => prev.filter((x) => x.name !== f.name))}
                      className="cursor-pointer hover:text-[#171c28]"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </WidgetCard>

        <WidgetCard
          name="Input OTP"
          subtitle="6 格验证码 · 自动跳格、支持整串粘贴"
          repoUrl="https://github.com/guilhermerodz/input-otp"
          docsUrl="https://input-otp.rodz.dev"
          installCmd="npm i input-otp"
        >
          <div className="flex flex-1 flex-col items-center justify-center gap-4 rounded-[12px] border border-slate-900/8 bg-white px-3 py-6">
            <div className="text-center">
              <div className="text-[13px] font-bold text-[#171c28]">输入 6 位安全验证码</div>
              <div className="mt-0.5 text-[11px] text-[#7c8698]">直接键盘输入或粘贴任意 6 位数字</div>
            </div>

            <OTPInput
              maxLength={6}
              value={otp}
              onChange={(val) => {
                setOtp(val);
                if (val.length === 6) {
                  toast.success(`验证码 ${val} 校验通过（input-otp）`);
                }
              }}
              render={({ slots }) => (
                <div className="flex items-center gap-1.5">
                  {slots.slice(0, 3).map((s, i) => (
                    <OTPSlot key={i} {...s} />
                  ))}
                  <span className="text-[#9aa3b4]">—</span>
                  {slots.slice(3).map((s, i) => (
                    <OTPSlot key={i + 3} {...s} />
                  ))}
                </div>
              )}
            />

            <div className="flex items-center gap-2 text-[11px]">
              <button
                type="button"
                onClick={() => {
                  setOtp('890412');
                  toast.success('已一键填入 890412');
                }}
                className="cursor-pointer rounded-[8px] bg-[#f3f5f9] px-2.5 py-1 font-semibold text-[#171c28] hover:bg-[#e6eaf3]"
              >
                一键填入示例码
              </button>
              <button
                type="button"
                onClick={() => setOtp('')}
                className="cursor-pointer rounded-[8px] px-2 py-1 text-[#7c8698] hover:text-[#171c28]"
              >
                清空
              </button>
            </div>
          </div>
        </WidgetCard>
      </div>
    </section>
  );
}
