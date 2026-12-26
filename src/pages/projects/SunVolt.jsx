import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaExternalLinkAlt, FaGithub, FaSolarPanel, FaCalculator, FaClipboardCheck } from 'react-icons/fa';
import SEO from '../../components/common/SEO';
import Container from '../../components/common/Container';
import Tilt3DCard from '../../components/common/Tilt3DCard';
import { siteConfig } from '../../config/siteConfig';

const SunVolt = () => {
  const highlights = [
    {
      icon: FaCalculator,
      title: 'PM Surya Ghar Subsidy & ROI Engine',
      desc: 'Live bill slider with city irradiance multipliers, automatic ₹78,000 residential subsidy cap, 40% commercial Accelerated Depreciation shield, and 25-year savings forecast.',
    },
    {
      icon: FaSolarPanel,
      title: 'Residential & Industrial EPC Catalog',
      desc: 'Segment-switched turnkey solar packages (3 kW to 150 kW) with panel/inverter specs, roof area requirements, generation estimates, and comparison matrix.',
    },
    {
      icon: FaClipboardCheck,
      title: 'Site Survey Lead Pipeline',
      desc: 'Pre-filled booking form carried directly from the ROI calculator or package cards, persisted in localStorage with instant confirmation reference IDs.',
    },
  ];

  return (
    <div className="bg-[#080F0D] text-slate-100 min-h-screen">
      <SEO
        title="SunVolt Energy Solar EPC - Case Study"
        description="Multi-page solar & renewable energy EPC web platform benchmarked against Sunrun and Tata Power Solar, featuring an interactive PM Surya Ghar subsidy & ROI calculator."
        keywords="solar epc case study, renewable energy web app, pm surya ghar calculator, react tailwind"
      />

      <section className="relative pt-28 pb-16 overflow-x-clip">
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[380px] rounded-full bg-emerald-500/15 blur-[140px]" />
        <Container className="relative z-10">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-amber-400 mb-8 transition">
            <FaArrowLeft /> Back to Projects
          </Link>

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-6">
              <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs font-semibold uppercase tracking-widest mb-5">
                Solar &amp; Renewable EPC
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-5">
                Sun<span className="text-amber-400">Volt</span> Energy
              </h1>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
                A conversion-focused, 5-page renewable energy EPC platform engineered for Gujarat and pan-India solar buyers — combining a crisp forest-emerald &amp; amber visual identity with real-world PM Surya Ghar subsidy calculations, turnkey kit comparisons, and a site-survey booking engine.
              </p>
              <div className="flex flex-wrap gap-3.5">
                <Link
                  to="/demos/sunvolt-solar"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-amber-500 text-slate-950 font-extrabold text-sm uppercase tracking-wider rounded-xl hover:bg-amber-400 transition shadow-lg shadow-amber-500/20"
                >
                  <FaExternalLinkAlt className="text-xs" /> Launch Live Demo
                </Link>
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/5 border border-emerald-400/30 text-white font-medium text-sm rounded-xl hover:bg-white/10 transition"
                >
                  <FaGithub /> View Code
                </a>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="lg:col-span-6">
              <Tilt3DCard maxTilt={10} glareColor="rgba(245, 158, 11, 0.25)" className="rounded-2xl overflow-hidden border border-emerald-400/30 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1400&q=80"
                  alt="SunVolt Energy rooftop solar panel array"
                  className="w-full h-80 sm:h-96 object-cover"
                />
              </Tilt3DCard>
            </motion.div>
          </div>
        </Container>
      </section>

      <section className="py-16 border-t border-emerald-500/15">
        <Container>
          <div className="grid md:grid-cols-3 gap-6">
            {highlights.map((item) => (
              <Tilt3DCard key={item.title} maxTilt={8} glareColor="rgba(16, 185, 129, 0.2)" className="bg-[#0D1A16]/90 border border-emerald-400/15 rounded-2xl p-7">
                <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center mb-5">
                  <item.icon className="text-amber-400 text-lg" />
                </div>
                <h2 className="text-lg font-semibold text-white mb-2">{item.title}</h2>
                <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </Tilt3DCard>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
};

export default SunVolt;
