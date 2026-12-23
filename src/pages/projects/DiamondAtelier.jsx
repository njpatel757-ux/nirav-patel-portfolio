import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaExternalLinkAlt, FaGithub, FaGem, FaSlidersH, FaLayerGroup } from 'react-icons/fa';
import SEO from '../../components/common/SEO';
import Container from '../../components/common/Container';
import Tilt3DCard from '../../components/common/Tilt3DCard';
import { siteConfig } from '../../config/siteConfig';

const DiamondAtelier = () => {
  const highlights = [
    {
      icon: FaGem,
      title: 'Diagonal Shimmer Light-Sweep',
      desc: 'Classic bestjquery-inspired diagonal prismatic light sweep gliding smoothly across every jewelry piece on hover at 60fps.',
    },
    {
      icon: FaLayerGroup,
      title: 'Slide-Up Curtain Overlays',
      desc: 'Crisp z-30 slide-up action bars revealing Quick View and Private Inquiry buttons cleanly without blocking clicks.',
    },
    {
      icon: FaSlidersH,
      title: 'Live 4Cs Diamond Estimator',
      desc: 'Interactive carat slider plus clarity, color, and cut toggles computing real-time bespoke solitaire valuations.',
    },
  ];

  return (
    <div className="bg-[#090C15] text-slate-100 min-h-screen">
      <SEO
        title="Carat & Crown Diamond Atelier - Case Study"
        description="Luxury diamond and fine jewelry showcase built with React, diagonal shimmer hover cards, 3D tilt, slide-up curtain overlays, and an interactive 4Cs price estimator."
        keywords="diamond jewelry case study, shimmer hover effect, 4cs calculator, luxury web app"
      />

      <section className="relative pt-28 pb-16 overflow-x-clip">
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[380px] rounded-full bg-amber-300/15 blur-[130px]" />
        <Container className="relative z-10">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-amber-200 mb-8 transition">
            <FaArrowLeft /> Back to Projects
          </Link>

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-6"
            >
              <span className="inline-block px-3.5 py-1 rounded-full bg-amber-300/10 border border-amber-300/30 text-amber-200 text-xs font-semibold uppercase tracking-widest mb-5">
                Luxury Jewelry Showcase
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-5">
                Carat &amp; Crown <span className="bg-gradient-to-r from-white via-amber-100 to-amber-300 bg-clip-text text-transparent">Atelier</span>
              </h1>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
                A bespoke fine jewelry and diamond showcase combining diagonal shimmer light-sweep hover effects, 3D perspective tilt, slide-up curtain overlays, and a real-time 4Cs valuation estimator — engineered natively in React with zero legacy jQuery bloat.
              </p>
              <div className="flex flex-wrap gap-3.5">
                <Link
                  to="/demos/diamond-atelier"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-amber-200 to-amber-400 text-[#090C15] font-bold text-sm rounded-xl hover:brightness-105 transition shadow-lg shadow-amber-500/25"
                >
                  <FaExternalLinkAlt className="text-xs" /> Launch Live Demo
                </Link>
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-indigo-500/10 border border-indigo-300/25 text-white font-medium text-sm rounded-xl hover:bg-indigo-500/20 transition"
                >
                  <FaGithub /> View Code
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-6"
            >
              <Tilt3DCard maxTilt={11} glareColor="rgba(255, 248, 220, 0.25)" className="rounded-2xl overflow-hidden border border-amber-300/25 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1200&q=80"
                  alt="Carat and Crown Diamond Ring"
                  className="w-full h-80 sm:h-96 object-cover"
                />
              </Tilt3DCard>
            </motion.div>
          </div>
        </Container>
      </section>

      <section className="py-16 border-t border-indigo-200/[0.08]">
        <Container>
          <div className="grid md:grid-cols-3 gap-6">
            {highlights.map((item) => (
              <Tilt3DCard
                key={item.title}
                maxTilt={9}
                glareColor="rgba(255, 248, 220, 0.16)"
                className="bg-[#101627]/90 border border-indigo-200/[0.12] rounded-2xl p-7"
              >
                <div className="w-11 h-11 rounded-xl bg-amber-300/10 border border-amber-300/30 flex items-center justify-center mb-5">
                  <item.icon className="text-amber-200 text-lg" />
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

export default DiamondAtelier;
