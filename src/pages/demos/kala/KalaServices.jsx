import { Link } from 'react-router-dom';
import { FaCheck, FaArrowRight } from 'react-icons/fa';
import { KALA_SERVICES, PROCESS_PHASES } from './kalaData';

const KalaServices = () => {
  return (
    <div className="bg-[#FAF8F5] py-14 lg:py-20 min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B4533C]">
            Design &amp; Turnkey
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#1E1B18] mt-2">
            Studio Services &amp; Engagement
          </h1>
          <p className="text-sm text-[#5A524A] mt-3 leading-relaxed">
            Three clear ways to collaborate with our architects — whether you need pure architectural drawings, full single-point turnkey build, or museum-grade styling.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-7 mb-20">
          {KALA_SERVICES.map((svc, idx) => {
            const dark = idx === 1;
            return (
              <div
                key={svc.id}
                className={`p-8 border flex flex-col ${
                  dark ? 'bg-[#1E1B18] text-[#FAF8F5] border-[#1E1B18]' : 'bg-white text-[#1E1B18] border-[#1E1B18]/10'
                }`}
              >
                <span className={`text-[10px] font-semibold uppercase tracking-[0.22em] ${dark ? 'text-[#C9735B]' : 'text-[#B4533C]'}`}>
                  {svc.tier}
                </span>
                <h2 className="font-serif text-2xl font-bold mt-2">{svc.name}</h2>
                <div className={`text-lg font-semibold tabular-nums mt-3 ${dark ? 'text-[#FAF8F5]' : 'text-[#1E1B18]'}`}>
                  {svc.rate}
                </div>
                <div className={`text-xs mb-6 pb-5 border-b ${dark ? 'text-[#B8AFA6] border-white/10' : 'text-[#6E655D] border-[#1E1B18]/10'}`}>
                  Est. Timeline: {svc.timeline} · {svc.idealFor}
                </div>

                <ul className="space-y-3 text-xs mb-8 flex-1">
                  {svc.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <FaCheck className={`w-3 h-3 shrink-0 mt-0.5 ${dark ? 'text-[#C9735B]' : 'text-[#B4533C]'}`} />
                      <span className={dark ? 'text-[#E6E0D8]' : 'text-[#3F3933]'}>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/demos/kala-atelier/consult"
                  state={{ prefill: { service: svc.name } }}
                  className={`w-full py-3.5 text-center text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 transition ${
                    dark
                      ? 'bg-[#B4533C] hover:bg-[#C9735B] text-white'
                      : 'bg-[#1E1B18] hover:bg-[#B4533C] text-white'
                  }`}
                >
                  Request Proposal <FaArrowRight className="w-3 h-3" />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Process */}
        <div className="bg-[#EFECE6] border border-[#1E1B18]/10 p-8 sm:p-12">
          <h3 className="font-serif text-3xl font-bold text-[#1E1B18] mb-8">How We Deliver Every Commission</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_PHASES.map((p) => (
              <div key={p.num} className="border-t-2 border-[#B4533C] pt-4">
                <div className="font-serif text-xl italic text-[#B4533C]">{p.num}.</div>
                <div className="font-serif text-lg font-bold text-[#1E1B18] mt-1 mb-2">{p.title}</div>
                <p className="text-xs text-[#5A524A] leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default KalaServices;
