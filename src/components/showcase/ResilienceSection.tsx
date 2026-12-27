import { useEffect, useMemo, useState } from 'react';
import { z } from 'zod';
import Fuse from 'fuse.js';
import { ErrorBoundary, type FallbackProps } from 'react-error-boundary';
import { create } from 'zustand';
import { temporal } from 'zundo';
import Avatar from 'boring-avatars';
import { thumbHashToDataURL } from 'thumbhash';
import { toast } from 'sonner';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Search,
  Undo2,
  WifiOff,
  Wifi,
  Save,
} from 'lucide-react';
import { ALL_REPOS, type PaletteItem } from '../../data/kitData';
import { AppleReveal, BentoTile } from '../apple/AppleReveal';
import { ParallaxSlot } from '../apple/ScrollEffects';

/* --- 1. Zod Form Schema --- */
const transferSchema = z.object({
  email: z.string().email('请输入有效邮箱地址'),
  amount: z.coerce.number().min(10, '金额不能少于 10').max(50000, '单笔限额 50,000'),
});

/* --- 2. Zundo + Zustand Undo/Redo Store --- */
interface NoteState {
  title: string;
  setTitle: (next: string) => void;
}
const useNoteStore = create<NoteState>()(
  temporal((set) => ({
    title: 'Design System v2.0',
    setTitle: (next) => set({ title: next }),
  }))
);

/* --- 3. react-error-boundary Demo Child --- */
function FragileWidget({ crash }: { crash: boolean }) {
  if (crash) {
    throw new Error('模拟子组件渲染崩溃：TypeError: Cannot read properties of undefined');
  }
  return (
    <div className="flex items-center justify-between rounded-[14px] border border-emerald-500/20 bg-emerald-500/8 px-3.5 py-3 text-[12px]">
      <span className="inline-flex items-center gap-2 font-semibold text-[#168356]">
        <CheckCircle2 className="h-4 w-4" /> 组件运行健康（受 ErrorBoundary 保护）
      </span>
      <span className="font-mono text-[10.5px] text-[#168356]">OK</span>
    </div>
  );
}

function ErrorFallback({ error, resetErrorBoundary }: FallbackProps) {
  const msg = error instanceof Error ? error.message : String(error);
  return (
    <div className="flex flex-col gap-2.5 rounded-[14px] border border-rose-500/25 bg-rose-500/8 p-3.5 text-[12px]">
      <div className="flex items-center gap-2 font-bold text-rose-600">
        <AlertTriangle className="h-4 w-4 shrink-0" />
        <span>已捕获局部报错，整页未白屏！</span>
      </div>
      <div className="truncate font-mono text-[10.5px] text-rose-500/90">{msg}</div>
      <button
        type="button"
        onClick={resetErrorBoundary}
        className="w-fit cursor-pointer rounded-full bg-[#1d1d1f] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#323236]"
      >
        一键恢复组件 ↻
      </button>
    </div>
  );
}

/* --- 4. Real ThumbHash 25-byte sample (soft atmospheric sunrise/slate placeholder) --- */
const SAMPLE_THUMBHASH = new Uint8Array([
  0x1d, 0x78, 0x0a, 0x1e, 0x82, 0x78, 0x77, 0x78, 0x78, 0x77, 0x88, 0x87,
  0x76, 0x67, 0x67, 0x88, 0x77, 0x87, 0x58, 0x45, 0x02,
]);

const AVATAR_VARIANTS = ['beam', 'marble', 'pixel', 'sunset', 'ring', 'bauhaus'] as const;

interface ResilienceSectionProps {
  darkMode: boolean;
  activePalette: PaletteItem;
}

export function ResilienceSection({ darkMode, activePalette }: ResilienceSectionProps) {
  const tileTheme = darkMode ? 'dark' : 'light';
  const wellCls = darkMode
    ? 'border border-white/8 bg-[#1d1d22]'
    : 'border border-black/5 bg-[#f5f5f7]';
  const cardInnerCls = darkMode
    ? 'border border-white/8 bg-[#141418] text-white'
    : 'border border-black/6 bg-white text-[#1d1d1f]';

  // Zod live validation
  const [email, setEmail] = useState('sarah@studio.dev');
  const [amt, setAmt] = useState('1250');
  const zodResult = useMemo(() => transferSchema.safeParse({ email, amount: amt }), [email, amt]);

  // Fuse.js typo-tolerant search across all 29 repos
  const [fuseQuery, setFuseQuery] = useState('snner');
  const fuse = useMemo(
    () => new Fuse(ALL_REPOS, { keys: ['name', 'role', 'category', 'tags'], threshold: 0.42 }),
    []
  );
  const fuseHits = useMemo(
    () => (fuseQuery.trim() ? fuse.search(fuseQuery).slice(0, 3).map((r) => r.item) : ALL_REPOS.slice(0, 3)),
    [fuse, fuseQuery]
  );

  // ErrorBoundary crash trigger
  const [shouldCrash, setShouldCrash] = useState(false);

  // Zundo undo/redo
  const { title, setTitle } = useNoteStore();
  const [pastCount, setPastCount] = useState(0);
  const [futureCount, setFutureCount] = useState(0);
  useEffect(() => {
    const unsub = useNoteStore.temporal.subscribe((state) => {
      setPastCount(state.pastStates.length);
      setFutureCount(state.futureStates.length);
    });
    return unsub;
  }, []);

  // Boring Avatars (synced with activePalette!)
  const [avatarName, setAvatarName] = useState('YaooGo');
  const [avatarVariant, setAvatarVariant] = useState<(typeof AVATAR_VARIANTS)[number]>('beam');
  const avatarColors = useMemo(
    () => [...activePalette.colors.map(([hex]) => hex), '#1d1d1f', '#e5e7eb'],
    [activePalette]
  );

  // ThumbHash real decode
  const thumbDataUrl = useMemo(() => thumbHashToDataURL(SAMPLE_THUMBHASH), []);
  const [imgLoaded, setImgLoaded] = useState(false);

  // TanStack Query offline retry simulation
  const [netState, setNetState] = useState<'idle' | 'retrying' | 'ok'>('idle');
  const [retryStep, setRetryStep] = useState(0);
  const simulateRetry = () => {
    if (netState === 'retrying') return;
    setNetState('retrying');
    setRetryStep(1);
    setTimeout(() => setRetryStep(2), 550);
    setTimeout(() => setRetryStep(3), 1100);
    setTimeout(() => {
      setNetState('ok');
      toast.success('断网重试成功（TanStack Query 指数退避恢复）');
    }, 1650);
  };

  // Uppy resumable chunked upload simulation
  const [uploadPct, setUploadPct] = useState(42);
  const [uploading, setUploading] = useState(false);
  useEffect(() => {
    if (!uploading) return;
    const id = window.setInterval(() => {
      setUploadPct((p) => {
        if (p >= 100) {
          setUploading(false);
          toast.success('大文件分片上传完成（Tus 断点续传）');
          return 100;
        }
        return Math.min(100, p + 8);
      });
    }, 240);
    return () => window.clearInterval(id);
  }, [uploading]);

  // react-idle-timer countdown simulation
  const [idleActive, setIdleActive] = useState(false);
  const [idleSec, setIdleSec] = useState(8);
  useEffect(() => {
    if (!idleActive) return;
    const id = window.setInterval(() => {
      setIdleSec((s) => {
        if (s <= 1) {
          setIdleActive(false);
          toast.warning('已触发无操作超时锁屏提醒（react-idle-timer）');
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [idleActive]);

  // react-hot-toast save simulation
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
  const simulateSave = () => {
    setSaveStatus('saving');
    setTimeout(() => {
      setSaveStatus('saved');
      toast.success('草稿已自动保存至云端');
    }, 650);
  };

  return (
    <section
      id="resilience"
      className={`w-full py-24 transition-colors duration-500 sm:py-28 ${
        darkMode ? 'bg-black text-[#f5f5f7]' : 'bg-white text-[#1d1d1f]'
      }`}
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <AppleReveal className="mb-12 max-w-[740px]">
          <div className="mb-2 text-[12px] font-semibold tracking-[0.08em] text-[#86868b] uppercase">
            CHAPTER 05 · PRODUCTION RESILIENCE &amp; POLISH
          </div>
          <h2
            className={`m-0 text-[34px] leading-[1.08] font-bold tracking-[-0.038em] sm:text-[52px] ${
              darkMode ? 'apple-headline-dark' : 'apple-headline-light'
            }`}
          >
            查漏补缺，扛住真实生产环境。
          </h2>
          <p className={`mt-3 text-[15px] ${darkMode ? 'text-[#86868b]' : 'text-[#6e6e73]'}`}>
            表单校验、容错模糊搜、防白屏兜底、撤销重做、断点续传、断网重试、弱网占位与几何头像——全部实景可试。
          </p>
        </AppleReveal>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* 1) Zod Live Schema Validation (6 cols) */}
          <ParallaxSlot offset={14} className="lg:col-span-6">
            <BentoTile
              theme={tileTheme}
              eyebrow="Zod"
              title="TS 优先表单校验，实时拦截脏数据。"
              subtitle="试试把邮箱改错或把金额改成 5，立刻看 Schema 错误提示。"
              repoUrl="https://github.com/colinhacks/zod"
              docsUrl="https://zod.dev"
              installCmd="npm i zod"
              className="h-full"
            >
              <div className={`flex flex-col gap-2.5 rounded-[20px] p-4 ${wellCls}`}>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="邮箱"
                    className={`rounded-[11px] px-3 py-2 text-[12.5px] outline-none ${cardInnerCls}`}
                  />
                  <input
                    value={amt}
                    onChange={(e) => setAmt(e.target.value)}
                    placeholder="金额 (10~50000)"
                    className={`rounded-[11px] px-3 py-2 font-mono text-[12.5px] outline-none ${cardInnerCls}`}
                  />
                </div>
                {zodResult.success ? (
                  <div className="flex items-center justify-between rounded-[12px] bg-[#168356]/10 px-3 py-2 text-[12px] font-semibold text-[#168356]">
                    <span>✓ Zod Schema 校验通过</span>
                    <span className="font-mono text-[11px]">${zodResult.data.amount}</span>
                  </div>
                ) : (
                  <div className="rounded-[12px] bg-rose-500/10 px-3 py-2 text-[12px] font-medium text-rose-600">
                    ✗ {zodResult.error.issues[0]?.message}
                  </div>
                )}
              </div>
            </BentoTile>
          </ParallaxSlot>

          {/* 2) Fuse.js Typo-Tolerant Fuzzy Search (6 cols) */}
          <ParallaxSlot offset={-14} className="lg:col-span-6">
            <BentoTile
              theme={tileTheme}
              eyebrow="Fuse.js"
              title="拼错字母，照样秒搜命中。"
              subtitle="直接在 29 个开源库里试着打错别字：snner / tansak / upyy。"
              repoUrl="https://github.com/krisk/Fuse"
              docsUrl="https://fusejs.io/"
              installCmd="npm i fuse.js"
              className="h-full"
            >
              <div className={`flex flex-col gap-2.5 rounded-[20px] p-4 ${wellCls}`}>
                <div className="relative">
                  <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#86868b]" />
                  <input
                    value={fuseQuery}
                    onChange={(e) => setFuseQuery(e.target.value)}
                    placeholder="试着输入错别字：snner / tansak / zund…"
                    className={`w-full rounded-[11px] py-2 pr-3 pl-8 text-[12.5px] outline-none ${cardInnerCls}`}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  {fuseHits.map((r) => (
                    <div
                      key={r.id}
                      className={`flex items-center justify-between rounded-[10px] px-3 py-1.5 text-[12px] ${cardInnerCls}`}
                    >
                      <span className="font-semibold">{r.name}</span>
                      <span className="truncate pl-2 text-[11px] text-[#86868b]">{r.role}</span>
                    </div>
                  ))}
                </div>
              </div>
            </BentoTile>
          </ParallaxSlot>

          {/* 3) react-error-boundary (4 cols) */}
          <BentoTile
            theme={tileTheme}
            eyebrow="react-error-boundary"
            title="局部报错兜底，拒绝白屏。"
            repoUrl="https://github.com/bvaughn/react-error-boundary"
            docsUrl="https://react-error-boundary-lib.vercel.app"
            installCmd="npm i react-error-boundary"
            className="lg:col-span-4"
          >
            <div className={`flex flex-col gap-2.5 rounded-[20px] p-3.5 ${wellCls}`}>
              <ErrorBoundary
                FallbackComponent={ErrorFallback}
                onReset={() => setShouldCrash(false)}
                resetKeys={[shouldCrash]}
              >
                <FragileWidget crash={shouldCrash} />
              </ErrorBoundary>
              {!shouldCrash && (
                <button
                  type="button"
                  onClick={() => setShouldCrash(true)}
                  className="cursor-pointer rounded-full border border-rose-500/25 bg-rose-500/10 py-1.5 text-[12px] font-semibold text-rose-600 transition hover:bg-rose-500/18"
                >
                  故意触发子组件崩溃 💥
                </button>
              )}
            </div>
          </BentoTile>

          {/* 4) Zundo + Zustand Undo/Redo (4 cols) */}
          <BentoTile
            theme={tileTheme}
            eyebrow="Zundo"
            title="不足 700B 的撤销 / 重做。"
            repoUrl="https://github.com/charkour/zundo"
            installCmd="npm i zundo zustand"
            className="lg:col-span-4"
          >
            <div className={`flex flex-col gap-2.5 rounded-[20px] p-3.5 ${wellCls}`}>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={`w-full rounded-[11px] px-3 py-2 text-[12.5px] font-semibold outline-none ${cardInnerCls}`}
              />
              <div className="flex items-center justify-between gap-2">
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    disabled={pastCount === 0}
                    onClick={() => useNoteStore.temporal.getState().undo()}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-[11.5px] font-semibold disabled:opacity-40 ${cardInnerCls}`}
                  >
                    <Undo2 className="h-3 w-3" /> 撤销 ({pastCount})
                  </button>
                  <button
                    type="button"
                    disabled={futureCount === 0}
                    onClick={() => useNoteStore.temporal.getState().redo()}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-[11.5px] font-semibold disabled:opacity-40 ${cardInnerCls}`}
                  >
                    <RotateCw className="h-3 w-3" /> 重做 ({futureCount})
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setTitle(title + ' ✦')}
                  className="cursor-pointer rounded-full bg-[#1d1d1f] px-2.5 py-1 text-[11px] font-semibold text-white"
                >
                  +改一步
                </button>
              </div>
            </div>
          </BentoTile>

          {/* 5) Boring Avatars synced to Active Palette (4 cols) */}
          <BentoTile
            theme={tileTheme}
            eyebrow="Boring Avatars"
            title="自动联动当前配色的几何头像。"
            repoUrl="https://github.com/boringdesigners/boring-avatars"
            docsUrl="https://boringavatars.com"
            installCmd="npm i boring-avatars"
            className="lg:col-span-4"
          >
            <div className={`flex flex-col gap-2.5 rounded-[20px] p-3.5 ${wellCls}`}>
              <div className="flex items-center gap-3">
                <div className="shrink-0 overflow-hidden rounded-full ring-2 ring-black/8">
                  <Avatar size={46} name={avatarName || 'User'} variant={avatarVariant} colors={avatarColors} />
                </div>
                <input
                  value={avatarName}
                  onChange={(e) => setAvatarName(e.target.value)}
                  placeholder="输入任意昵称实时生成"
                  className={`w-full rounded-[10px] px-2.5 py-1.5 text-[12px] outline-none ${cardInnerCls}`}
                />
              </div>
              <div className="flex flex-wrap gap-1">
                {AVATAR_VARIANTS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setAvatarVariant(v)}
                    className={`cursor-pointer rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                      avatarVariant === v
                        ? darkMode
                          ? 'bg-white text-[#1d1d1f]'
                          : 'bg-[#1d1d1f] text-white'
                        : darkMode
                          ? 'bg-white/10 text-slate-300'
                          : 'bg-white text-[#6e6e73]'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          </BentoTile>

          {/* 6) ThumbHash Real 25-byte Decoded Placeholder (4 cols) */}
          <BentoTile
            theme={tileTheme}
            eyebrow="ThumbHash"
            title="25 字节丝滑模糊占位图。"
            repoUrl="https://github.com/evanw/thumbhash"
            docsUrl="https://evanw.github.io/thumbhash/"
            installCmd="npm i thumbhash"
            className="lg:col-span-4"
          >
            <div className={`flex flex-col gap-2.5 rounded-[20px] p-3.5 ${wellCls}`}>
              <div className="relative h-24 w-full overflow-hidden rounded-[12px]">
                <img
                  src={thumbDataUrl}
                  alt="ThumbHash real decoded placeholder"
                  className="h-full w-full object-cover"
                />
                <div
                  className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-800 via-slate-700 to-emerald-900 text-[12px] font-semibold text-white transition-opacity duration-700 ${
                    imgLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  高清原图已淡入（零抖动）
                </div>
                <span className="absolute right-2 bottom-2 rounded-full bg-black/55 px-2 py-0.5 font-mono text-[10px] text-white backdrop-blur">
                  {imgLoaded ? 'HD Ready' : 'ThumbHash · 21B'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setImgLoaded((v) => !v)}
                className={`cursor-pointer rounded-full py-1.5 text-[11.5px] font-semibold ${cardInnerCls}`}
              >
                {imgLoaded ? '切回 21B 模糊占位态' : '模拟原图加载完成淡入 →'}
              </button>
            </div>
          </BentoTile>

          {/* 7) TanStack Query Offline Retry (4 cols) */}
          <BentoTile
            theme={tileTheme}
            eyebrow="TanStack Query"
            title="断网自动退避重试。"
            repoUrl="https://github.com/TanStack/query"
            docsUrl="https://tanstack.com/query"
            installCmd="npm i @tanstack/react-query"
            className="lg:col-span-4"
          >
            <div className={`flex flex-col gap-2.5 rounded-[20px] p-3.5 ${wellCls}`}>
              <div className={`flex items-center justify-between rounded-[12px] px-3 py-2.5 text-[12px] ${cardInnerCls}`}>
                <span className="inline-flex items-center gap-2 font-semibold">
                  {netState === 'retrying' ? (
                    <>
                      <WifiOff className="h-4 w-4 text-amber-500" />
                      <span>断网重试中 ({retryStep}/3)…</span>
                    </>
                  ) : netState === 'ok' ? (
                    <>
                      <Wifi className="h-4 w-4 text-[#168356]" />
                      <span className="text-[#168356]">网络恢复，缓存已同步</span>
                    </>
                  ) : (
                    <>
                      <Wifi className="h-4 w-4 opacity-70" />
                      <span>等待请求状态</span>
                    </>
                  )}
                </span>
              </div>
              <button
                type="button"
                onClick={simulateRetry}
                className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full py-1.5 text-[11.5px] font-semibold ${
                  darkMode ? 'btn-apple-dark' : 'btn-apple-primary'
                }`}
              >
                <RotateCcw className="h-3.5 w-3.5" /> 模拟断网与 3 次自动重试
              </button>
            </div>
          </BentoTile>

          {/* 8) Uppy Resumable Upload (4 cols) */}
          <BentoTile
            theme={tileTheme}
            eyebrow="Uppy"
            title="大文件分片断点续传。"
            repoUrl="https://github.com/transloadit/uppy"
            docsUrl="https://uppy.io"
            installCmd="npm i @uppy/core @uppy/tus"
            className="lg:col-span-4"
          >
            <div className={`flex flex-col gap-2.5 rounded-[20px] p-3.5 ${wellCls}`}>
              <div className={`rounded-[12px] p-3 ${cardInnerCls}`}>
                <div className="mb-1.5 flex items-center justify-between font-mono text-[11px]">
                  <span className="truncate font-semibold">keynote-demo-4k.mp4</span>
                  <span>{uploadPct}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                  <div
                    className="h-full rounded-full bg-[#168356] transition-all duration-200"
                    style={{ width: `${uploadPct}%` }}
                  />
                </div>
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    if (uploadPct >= 100) setUploadPct(0);
                    setUploading((u) => !u);
                  }}
                  className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-full py-1.5 text-[11.5px] font-semibold ${cardInnerCls}`}
                >
                  {uploading ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                  <span>{uploading ? '暂停分片' : uploadPct >= 100 ? '重新演示' : '断点续传'}</span>
                </button>
              </div>
            </div>
          </BentoTile>

          {/* 9) react-idle-timer (6 cols) */}
          <BentoTile
            theme={tileTheme}
            eyebrow="react-idle-timer"
            title="无操作超时检测与自动安全退出。"
            subtitle="金融后台与敏感控制台必备：超时前弹出续期提示，防止无人值守泄露。"
            repoUrl="https://github.com/SupremeTechnopriest/react-idle-timer"
            docsUrl="https://idletimer.dev"
            installCmd="npm i react-idle-timer"
            className="lg:col-span-6"
          >
            <div className={`flex flex-wrap items-center justify-between gap-3 rounded-[20px] p-4 ${wellCls}`}>
              <div className="inline-flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-[#86868b]" />
                <span className="text-[13px] font-semibold">
                  {idleActive ? `无操作锁屏倒计时：${idleSec}s` : '会话活跃中（点击开启 8s 倒计时演示）'}
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIdleSec(8);
                    setIdleActive(true);
                  }}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-semibold ${
                    darkMode ? 'btn-apple-dark' : 'btn-apple-primary'
                  }`}
                >
                  {idleActive ? '重置倒计时' : '开始超时演示'}
                </button>
                {idleActive && (
                  <button
                    type="button"
                    onClick={() => setIdleActive(false)}
                    className={`cursor-pointer rounded-full px-3 py-1.5 text-[12px] font-semibold ${cardInnerCls}`}
                  >
                    取消
                  </button>
                )}
              </div>
            </div>
          </BentoTile>

          {/* 10) react-hot-toast (6 cols) */}
          <BentoTile
            theme={tileTheme}
            eyebrow="react-hot-toast"
            title="极轻量保存提示，不到 5KB。"
            subtitle="偏好比 Sonner 更极简的轻量级方案时，用它做表单自动保存提示非常顺手。"
            repoUrl="https://github.com/timolins/react-hot-toast"
            docsUrl="https://react-hot-toast.com"
            installCmd="npm i react-hot-toast"
            className="lg:col-span-6"
          >
            <div className={`flex flex-wrap items-center justify-between gap-3 rounded-[20px] p-4 ${wellCls}`}>
              <span className="inline-flex items-center gap-2 text-[13px] font-semibold">
                <Save className="h-4 w-4 text-[#86868b]" />
                {saveStatus === 'saving'
                  ? '正在保存到云端…'
                  : saveStatus === 'saved'
                    ? '已于刚刚自动保存 ✓'
                    : '编辑器草稿等待保存'}
              </span>
              <button
                type="button"
                onClick={simulateSave}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-[12px] font-semibold ${
                  darkMode ? 'btn-apple-dark' : 'btn-apple-primary'
                }`}
              >
                触发保存提示
              </button>
            </div>
          </BentoTile>
        </div>
      </div>
    </section>
  );
}
