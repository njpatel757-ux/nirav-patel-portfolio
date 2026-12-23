import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SEO from '../components/common/SEO';
import Container from '../components/common/Container';
import ServiceCard from '../components/services/ServiceCard';
import { FaArrowRight, FaRocket } from 'react-icons/fa';
import { services } from '../data/services';

const Services = () => {
  return (
    <>
      <SEO
        title="Services - Nirav Patel | Web Development Services"
        description="Professional web development services including custom websites, React applications, e-commerce solutions, and SaaS dashboards. Starting at ₹15,000."
      />

      <section className="relative pt-32 pb-20 bg-[#09090B] overflow-x-clip">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_40%_at_50%_-10%,rgba(255,255,255,0.07),transparent_70%)]" />
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] mb-6">
              <FaRocket className="text-zinc-400 text-xs" />
              <span className="text-xs font-medium text-zinc-300 tracking-wide">What I Offer</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-[-0.03em] mb-5 text-white">
              Services I{' '}
              <span className="bg-gradient-to-b from-zinc-200 to-zinc-500 bg-clip-text text-transparent">
                Offer
              </span>
            </h1>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
              Professional web development services tailored to your business needs. Quality work, on-time delivery, and ongoing support.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            className="relative bg-[#111114] rounded-3xl p-10 md:p-14 text-center border border-white/[0.08] overflow-hidden"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(255,255,255,0.06),transparent_70%)]" />
            <div className="relative z-10">
              <h2 className="text-3xl font-semibold tracking-tight mb-10 text-white">
                Why Work With Me?
              </h2>
              <div className="grid md:grid-cols-3 gap-8 mb-10">
                {[
                  { value: '4+', label: 'Years Experience' },
                  { value: '40+', label: 'Projects Delivered' },
                  { value: '98%', label: 'Client Satisfaction' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <h3 className="text-4xl md:text-5xl font-semibold tracking-tight mb-2 text-white">
                      {stat.value}
                    </h3>
                    <p className="text-xs uppercase tracking-[0.12em] text-zinc-400">{stat.label}</p>
                  </div>
                ))}
              </div>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-white text-[#09090B] font-medium text-sm rounded-xl hover:bg-zinc-200 transition-colors"
              >
                Start Your Project
                <FaArrowRight className="text-xs transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.div>
        </Container>
      </section>

      <section className="section-padding bg-[#0C0C0F] border-t border-white/[0.06]">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-3 text-white">
              My Process
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              A streamlined approach to deliver quality results
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { step: '01', title: 'Discovery', desc: 'Understanding your goals and requirements' },
              { step: '02', title: 'Planning', desc: 'Creating detailed project roadmap' },
              { step: '03', title: 'Development', desc: 'Building your solution with best practices' },
              { step: '04', title: 'Launch', desc: 'Deployment and ongoing support' },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ delay: index * 0.08, duration: 0.45 }}
                whileHover={{ y: -4 }}
                className="text-center bg-[#111114] p-7 rounded-2xl border border-white/[0.08] hover:border-white/[0.18] transition-colors"
              >
                <div className="w-12 h-12 bg-white/[0.04] border border-white/[0.12] rounded-xl flex items-center justify-center mx-auto mb-5">
                  <span className="text-sm font-mono font-semibold text-white">{item.step}</span>
                </div>
                <h3 className="text-base font-semibold mb-2 text-white">{item.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
};

export default Services;
