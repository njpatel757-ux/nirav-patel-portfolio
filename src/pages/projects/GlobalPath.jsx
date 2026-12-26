import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaExternalLinkAlt, FaGithub, FaGlobeAmericas, FaGraduationCap, FaCheckCircle } from 'react-icons/fa';
import SEO from '../../components/common/SEO';
import Container from '../../components/common/Container';
import Tilt3DCard from '../../components/common/Tilt3DCard';
import { siteConfig } from '../../config/siteConfig';

const GlobalPath = () => {
  const highlights = [
    {
      icon: FaGlobeAmericas,
      title: '6-Country Destination Hub',
      desc: 'Filterable study & PR pathways covering Canada, UK, Australia, USA, Germany, and Ireland with tuition, PSW visas, intakes, and top universities.',
    },
    {
      icon: FaCheckCircle,
      title: 'Live Eligibility Match Evaluator',
      desc: 'Interactive IELTS band & academic percentage scoring engine estimating admission match %, scholarship likelihood, and annual cost in INR.',
    },
    {
      icon: FaGraduationCap,
      title: 'Test Prep & Counseling Funnel',
      desc: 'IELTS/PTE/GRE batch comparison feeding directly into a pre-filled free profile assessment form with localStorage persistence and GP-XXXXXX IDs.',
    },
  ];

  return (
    <div className="bg-[#081220] text-slate-100 min-h-screen">
      <SEO
        title="GlobalPath Overseas - Case Study"
        description="Multi-page study abroad and immigration consultancy platform inspired by IDP & Leverage Edu with destination comparison, IELTS/GPA eligibility matcher, coaching batches, and assessment booking."
        keywords="study abroad case study, overseas education web app, eligibility checker react"
      />

      <section className="relative pt-28 pb-16 overflow-x-clip">
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[380px] rounded-full bg-blue-500/15 blur-[140px]" />
        <Container className="relative z-10">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-amber-400 mb-8 transition">
            <FaArrowLeft /> Back to Projects
          </Link>

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-6">
              <span className="inline-block px-3.5 py-1 rounded-full bg-blue-500/15 border border-blue-400/35 text-blue-300 text-xs font-semibold uppercase tracking-widest mb-5">
                EdTech &amp; Immigration
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-5">
                Global<span className="text-amber-400">Path</span> Overseas
              </h1>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
                A trustworthy, 5-page overseas education &amp; visa consultancy platform featuring a 6-country destination comparator, live IELTS/GPA match evaluator, coaching academy batches, and pre-filled counseling pipeline.
              </p>
              <div className="flex flex-wrap gap-3.5">
                <Link
                  to="/demos/globalpath-overseas"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-amber-400 text-[#0F294A] font-extrabold text-sm uppercase tracking-wider rounded-xl hover:bg-amber-300 transition shadow-lg"
                >
                  <FaExternalLinkAlt className="text-xs" /> Launch Live Demo
                </Link>
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/5 border border-blue-400/30 text-white font-medium text-sm rounded-xl hover:bg-white/10 transition"
                >
                  <FaGithub /> View Code
                </a>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="lg:col-span-6">
              <Tilt3DCard maxTilt={10} glareColor="rgba(59, 130, 246, 0.25)" className="rounded-2xl overflow-hidden border border-blue-400/30 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1400&q=80"
                  alt="GlobalPath Overseas university campus"
                  className="w-full h-80 sm:h-96 object-cover"
                />
              </Tilt3DCard>
            </motion.div>
          </div>
        </Container>
      </section>

      <section className="py-16 border-t border-blue-500/15">
        <Container>
          <div className="grid md:grid-cols-3 gap-6">
            {highlights.map((item) => (
              <Tilt3DCard key={item.title} maxTilt={8} glareColor="rgba(59, 130, 246, 0.2)" className="bg-[#0F1E33]/90 border border-blue-400/15 rounded-2xl p-7">
                <div className="w-11 h-11 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center mb-5">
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

export default GlobalPath;
