import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaArrowRight, FaGithub, FaLinkedin, FaReact, FaNodeJs } from 'react-icons/fa';
import { SiTailwindcss, SiMongodb, SiPostgresql, SiTypescript } from 'react-icons/si';
import { Link } from 'react-router-dom';
import Container from '../common/Container';
import SpotlightCard from '../common/SpotlightCard';
import { siteConfig } from '../../config/siteConfig';

const Hero = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const leftY = useTransform(scrollYProgress, [0, 1], [0, 75]);
  const rightY = useTransform(scrollYProgress, [0, 1], [0, -55]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  const techStack = [
    { Icon: FaReact, name: 'React', glow: '#61DAFB' },
    { Icon: FaNodeJs, name: 'Node.js', glow: '#68A063' },
    { Icon: SiTypescript, name: 'TypeScript', glow: '#60A5FA' },
    { Icon: SiTailwindcss, name: 'Tailwind', glow: '#38BDF8' },
    { Icon: SiMongodb, name: 'MongoDB', glow: '#4ADE80' },
    { Icon: SiPostgresql, name: 'PostgreSQL', glow: '#818CF8' },
  ];

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center pt-28 pb-20 bg-[#090C15] overflow-x-clip"
    >
      {/* Moving Midnight Indigo + Champagne Gold Aurora */}
      <motion.div
        animate={{
          x: ['-6%', '6%', '-6%'],
          y: ['0%', '8%', '0%'],
          scale: [1, 1.12, 1],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-32 left-0 w-[620px] h-[480px] rounded-full bg-indigo-600/20 blur-[130px]"
      />
      <motion.div
        animate={{
          x: ['6%', '-6%', '6%'],
          y: ['0%', '-6%', '0%'],
          scale: [1.05, 0.95, 1.05],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-1/4 right-0 w-[520px] h-[420px] rounded-full bg-amber-400/[0.12] blur-[130px]"
      />

      {/* Subtle architectural grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(129,140,248,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(129,140,248,0.045)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_15%,#000_55%,transparent_100%)]" />

      {/* Subtle drifting light particles (tasteful gold & indigo dust) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { left: '12%', top: '24%', dur: 6, delay: 0, gold: true },
          { left: '28%', top: '72%', dur: 8, delay: 1.2, gold: false },
          { left: '52%', top: '18%', dur: 7, delay: 0.6, gold: true },
          { left: '74%', top: '65%', dur: 9, delay: 2, gold: false },
          { left: '86%', top: '28%', dur: 6.5, delay: 0.8, gold: true },
          { left: '40%', top: '82%', dur: 7.5, delay: 1.5, gold: false },
        ].map((dot, i) => (
          <motion.span
            key={i}
            style={{ left: dot.left, top: dot.top }}
            animate={{ y: [0, -36, 0], opacity: [0.15, 0.75, 0.15], scale: [1, 1.4, 1] }}
            transition={{ duration: dot.dur, repeat: Infinity, ease: 'easeInOut', delay: dot.delay }}
            className={`absolute w-1.5 h-1.5 rounded-full ${
              dot.gold ? 'bg-amber-300 shadow-[0_0_8px_#FCD34D]' : 'bg-indigo-400 shadow-[0_0_8px_#818CF8]'
            }`}
          />
        ))}
      </div>

      <Container className="relative z-10">
        <motion.div
          style={{ opacity: heroOpacity }}
          className="grid lg:grid-cols-12 gap-14 lg:gap-12 items-center"
        >
          {/* Left Content */}
          <motion.div
            style={{ y: leftY }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            {/* Shimmer status pill */}
            <div className="relative inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-amber-300/30 bg-indigo-500/[0.08] mb-8 overflow-hidden backdrop-blur-sm">
              <motion.div
                animate={{ x: ['-120%', '220%'] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.2 }}
                className="pointer-events-none absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-amber-200/25 to-transparent -skew-x-12"
              />
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="relative text-xs text-amber-100 font-medium tracking-wide">
                Available for freelance
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-semibold mb-6 leading-[1.03] tracking-[-0.035em] text-white">
              Full Stack
              <br />
              Developer
              <br />
              <span className="bg-gradient-to-r from-indigo-300 via-amber-200 to-amber-400 bg-clip-text text-transparent animate-gradient-slow">
                Digital Products
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300/90 mb-10 leading-relaxed max-w-xl">
              I craft modern web applications with React and Node.js. Specializing in responsive design,
              seamless user experiences, and scalable solutions.
            </p>

            <div className="flex flex-wrap gap-3.5 mb-10">
              <Link
                to="/projects"
                className="group relative inline-flex items-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400 text-[#090C15] rounded-xl font-semibold text-sm hover:brightness-105 transition-all shadow-[0_10px_30px_-8px_rgba(212,175,55,0.5)] overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2.5">
                  View My Work
                  <FaArrowRight className="text-xs transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center px-7 py-3.5 bg-indigo-500/10 border border-indigo-300/25 text-white rounded-xl font-medium text-sm hover:bg-indigo-500/20 hover:border-amber-300/40 transition-all"
              >
                Get In Touch
              </Link>
            </div>

            <div className="flex items-center gap-3">
              {[
                { Icon: FaGithub, href: siteConfig.social.github, label: 'GitHub' },
                { Icon: FaLinkedin, href: siteConfig.social.linkedin, label: 'LinkedIn' },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  whileHover={{ y: -3, scale: 1.06 }}
                  whileTap={{ scale: 0.96 }}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 bg-indigo-500/[0.08] border border-indigo-200/20 rounded-lg flex items-center justify-center text-slate-300 hover:text-amber-200 hover:border-amber-300/40 hover:bg-amber-400/10 transition-colors"
                >
                  <social.Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Interactive Dual-Glow Core Stack Card */}
          <motion.div
            style={{ y: rightY }}
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="p-6 sm:p-8 shadow-2xl shadow-black/50 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-indigo-200/[0.1]">
                <span className="text-xs font-semibold uppercase tracking-[0.15em] text-amber-200/90">
                  Core Stack
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-indigo-200/80 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                  Production Grade
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {techStack.map((tech, idx) => (
                  <motion.div
                    key={tech.name}
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      duration: 4 + (idx % 3) * 0.9,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: idx * 0.25,
                    }}
                    whileHover={{ y: -10, scale: 1.06 }}
                    className="group bg-[#090C15]/70 border border-indigo-200/[0.1] rounded-xl p-5 flex flex-col items-center justify-center gap-3 hover:border-amber-300/40 hover:bg-indigo-500/[0.12] transition-colors duration-200 cursor-default shadow-inner shadow-black/30"
                  >
                    <tech.Icon
                      className="text-2xl transition-transform duration-300 group-hover:scale-110"
                      style={{ color: tech.glow }}
                    />
                    <span className="text-xs font-medium text-slate-300 group-hover:text-white transition-colors">
                      {tech.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        </motion.div>

        {/* Stats Strip with Indigo → Gold Typography */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="mt-20 md:mt-28 pt-12 border-t border-indigo-200/[0.12]"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { number: '40+', label: 'Projects' },
              { number: '35+', label: 'Clients' },
              { number: '4+', label: 'Years' },
              { number: '98%', label: 'Satisfaction' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 + i * 0.08 }}
                whileHover={{ y: -3 }}
                className="text-center md:text-left"
              >
                <h3 className="text-4xl md:text-5xl font-semibold tracking-tight bg-gradient-to-r from-white via-indigo-200 to-amber-200 bg-clip-text text-transparent mb-1.5">
                  {stat.number}
                </h3>
                <p className="text-xs font-medium text-slate-400 tracking-[0.15em] uppercase">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default Hero;
