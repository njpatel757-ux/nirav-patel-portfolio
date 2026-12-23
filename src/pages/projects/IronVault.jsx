import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaExternalLinkAlt, FaGithub, FaDumbbell, FaHeartbeat, FaCalendarCheck } from 'react-icons/fa';
import SEO from '../../components/common/SEO';
import Container from '../../components/common/Container';
import Tilt3DCard from '../../components/common/Tilt3DCard';
import { siteConfig } from '../../config/siteConfig';

const IronVault = () => {
  const highlights = [
    {
      icon: FaDumbbell,
      title: 'Kinetic Trainer Hover Cards',
      desc: '3D tilt coach showcases with electric volt glare and smooth slide-up 1:1 session booking curtains.',
    },
    {
      icon: FaCalendarCheck,
      title: 'Filterable Class Schedule',
      desc: 'Real-time filtering across Strength, HIIT, Boxing, and Mobility classes with instant spot reservation toasts.',
    },
    {
      icon: FaHeartbeat,
      title: 'BMI & Daily Calorie Tool',
      desc: 'Interactive sliders and goal selectors calculating personalized BMI categories and daily calorie targets.',
    },
  ];

  return (
    <div className="bg-[#090C15] text-slate-100 min-h-screen">
      <SEO
        title="IRONVAULT Luxury Fitness Club - Case Study"
        description="Bold luxury gym and performance club web app with kinetic trainer hover cards, filterable class schedule, BMI/calorie calculator, and monthly/annual membership toggle."
        keywords="luxury gym case study, fitness club web app, bmi calculator, react tailwind"
      />

      <section className="relative pt-28 pb-16 overflow-x-clip">
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[380px] rounded-full bg-lime-400/15 blur-[130px]" />
        <Container className="relative z-10">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-lime-300 mb-8 transition">
            <FaArrowLeft /> Back to Projects
          </Link>

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-6">
              <span className="inline-block px-3.5 py-1 rounded-full bg-lime-400/10 border border-lime-400/30 text-lime-300 text-xs font-bold uppercase tracking-widest mb-5">
                Fitness &amp; Performance
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white mb-5">
                Iron<span className="text-lime-400">Vault</span> Club
              </h1>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
                A high-impact boutique fitness club platform featuring kinetic 3D trainer cards, live class schedule filtering, an interactive BMI &amp; calorie calculator, and an animated monthly/annual membership toggle.
              </p>
              <div className="flex flex-wrap gap-3.5">
                <Link
                  to="/demos/ironvault-gym"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-lime-400 text-[#08080A] font-extrabold text-sm uppercase tracking-wider rounded-xl hover:bg-lime-300 transition shadow-lg shadow-lime-400/20"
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

            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="lg:col-span-6">
              <Tilt3DCard maxTilt={11} glareColor="rgba(163, 230, 53, 0.25)" className="rounded-2xl overflow-hidden border border-lime-400/25 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80"
                  alt="IRONVAULT Fitness Club"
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
              <Tilt3DCard key={item.title} maxTilt={9} glareColor="rgba(163, 230, 53, 0.18)" className="bg-[#101627]/90 border border-indigo-200/[0.12] rounded-2xl p-7">
                <div className="w-11 h-11 rounded-xl bg-lime-400/10 border border-lime-400/30 flex items-center justify-center mb-5">
                  <item.icon className="text-lime-300 text-lg" />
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

export default IronVault;
