import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaQuoteLeft } from 'react-icons/fa';
import {
  KALA_IMAGES,
  PRESS_MENTIONS,
  STUDIO_STATS,
  KALA_PROJECTS,
  KALA_SERVICES,
  PROCESS_PHASES,
  MATERIALS_LIBRARY,
  KALA_TESTIMONIALS,
  FORMAT_INR,
} from './kalaData';

const KalaHome = () => {
  const [sqft, setSqft] = useState(2800);
  const lowEst = sqft * 2600;
  const highEst = sqft * 3900;

  return (
    <div className="bg-[#FAF8F5]">
      {/* 1. EDITORIAL SPLIT HERO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-16 lg:pb-24 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5"
        >
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.26em] text-[#B4533C] mb-5">
            Ahmedabad · Mumbai · Bengaluru
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[58px] font-bold leading-[1.06] text-[#1E1B18] mb-6">
            Spaces Shaped by{' '}
            <span className="italic font-normal text-[#B4533C]">Light, Stone</span> &amp; Quiet Craft
          </h1>
          <p className="text-base text-[#5A524A] leading-relaxed mb-9 max-w-md">
            An architectural interior studio designing timeless residences, penthouses, and boutique hospitality spaces grounded in honest natural materials.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <Link
              to="/demos/kala-atelier/portfolio"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#1E1B18] hover:bg-[#B4533C] text-[#FAF8F5] text-xs font-semibold uppercase tracking-[0.16em] transition"
            >
              Explore Portfolio <FaArrowRight className="w-3 h-3" />
            </Link>
            <Link
              to="/demos/kala-atelier/estimator"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#1E1B18]/25 hover:border-[#B4533C] text-[#1E1B18] text-xs font-semibold uppercase tracking-[0.16em] transition"
            >
              Estimate Budget
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="lg:col-span-7 relative"
        >
          <div className="overflow-hidden border border-[#1E1B18]/10 shadow-2xl shadow-stone-900/10">
            <img
              src={KALA_IMAGES.hero}
              alt="Minimalist luxury living room with warm travertine and sculpted seating"
              className="w-full h-[380px] sm:h-[490px] object-cover"
            />
          </div>
          <div className="hidden sm:block absolute -bottom-6 -left-6 bg-[#FAF8F5] border border-[#1E1B18]/10 shadow-xl px-6 py-4 max-w-xs">
            <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B4533C]">
              Featured Residence
            </div>
            <div className="font-serif text-lg font-bold text-[#1E1B18] mt-0.5">
              House of Travertine
            </div>
            <div className="text-xs text-[#6E655D]">6,800 sq ft · Sindhu Bhavan, Ahmedabad</div>
          </div>
        </motion.div>
      </section>

      {/* 2. PRESS & RECOGNITION STRIP */}
      <section className="border-y border-[#1E1B18]/10 bg-[#EFECE6]/60 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center lg:justify-between gap-6">
          <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#6E655D]">
            As Featured In
          </span>
          <div className="flex flex-wrap justify-center gap-x-9 gap-y-2">
            {PRESS_MENTIONS.map((name) => (
              <span key={name} className="font-serif text-sm sm:text-base italic text-[#3F3933]">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SIGNATURE PORTFOLIO SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B4533C]">
              Selected Works
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1E1B18] mt-2">
              Curated Residential &amp; Hospitality Archives
            </h2>
          </div>
          <Link
            to="/demos/kala-atelier/portfolio"
            className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1E1B18] hover:text-[#B4533C] transition inline-flex items-center gap-2"
          >
            View All 6 Works <FaArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {KALA_PROJECTS.slice(0, 3).map((proj) => (
            <Link
              key={proj.id}
              to="/demos/kala-atelier/portfolio"
              className="group block"
            >
              <div className="overflow-hidden border border-[#1E1B18]/10 bg-[#EFECE6] mb-4">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-72 object-cover group-hover:scale-105 transition duration-700"
                />
              </div>
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#6E655D] mb-1">
                <span>{proj.category} · {proj.city}</span>
                <span>{proj.area}</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-[#1E1B18] group-hover:text-[#B4533C] transition">
                {proj.title}
              </h3>
              <p className="text-xs text-[#5A524A] mt-1.5 leading-relaxed">
                {proj.summary}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. STUDIO STATS & PHILOSOPHY */}
      <section className="bg-[#1E1B18] text-[#FAF8F5] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STUDIO_STATS.map((s) => (
            <div key={s.label} className="lg:border-l lg:border-white/15 lg:pl-7 first:border-l-0 first:pl-0">
              <div className="font-serif text-4xl sm:text-5xl font-bold text-[#C9735B] tabular-nums">
                {s.value}
              </div>
              <div className="text-xs uppercase tracking-[0.18em] text-[#C8BFB6] mt-2">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. SERVICES TRIO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B4533C]">
            Studio Offerings
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1E1B18] mt-2">
            From Architectural Concept to Final Key
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-7">
          {KALA_SERVICES.map((svc, idx) => (
            <div
              key={svc.id}
              className={`p-8 border flex flex-col ${
                idx === 1
                  ? 'bg-[#1E1B18] text-[#FAF8F5] border-[#1E1B18]'
                  : 'bg-white text-[#1E1B18] border-[#1E1B18]/10'
              }`}
            >
              <span className={`text-[10px] font-semibold uppercase tracking-[0.22em] ${idx === 1 ? 'text-[#C9735B]' : 'text-[#B4533C]'}`}>
                {svc.tier}
              </span>
              <h3 className="font-serif text-2xl font-bold mt-2 mb-1">{svc.name}</h3>
              <div className={`text-sm font-semibold tabular-nums mb-4 ${idx === 1 ? 'text-[#E0D8CE]' : 'text-[#6E655D]'}`}>
                {svc.rate} · {svc.timeline}
              </div>
              <p className={`text-xs leading-relaxed mb-6 flex-1 ${idx === 1 ? 'text-[#C8BFB6]' : 'text-[#5A524A]'}`}>
                {svc.idealFor}. {svc.features[0]}. {svc.features[1]}.
              </p>
              <Link
                to="/demos/kala-atelier/services"
                className={`text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition ${
                  idx === 1 ? 'text-[#C9735B] hover:text-white' : 'text-[#1E1B18] hover:text-[#B4533C]'
                }`}
              >
                Explore Deliverables <FaArrowRight className="w-3 h-3" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 6. INTERACTIVE BUDGET ESTIMATOR PREVIEW */}
      <section className="bg-[#EFECE6] border-y border-[#1E1B18]/10 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B4533C]">
              Transparent Planning
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1E1B18] mt-2 mb-4">
              Estimate Your Turnkey Interior Investment
            </h2>
            <p className="text-sm text-[#5A524A] leading-relaxed mb-7">
              Slide your carpet area to preview an indicative turnkey budget including custom millwork, lighting, and architectural execution.
            </p>
            <div className="mb-6">
              <div className="flex justify-between items-baseline mb-2">
                <label htmlFor="kala-sqft" className="text-xs font-semibold uppercase tracking-widest text-[#5A524A]">
                  Carpet Area
                </label>
                <span className="font-serif text-2xl font-bold text-[#1E1B18] tabular-nums">
                  {sqft.toLocaleString('en-IN')} sq ft
                </span>
              </div>
              <input
                id="kala-sqft"
                type="range"
                min={1000}
                max={8000}
                step={200}
                value={sqft}
                onChange={(e) => setSqft(Number(e.target.value))}
                className="w-full h-2 bg-[#D6CFC5] rounded-lg appearance-none cursor-pointer accent-[#B4533C]"
              />
            </div>
            <Link
              to="/demos/kala-atelier/estimator"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1E1B18] hover:bg-[#B4533C] text-[#FAF8F5] text-xs font-semibold uppercase tracking-[0.16em] transition"
            >
              Open Full Scope Estimator <FaArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="lg:col-span-6 bg-white border border-[#1E1B18]/10 p-8 sm:p-10 shadow-lg">
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B4533C] mb-2">
              Indicative Turnkey Range
            </div>
            <div className="font-serif text-3xl sm:text-4xl font-bold text-[#1E1B18] tabular-nums mb-4">
              {FORMAT_INR(lowEst)} – {FORMAT_INR(highEst)}
            </div>
            <p className="text-xs text-[#6E655D] leading-relaxed border-t border-[#1E1B18]/10 pt-4">
              Includes civil finishing, bespoke kitchen &amp; wardrobes, lighting design, furniture fabrication, and dedicated site supervision. Final quote tailored after site briefing.
            </p>
          </div>
        </div>
      </section>

      {/* 7. 4-PHASE STUDIO PROCESS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B4533C]">
            Methodology
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1E1B18] mt-2">
            Four Deliberate Phases
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROCESS_PHASES.map((p) => (
            <div key={p.num} className="border-t-2 border-[#B4533C] pt-5">
              <div className="font-serif text-2xl italic text-[#B4533C] mb-2">{p.num}.</div>
              <h3 className="font-serif text-xl font-bold text-[#1E1B18] mb-2">{p.title}</h3>
              <p className="text-xs text-[#5A524A] leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. MATERIALS & CRAFTSMANSHIP */}
      <section className="bg-white border-y border-[#1E1B18]/10 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {MATERIALS_LIBRARY.map((m) => (
              <div key={m.name} className="bg-[#FAF8F5] border border-[#1E1B18]/10 px-5 py-5">
                <div className="font-serif text-lg font-bold text-[#1E1B18]">{m.name}</div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-[#6E655D] mt-1">{m.origin}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CLIENT TESTIMONIALS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-8">
          {KALA_TESTIMONIALS.map((t) => (
            <div key={t.name} className="bg-white border border-[#1E1B18]/10 p-8 sm:p-10">
              <FaQuoteLeft className="text-[#B4533C]/40 w-6 h-6 mb-4" />
              <p className="font-serif text-lg italic text-[#1E1B18] leading-relaxed mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#1E1B18]">{t.name}</div>
              <div className="text-xs text-[#6E655D] mt-0.5">{t.project}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. FINAL CONSULTATION CTA */}
      <section className="bg-[#1E1B18] text-[#FAF8F5] py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C9735B]">
            Taking Commissions for Q2–Q4 2027
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold mt-3 mb-5">
            Begin With a Private Studio Conversation
          </h2>
          <p className="text-sm text-[#C8BFB6] max-w-xl mx-auto mb-8 leading-relaxed">
            Share your floor plan, inspiration, and timeline. Our principal architects respond personally within 24 hours to arrange an in-studio or site walkthrough.
          </p>
          <Link
            to="/demos/kala-atelier/consult"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#B4533C] hover:bg-[#C9735B] text-white text-xs font-semibold uppercase tracking-[0.18em] transition"
          >
            Schedule Consultation <FaArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default KalaHome;
