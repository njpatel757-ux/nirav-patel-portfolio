import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaExternalLinkAlt, FaGithub, FaBuilding, FaCalculator, FaImages } from 'react-icons/fa';
import SEO from '../../components/common/SEO';
import Container from '../../components/common/Container';
import Tilt3DCard from '../../components/common/Tilt3DCard';
import { siteConfig } from '../../config/siteConfig';

const AuraEstates = () => {
  const highlights = [
    {
      icon: FaImages,
      title: '3D Residence Carousel',
      desc: 'Perspective-layered flagship penthouse slider with spring transitions, residence specs, and instant private viewing triggers.',
    },
    {
      icon: FaBuilding,
      title: 'Architectural Masonry Gallery',
      desc: 'Filterable luxury villa and waterfront portfolio with smooth zoom frames, bronze corner reveals, and click-safe hover actions.',
    },
    {
      icon: FaCalculator,
      title: 'Live Mortgage Estimator',
      desc: 'Interactive sliders for purchase price, down payment, rate, and term with real-time monthly payment and equity breakdown.',
    },
  ];

  return (
    <div className="bg-[#080B12] text-slate-100 min-h-screen">
      <SEO
        title="AURA ESTATES Luxury Real Estate - Case Study"
        description="Ultra-luxury real estate and penthouse showcase featuring an interactive 3D residence carousel, architectural masonry gallery, live mortgage estimator, and private tour booking."
        keywords="luxury real estate case study, penthouse showcase, mortgage calculator, react tailwind"
      />

      <section className="relative pt-28 pb-16 overflow-x-clip">
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[380px] rounded-full bg-[#C9A96E]/12 blur-[140px]" />
        <Container className="relative z-10">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#E4CC9C] mb-8 transition">
            <FaArrowLeft /> Back to Projects
          </Link>

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-6">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#C9A96E]/10 border border-[#C9A96E]/35 text-[#E4CC9C] text-xs font-semibold uppercase tracking-widest mb-5">
                Luxury Real Estate
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold tracking-tight text-[#F8F6F2] mb-5">
                Aura <span className="text-[#C9A96E]">Estates</span>
              </h1>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
                An editorial private-client real estate platform showcasing trophy penthouses and waterfront villas with a 3D perspective slider, filterable architectural masonry gallery, and a real-time mortgage estimator.
              </p>
              <div className="flex flex-wrap gap-3.5">
                <Link
                  to="/demos/aura-estates"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#C9A96E] text-[#080B12] font-bold text-sm uppercase tracking-wider rounded-xl hover:bg-[#E4CC9C] transition shadow-lg shadow-[#C9A96E]/20"
                >
                  <FaExternalLinkAlt className="text-xs" /> Launch Live Demo
                </Link>
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/5 border border-[#C9A96E]/30 text-[#F8F6F2] font-medium text-sm rounded-xl hover:bg-white/10 transition"
                >
                  <FaGithub /> View Code
                </a>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="lg:col-span-6">
              <Tilt3DCard maxTilt={10} glareColor="rgba(201, 169, 110, 0.25)" className="rounded-2xl overflow-hidden border border-[#C9A96E]/30 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80"
                  alt="AURA ESTATES architectural villa exterior at dusk"
                  className="w-full h-80 sm:h-96 object-cover"
                />
              </Tilt3DCard>
            </motion.div>
          </div>
        </Container>
      </section>

      <section className="py-16 border-t border-[#C9A96E]/15">
        <Container>
          <div className="grid md:grid-cols-3 gap-6">
            {highlights.map((item) => (
              <Tilt3DCard key={item.title} maxTilt={8} glareColor="rgba(201, 169, 110, 0.18)" className="bg-[#0F1420]/90 border border-[#C9A96E]/15 rounded-2xl p-7">
                <div className="w-11 h-11 rounded-xl bg-[#C9A96E]/10 border border-[#C9A96E]/30 flex items-center justify-center mb-5">
                  <item.icon className="text-[#E4CC9C] text-lg" />
                </div>
                <h2 className="text-lg font-semibold text-[#F8F6F2] mb-2">{item.title}</h2>
                <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </Tilt3DCard>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
};

export default AuraEstates;
