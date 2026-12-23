import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaComments, FaLightbulb, FaCode, FaRocket, FaCheckCircle, FaArrowRight } from 'react-icons/fa';
import Container from '../common/Container';
import SpotlightCard from '../common/SpotlightCard';

const ProcessTimeline = () => {
  const steps = [
    { icon: FaComments, title: 'Discovery Call', desc: 'We discuss your vision, goals, and requirements', time: 'Day 1' },
    { icon: FaLightbulb, title: 'Strategy & Planning', desc: 'I create a detailed roadmap and wireframes', time: 'Day 2-3' },
    { icon: FaCode, title: 'Development', desc: 'Building your project with clean, scalable code', time: 'Week 1-3' },
    { icon: FaRocket, title: 'Testing & Launch', desc: 'Rigorous testing and smooth deployment', time: 'Week 4' },
    { icon: FaCheckCircle, title: 'Support', desc: '30 days free support and maintenance', time: 'Ongoing' },
  ];

  return (
    <section className="section-padding bg-[#090C15] relative overflow-x-clip border-t border-indigo-200/[0.08]">
      <div className="pointer-events-none absolute right-0 top-1/3 w-96 h-96 rounded-full bg-indigo-500/12 blur-[120px]" />

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-300/25 bg-indigo-500/10 mb-6">
            <FaRocket className="text-amber-300 text-xs" />
            <span className="text-xs font-medium text-indigo-100 tracking-wide">My Work Process</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.03em] mb-4 text-white">
            My{' '}
            <span className="bg-gradient-to-r from-indigo-300 via-amber-200 to-amber-400 bg-clip-text text-transparent">
              Process
            </span>
          </h2>
          <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto">
            A proven 5-step process that delivers results every time
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-indigo-400/40 via-amber-300/45 to-indigo-400/40" />

          <div className="space-y-6 lg:space-y-12">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ delay: i * 0.07, duration: 0.5 }}
                className={`relative flex flex-col lg:flex-row items-center gap-6 lg:gap-0 ${
                  i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                <div
                  className={`flex-1 w-full ${
                    i % 2 === 0 ? 'lg:pr-14 lg:text-right' : 'lg:pl-14 lg:text-left'
                  }`}
                >
                  <motion.div whileHover={{ y: -4 }}>
                    <SpotlightCard className="p-7">
                      <div
                        className={`flex items-center gap-3 mb-3 ${
                          i % 2 === 0 ? 'lg:justify-end' : 'lg:justify-start'
                        }`}
                      >
                        <span className="text-xs font-mono font-semibold text-indigo-300 tracking-widest">
                          0{i + 1}
                        </span>
                        <span className="px-2.5 py-0.5 bg-amber-400/10 border border-amber-300/25 text-amber-200 text-[11px] font-medium rounded-full">
                          {step.time}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                      <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
                    </SpotlightCard>
                  </motion.div>
                </div>

                <div className="hidden lg:flex relative z-10 w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500/30 to-amber-400/25 border border-amber-300/40 items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                  <step.icon className="text-sm text-amber-200" />
                </div>

                <div className="hidden lg:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>

        <div className="text-center mt-16">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400 text-[#090C15] rounded-xl font-semibold text-sm hover:brightness-105 transition-all shadow-[0_10px_28px_-8px_rgba(212,175,55,0.45)]"
          >
            Start Your Project
            <FaArrowRight className="text-xs transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </Container>
    </section>
  );
};

export default ProcessTimeline;
