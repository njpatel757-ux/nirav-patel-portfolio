import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaTimes, FaArrowRight, FaCheck } from 'react-icons/fa';
import { KALA_PROJECTS } from './kalaData';

const FILTERS = ['All', 'Residences', 'Penthouses', 'Hospitality', 'Studios'];

const KalaPortfolio = () => {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const visible =
    filter === 'All' ? KALA_PROJECTS : KALA_PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="bg-[#FAF8F5] py-14 lg:py-20 min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B4533C]">
            Archive 2025–2026
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#1E1B18] mt-2">
            Selected Works
          </h1>
          <p className="text-sm text-[#5A524A] mt-3 leading-relaxed">
            Private residences, coastal villas, sky penthouses, and design studios across Ahmedabad, Mumbai, Udaipur, Bengaluru, and Goa.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-2.5 mb-10 border-b border-[#1E1B18]/10 pb-5">
          {FILTERS.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition border ${
                filter === cat
                  ? 'bg-[#1E1B18] text-[#FAF8F5] border-[#1E1B18]'
                  : 'bg-transparent text-[#5A524A] border-[#1E1B18]/15 hover:border-[#B4533C] hover:text-[#1E1B18]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-9">
          {visible.map((proj) => (
            <article
              key={proj.id}
              onClick={() => setSelected(proj)}
              className="group cursor-pointer flex flex-col"
            >
              <div className="overflow-hidden border border-[#1E1B18]/10 bg-[#EFECE6] mb-4">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-72 object-cover group-hover:scale-105 transition duration-700"
                />
              </div>
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#6E655D] mb-1">
                <span>{proj.city} · {proj.year}</span>
                <span>{proj.area}</span>
              </div>
              <h2 className="font-serif text-2xl font-bold text-[#1E1B18] group-hover:text-[#B4533C] transition">
                {proj.title}
              </h2>
              <div className="text-[11px] text-[#B4533C] font-semibold mt-1 mb-2">
                {proj.style}
              </div>
              <p className="text-xs text-[#5A524A] leading-relaxed">{proj.summary}</p>
            </article>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-[#FAF8F5] max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-[#1E1B18]/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img src={selected.image} alt={selected.title} className="w-full h-72 sm:h-80 object-cover" />
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 w-9 h-9 bg-[#1E1B18]/90 text-white flex items-center justify-center hover:bg-[#B4533C] transition"
                aria-label="Close modal"
              >
                <FaTimes className="w-4 h-4" />
              </button>
            </div>
            <div className="p-7 sm:p-9">
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B4533C] mb-1">
                {selected.category} · {selected.city} · {selected.area}
              </div>
              <h3 className="font-serif text-3xl font-bold text-[#1E1B18] mb-3">{selected.title}</h3>
              <p className="text-sm text-[#5A524A] leading-relaxed mb-6">{selected.summary}</p>

              <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#1E1B18] mb-3">
                Key Architectural Highlights
              </h4>
              <ul className="space-y-2 mb-7">
                {selected.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2.5 text-sm text-[#3F3933]">
                    <FaCheck className="w-3 h-3 text-[#B4533C] shrink-0" /> {h}
                  </li>
                ))}
              </ul>

              <Link
                to="/demos/kala-atelier/consult"
                state={{ prefill: { style: selected.style, city: selected.city } }}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1E1B18] hover:bg-[#B4533C] text-white text-xs font-semibold uppercase tracking-[0.16em] transition"
              >
                Inquire About a Similar Space <FaArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default KalaPortfolio;
