import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaSun,
  FaArrowRight,
  FaCheckCircle,
  FaShieldAlt,
  FaBolt,
  FaHome,
  FaIndustry,
  FaChartLine,
  FaChevronDown,
  FaStar,
  FaMapMarkerAlt,
  FaCalculator,
  FaAward,
} from 'react-icons/fa';
import {
  HERO_STATS,
  COMPLETED_PROJECTS,
  PROCESS_STEPS,
  HARDWARE_PARTNERS,
  CERTIFICATIONS,
  TESTIMONIALS,
  SOLAR_FAQS,
  SOLAR_IMAGES,
  calculateSubsidy,
  formatINR,
} from './sunvoltData';

const SunVoltHome = () => {
  const [bill, setBill] = useState(6500);
  const [openFaq, setOpenFaq] = useState(0);

  // Quick preview math (Ahmedabad residential baseline)
  const monthlyUnits = Math.round(bill / 8.2);
  const recKw = Math.max(2, Math.min(15, Math.ceil(monthlyUnits / 125)));
  const grossCost = recKw <= 3 ? recKw * 65000 : recKw <= 5 ? recKw * 61000 : recKw * 56500;
  const subsidy = calculateSubsidy(recKw, 'Residential');
  const netCost = Math.max(0, grossCost - subsidy);
  const annualSavings = Math.round(Math.min(bill, recKw * 125 * 8.2) * 0.92 * 12);
  const payback = annualSavings > 0 ? (netCost / annualSavings).toFixed(1) : '3.5';

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F3F7F5] via-white to-emerald-50/60 border-b border-emerald-900/10">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-amber-300/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-emerald-400/15 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-12 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#064E3B] text-xs font-bold mb-6">
              <FaSun className="w-3.5 h-3.5 text-amber-500" />
              Gujarat&apos;s Trusted Residential &amp; Industrial Solar EPC
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-slate-900 leading-[1.08] mb-5">
              Cut Electricity Bills by{' '}
              <span className="text-[#047857]">Up to 92%</span> With Clean Solar Power
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-xl">
              From PM Surya Ghar subsidized home rooftops to megawatt industrial sheds — engineered with Tier-1 TOPCon panels, Enphase microinverters, and a 25-year performance warranty.
            </p>

            <div className="flex flex-wrap gap-3.5 mb-8">
              <Link
                to="/demos/sunvolt-solar/calculator"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#064E3B] hover:bg-[#047857] text-white font-bold text-sm transition shadow-lg shadow-emerald-900/15"
              >
                <FaCalculator className="w-4 h-4 text-amber-400" />
                Calculate Your Savings
              </Link>
              <Link
                to="/demos/sunvolt-solar/survey"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm transition shadow-md shadow-amber-500/20"
              >
                Book Free Site Survey
                <FaArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <FaCheckCircle className="w-4 h-4 text-emerald-600" /> ₹78,000 Govt Subsidy Filing
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FaCheckCircle className="w-4 h-4 text-emerald-600" /> Zero-Cost EMI Available
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FaCheckCircle className="w-4 h-4 text-emerald-600" /> 7-Day Fast Install
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6 relative"
          >
            <div className="rounded-3xl overflow-hidden border border-emerald-900/10 shadow-2xl shadow-emerald-950/10 bg-slate-900">
              <img
                src={SOLAR_IMAGES.hero}
                alt="Modern rooftop solar panel installation under bright sunlight"
                className="w-full h-[360px] sm:h-[430px] object-cover"
              />
            </div>

            {/* Floating Live Metric Badge */}
            <div className="absolute -bottom-5 left-5 sm:left-8 bg-white border border-emerald-100 rounded-2xl shadow-xl px-5 py-3.5 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
                <FaChartLine className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Avg. Homeowner Bill Drop
                </div>
                <div className="text-xl font-extrabold text-[#064E3B] tabular-nums">
                  ₹6,800 → ₹420<span className="text-xs font-medium text-slate-500">/mo</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. STATS PROOF BAR */}
      <section className="bg-[#064E3B] text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="text-center lg:text-left lg:border-l lg:border-emerald-700/70 lg:pl-6 first:border-l-0 first:pl-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-amber-400 tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-medium text-emerald-100 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. RESIDENTIAL VS COMMERCIAL SPLIT */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#047857]">
              Tailored EPC Solutions
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              Engineered for Homes &amp; High-Load Industry
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Residential Card */}
            <div className="group rounded-3xl overflow-hidden border border-emerald-900/10 bg-[#F3F7F5] flex flex-col">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={SOLAR_IMAGES.residential}
                  alt="Residential home rooftop solar system"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-[#064E3B] text-xs font-bold shadow-sm">
                  <FaHome className="w-3.5 h-3.5 text-amber-500" /> Residential Rooftop
                </span>
              </div>
              <div className="p-7 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">
                  Homes, Bungalows &amp; Villas (3–15 kW)
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  Claim up to ₹78,000 PM Surya Ghar subsidy directly to your bank. Weatherproof cyclone-rated mounts, sleek pergola options, and EV-ready inverters.
                </p>
                <ul className="space-y-2 text-sm text-slate-700 mb-6 flex-1">
                  <li className="flex items-center gap-2"><FaCheckCircle className="w-4 h-4 text-emerald-600 shrink-0" /> Full DBT subsidy &amp; net meter paperwork</li>
                  <li className="flex items-center gap-2"><FaCheckCircle className="w-4 h-4 text-emerald-600 shrink-0" /> 3.4–4.0 year typical payback period</li>
                  <li className="flex items-center gap-2"><FaCheckCircle className="w-4 h-4 text-emerald-600 shrink-0" /> Live smartphone kWh tracking app</li>
                </ul>
                <Link
                  to="/demos/sunvolt-solar/packages"
                  className="inline-flex items-center gap-2 font-bold text-sm text-[#064E3B] hover:text-amber-600 transition"
                >
                  Compare Residential Kits <FaArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Commercial Card */}
            <div className="group rounded-3xl overflow-hidden border border-emerald-900/10 bg-[#064E3B] text-white flex flex-col">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={SOLAR_IMAGES.commercial}
                  alt="Commercial and industrial solar panel array"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-bold shadow-sm">
                  <FaIndustry className="w-3.5 h-3.5" /> Commercial &amp; Industrial
                </span>
              </div>
              <div className="p-7 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Factories, Warehouses &amp; Offices (25 kW–2 MW)
                </h3>
                <p className="text-sm text-emerald-100/85 leading-relaxed mb-5">
                  Lock in energy costs for 25+ years. Claim 40% Accelerated Depreciation tax benefits in Year 1 and cut industrial power tariffs by up to 85%.
                </p>
                <ul className="space-y-2 text-sm text-emerald-50 mb-6 flex-1">
                  <li className="flex items-center gap-2"><FaCheckCircle className="w-4 h-4 text-amber-400 shrink-0" /> Non-penetrating standing-seam roof clamps</li>
                  <li className="flex items-center gap-2"><FaCheckCircle className="w-4 h-4 text-amber-400 shrink-0" /> CEIG approval, DG-Sync &amp; SCADA telemetry</li>
                  <li className="flex items-center gap-2"><FaCheckCircle className="w-4 h-4 text-amber-400 shrink-0" /> 2.8–3.3 year payback with 40% AD benefit</li>
                </ul>
                <Link
                  to="/demos/sunvolt-solar/projects"
                  className="inline-flex items-center gap-2 font-bold text-sm text-amber-400 hover:text-amber-300 transition"
                >
                  View Industrial Case Studies <FaArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE SOLAR SAVINGS PREVIEW */}
      <section className="py-20 bg-[#F3F7F5] border-y border-emerald-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-emerald-900/10 shadow-xl overflow-hidden grid lg:grid-cols-12">
            <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-center">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-2">
                Instant Estimate
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 mb-3">
                See What Your Rooftop Can Save
              </h2>
              <p className="text-sm text-slate-600 mb-8">
                Slide your average monthly electricity bill to preview your recommended solar plant size, PM Surya Ghar subsidy, and payback timeline.
              </p>

              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="home-bill-slider" className="text-sm font-bold text-slate-800">
                    Monthly Electricity Bill
                  </label>
                  <span className="text-2xl font-extrabold text-[#064E3B] tabular-nums">
                    {formatINR(bill)}
                  </span>
                </div>
                <input
                  id="home-bill-slider"
                  type="range"
                  min={2000}
                  max={25000}
                  step={500}
                  value={bill}
                  onChange={(e) => setBill(Number(e.target.value))}
                  className="w-full h-2.5 bg-emerald-100 rounded-lg appearance-none cursor-pointer accent-[#047857]"
                />
                <div className="flex justify-between text-[11px] font-medium text-slate-400 mt-1.5 tabular-nums">
                  <span>₹2,000</span>
                  <span>₹10,000</span>
                  <span>₹25,000</span>
                </div>
              </div>

              <Link
                to="/demos/sunvolt-solar/calculator"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm transition w-full sm:w-auto"
              >
                Open Full Subsidy &amp; ROI Calculator
                <FaArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-6 bg-[#064E3B] text-white p-8 sm:p-10 grid sm:grid-cols-2 gap-4 content-center">
              <div className="rounded-2xl bg-white/10 border border-white/10 p-5">
                <div className="text-xs text-emerald-200 font-medium mb-1">Recommended System</div>
                <div className="text-3xl font-extrabold text-amber-400 tabular-nums">{recKw} kW</div>
                <div className="text-[11px] text-emerald-200/80 mt-1">~{recKw * 80} sq ft shade-free roof</div>
              </div>
              <div className="rounded-2xl bg-white/10 border border-white/10 p-5">
                <div className="text-xs text-emerald-200 font-medium mb-1">Govt Subsidy (DBT)</div>
                <div className="text-3xl font-extrabold text-white tabular-nums">{formatINR(subsidy)}</div>
                <div className="text-[11px] text-emerald-200/80 mt-1">PM Surya Ghar Muft Bijli</div>
              </div>
              <div className="rounded-2xl bg-white/10 border border-white/10 p-5">
                <div className="text-xs text-emerald-200 font-medium mb-1">Est. Annual Savings</div>
                <div className="text-3xl font-extrabold text-emerald-300 tabular-nums">{formatINR(annualSavings)}</div>
                <div className="text-[11px] text-emerald-200/80 mt-1">Protected against tariff hikes</div>
              </div>
              <div className="rounded-2xl bg-white/10 border border-white/10 p-5">
                <div className="text-xs text-emerald-200 font-medium mb-1">Payback Period</div>
                <div className="text-3xl font-extrabold text-amber-400 tabular-nums">{payback} yrs</div>
                <div className="text-[11px] text-emerald-200/80 mt-1">21+ yrs of free electricity after</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 4-STEP INSTALLATION PROCESS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#047857]">
              Zero-Hassle Execution
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              Go Solar in 4 Simple Steps
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-emerald-900/10 bg-[#F3F7F5] p-6 relative flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-extrabold text-[#047857]/30 tabular-nums">
                    {item.step}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">
                    {item.duration}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. COMPLETED PROJECTS GALLERY */}
      <section className="py-20 bg-[#F3F7F5] border-t border-emerald-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#047857]">
                Verified Track Record
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
                Featured Rooftop Installations
              </h2>
            </div>
            <Link
              to="/demos/sunvolt-solar/projects"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#064E3B] hover:text-amber-600 transition"
            >
              View All 6+ Projects <FaArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {COMPLETED_PROJECTS.slice(0, 3).map((proj) => (
              <div
                key={proj.id}
                className="bg-white rounded-2xl overflow-hidden border border-emerald-900/10 shadow-sm hover:shadow-lg transition flex flex-col"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#064E3B] text-white text-[11px] font-bold">
                    {proj.capacity} · {proj.category}
                  </span>
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 text-[11px] font-extrabold">
                    -{proj.savingsPercent}% Bill
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-slate-900 mb-1">{proj.title}</h3>
                  <div className="flex items-center gap-1 text-xs font-medium text-slate-500 mb-3">
                    <FaMapMarkerAlt className="w-3.5 h-3.5 text-emerald-600" /> {proj.city}, {proj.state}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4 flex-1">
                    {proj.summary}
                  </p>
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-500">{proj.billBefore} → <strong className="text-emerald-700">{proj.billAfter}</strong></span>
                    <span className="text-amber-700 font-bold">ROI {proj.roi}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TIER-1 HARDWARE & CERTIFICATIONS */}
      <section className="py-16 bg-white border-y border-emerald-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#047857]">
                Bankable Components Only
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Powered by Tier-1 Global Partners
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {CERTIFICATIONS.map((cert) => (
                <span
                  key={cert}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#064E3B] text-xs font-bold"
                >
                  <FaShieldAlt className="w-3.5 h-3.5 text-emerald-600" /> {cert}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {HARDWARE_PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="rounded-xl border border-slate-200 bg-[#F3F7F5]/60 px-4 py-4 text-center"
              >
                <div className="text-sm font-extrabold text-slate-800">{partner.name}</div>
                <div className="text-[11px] font-medium text-emerald-700 mt-0.5">{partner.type}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CUSTOMER STORIES */}
      <section className="py-20 bg-[#F3F7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#047857]">
              Customer Reviews
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              Trusted by Homeowners &amp; Plant Directors
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.name}
                className="bg-white rounded-2xl border border-emerald-900/10 p-7 shadow-sm flex flex-col"
              >
                <div className="flex items-center gap-0.5 text-amber-400 mb-4">
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <FaStar key={idx} className="w-4 h-4 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed mb-6 flex-1">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-slate-900">{item.name}</div>
                    <div className="text-xs text-slate-500">{item.role}</div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-[#064E3B] text-[10px] font-bold shrink-0">
                    {item.system}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ ACCORDION */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#047857]">
              Quick Answers
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {SOLAR_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-emerald-900/10 bg-[#F3F7F5]/60 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-900 hover:bg-emerald-50/60 transition"
                  >
                    <span>{faq.q}</span>
                    <FaChevronDown
                      className={`w-4 h-4 text-[#047857] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-emerald-900/5 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. FINAL SITE SURVEY CTA */}
      <section className="py-16 bg-gradient-to-r from-[#064E3B] via-[#047857] to-[#064E3B] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold mb-4">
            <FaAward className="w-3.5 h-3.5" /> Free 3D Shadow Analysis Included
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
            Ready to Switch to Zero-Worry Solar?
          </h2>
          <p className="text-emerald-100 max-w-xl mx-auto text-sm sm:text-base mb-8">
            Schedule a free engineering visit across Ahmedabad, Surat, Rajkot, Vadodara, Mumbai, Pune, Delhi NCR &amp; Bengaluru. No pressure, exact ROI report on Day 1.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/demos/sunvolt-solar/survey"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm transition shadow-lg"
            >
              <FaBolt className="w-4 h-4" /> Book Free Site Survey
            </Link>
            <Link
              to="/demos/sunvolt-solar/calculator"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-sm transition"
            >
              Estimate My Subsidy
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SunVoltHome;
