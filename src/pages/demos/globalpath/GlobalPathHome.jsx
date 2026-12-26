import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaArrowRight,
  FaCheckCircle,
  FaGraduationCap,
  FaGlobeAmericas,
  FaAward,
  FaChevronDown,
  FaStar,
  FaPassport,
} from 'react-icons/fa';
import {
  GP_IMAGES,
  GP_STATS,
  DESTINATIONS,
  ROADMAP_STEPS,
  PARTNER_UNIS,
  SUCCESS_STORIES,
  GP_FAQS,
} from './globalpathData';

const GlobalPathHome = () => {
  const [ielts, setIelts] = useState(6.5);
  const [openFaq, setOpenFaq] = useState(0);

  const matchLabel =
    ielts >= 7.5
      ? 'Top-50 Global + High Scholarship Tier'
      : ielts >= 6.5
        ? 'Eligible for All 6 Countries & PSW Visas'
        : 'Foundation / Conditional Entry Pathways';

  return (
    <div className="bg-white">
      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F4F7FB] via-white to-blue-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#1D4ED8] text-xs font-bold mb-6">
              <FaGraduationCap className="w-3.5 h-3.5" />
              Study Abroad &amp; Immigration Specialists
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#0F294A] leading-[1.08] mb-5">
              Turn Your Global Degree Dream Into an{' '}
              <span className="text-[#1D4ED8]">Approved Visa</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-xl">
              Personalised shortlisting across 350+ top universities in Canada, UK, Australia, USA, Germany &amp; Ireland — with IELTS/PTE coaching, SOP mentoring, education loans, and mock visa interviews.
            </p>
            <div className="flex flex-wrap gap-3.5 mb-8">
              <Link
                to="/demos/globalpath-overseas/eligibility"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0F294A] hover:bg-[#1D4ED8] text-white font-bold text-sm transition shadow-lg shadow-blue-950/15"
              >
                <FaGlobeAmericas className="w-4 h-4 text-amber-400" />
                Check My Eligibility
              </Link>
              <Link
                to="/demos/globalpath-overseas/consult"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-[#0F294A] font-extrabold text-sm transition shadow-md"
              >
                Book Free Counseling <FaArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-slate-600">
              <span className="inline-flex items-center gap-1.5"><FaCheckCircle className="text-emerald-600" /> Zero Hidden Charges</span>
              <span className="inline-flex items-center gap-1.5"><FaCheckCircle className="text-emerald-600" /> Non-Collateral Loans</span>
              <span className="inline-flex items-center gap-1.5"><FaCheckCircle className="text-emerald-600" /> 98.4% Visa Rate</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-6 relative"
          >
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-2xl">
              <img
                src={GP_IMAGES.hero}
                alt="International university campus courtyard"
                className="w-full h-[360px] sm:h-[430px] object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-5 sm:left-8 bg-white border border-slate-200 rounded-2xl shadow-xl px-5 py-3.5 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#1D4ED8] flex items-center justify-center shrink-0">
                <FaPassport className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  FY 2026 Admissions
                </div>
                <div className="text-lg font-extrabold text-[#0F294A] tabular-nums">
                  1,420+ Offers Secured
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. STATS BAR */}
      <section className="bg-[#0F294A] text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {GP_STATS.map((s) => (
            <div key={s.label} className="text-center lg:text-left lg:border-l lg:border-white/15 lg:pl-6 first:border-l-0 first:pl-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-amber-400 tabular-nums">{s.value}</div>
              <div className="text-xs sm:text-sm text-blue-100 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. TOP 6 DESTINATIONS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#1D4ED8]">
                Global Pathways
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F294A] mt-2">
                Explore Top Study Destinations
              </h2>
            </div>
            <Link
              to="/demos/globalpath-overseas/destinations"
              className="text-sm font-bold text-[#1D4ED8] hover:text-[#0F294A] inline-flex items-center gap-1.5"
            >
              Compare All Countries <FaArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {DESTINATIONS.map((d) => (
              <Link
                key={d.id}
                to="/demos/globalpath-overseas/destinations"
                className="group bg-[#F4F7FB] rounded-2xl overflow-hidden border border-slate-200 hover:shadow-xl transition flex flex-col"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={d.image}
                    alt={`Study in ${d.country}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0F294A]/90 text-white text-[11px] font-bold">
                    {d.tag}
                  </span>
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-amber-400 text-[#0F294A] text-[11px] font-extrabold">
                    IELTS {d.minIelts}+
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-xl font-extrabold text-[#0F294A] mb-1">{d.country}</h3>
                  <div className="text-xs font-semibold text-[#1D4ED8] mb-2">
                    {d.tuitionRange} · {d.pswVisa}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed flex-1">{d.highlights}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ELIGIBILITY PREVIEW SLIDER */}
      <section className="py-20 bg-[#F4F7FB] border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-3xl border border-slate-200 shadow-lg p-8 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1D4ED8]">
              Instant Readiness Check
            </span>
            <h2 className="text-3xl font-extrabold text-[#0F294A] mt-2 mb-3">
              Where Can Your IELTS Score Take You?
            </h2>
            <p className="text-sm text-slate-600 mb-6">
              Slide your current or target IELTS band to preview eligible countries and scholarship tiers.
            </p>
            <div className="mb-6">
              <div className="flex justify-between items-baseline mb-2">
                <label htmlFor="home-ielts" className="text-sm font-bold text-slate-700">IELTS Overall Band</label>
                <span className="text-3xl font-extrabold text-[#1D4ED8] tabular-nums">{ielts.toFixed(1)}</span>
              </div>
              <input
                id="home-ielts"
                type="range"
                min={5.0}
                max={8.5}
                step={0.5}
                value={ielts}
                onChange={(e) => setIelts(Number(e.target.value))}
                className="w-full h-2.5 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-[#1D4ED8]"
              />
            </div>
            <Link
              to="/demos/globalpath-overseas/eligibility"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0F294A] hover:bg-[#1D4ED8] text-white font-bold text-sm transition"
            >
              Launch Full Match Evaluator <FaArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="lg:col-span-6 bg-[#0F294A] text-white rounded-2xl p-7">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2">
              Your Profile Match
            </div>
            <div className="text-2xl font-extrabold mb-3">{matchLabel}</div>
            <p className="text-xs text-blue-100/85 leading-relaxed mb-4">
              {ielts >= 7.0
                ? 'Strong competitive score for merit scholarships, STEM OPT in the USA, and Russell Group / Group of Eight admissions.'
                : ielts >= 6.0
                  ? 'Qualifies directly for direct-entry Bachelor & Masters programs across Canada, UK, Australia, Germany & Ireland.'
                  : 'We recommend our 5-week IELTS/PTE Fast-Track batch or integrated pathway foundation diploma.'}
            </p>
            <div className="text-xs font-semibold text-amber-300">
              Need a higher score? Explore our certified coaching batches →
            </div>
          </div>
        </div>
      </section>

      {/* 5. 4-STEP ROADMAP */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1D4ED8]">
              End-to-End Guidance
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F294A] mt-2">
              Your 4-Step Journey Abroad
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ROADMAP_STEPS.map((r) => (
              <div key={r.step} className="rounded-2xl bg-[#F4F7FB] border border-slate-200 p-6">
                <div className="text-3xl font-extrabold text-[#1D4ED8]/30 tabular-nums mb-3">{r.step}</div>
                <h3 className="text-lg font-bold text-[#0F294A] mb-2">{r.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PARTNER UNIVERSITIES STRIP */}
      <section className="py-12 bg-[#F4F7FB] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-xs font-bold uppercase tracking-widest text-slate-500 mb-6">
            Direct Representation at 350+ Institutions
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {PARTNER_UNIS.map((u) => (
              <div key={u} className="bg-white rounded-xl border border-slate-200 px-3 py-4 text-center text-xs font-bold text-[#0F294A]">
                {u}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. COACHING SPOTLIGHT */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-slate-200 shadow-lg">
            <img src={GP_IMAGES.coaching} alt="IELTS and PTE preparation workshop" className="w-full h-80 object-cover" />
          </div>
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1D4ED8]">
              Test Prep Academy
            </span>
            <h2 className="text-3xl font-extrabold text-[#0F294A] mt-2 mb-4">
              Crack IELTS 7.5+ &amp; PTE 68+ With Certified Trainers
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              Small batch sizes, AI-scored mock labs, and personal writing feedback from British Council &amp; IDP trained faculty — available in-centre and live online.
            </p>
            <Link
              to="/demos/globalpath-overseas/coaching"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1D4ED8] hover:bg-[#0F294A] text-white font-bold text-sm transition"
            >
              View Batch Schedules &amp; Fees <FaArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. SUCCESS STORIES */}
      <section className="py-20 bg-[#F4F7FB] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1D4ED8]">
              Student Stories
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F294A] mt-2">
              Thousands Flying Worldwide Every Intake
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-7">
            {SUCCESS_STORIES.map((s) => (
              <div key={s.name} className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm flex flex-col">
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <FaStar key={n} className="w-3.5 h-3.5" />
                  ))}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed mb-6 flex-1">&ldquo;{s.quote}&rdquo;</p>
                <div className="pt-4 border-t border-slate-100">
                  <div className="text-sm font-bold text-[#0F294A]">{s.name}</div>
                  <div className="text-xs text-slate-500">{s.uni} · {s.dest}</div>
                  <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                    {s.scholarship}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-[#0F294A] text-center mb-10">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {GP_FAQS.map((f, idx) => {
              const open = openFaq === idx;
              return (
                <div key={f.q} className="rounded-2xl border border-slate-200 bg-[#F4F7FB]/60 overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(open ? -1 : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm text-[#0F294A]"
                  >
                    <span>{f.q}</span>
                    <FaChevronDown className={`w-3.5 h-3.5 text-[#1D4ED8] shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
                  </button>
                  {open && <div className="px-6 pb-5 pt-2 text-sm text-slate-600 border-t border-slate-200/70">{f.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA */}
      <section className="py-16 bg-gradient-to-r from-[#0F294A] via-[#1D4ED8] to-[#0F294A] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold mb-4">
            <FaAward className="w-3.5 h-3.5" /> Free 1-on-1 Profile Evaluation
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
            Start Your 2027 Application Today
          </h2>
          <p className="text-blue-100 text-sm sm:text-base max-w-xl mx-auto mb-8">
            Get a personalised university shortlist, scholarship estimate, and visa timeline within 24 hours.
          </p>
          <Link
            to="/demos/globalpath-overseas/consult"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0F294A] font-extrabold text-sm transition shadow-lg"
          >
            Book Free Assessment <FaArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default GlobalPathHome;
