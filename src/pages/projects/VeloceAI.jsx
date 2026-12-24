import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaExternalLinkAlt, FaGithub, FaRobot, FaChartLine, FaLayerGroup } from 'react-icons/fa';
import SEO from '../../components/common/SEO';
import Container from '../../components/common/Container';
import Tilt3DCard from '../../components/common/Tilt3DCard';
import { siteConfig } from '../../config/siteConfig';

const VeloceAI = () => {
  const highlights = [
    {
      icon: FaLayerGroup,
      title: 'Interactive Bento Hover Grid',
      desc: 'Asymmetric AI capability bento cards with 3D tilt, cyan-violet specular glare, and live expandable metric drawers.',
    },
    {
      icon: FaRobot,
      title: 'Live Workflow Simulator',
      desc: 'Interactive agent pipeline preview showcasing Lead Qualification, Support Triage, and Invoice Parsing step by step.',
    },
    {
      icon: FaChartLine,
      title: 'Real-Time ROI Calculator',
      desc: 'Dynamic sliders computing annual cost savings, hours reclaimed per year, and estimated automation payback period.',
    },
  ];

  return (
    <div className="bg-[#06070D] text-slate-100 min-h-screen">
      <SEO
        title="VELOCE AI Automation Agency - Case Study"
        description="Next-gen AI SaaS and automation agency platform with an interactive bento hover grid, live workflow simulator, ROI calculator, and discovery call booking."
        keywords="ai saas case study, automation agency web app, roi calculator, bento grid react"
      />

      <section className="relative pt-28 pb-16 overflow-x-clip">
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[380px] rounded-full bg-cyan-500/12 blur-[140px]" />
        <Container className="relative z-10">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-300 mb-8 transition">
            <FaArrowLeft /> Back to Projects
          </Link>

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-6">
              <span className="inline-block px-3.5 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/35 text-cyan-300 text-xs font-semibold uppercase tracking-widest mb-5">
                AI &amp; Automation
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-5">
                Veloce <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-400">AI</span> Studio
              </h1>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
                A high-converting AI SaaS and automation agency storefront featuring a 3D bento capability grid, an interactive multi-agent workflow simulator, a live ROI calculator, and a dynamic monthly/annual pricing switcher.
              </p>
              <div className="flex flex-wrap gap-3.5">
                <Link
                  to="/demos/veloce-ai"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-cyan-400 to-violet-500 text-[#06070D] font-bold text-sm uppercase tracking-wider rounded-xl hover:opacity-90 transition shadow-lg shadow-cyan-500/20"
                >
                  <FaExternalLinkAlt className="text-xs" /> Launch Live Demo
                </Link>
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/5 border border-violet-400/30 text-white font-medium text-sm rounded-xl hover:bg-white/10 transition"
                >
                  <FaGithub /> View Code
                </a>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="lg:col-span-6">
              <Tilt3DCard maxTilt={10} glareColor="rgba(34, 211, 238, 0.25)" className="rounded-2xl overflow-hidden border border-cyan-400/25 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80"
                  alt="VELOCE AI neural automation interface"
                  className="w-full h-80 sm:h-96 object-cover"
                />
              </Tilt3DCard>
            </motion.div>
          </div>
        </Container>
      </section>

      <section className="py-16 border-t border-cyan-400/15">
        <Container>
          <div className="grid md:grid-cols-3 gap-6">
            {highlights.map((item) => (
              <Tilt3DCard key={item.title} maxTilt={8} glareColor="rgba(167, 139, 250, 0.2)" className="bg-[#0D101B]/90 border border-white/10 rounded-2xl p-7">
                <div className="w-11 h-11 rounded-xl bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center mb-5">
                  <item.icon className="text-cyan-300 text-lg" />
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

export default VeloceAI;
