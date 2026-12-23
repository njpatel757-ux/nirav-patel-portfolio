import { motion } from 'framer-motion';
import { FaCode, FaMobile, FaRocket, FaPalette } from 'react-icons/fa';
import Container from '../common/Container';
import SpotlightCard from '../common/SpotlightCard';

const WebApp3DShowcase = () => {
  const features = [
    { icon: FaCode, title: 'Neural Architecture', description: 'Enterprise-grade scalable systems' },
    { icon: FaMobile, title: 'Adaptive Design', description: 'Seamless cross-platform experience' },
    { icon: FaRocket, title: 'Optimized Performance', description: 'Sub-50ms response times' },
    { icon: FaPalette, title: 'Refined Interfaces', description: 'Minimalist precision design' },
  ];

  return (
    <section className="section-padding bg-[#0D1220] relative overflow-x-clip border-t border-indigo-200/[0.08]">
      <div className="pointer-events-none absolute top-0 inset-x-0 h-px overflow-hidden">
        <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent animate-beam" />
      </div>
      <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-1/4 w-[650px] h-72 rounded-full bg-indigo-500/10 blur-[120px]" />

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-semibold mb-4 text-white tracking-[-0.03em]">
            Web Apps{' '}
            <span className="bg-gradient-to-r from-indigo-300 via-amber-200 to-amber-400 bg-clip-text text-transparent">
              Reimagined
            </span>
          </h2>
          <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto">
            Engineering digital experiences with precision and elegance
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-4xl mx-auto mb-12">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ delay: index * 0.07, duration: 0.5 }}
              whileHover={{ y: -5 }}
            >
              <SpotlightCard className="p-8 h-full">
                <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-indigo-500/20 to-amber-400/15 border border-indigo-300/20 mb-5">
                  <feature.icon className="text-xl text-amber-200" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {[
            { value: '40+', label: 'Projects Delivered' },
            { value: '98%', label: 'Client Satisfaction' },
            { value: '<100ms', label: 'API Target' },
            { value: '24/7', label: 'Support' },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              whileHover={{ y: -3 }}
              className="bg-indigo-500/[0.05] border border-indigo-200/[0.1] rounded-xl p-6 text-center hover:border-amber-300/30 transition-colors"
            >
              <div className="text-3xl font-semibold tracking-tight bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent mb-1.5">
                {stat.value}
              </div>
              <div className="text-slate-400 text-[11px] font-medium uppercase tracking-[0.12em]">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default WebApp3DShowcase;
