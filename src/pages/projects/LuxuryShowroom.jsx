import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaExternalLinkAlt, FaGithub, FaCube, FaPalette, FaBolt } from 'react-icons/fa';
import SEO from '../../components/common/SEO';
import Container from '../../components/common/Container';
import Tilt3DCard from '../../components/common/Tilt3DCard';
import { siteConfig } from '../../config/siteConfig';

const LuxuryShowroom = () => {
  const highlights = [
    {
      icon: FaCube,
      title: '3D Perspective Tilt & Glare',
      desc: 'GPU-accelerated rotateX/rotateY tilt tracking pointer position with live specular cursor glare — zero legacy jQuery DOM conflicts.',
    },
    {
      icon: FaPalette,
      title: 'Ambient Finish Configurator',
      desc: 'Instant studio lighting & glare color switching across Obsidian, Champagne Gold, Crimson Rosso, and Midnight Sapphire.',
    },
    {
      icon: FaBolt,
      title: '3D Flip Specification Cards',
      desc: 'Interactive backface-hidden 3D card flips revealing powertrain, 0–100 km/h, horsepower, and direct test-drive booking.',
    },
  ];

  return (
    <div className="bg-[#090C15] text-slate-100 min-h-screen">
      <SEO
        title="Aurelia Motors 3D Showroom - Case Study"
        description="Bold luxury exotic car showroom built with React, GPU-accelerated 3D tilt hover cards, specular glare, 3D flip spec reveals, and interactive test-drive booking."
        keywords="3d showroom case study, tilt hover cards, luxury automotive ui, react framer motion"
      />

      <section className="relative pt-28 pb-16 overflow-x-clip">
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[380px] rounded-full bg-amber-400/15 blur-[130px]" />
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
              <span className="inline-block px-3.5 py-1 rounded-full bg-amber-400/10 border border-amber-300/30 text-amber-200 text-xs font-semibold uppercase tracking-widest mb-5">
                3D Interactive Showcase
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-5">
                Aurelia Motors <span className="bg-gradient-to-r from-amber-200 to-amber-400 bg-clip-text text-transparent">Showroom</span>
              </h1>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
                A bold luxury automotive digital showroom engineered to showcase high-impact 3D perspective tilt hover effects, dynamic glare lighting, and 3D flip specification cards — built natively in React + Framer Motion for smooth 60fps performance without legacy jQuery overhead.
              </p>
              <div className="flex flex-wrap gap-3.5">
                <Link
                  to="/demos/luxury-showroom"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-amber-300 to-amber-400 text-[#090C15] font-bold text-sm rounded-xl hover:brightness-105 transition shadow-lg shadow-amber-500/25"
                >
                  <FaExternalLinkAlt className="text-xs" /> Launch 3D Live Demo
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
              <Tilt3DCard maxTilt={12} glareColor="rgba(212, 175, 55, 0.28)" className="rounded-2xl overflow-hidden border border-amber-300/25 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=80"
                  alt="Aurelia Motors Hypercar"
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
                glareColor="rgba(212, 175, 55, 0.18)"
                className="bg-[#101627]/90 border border-indigo-200/[0.12] rounded-2xl p-7"
              >
                <div className="w-11 h-11 rounded-xl bg-amber-400/10 border border-amber-300/30 flex items-center justify-center mb-5">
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

export default LuxuryShowroom;
