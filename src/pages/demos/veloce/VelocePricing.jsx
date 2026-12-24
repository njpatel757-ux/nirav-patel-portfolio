import { useState } from 'react';
import toast from 'react-hot-toast';
import { FaCheck, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { PRICING_PLANS, FAQS } from './veloceData';

const formatUSD = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

const VelocePricing = () => {
  const [billing, setBilling] = useState('annual');
  const [openFaq, setOpenFaq] = useState(0);
  const [selectedPlan, setSelectedPlan] = useState('Scale');
  const [auditForm, setAuditForm] = useState({ name: '', email: '', company: '', notes: '' });

  const handleAudit = (e) => {
    e.preventDefault();
    toast.success(`Technical audit requested for ${selectedPlan}. Check ${auditForm.email}.`);
    setAuditForm({ name: '', email: '', company: '', notes: '' });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 space-y-20">
      {/* Pricing Header & Cards */}
      <section>
        <div className="text-center mb-10">
          <p className="text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2">Pricing</p>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white mb-5">Predictable platform pricing</h1>
          <div className="inline-flex p-1 rounded-lg bg-[#0E0E11] border border-zinc-800">
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              className={`px-4 py-1.5 rounded text-xs font-medium transition ${billing === 'monthly' ? 'bg-white text-[#09090B]' : 'text-zinc-400'}`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling('annual')}
              className={`px-4 py-1.5 rounded text-xs font-medium transition ${billing === 'annual' ? 'bg-white text-[#09090B]' : 'text-zinc-400'}`}
            >
              Annual (-20%)
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-xl p-7 border flex flex-col justify-between ${
                plan.featured ? 'bg-[#111115] border-zinc-500' : 'bg-[#0E0E11] border-zinc-800'
              }`}
            >
              <div>
                <h2 className="text-lg font-semibold text-white mb-1">{plan.name}</h2>
                <p className="text-xs text-zinc-400 mb-6">{plan.desc}</p>
                <p className="text-4xl font-semibold text-white mb-6">
                  {formatUSD(billing === 'annual' ? plan.annual : plan.monthly)}
                  <span className="text-xs font-normal text-zinc-500"> /mo</span>
                </p>
                <ul className="space-y-3 text-xs text-zinc-300 border-t border-zinc-800 pt-5 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <FaCheck className="text-emerald-400 text-[10px] shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedPlan(plan.name);
                  document.getElementById('book-audit')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`w-full py-2.5 rounded-md text-xs font-semibold transition ${
                  plan.featured ? 'bg-white text-[#09090B] hover:bg-zinc-200' : 'border border-zinc-700 text-zinc-200 hover:border-zinc-400'
                }`}
              >
                Choose {plan.name}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ + Book Technical Audit */}
      <section id="book-audit" className="grid lg:grid-cols-12 gap-10 border-t border-zinc-800 pt-16">
        <div className="lg:col-span-6">
          <h2 className="text-2xl font-semibold text-white mb-6">Frequently Asked Questions</h2>
          <div className="border-t border-zinc-800">
            {FAQS.map((item, idx) => {
              const open = openFaq === idx;
              return (
                <div key={item.q} className="border-b border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? -1 : idx)}
                    className="w-full py-4 flex items-center justify-between text-left gap-3"
                  >
                    <span className="text-sm font-medium text-zinc-100">{item.q}</span>
                    {open ? <FaChevronUp className="text-[10px] text-zinc-500 shrink-0" /> : <FaChevronDown className="text-[10px] text-zinc-500 shrink-0" />}
                  </button>
                  {open && <p className="pb-4 text-xs text-zinc-400 leading-relaxed">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6 rounded-xl border border-zinc-800 bg-[#0E0E11] p-6 sm:p-8">
          <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-1">Technical Audit</p>
          <h2 className="text-2xl font-semibold text-white mb-2">Book an Architecture Call</h2>
          <p className="text-xs text-zinc-400 mb-6">Selected plan: <strong className="text-white">{selectedPlan}</strong></p>

          <form onSubmit={handleAudit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-3">
              <input required type="text" placeholder="Full Name" value={auditForm.name} onChange={(e) => setAuditForm({ ...auditForm, name: e.target.value })} className="w-full px-3.5 py-2.5 rounded-md bg-[#09090B] border border-zinc-800 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-500" />
              <input required type="text" placeholder="Company" value={auditForm.company} onChange={(e) => setAuditForm({ ...auditForm, company: e.target.value })} className="w-full px-3.5 py-2.5 rounded-md bg-[#09090B] border border-zinc-800 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-500" />
            </div>
            <input required type="email" placeholder="Work Email" value={auditForm.email} onChange={(e) => setAuditForm({ ...auditForm, email: e.target.value })} className="w-full px-3.5 py-2.5 rounded-md bg-[#09090B] border border-zinc-800 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-500" />
            <textarea rows={3} placeholder="Describe the workflow or volume you want to automate" value={auditForm.notes} onChange={(e) => setAuditForm({ ...auditForm, notes: e.target.value })} className="w-full px-3.5 py-2.5 rounded-md bg-[#09090B] border border-zinc-800 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-500" />
            <button type="submit" className="w-full py-3 rounded-md bg-white text-[#09090B] text-xs font-semibold hover:bg-zinc-200 transition">
              Request Technical Audit
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default VelocePricing;
