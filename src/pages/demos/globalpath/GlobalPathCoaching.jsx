import { Link } from 'react-router-dom';
import { FaCheckCircle, FaArrowRight } from 'react-icons/fa';
import { COACHING_PROGRAMS } from './globalpathData';

const GlobalPathCoaching = () => {
  return (
    <div className="py-12 lg:py-16 bg-[#F4F7FB] min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1D4ED8]">Test Prep Academy</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F294A] mt-2">
            IELTS, PTE &amp; GRE Coaching Batches
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            In-centre (Ahmedabad) and live interactive online cohorts designed around real computer-delivered mock tests.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-7">
          {COACHING_PROGRAMS.map((prog, idx) => {
            const featured = idx === 0;
            return (
              <div
                key={prog.id}
                className={`rounded-3xl p-7 border flex flex-col ${
                  featured ? 'bg-[#0F294A] text-white border-[#0F294A] shadow-xl' : 'bg-white text-slate-900 border-slate-200 shadow-sm'
                }`}
              >
                <div className="flex justify-between items-center mb-4">
                  <span className={`px-3 py-1 rounded-full text-[11px] font-bold ${featured ? 'bg-amber-400 text-[#0F294A]' : 'bg-blue-50 text-[#1D4ED8]'}`}>
                    {prog.badge}
                  </span>
                  <span className={`text-xs font-bold ${featured ? 'text-blue-200' : 'text-slate-500'}`}>{prog.target}</span>
                </div>
                <h2 className="text-2xl font-extrabold">{prog.name}</h2>
                <div className={`text-xs mt-1 mb-5 ${featured ? 'text-blue-200' : 'text-slate-500'}`}>{prog.duration}</div>
                <div className={`text-4xl font-extrabold tabular-nums pb-5 mb-5 border-b ${featured ? 'border-white/15' : 'border-slate-100'}`}>
                  {prog.fee}
                </div>
                <ul className="space-y-3 text-sm mb-8 flex-1">
                  {prog.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <FaCheckCircle className={`mt-0.5 shrink-0 ${featured ? 'text-amber-400' : 'text-emerald-600'}`} />
                      <span className={featured ? 'text-blue-50' : 'text-slate-700'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/demos/globalpath-overseas/consult"
                  state={{ prefill: { program: prog.name } }}
                  className={`w-full py-3.5 rounded-xl font-extrabold text-sm inline-flex items-center justify-center gap-2 transition ${
                    featured ? 'bg-amber-400 hover:bg-amber-300 text-[#0F294A]' : 'bg-[#1D4ED8] hover:bg-[#0F294A] text-white'
                  }`}
                >
                  Book Free Demo Class <FaArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default GlobalPathCoaching;
