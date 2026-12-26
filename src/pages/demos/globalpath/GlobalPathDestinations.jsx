import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaUniversity, FaCalendarAlt, FaPassport } from 'react-icons/fa';
import { DESTINATIONS } from './globalpathData';

const FILTERS = ['All', 'Study & PR', 'Study'];

const GlobalPathDestinations = () => {
  const [filter, setFilter] = useState('All');
  const list = filter === 'All' ? DESTINATIONS : DESTINATIONS.filter((d) => d.category === filter);

  return (
    <div className="py-12 lg:py-16 bg-[#F4F7FB] min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1D4ED8]">6 Premier Countries</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F294A] mt-2">
            Compare Study Abroad Destinations
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            Review tuition ranges, post-study work rights, IELTS minimums, and intake calendars across top global hubs.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-9">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition ${
                filter === f
                  ? 'bg-[#0F294A] text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-[#1D4ED8]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {list.map((d) => (
            <article key={d.id} className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition flex flex-col">
              <div className="relative h-52 overflow-hidden">
                <img src={d.image} alt={d.country} className="w-full h-full object-cover" />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#0F294A]/95 text-white text-xs font-bold">{d.tag}</span>
                <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-amber-400 text-[#0F294A] text-[11px] font-extrabold">
                  IELTS {d.minIelts}+
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h2 className="text-xl font-extrabold text-[#0F294A] mb-1">{d.country}</h2>
                <div className="text-xs font-bold text-[#1D4ED8] mb-3">{d.tuitionRange}</div>
                <p className="text-xs text-slate-600 leading-relaxed mb-4 flex-1">{d.highlights}</p>

                <div className="space-y-2 text-xs text-slate-700 bg-[#F4F7FB] rounded-xl p-3.5 mb-5">
                  <div className="flex items-center gap-2"><FaCalendarAlt className="text-[#1D4ED8]" /> <strong>Intakes:</strong> {d.intakes}</div>
                  <div className="flex items-center gap-2"><FaPassport className="text-emerald-600" /> <strong>PSW:</strong> {d.pswVisa}</div>
                  <div className="flex items-start gap-2"><FaUniversity className="text-amber-600 mt-0.5 shrink-0" /> <span>{d.universities.join(', ')}</span></div>
                </div>

                <Link
                  to="/demos/globalpath-overseas/consult"
                  state={{ prefill: { destination: d.country } }}
                  className="w-full py-3 rounded-xl bg-[#0F294A] hover:bg-[#1D4ED8] text-white font-bold text-xs uppercase tracking-wider transition inline-flex items-center justify-center gap-2"
                >
                  Apply for {d.country} <FaArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GlobalPathDestinations;
