'use client';

import { useState, useMemo } from 'react';
import { formatPrice } from '@/data/cars';

interface Props {
  defaultPrice?: number;
}

const TERMS = [12, 24, 36, 48, 60, 72] as const;

export default function CreditCalculator({ defaultPrice = 8_900_000 }: Props) {
  const [price] = useState(defaultPrice);
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [term, setTerm] = useState<number>(36);
  const [rate, setRate] = useState<number>(18);

  const downPayment = Math.round(price * (downPaymentPct / 100));
  const loanAmount = price - downPayment;

  const monthlyPayment = useMemo(() => {
    if (loanAmount <= 0) return 0;
    if (rate === 0) return Math.round(loanAmount / term);
    const monthlyRate = rate / 12 / 100;
    const pow = Math.pow(1 + monthlyRate, term);
    return Math.round((loanAmount * monthlyRate * pow) / (pow - 1));
  }, [loanAmount, term, rate]);

  const totalPay = monthlyPayment * term;
  const overpay = totalPay - loanAmount;

  return (
    <div className="glass-card p-6 md:p-8 max-w-2xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Down payment slider */}
        <div className="md:col-span-2">
          <div className="flex items-center justify-between mb-2">
            <label className="text-[#9ca3af] text-xs uppercase tracking-widest">Первоначальный взнос</label>
            <span className="text-white font-black text-sm">{downPaymentPct}% — {formatPrice(downPayment)}</span>
          </div>
          <input
            type="range"
            min={0}
            max={90}
            step={5}
            value={downPaymentPct}
            onChange={(e) => setDownPaymentPct(Number(e.target.value))}
            className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #e50914 ${downPaymentPct}%, rgba(255,255,255,0.1) ${downPaymentPct}%)`,
            }}
          />
          <div className="flex justify-between text-[10px] text-[#9ca3af] mt-1">
            <span>0%</span>
            <span>90%</span>
          </div>
        </div>

        {/* Term */}
        <div>
          <label className="block text-[#9ca3af] text-xs uppercase tracking-widest mb-3">Срок кредита</label>
          <div className="grid grid-cols-3 gap-2">
            {TERMS.map((t) => (
              <button
                key={t}
                onClick={() => setTerm(t)}
                className={`py-2 text-xs font-bold uppercase tracking-wider rounded-sm border transition-all duration-200
                  ${t === term
                    ? 'bg-[#e50914] border-[#e50914] text-white shadow-[0_0_10px_rgba(229,9,20,0.4)]'
                    : 'bg-transparent border-white/10 text-[#9ca3af] hover:border-white/30 hover:text-white'
                  }`}
              >
                {t} мес
              </button>
            ))}
          </div>
        </div>

        {/* Rate */}
        <div>
          <label className="block text-[#9ca3af] text-xs uppercase tracking-widest mb-3">Ставка, % годовых</label>
          <div className="flex items-center gap-3">
            <input
              type="number"
              min={0}
              max={50}
              step={0.5}
              value={rate}
              onChange={(e) => setRate(Math.max(0, Number(e.target.value)))}
              className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm font-bold
                         focus:outline-none focus:border-[#e50914] focus:shadow-[0_0_10px_rgba(229,9,20,0.2)] transition-all"
            />
            <span className="text-[#9ca3af] text-sm shrink-0">%</span>
          </div>
        </div>
      </div>

      {/* Result summary */}
      <div className="bg-white/[0.03] border border-white/[0.07] rounded-lg p-5 mb-5">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-5">
          <Stat label="Цена авто" value={formatPrice(price)} />
          <Stat label="Взнос" value={formatPrice(downPayment)} />
          <Stat label="Сумма кредита" value={formatPrice(loanAmount)} />
          <Stat label="Срок" value={`${term} мес.`} />
          <Stat label="Ставка" value={`${rate}%`} />
          <Stat label="Переплата" value={formatPrice(overpay)} dim />
        </div>

        <div className="neon-line my-4" />

        <div className="flex items-center justify-between">
          <span className="text-[#9ca3af] text-sm uppercase tracking-wider">Ежемесячный платёж</span>
          <span
            className="text-[#e50914] font-black text-2xl md:text-3xl"
            style={{ textShadow: '0 0 20px rgba(229,9,20,0.3)' }}
          >
            {formatPrice(monthlyPayment)}
          </span>
        </div>
      </div>

      <p className="text-[#9ca3af] text-xs text-center leading-relaxed">
        * Расчёт предварительный. Финальные условия уточняйте в салоне.
      </p>
    </div>
  );
}

function Stat({ label, value, dim }: { label: string; value: string; dim?: boolean }) {
  return (
    <div>
      <div className="text-[10px] text-[#9ca3af] uppercase tracking-wider mb-0.5">{label}</div>
      <div className={`text-sm font-bold ${dim ? 'text-[#9ca3af]' : 'text-white'}`}>{value}</div>
    </div>
  );
}
