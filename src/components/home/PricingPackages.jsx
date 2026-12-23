import { motion } from 'framer-motion';
import { FaCheck, FaRocket, FaStar, FaCrown, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Container from '../common/Container';
import SpotlightCard from '../common/SpotlightCard';

const PricingPackages = () => {
  const packages = [
    {
      name: 'Starter',
      icon: FaRocket,
      price: '₹25,000',
      duration: '2 weeks',
      features: ['Landing Page', 'Responsive Design', 'Contact Form', 'SEO Basics', '1 Revision', '7 Days Support'],
      popular: false,
    },
    {
      name: 'Professional',
      icon: FaStar,
      price: '₹50,000',
      duration: '3-4 weeks',
      features: ['Multi-Page Website', 'Custom Design', 'CMS Integration', 'Advanced SEO', 'Email Integration', '3 Revisions', '30 Days Support'],
      popular: true,
    },
    {
      name: 'Enterprise',
      icon: FaCrown,
      price: '₹1,00,000+',
      duration: '6-8 weeks',
      features: ['Full Web Application', 'Custom Backend', 'Database Design', 'API Integration', 'Admin Dashboard', 'Unlimited Revisions', '90 Days Support'],
      popular: false,
    },
  ];

  return (
    <section className="section-padding bg-[#0D1220] relative overflow-x-clip border-t border-indigo-200/[0.08]">
      <div className="pointer-events-none absolute top-0 inset-x-0 h-px overflow-hidden">
        <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-amber-300/60 to-transparent animate-beam" />
      </div>

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-300/25 bg-amber-400/[0.08] mb-6">
            <FaCrown className="text-amber-300 text-xs" />
            <span className="text-xs font-medium text-amber-100 tracking-wide">Flexible Pricing</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.03em] mb-4 text-white">
            Transparent{' '}
            <span className="bg-gradient-to-r from-indigo-300 via-amber-200 to-amber-400 bg-clip-text text-transparent">
              Pricing
            </span>
          </h2>
          <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto">
            Choose the perfect package for your project. No hidden fees, just honest pricing.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ delay: i * 0.09, duration: 0.5 }}
              whileHover={{ y: -7 }}
              className="relative flex flex-col"
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-8 z-20 px-3 py-1 bg-gradient-to-r from-amber-300 to-amber-400 text-[#090C15] text-[10px] font-bold uppercase tracking-[0.15em] rounded-full shadow-lg shadow-amber-500/30">
                  Most Popular
                </div>
              )}

              <SpotlightCard
                className={`p-8 h-full ${
                  pkg.popular
                    ? 'bg-[#141B31] border-amber-300/40 shadow-2xl shadow-indigo-950/60'
                    : ''
                }`}
              >
                <div className="w-11 h-11 bg-gradient-to-br from-indigo-500/20 to-amber-400/15 border border-indigo-300/25 rounded-xl flex items-center justify-center mb-6">
                  <pkg.icon className="text-lg text-amber-200" />
                </div>

                <h3 className="text-lg font-semibold text-white mb-2">{pkg.name}</h3>
                <div className="mb-8 pb-6 border-b border-indigo-200/[0.1]">
                  <span className="text-4xl font-semibold tracking-tight bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">
                    {pkg.price}
                  </span>
                  <p className="text-xs text-slate-400 mt-1.5">Delivery: {pkg.duration}</p>
                </div>

                <ul className="space-y-3 mb-8 flex-grow">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <FaCheck className="text-amber-300 text-xs mt-1 flex-shrink-0" />
                      <span className="text-slate-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link to="/contact" className="block">
                  <button
                    type="button"
                    className={`group w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                      pkg.popular
                        ? 'bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400 text-[#090C15] hover:brightness-105 shadow-lg shadow-amber-500/25'
                        : 'bg-indigo-500/10 border border-indigo-300/25 text-white hover:bg-indigo-500/20 hover:border-amber-300/40'
                    }`}
                  >
                    Get Started
                    <FaArrowRight className="text-xs transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </Link>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <div className="inline-block px-6 py-4 bg-indigo-500/[0.06] border border-indigo-200/[0.12] rounded-xl">
            <p className="text-sm text-slate-300">
              Need a custom solution?{' '}
              <Link to="/contact" className="text-amber-200 font-semibold hover:underline underline-offset-4">
                Let&apos;s discuss your project
              </Link>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default PricingPackages;
