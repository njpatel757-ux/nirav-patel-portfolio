import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaExternalLinkAlt, FaGithub, FaDraftingCompass, FaCalculator, FaImages } from 'react-icons/fa';
import SEO from '../../components/common/SEO';
import Container from '../../components/common/Container';
import Tilt3DCard from '../../components/common/Tilt3DCard';
import { siteConfig } from '../../config/siteConfig';

const KalaAtelier = () => {
  const highlights = [
    {
      icon: FaImages,
      title: 'Editorial Archive & Lightbox',
      desc: 'Filterable Residences, Penthouses, Hospitality & Studios portfolio with full-bleed photography and architectural highlight modals.',
    },
    {
      icon: FaCalculator,
      title: 'Turnkey Scope & Budget Estimator',
      desc: 'Interactive typology, carpet area, finish tier (Contemporary / Luxury / Bespoke Atelier), and specialized add-on calculator with timeline forecast.',
    },
    {
      icon: FaDraftingCompass,
      title: 'Consultation & Pre-Fill Flow',
      desc: 'Direct handoff from any portfolio style or estimator scope into a studio consultation form backed by localStorage and reference IDs.',
    },
  ];

  return (
    <div className="bg-[#12100E] text-stone-100 min-h-screen">
      <SEO
        title="Kala Atelier Interiors - Case Study"
        description="Luxury interior design and architectural studio platform with an AD-style editorial home page, filterable portfolio archive, turnkey budget estimator, and private consultation workflow."
        keywords="interior design case study, architecture portfolio react, luxury studio web app"
      />

      <section className="relative pt-28 pb-16 overflow-x-clip">
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[380px] rounded-full bg-[#B4533C]/15 blur-[140px]" />
        <Container className="relative z-10">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-stone-400 hover:text-[#C9735B] mb-8 transition">
            <FaArrowLeft /> Back to Projects
          </Link>

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-6">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#B4533C]/15 border border-[#B4533C]/35 text-[#E39A86] text-xs font-semibold uppercase tracking-widest mb-5">
                Architecture &amp; Interiors
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold tracking-tight text-[#FAF8F5] mb-5">
                Kala <span className="text-[#C9735B]">Atelier</span>
              </h1>
              <p className="text-stone-300 text-base sm:text-lg leading-relaxed mb-8">
                An editorial luxury interior design &amp; architecture website built in warm alabaster, travertine, deep walnut, and terracotta — featuring a filterable archive with lightbox modals, turnkey service tiers, and an interactive carpet-area budget estimator.
              </p>
              <div className="flex flex-wrap gap-3.5">
                <Link
                  to="/demos/kala-atelier"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#B4533C] text-white font-bold text-sm uppercase tracking-wider rounded-xl hover:bg-[#C9735B] transition shadow-lg shadow-[#B4533C]/20"
                >
                  <FaExternalLinkAlt className="text-xs" /> Launch Live Demo
                </Link>
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/5 border border-[#C9735B]/30 text-white font-medium text-sm rounded-xl hover:bg-white/10 transition"
                >
                  <FaGithub /> View Code
                </a>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="lg:col-span-6">
              <Tilt3DCard maxTilt={10} glareColor="rgba(180, 83, 60, 0.25)" className="rounded-2xl overflow-hidden border border-[#C9735B]/30 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1400&q=80"
                  alt="Kala Atelier minimalist warm luxury living space"
                  className="w-full h-80 sm:h-96 object-cover"
                />
              </Tilt3DCard>
            </motion.div>
          </div>
        </Container>
      </section>

      <section className="py-16 border-t border-[#B4533C]/15">
        <Container>
          <div className="grid md:grid-cols-3 gap-6">
            {highlights.map((item) => (
              <Tilt3DCard key={item.title} maxTilt={8} glareColor="rgba(201, 115, 91, 0.18)" className="bg-[#1B1714]/90 border border-[#C9735B]/15 rounded-2xl p-7">
                <div className="w-11 h-11 rounded-xl bg-[#B4533C]/15 border border-[#C9735B]/30 flex items-center justify-center mb-5">
                  <item.icon className="text-[#C9735B] text-lg" />
                </div>
                <h2 className="text-lg font-semibold text-[#FAF8F5] mb-2">{item.title}</h2>
                <p className="text-sm text-stone-400 leading-relaxed">{item.desc}</p>
              </Tilt3DCard>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
};

export default KalaAtelier;
