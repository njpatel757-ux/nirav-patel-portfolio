import { motion } from 'framer-motion';
import { FaBolt, FaShieldAlt, FaHeadset, FaChartLine, FaCode, FaMobile } from 'react-icons/fa';
import Container from '../common/Container';
import SpotlightCard from '../common/SpotlightCard';

const WhyChooseMe = () => {
  const reasons = [
    { icon: FaBolt, title: 'Lightning Fast', desc: 'Optimized code for blazing fast load times' },
    { icon: FaShieldAlt, title: 'Secure & Reliable', desc: 'Industry-standard security practices' },
    { icon: FaHeadset, title: '24/7 Support', desc: 'Always available for your queries' },
    { icon: FaChartLine, title: 'SEO Optimized', desc: 'Built for search engine success' },
    { icon: FaCode, title: 'Clean Code', desc: 'Maintainable and scalable solutions' },
    { icon: FaMobile, title: 'Mobile First', desc: 'Perfect on all devices and screens' },
  ];

  return (
    <section className="section-padding bg-[#0D1220] relative overflow-x-clip border-t border-indigo-200/[0.08]">
      <div className="pointer-events-none absolute top-0 inset-x-0 h-px overflow-hidden">
        <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-indigo-400/55 to-transparent animate-beam" />
      </div>

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.03em] mb-4 text-white">
            Why{' '}
            <span className="bg-gradient-to-r from-indigo-300 via-amber-200 to-amber-400 bg-clip-text text-transparent">
              Choose Me?
            </span>
          </h2>
          <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto">
            More than just code — complete solutions that drive real results
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              whileHover={{ y: -5 }}
            >
              <SpotlightCard className="p-7 h-full">
                <div className="w-11 h-11 bg-gradient-to-br from-indigo-500/20 to-amber-400/15 border border-indigo-300/25 rounded-xl flex items-center justify-center mb-5">
                  <reason.icon className="text-lg text-amber-200" />
                </div>
                <h3 className="text-base font-semibold mb-2 text-white">{reason.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{reason.desc}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default WhyChooseMe;
