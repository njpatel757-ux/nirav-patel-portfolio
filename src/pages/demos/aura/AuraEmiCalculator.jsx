import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { FaCalculator } from 'react-icons/fa';

const formatINR = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

const AuraEmiCalculator = () => {
  const [searchParams] = useSearchParams();
  const initialAmount = Number(searchParams.get('amount')) || 12000000;
  const [loanAmount, setLoanAmount] = useState(Math.min(50000000, Math.max(1000000, Math.round(initialAmount * 0.8))));
  const [rate, setRate] = useState(8.65);
  const [years, setYears] = useState(20);

  const calc = useMemo(() => {
    const r = rate / 100 / 12;
    const n = years * 12;
    const emi = r === 0 ? loanAmount / n : (loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayable = emi * n;
    const totalInterest = totalPayable - loanAmount;
    const principalPct = (loanAmount / totalPayable) * 100;
    return { emi, totalPayable, totalInterest, principalPct };
  }, [loanAmount, rate, years]);

  return (
    <div className="bg-[#F4F6F9] min-h-[75vh] pb-20">
      <div className="bg-white border-b border-slate-200 py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0052CC] mb-2">
            <FaCalculator /> Financial Planning Tool
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2">Home Loan EMI Calculator</h1>
          <p className="text-sm text-slate-500">
            Adjust loan amount, interest rate, and tenure to estimate your monthly payment and total interest cost.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 grid md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="font-semibold text-slate-700">Loan Amount</span>
              <span className="font-extrabold text-[#0052CC]">{formatINR(loanAmount)}</span>
            </div>
            <input type="range" min={1000000} max={50000000} step={250000} value={loanAmount} onChange={(e) => setLoanAmount(Number(e.target.value))} className="w-full accent-[#0052CC]" />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1"><span>₹10 L</span><span>₹5 Cr</span></div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="font-semibold text-slate-700">Interest Rate (% p.a.)</span>
              <span className="font-extrabold text-[#0052CC]">{rate.toFixed(2)}%</span>
            </div>
            <input type="range" min={6.5} max={13} step={0.05} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full accent-[#0052CC]" />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1"><span>6.5%</span><span>13%</span></div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="font-semibold text-slate-700">Loan Tenure (Years)</span>
              <span className="font-extrabold text-[#0052CC]">{years} Years</span>
            </div>
            <input type="range" min={5} max={30} step={1} value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full accent-[#0052CC]" />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1"><span>5 yrs</span><span>30 yrs</span></div>
          </div>
        </div>

        <div className="md:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Monthly Home Loan EMI</p>
          <p className="text-3xl sm:text-4xl font-extrabold text-[#0052CC] mb-6">{formatINR(calc.emi)}</p>

          <div className="h-3 w-full rounded-full overflow-hidden flex bg-slate-100 mb-3">
            <div className="bg-[#0052CC]" style={{ width: `${calc.principalPct}%` }} />
            <div className="bg-emerald-500" style={{ width: `${100 - calc.principalPct}%` }} />
          </div>
          <div className="flex justify-between text-xs mb-6">
            <span className="inline-flex items-center gap-1.5 text-slate-600"><span className="w-2.5 h-2.5 rounded-sm bg-[#0052CC]" /> Principal ({calc.principalPct.toFixed(0)}%)</span>
            <span className="inline-flex items-center gap-1.5 text-slate-600"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" /> Interest ({(100 - calc.principalPct).toFixed(0)}%)</span>
          </div>

          <div className="space-y-3 text-sm border-t border-slate-100 pt-4 mb-6">
            <div className="flex justify-between"><span className="text-slate-500">Principal Amount</span><strong className="text-slate-900">{formatINR(loanAmount)}</strong></div>
            <div className="flex justify-between"><span className="text-slate-500">Total Interest</span><strong className="text-emerald-700">{formatINR(calc.totalInterest)}</strong></div>
            <div className="flex justify-between pt-2 border-t border-slate-100"><span className="font-bold text-slate-900">Total Payable</span><strong className="text-slate-900">{formatINR(calc.totalPayable)}</strong></div>
          </div>

          <Link to="/demos/aura-estates/listings?intent=Buy" className="block w-full py-3 rounded-lg bg-[#0052CC] hover:bg-[#0041A8] text-white text-center text-xs font-bold transition">
            Browse Properties to Buy
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AuraEmiCalculator;
