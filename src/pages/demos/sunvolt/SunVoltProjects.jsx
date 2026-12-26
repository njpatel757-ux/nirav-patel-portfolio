import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaBolt, FaArrowRight, FaCalendarAlt, FaChartLine } from 'react-icons/fa';
import { COMPLETED_PROJECTS } from './sunvoltData';

const FILTERS = ['All', 'Residential', 'Commercial', 'Industrial'];

const SunVoltProjects = () => {
  const [filter, setFilter] = useState('All');

  const visible =
    filter === 'All'
      ? COMPLETED_PROJECTS
      : COMPLETED_PROJECTS.filter((p) => p.category === filter);

  const totalKw = visible.reduce((sum, p) => sum + p.capacityNum, 0);

  return (
    <div className="py-12 lg:py-16 bg-[#F3F7F5] min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-[#064E3B] text-xs font-bold mb-3">
              <FaBolt className="w-3.5 h-3.5 text-amber-600" /> Proven Portfolio
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Completed Solar Installations
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Real-world residential bungalows, corporate offices, schools, and GIDC industrial plants engineered across Gujarat and Maharashtra.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-emerald-900/10 px-5 py-3 shadow-sm flex items-center gap-5 shrink-0">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Shown Capacity</div>
              <div className="text-2xl font-extrabold text-[#064E3B] tabular-nums">{totalKw} kW</div>
            </div>
            <div className="h-8 w-px bg-slate-200" />
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Projects</div>
              <div className="text-2xl font-extrabold text-amber-600 tabular-nums">{visible.length}</div>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {FILTERS.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition ${
                filter === cat
                  ? 'bg-[#064E3B] text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-emerald-900/10 hover:border-emerald-400 hover:text-[#064E3B]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visible.map((proj) => (
            <article
              key={proj.id}
              className="bg-white rounded-2xl overflow-hidden border border-emerald-900/10 shadow-sm hover:shadow-xl transition flex flex-col"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#064E3B]/95 text-white text-xs font-bold">
                  {proj.capacity} · {proj.category}
                </span>
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-extrabold">
                  <FaChartLine className="w-3.5 h-3.5" /> -{proj.savingsPercent}%
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h2 className="text-lg font-extrabold text-slate-900 mb-1">{proj.title}</h2>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 font-medium mb-3">
                  <span className="inline-flex items-center gap-1">
                    <FaMapMarkerAlt className="w-3.5 h-3.5 text-emerald-600" /> {proj.city}, {proj.state}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <FaCalendarAlt className="w-3.5 h-3.5 text-amber-600" /> {proj.commissionDate}
                  </span>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">
                  {proj.summary}
                </p>

                <div className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2 mb-4">
                  {proj.hardware}
                </div>

                <div className="pt-4 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
                  <div>
                    <div className="text-[10px] uppercase font-bold text-slate-400">Before</div>
                    <div className="text-xs font-bold text-slate-700 tabular-nums">{proj.billBefore}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold text-slate-400">After</div>
                    <div className="text-xs font-extrabold text-emerald-700 tabular-nums">{proj.billAfter}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold text-slate-400">Payback</div>
                    <div className="text-xs font-extrabold text-amber-700 tabular-nums">{proj.roi}</div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-14 bg-[#064E3B] text-white rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-extrabold">Want a similar bill drop at your property?</h3>
            <p className="text-sm text-emerald-100 mt-1">
              Get a free site visit with drone/helioscope shadow mapping and guaranteed kWh estimate.
            </p>
          </div>
          <Link
            to="/demos/sunvolt-solar/survey"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm transition shrink-0"
          >
            Request Site Survey <FaArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SunVoltProjects;
