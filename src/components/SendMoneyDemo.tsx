import { useRef, useState } from 'react';
import NumberFlow from '@number-flow/react';
import { motion } from 'motion/react';
import { ArrowUpDown, Check, Info } from 'lucide-react';
import { useReward, confetti } from 'react-rewards';
import { toast } from 'sonner';
import { Tooltip } from './Tooltip';

const PRESETS = [250, 1250, 4800];
const RATE_USD_TO_GBP = 0.7899;

export function SendMoneyDemo() {
  const [amount, setAmount] = useState(1250);
  const [reversed, setReversed] = useState(false);
  const [saveRecipient, setSaveRecipient] = useState(true);
  const [emailReceipt, setEmailReceipt] = useState(false);
  const [sending, setSending] = useState(false);
  const [swapCount, setSwapCount] = useState(0);

  const sendBtnRef = useRef<HTMLButtonElement>(null);
  const { reward, isAnimating } = useReward(sendBtnRef, confetti, {
    count: 36,
    spread: 60,
    colors: ['#171c28', '#373f54', '#168356', '#94a3b8'],
  });

  const fromCurrency = reversed ? 'GBP' : 'USD';
  const toCurrency = reversed ? 'USD' : 'GBP';
  const rate = reversed ? +(1 / RATE_USD_TO_GBP).toFixed(4) : RATE_USD_TO_GBP;
  const converted = +(amount * rate).toFixed(2);

  const handleSwap = () => {
    setReversed((prev) => !prev);
    setSwapCount((c) => c + 1);
  };

  const handleSend = () => {
    if (sending) return;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      reward();
      toast.success(`已发送 ${toCurrency === 'GBP' ? '£' : '$'}${converted.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, {
        description: `Sarah Chen · Monzo ••42（由 Sonner + NumberFlow + SpinKit + react-rewards 驱动）`,
      });
    }, 680);
  };

  return (
    <aside
      className="card-fintech relative flex flex-col gap-2 rounded-[32px] p-2"
      aria-label="Fintech Precision Demo Card"
    >
      {/* Top Header */}
      <div className="flex items-center justify-between px-3.5 pt-2.5 pb-1">
        <span className="text-[15px] font-bold tracking-[-0.015em] text-[#171c28]">Send money</span>
        <Tooltip content="外框 R32 − 内边距 p8 = 内槽 r24；内槽 r24 − p8 = 胶囊 r16">
          <span className="inline-flex cursor-help items-center gap-1 rounded-full bg-[#f3f5f9] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#5e677a]">
            R32 → r24 → r16
            <Info className="h-3 w-3 text-[#7c8698]" />
          </span>
        </Tooltip>
      </div>

      {/* Nested Wells Container (R32 - p8 = r24) */}
      <div className="relative flex flex-col gap-2">
        {/* YOU SEND */}
        <div className="flex items-center justify-between gap-3 rounded-[24px] bg-[#f3f5f9] px-4 py-3.5">
          <div>
            <div className="text-[10px] font-bold tracking-[0.07em] text-[#7c8698] uppercase">
              YOU SEND
            </div>
            <div className="mt-0.5 text-[26px] leading-tight font-bold tracking-[-0.03em] text-[#171c28] tabular-nums">
              <NumberFlow
                value={amount}
                format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
              />
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-[11px] text-[#7c8698]">
              <span>快捷切换：</span>
              {PRESETS.map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setAmount(v)}
                  className={`cursor-pointer rounded-md px-1.5 py-0.5 font-mono text-[10px] font-semibold transition ${
                    amount === v
                      ? 'bg-[#171c28] text-white'
                      : 'bg-white text-[#5e677a] hover:text-[#171c28]'
                  }`}
                >
                  {v.toLocaleString()}
                </button>
              ))}
            </div>
          </div>

          <span className="inline-flex shrink-0 items-center gap-2 rounded-[16px] border border-slate-900/6 bg-white px-3 py-1.5 text-[12.5px] font-bold text-[#171c28] shadow-[0_1px_2px_rgba(15,23,42,0.06)]">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#eef1f6] text-[10px] font-bold text-[#272e3f]">
              {fromCurrency === 'USD' ? '$' : '£'}
            </span>
            {fromCurrency}
          </span>
        </div>

        {/* Center Swap Button (motion + lucide-animated feel) */}
        <motion.button
          type="button"
          onClick={handleSwap}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          title="点击切换币种并触发 NumberFlow 滚动"
          className="absolute top-1/2 left-1/2 z-10 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-900/10 bg-white text-[#4b5568] shadow-[0_2px_8px_rgba(15,23,42,0.08)] hover:text-[#171c28]"
        >
          <motion.span
            animate={{ rotate: swapCount * 180 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            className="inline-flex"
          >
            <ArrowUpDown className="h-3.5 w-3.5" />
          </motion.span>
        </motion.button>

        {/* THEY RECEIVE */}
        <div className="flex items-center justify-between gap-3 rounded-[24px] bg-[#f3f5f9] px-4 py-3.5">
          <div>
            <div className="text-[10px] font-bold tracking-[0.07em] text-[#7c8698] uppercase">
              THEY RECEIVE
            </div>
            <div className="mt-0.5 text-[26px] leading-tight font-bold tracking-[-0.03em] text-[#171c28] tabular-nums">
              <NumberFlow
                value={converted}
                format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
              />
            </div>
            <div className="mt-1 text-[11px] text-[#7c8698]">Sarah Chen · Monzo ••42</div>
          </div>

          <span className="inline-flex shrink-0 items-center gap-2 rounded-[16px] border border-slate-900/6 bg-white px-3 py-1.5 text-[12.5px] font-bold text-[#171c28] shadow-[0_1px_2px_rgba(15,23,42,0.06)]">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#eef1f6] text-[10px] font-bold text-[#272e3f]">
              {toCurrency === 'GBP' ? '£' : '$'}
            </span>
            {toCurrency}
          </span>
        </div>
      </div>

      {/* Rate Ledger (r12 concentric card) */}
      <div className="mx-1 flex flex-col gap-1.5 rounded-[14px] border border-slate-900/7 bg-white px-3.5 py-2.5 text-[12px]">
        <div className="flex items-center justify-between">
          <Tooltip content="实时固定汇率提示，由 @floating-ui/react 驱动定位与碰撞翻转">
            <span className="cursor-help text-[#7c8698] underline decoration-slate-300 decoration-dotted underline-offset-2">
              Rate
            </span>
          </Tooltip>
          <strong className="font-mono font-semibold text-[#171c28]">
            1 {fromCurrency} = {rate} {toCurrency}
          </strong>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[#7c8698]">Fee</span>
          <strong className="font-mono font-semibold text-[#171c28]">$2.40</strong>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[#7c8698]">Arrives</span>
          <strong className="font-semibold text-[#168356]">Today, by 18:00</strong>
        </div>
      </div>

      {/* Minimal Checkboxes */}
      <div className="flex flex-col gap-1.5 px-2.5 py-1 text-[12px] text-[#4b5568]">
        <label className="inline-flex cursor-pointer items-center gap-2 select-none">
          <button
            type="button"
            onClick={() => setSaveRecipient((v) => !v)}
            className={`flex h-4 w-4 items-center justify-center rounded-[5px] border transition ${
              saveRecipient
                ? 'border-[#232938] bg-[#232938] text-white'
                : 'border-slate-300 bg-white text-transparent'
            }`}
          >
            <Check className="h-3 w-3 stroke-[2.8]" />
          </button>
          <span>Save Sarah as a recipient</span>
        </label>
        <label className="inline-flex cursor-pointer items-center gap-2 select-none">
          <button
            type="button"
            onClick={() => setEmailReceipt((v) => !v)}
            className={`flex h-4 w-4 items-center justify-center rounded-[5px] border transition ${
              emailReceipt
                ? 'border-[#232938] bg-[#232938] text-white'
                : 'border-slate-300 bg-white text-transparent'
            }`}
          >
            <Check className="h-3 w-3 stroke-[2.8]" />
          </button>
          <span>Email me a receipt</span>
        </label>
      </div>

      {/* Primary CTA Button (r12 + SpinKit + react-rewards + Sonner) */}
      <div className="relative px-1 pb-1">
        <motion.button
          ref={sendBtnRef}
          type="button"
          whileTap={{ scale: 0.985 }}
          disabled={sending || isAnimating}
          onClick={handleSend}
          className="btn-fintech flex h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] text-[13.5px] font-semibold disabled:opacity-85"
        >
          {sending ? (
            <div className="sk-flow" style={{ width: '28px', height: '10px' }}>
              <div className="sk-flow-dot" />
              <div className="sk-flow-dot" />
              <div className="sk-flow-dot" />
            </div>
          ) : (
            <span>
              Send {toCurrency === 'GBP' ? '£' : '$'}
              <NumberFlow
                value={converted}
                format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
              />
            </span>
          )}
        </motion.button>
      </div>
    </aside>
  );
}
