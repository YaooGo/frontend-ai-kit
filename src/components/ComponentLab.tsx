import { useState, useCallback, useRef } from 'react';
import { OTPInput, type SlotProps } from 'input-otp';
import { DayPicker } from 'react-day-picker';
import { useDropzone } from 'react-dropzone';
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
import { motion } from 'motion/react';
import { useReward, emoji } from 'react-rewards';
import { toast } from 'sonner';
import {
  GripVertical,
  UploadCloud,
  Sparkles,
  Bell,
  Heart,
  RefreshCw,
  Calendar as CalendarIcon,
  ShieldCheck,
  Wand2,
} from 'lucide-react';

interface ComponentLabProps {
  stackOrder: string[];
  onStackOrderChange: (next: string[]) => void;
}

function OTPSlot(props: SlotProps) {
  return (
    <div
      className={`flex h-11 w-10 items-center justify-center rounded-[12px] border font-mono text-[16px] font-bold transition ${
        props.isActive
          ? 'border-[#272e3f] bg-white text-[#171c28] shadow-[0_0_0_3px_rgba(39,46,63,0.12)]'
          : 'border-slate-900/10 bg-white text-[#171c28]'
      }`}
    >
      {props.char !== null ? props.char : <span className="text-slate-300">•</span>}
    </div>
  );
}

function SortableRow({ id, index }: { id: string; index: number }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center justify-between gap-3 rounded-[14px] border bg-white px-3.5 py-2.5 text-[13px] transition ${
        isDragging
          ? 'z-20 border-[#272e3f] shadow-lg ring-2 ring-[#272e3f]/15'
          : 'border-slate-900/8 shadow-[0_1px_2px_rgba(15,23,42,0.03)]'
      }`}
    >
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          {...attributes}
          {...listeners}
          className="flex h-7 w-7 cursor-grab items-center justify-center rounded-lg bg-[#f3f5f9] text-[#5e677a] hover:text-[#171c28] active:cursor-grabbing"
          aria-label={`拖拽 ${id}`}
        >
          <GripVertical className="h-3.5 w-3.5" />
        </button>
        <span className="font-mono text-[11px] font-bold text-[#7c8698]">0{index + 1}</span>
        <span className="font-semibold text-[#171c28]">{id}</span>
      </div>
      <span className="rounded-full bg-[#f3f5f9] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#5e677a]">
        拖动排序
      </span>
    </div>
  );
}

export function ComponentLab({ stackOrder, onStackOrderChange }: ComponentLabProps) {
  const [tab, setTab] = useState<'inputs' | 'dnd' | 'motion'>('inputs');

  // input-otp
  const [otp, setOtp] = useState('2481');

  // react-day-picker
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date(2026, 11, 25));

  // react-dropzone
  const [files, setFiles] = useState<{ name: string; size: number }[]>([]);
  const onDrop = useCallback((accepted: File[]) => {
    const mapped = accepted.map((f) => ({ name: f.name, size: f.size }));
    setFiles(mapped);
    toast.success(`已接收 ${mapped.length} 个文件（react-dropzone）`, {
      description: mapped.map((f) => f.name).join(', '),
    });
  }, []);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, maxFiles: 3 });

  // dnd-kit
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );
  const handleDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (over && active.id !== over.id) {
      const oldIdx = stackOrder.indexOf(String(active.id));
      const newIdx = stackOrder.indexOf(String(over.id));
      const next = arrayMove(stackOrder, oldIdx, newIdx);
      onStackOrderChange(next);
      toast.success('组件优先级已更新并同步至 AI Prompt');
    }
  };

  // Micro-interaction demos
  const [micronEffect, setMicronEffect] = useState<string>('');
  const [twMotionKey, setTwMotionKey] = useState(0);
  const [liked, setLiked] = useState(false);
  const [bellRing, setBellRing] = useState(0);
  const emojiBtnRef = useRef<HTMLButtonElement>(null);
  const { reward: rewardEmoji } = useReward(emojiBtnRef, emoji, {
    emojis: ['✨', '🎉', '⚡️', '🚀'],
    count: 18,
    spread: 55,
  });

  const triggerMicron = (cls: string, label: string) => {
    setMicronEffect('');
    requestAnimationFrame(() => {
      setMicronEffect(cls);
      toast(`已触发 ${label} 微交互`);
    });
  };

  return (
    <section id="lab" className="mb-14 scroll-mt-24">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="mb-1 text-[11px] font-bold tracking-[0.08em] text-[#7c8698] uppercase">
            01 · LIVE COMPONENT PLAYGROUND
          </div>
          <h2 className="text-[22px] font-bold tracking-[-0.025em] text-[#171c28]">
            真实运行的组件交互实验室
          </h2>
          <p className="mt-0.5 text-[13px] text-[#4b5568]">
            这里不是截图，全部直接加载了清单里的真实开源包（input-otp / DayPicker / Dropzone / dnd-kit / SpinKit / react-rewards / Motion）。
          </p>
        </div>

        <div className="inline-flex flex-wrap gap-1 rounded-[14px] border border-slate-900/6 bg-[#eaedf4] p-1">
          {[
            ['inputs', '表单与上传 (3)'],
            ['dnd', '拖拽栈排序 (dnd-kit)'],
            ['motion', '微交互与加载 (6)'],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key as typeof tab)}
              className={`cursor-pointer rounded-[10px] px-3 py-1.5 text-[12px] font-semibold transition ${
                tab === key
                  ? 'bg-white text-[#171c28] shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                  : 'text-[#4b5568] hover:text-[#171c28]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Concentric outer card R28 -> p8 -> inner wells r20 */}
      <div className="card-fintech rounded-[28px] p-2">
        {tab === 'inputs' && (
          <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
            {/* 1) input-otp */}
            <div className="flex flex-col justify-between gap-4 rounded-[20px] bg-[#f3f5f9] p-4">
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#171c28]">
                    <ShieldCheck className="h-4 w-4 text-[#4b5568]" /> input-otp
                  </span>
                  <span className="rounded-full bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-[#5e677a]">
                    验证码
                  </span>
                </div>
                <p className="text-[12px] text-[#5e677a]">
                  支持直接粘贴 6 位数字、键盘左右移动与无障碍朗读。
                </p>
              </div>

              <div className="flex flex-col items-center gap-3 py-2">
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
                      {slots.slice(0, 3).map((slot, i) => (
                        <OTPSlot key={i} {...slot} />
                      ))}
                      <span className="px-0.5 text-[#9aa3b4]">—</span>
                      {slots.slice(3).map((slot, i) => (
                        <OTPSlot key={i + 3} {...slot} />
                      ))}
                    </div>
                  )}
                />
                <div className="flex items-center gap-2 text-[11px] text-[#7c8698]">
                  <span>当前值：<strong className="font-mono text-[#171c28]">{otp || '空'}</strong></span>
                  <button
                    type="button"
                    onClick={() => {
                      setOtp('890412');
                      toast.success('已一键填入 890412');
                    }}
                    className="cursor-pointer rounded-md bg-white px-2 py-0.5 font-semibold text-[#171c28] shadow-xs"
                  >
                    填入示例
                  </button>
                </div>
              </div>
            </div>

            {/* 2) react-day-picker */}
            <div className="flex flex-col justify-between gap-3 rounded-[20px] bg-[#f3f5f9] p-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#171c28]">
                  <CalendarIcon className="h-4 w-4 text-[#4b5568]" /> React DayPicker
                </span>
                <span className="rounded-full bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-[#5e677a]">
                  {selectedDate ? selectedDate.toISOString().slice(0, 10) : '未选择'}
                </span>
              </div>
              <div className="flex justify-center overflow-x-auto rounded-[14px] border border-slate-900/6 bg-white p-2">
                <DayPicker
                  mode="single"
                  selected={selectedDate}
                  onSelect={(d) => {
                    setSelectedDate(d);
                    if (d) toast.success(`已选择日期：${d.toISOString().slice(0, 10)}`);
                  }}
                />
              </div>
            </div>

            {/* 3) react-dropzone */}
            <div className="flex flex-col justify-between gap-4 rounded-[20px] bg-[#f3f5f9] p-4">
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#171c28]">
                    <UploadCloud className="h-4 w-4 text-[#4b5568]" /> react-dropzone
                  </span>
                  <span className="rounded-full bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-[#5e677a]">
                    拖拽上传
                  </span>
                </div>
                <p className="text-[12px] text-[#5e677a]">
                  拖入本地文件或点击选择，纯前端读取元信息（不上传服务器）。
                </p>
              </div>

              <div
                {...getRootProps()}
                className={`flex flex-1 cursor-pointer flex-col items-center justify-center gap-2 rounded-[14px] border border-dashed px-4 py-8 text-center transition ${
                  isDragActive
                    ? 'border-[#272e3f] bg-white shadow-sm'
                    : 'border-slate-900/18 bg-white/80 hover:border-slate-900/35 hover:bg-white'
                }`}
              >
                <input {...getInputProps()} />
                <UploadCloud className="h-6 w-6 text-[#5e677a]" />
                <div className="text-[12.5px] font-semibold text-[#171c28]">
                  {isDragActive ? '松开即可识别文件' : '拖拽文件到这里，或点击选择'}
                </div>
                <div className="text-[11px] text-[#7c8698]">最多 3 个文件 · HTML5 Drag &amp; Drop Hook</div>
              </div>

              {files.length > 0 && (
                <div className="flex flex-col gap-1">
                  {files.map((f) => (
                    <div
                      key={f.name}
                      className="flex items-center justify-between rounded-[10px] bg-white px-3 py-1.5 font-mono text-[11px] text-[#171c28]"
                    >
                      <span className="truncate">{f.name}</span>
                      <span className="shrink-0 text-[#7c8698]">{(f.size / 1024).toFixed(1)} KB</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {tab === 'dnd' && (
          <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
            <div className="rounded-[20px] bg-[#f3f5f9] p-4">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h3 className="text-[14px] font-bold text-[#171c28]">dnd kit · 拖拽定制你的默认前端栈顺序</h3>
                  <p className="text-[12px] text-[#5e677a]">
                    支持鼠标拖拽与键盘 Space + 方向键排序，顺序会实时同步到底部 AI 开发指令。
                  </p>
                </div>
              </div>
              <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                <SortableContext items={stackOrder} strategy={verticalListSortingStrategy}>
                  <div className="flex flex-col gap-2">
                    {stackOrder.map((item, idx) => (
                      <SortableRow key={item} id={item} index={idx} />
                    ))}
                  </div>
                </SortableContext>
              </DndContext>
            </div>

            <div className="flex flex-col justify-between rounded-[20px] bg-[#111318] p-5 text-[#edf0f7]">
              <div>
                <span className="inline-block rounded-md bg-white/10 px-2 py-0.5 font-mono text-[10.5px] font-bold text-slate-300">
                  LIVE SYNC → AI PROMPT
                </span>
                <h3 className="mt-2 text-[16px] font-bold text-white">当前排序已实时写入工作台</h3>
                <p className="mt-1 text-[12px] text-[#939db2]">
                  拖动左侧任意条目，下方输出顺序会自动重排，复制 AI Prompt 时直接生效：
                </p>
                <div className="mt-4 rounded-[14px] border border-white/10 bg-[#1a1e28] p-3.5 font-mono text-[12px] leading-relaxed text-slate-200">
                  {stackOrder.map((s, i) => (
                    <div key={s} className="flex items-center gap-2">
                      <span className="text-[#7c8698]">{i + 1}.</span>
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-4 text-[11px] text-[#7c8698]">
                Powered by @dnd-kit/core + @dnd-kit/sortable
              </div>
            </div>
          </div>
        )}

        {tab === 'motion' && (
          <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
            {/* 1) Magic UI Border Beam + tailwindcss-motion */}
            <div className="flex flex-col justify-between gap-4 rounded-[20px] bg-[#f3f5f9] p-4">
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-[13.5px] font-bold text-[#171c28]">Magic UI 流光边框</span>
                  <span className="rounded-full bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-[#5e677a]">
                    tailwindcss-motion
                  </span>
                </div>
                <p className="text-[12px] text-[#5e677a]">
                  克制的单色石板流光边线 + Tailwind 声明式进场动效。
                </p>
              </div>

              <div className="border-beam-wrap">
                <div
                  key={twMotionKey}
                  className="border-beam-inner motion-preset-fade motion-duration-500 p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[12.5px] font-bold text-[#171c28]">Border Beam Card</span>
                    <Wand2 className="h-4 w-4 text-[#168356]" />
                  </div>
                  <p className="mt-1 text-[11.5px] text-[#5e677a]">
                    仅用细微单色流光突出核心卡片，保持高级克制感。
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setTwMotionKey((k) => k + 1)}
                className="cursor-pointer rounded-[10px] border border-slate-900/10 bg-white py-2 text-[12px] font-semibold text-[#171c28] hover:bg-slate-50"
              >
                重播 tailwindcss-motion 进场
              </button>
            </div>

            {/* 2) lucide-animated + interior + react-rewards */}
            <div className="flex flex-col justify-between gap-4 rounded-[20px] bg-[#f3f5f9] p-4">
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-[13.5px] font-bold text-[#171c28]">动态图标 &amp; 撒花反馈</span>
                  <span className="rounded-full bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-[#5e677a]">
                    Motion + Rewards
                  </span>
                </div>
                <p className="text-[12px] text-[#5e677a]">
                  悬浮或点击感受「点完那半秒」的细腻弹性与奖励反馈。
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setLiked((v) => !v)}
                  className="flex cursor-pointer flex-col items-center gap-1.5 rounded-[14px] border border-slate-900/8 bg-white py-3 text-[11px] font-semibold text-[#171c28]"
                >
                  <motion.span
                    animate={{ scale: liked ? [1, 1.35, 1] : 1 }}
                    transition={{ duration: 0.32 }}
                  >
                    <Heart
                      className={`h-4 w-4 ${liked ? 'fill-[#e11d48] text-[#e11d48]' : 'text-[#4b5568]'}`}
                    />
                  </motion.span>
                  <span>{liked ? '已收藏' : '收藏'}</span>
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => {
                    setBellRing((c) => c + 1);
                    toast('已开启提醒通知');
                  }}
                  className="flex cursor-pointer flex-col items-center gap-1.5 rounded-[14px] border border-slate-900/8 bg-white py-3 text-[11px] font-semibold text-[#171c28]"
                >
                  <motion.span
                    key={bellRing}
                    animate={bellRing ? { rotate: [0, -18, 16, -10, 6, 0] } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    <Bell className="h-4 w-4 text-[#4b5568]" />
                  </motion.span>
                  <span>摇铃</span>
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => toast.success('同步完成')}
                  className="group flex cursor-pointer flex-col items-center gap-1.5 rounded-[14px] border border-slate-900/8 bg-white py-3 text-[11px] font-semibold text-[#171c28]"
                >
                  <RefreshCw className="h-4 w-4 text-[#4b5568] transition-transform duration-500 group-hover:rotate-180" />
                  <span>刷新</span>
                </motion.button>
              </div>

              <button
                ref={emojiBtnRef}
                type="button"
                onClick={() => rewardEmoji()}
                className="btn-fintech flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-[10px] py-2 text-[12px] font-semibold"
              >
                <Sparkles className="h-3.5 w-3.5" /> 触发 react-rewards 撒表情
              </button>
            </div>

            {/* 3) SpinKit + Micron CSS */}
            <div className="flex flex-col justify-between gap-4 rounded-[20px] bg-[#f3f5f9] p-4">
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-[13.5px] font-bold text-[#171c28]">SpinKit &amp; Micron CSS</span>
                  <span className="rounded-full bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-[#5e677a]">
                    纯 CSS
                  </span>
                </div>
                <p className="text-[12px] text-[#5e677a]">
                  纯 CSS 加载指示器与果冻/抖动/弹出微反馈，零运行时负担。
                </p>
              </div>

              <div
                className="grid grid-cols-3 gap-2 rounded-[14px] border border-slate-900/8 bg-white py-4"
                style={{ ['--sk-color' as string]: '#272e3f', ['--sk-size' as string]: '22px' }}
              >
                <div className="flex flex-col items-center gap-2">
                  <div className="sk-wave">
                    <div className="sk-wave-rect" />
                    <div className="sk-wave-rect" />
                    <div className="sk-wave-rect" />
                    <div className="sk-wave-rect" />
                    <div className="sk-wave-rect" />
                  </div>
                  <span className="font-mono text-[10px] text-[#7c8698]">sk-wave</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="sk-pulse" />
                  <span className="font-mono text-[10px] text-[#7c8698]">sk-pulse</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="sk-bounce">
                    <div className="sk-bounce-dot" />
                    <div className="sk-bounce-dot" />
                  </div>
                  <span className="font-mono text-[10px] text-[#7c8698]">sk-bounce</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => triggerMicron('animate-micron-jelly', 'Jelly 果冻')}
                  className={`cursor-pointer rounded-[10px] border border-slate-900/10 bg-white py-1.5 text-[11.5px] font-semibold text-[#171c28] ${
                    micronEffect === 'animate-micron-jelly' ? 'animate-micron-jelly' : ''
                  }`}
                >
                  果冻 Jelly
                </button>
                <button
                  type="button"
                  onClick={() => triggerMicron('animate-micron-shake', 'Shake 抖动')}
                  className={`cursor-pointer rounded-[10px] border border-slate-900/10 bg-white py-1.5 text-[11.5px] font-semibold text-[#171c28] ${
                    micronEffect === 'animate-micron-shake' ? 'animate-micron-shake' : ''
                  }`}
                >
                  抖动 Shake
                </button>
                <button
                  type="button"
                  onClick={() => triggerMicron('animate-micron-pop', 'Pop 弹出')}
                  className={`cursor-pointer rounded-[10px] border border-slate-900/10 bg-white py-1.5 text-[11.5px] font-semibold text-[#171c28] ${
                    micronEffect === 'animate-micron-pop' ? 'animate-micron-pop' : ''
                  }`}
                >
                  弹出 Pop
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
