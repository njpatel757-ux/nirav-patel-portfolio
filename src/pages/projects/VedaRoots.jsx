import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaExternalLinkAlt, FaGithub, FaLeaf, FaShoppingBag, FaMagic } from 'react-icons/fa';
import SEO from '../../components/common/SEO';
import Container from '../../components/common/Container';
import Tilt3DCard from '../../components/common/Tilt3DCard';
import { siteConfig } from '../../config/siteConfig';

const VedaRoots = () => {
  const highlights = [
    {
      icon: FaMagic,
      title: 'Interactive Dosha Skin Quiz',
      desc: '4-step Ayurvedic diagnosis classifying Vata, Pitta, or Kapha skin with tailored morning/evening formulations and 1-click ritual add-to-bag.',
    },
    {
      icon: FaShoppingBag,
      title: 'D2C Cart Drawer & VEDA15 Coupon',
      desc: 'Slide-out localStorage-backed shopping bag with live quantity controls, instant 15% discount code validation, and order confirmation.',
    },
    {
      icon: FaLeaf,
      title: 'Traceable Botanical Glossary',
      desc: 'Clean apothecary storytelling linking Kashmiri saffron, Kannauj rose, and wild bhringraj directly to regional Indian sourcing origins.',
    },
  ];

  return (
    <div className="bg-[#101812] text-stone-100 min-h-screen">
      <SEO
        title="VedaRoots Botanicals - Case Study"
        description="D2C Ayurveda & wellness skincare storefront inspired by Forest Essentials & Kama Ayurveda with Dosha quiz, live shopping bag, coupon system, and ingredient glossary."
        keywords="ayurveda d2c case study, skincare ecommerce react, dosha quiz"
      />

      <section className="relative pt-28 pb-16 overflow-x-clip">
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[380px] rounded-full bg-[#B88A44]/15 blur-[140px]" />
        <Container className="relative z-10">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-stone-400 hover:text-[#E0B973] mb-8 transition">
            <FaArrowLeft /> Back to Projects
          </Link>

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-6">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#B88A44]/15 border border-[#E0B973]/35 text-[#E0B973] text-xs font-semibold uppercase tracking-widest mb-5">
                D2C Wellness &amp; Skincare
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold tracking-tight text-[#FBF8F3] mb-5">
                Veda<span className="text-[#E0B973]">Roots</span> Botanicals
              </h1>
              <p className="text-stone-300 text-base sm:text-lg leading-relaxed mb-8">
                A serene D2C Ayurvedic skincare storefront crafted in ivory cream, botanical sage, sandalwood gold, and clay rose — uniting classical sourcing storytelling with a Dosha quiz and live shopping bag.
              </p>
              <div className="flex flex-wrap gap-3.5">
                <Link
                  to="/demos/vedaroots"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#B88A44] text-[#101812] font-extrabold text-sm uppercase tracking-wider rounded-xl hover:bg-[#E0B973] transition shadow-lg"
                >
                  <FaExternalLinkAlt className="text-xs" /> Launch Live Demo
                </Link>
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/5 border border-[#E0B973]/30 text-white font-medium text-sm rounded-xl hover:bg-white/10 transition"
                >
                  <FaGithub /> View Code
                </a>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="lg:col-span-6">
              <Tilt3DCard maxTilt={10} glareColor="rgba(184, 138, 68, 0.25)" className="rounded-2xl overflow-hidden border border-[#E0B973]/30 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=1400&q=80"
                  alt="VedaRoots Botanicals Ayurvedic skincare"
                  className="w-full h-80 sm:h-96 object-cover"
                />
              </Tilt3DCard>
            </motion.div>
          </div>
        </Container>
      </section>

      <section className="py-16 border-t border-[#B88A44]/15">
        <Container>
          <div className="grid md:grid-cols-3 gap-6">
            {highlights.map((item) => (
              <Tilt3DCard key={item.title} maxTilt={8} glareColor="rgba(184, 138, 68, 0.18)" className="bg-[#18241B]/90 border border-[#E0B973]/15 rounded-2xl p-7">
                <div className="w-11 h-11 rounded-xl bg-[#B88A44]/15 border border-[#E0B973]/30 flex items-center justify-center mb-5">
                  <item.icon className="text-[#E0B973] text-lg" />
                </div>
                <h2 className="text-lg font-semibold text-[#FBF8F3] mb-2">{item.title}</h2>
                <p className="text-sm text-stone-400 leading-relaxed">{item.desc}</p>
              </Tilt3DCard>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
};

export default VedaRoots;
