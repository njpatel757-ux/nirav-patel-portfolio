import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaCheckCircle, FaArrowRight } from 'react-icons/fa';
import { CASE_STUDIES } from './veloceData';

const INDUSTRIES = ['All', 'Logistics', 'FinTech', 'Healthcare', 'SaaS'];

const VeloceSolutions = () => {
  const [industry, setIndustry] = useState('All');
  const filtered = industry === 'All' ? CASE_STUDIES : CASE_STUDIES.filter((c) => c.industry === industry);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
      <div className="pb-8 border-b border-zinc-800 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2">Customer Stories</p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">Production Case Studies</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {INDUSTRIES.map((ind) => (
            <button
              key={ind}
              type="button"
              onClick={() => setIndustry(ind)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-medium border transition ${
                industry === ind ? 'bg-white text-[#09090B] border-white' : 'border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              {ind}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {filtered.map((cs) => (
          <article key={cs.id} className="rounded-xl border border-zinc-800 bg-[#0E0E11] p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-zinc-500 mb-3">
                <span>{cs.company}</span>
                <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300">{cs.industry}</span>
              </div>
              <h2 className="text-xl font-semibold text-white mb-5">{cs.headline}</h2>
              <div className="space-y-3 text-sm border-t border-zinc-800/80 pt-4">
                <div>
                  <span className="text-[10px] font-mono uppercase text-zinc-500 block mb-0.5">Before</span>
                  <p className="text-zinc-400">{cs.before}</p>
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-emerald-400 block mb-0.5">After Veloce</span>
                  <p className="text-zinc-200">{cs.after}</p>
                </div>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-zinc-800 flex items-center justify-between">
              <span className="text-xs font-mono text-emerald-400 inline-flex items-center gap-1.5">
                <FaCheckCircle /> {cs.metric}
              </span>
              <Link to="/demos/veloce-ai/pricing#book-audit" className="text-xs text-zinc-300 hover:text-white inline-flex items-center gap-1">
                Book Architecture Review <FaArrowRight className="text-[9px]" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default VeloceSolutions;
