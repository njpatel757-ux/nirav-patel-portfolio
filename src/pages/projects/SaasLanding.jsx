import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowLeft, FaGithub, FaExternalLinkAlt, FaCheck, FaRocket, FaUsers, FaChartBar } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import SEO from '../../components/common/SEO';
import Container from '../../components/common/Container';
import Button from '../../components/common/Button';
import NewsletterForm from '../../components/common/NewsletterForm';
import { DeviceMockup } from '../../components/common/DeviceMockup';
import { BackgroundShapes } from '../../components/common/BackgroundShapes';
import { siteConfig } from '../../config/siteConfig';

const SaasLanding = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const landingScreens = [
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80'
  ];

  const openLightbox = (index) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const nextImage = () => setCurrentImageIndex((prev) => (prev + 1) % landingScreens.length);
  const prevImage = () => setCurrentImageIndex((prev) => (prev - 1 + landingScreens.length) % landingScreens.length);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightboxOpen) return;
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen]);
  const features = [
    { icon: FaRocket, title: 'Fast Setup', desc: 'Get started in minutes, not hours' },
    { icon: FaUsers, title: 'Team Collaboration', desc: 'Work together seamlessly' },
    { icon: FaChartBar, title: 'Analytics', desc: 'Track progress in real-time' }
  ];

  const pricing = [
    { name: 'Starter', price: '₹999', period: '/month', features: ['5 Projects', '10 GB Storage', 'Email Support', 'Basic Analytics'] },
    { name: 'Pro', price: '₹2,499', period: '/month', features: ['Unlimited Projects', '100 GB Storage', 'Priority Support', 'Advanced Analytics', 'Team Collaboration'], popular: true },
    { name: 'Enterprise', price: '₹4,999', period: '/month', features: ['Unlimited Everything', 'Dedicated Support', 'Custom Integration', 'SLA Guarantee', 'Advanced Security'] }
  ];

  return (
    <>
      <SEO 
        title="TaskFlow SaaS Landing - Case Study | Nirav Patel"
        description="High-converting landing page for productivity SaaS with pricing and testimonials. Built with React and Framer Motion."
      />

      {/* UNIQUE LAYOUT 5: Minimal/Clean with Center Focus */}
      <section className="min-h-screen bg-white dark:bg-gray-900 pt-20">
        <Container className="py-8">
          <div className="flex items-center justify-between mb-16">
            <Link to="/projects" className="flex items-center gap-2 text-gray-400 hover:text-cyan-600 transition-all">
              <FaArrowLeft /> Projects
            </Link>
            <div className="flex gap-3">
              <Link to="/demos/saas-landing">
                <button type="button" className="px-5 py-2 text-sm font-semibold text-cyan-600 hover:bg-cyan-50 dark:hover:bg-cyan-900/20 rounded-lg transition-all flex items-center gap-2">
                  <FaExternalLinkAlt /> Demo
                </button>
              </Link>
              <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer">
                <button type="button" className="px-5 py-2 text-sm font-semibold text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all flex items-center gap-2">
                  <FaGithub /> Code
                </button>
              </a>
            </div>
          </div>
          
          <div className="max-w-4xl mx-auto text-center mb-20">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <span className="inline-block px-4 py-1 bg-cyan-50 dark:bg-cyan-900/20 text-cyan-600 dark:text-cyan-400 rounded-full text-sm font-medium mb-6">SaaS Landing Page</span>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold mb-8 leading-tight">
                TaskFlow SaaS<br/>
                <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Landing Page</span>
              </h1>
              <p className="text-lg sm:text-2xl text-gray-600 dark:text-gray-400 mb-12 leading-relaxed max-w-2xl mx-auto">
                High-converting landing page for productivity SaaS with compelling hero, feature highlights, pricing tiers, and social proof.
              </p>
              
              <div className="inline-flex flex-wrap justify-center items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-2xl">
                {['React', 'Tailwind CSS', 'Framer Motion', 'Responsive'].map((tag, i) => (
                  <motion.span key={tag} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 * i }} className="px-4 sm:px-6 py-2.5 sm:py-3 bg-white dark:bg-gray-700 rounded-xl text-sm font-semibold shadow-sm">
                    {tag}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
          
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="max-w-6xl mx-auto">
            <div className="relative cursor-pointer group" onClick={() => openLightbox(0)}>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-3xl blur-3xl opacity-20" />
              <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80" alt="SaaS Landing" className="relative w-full rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700 transition-transform duration-500 group-hover:scale-[1.02]" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl flex items-center justify-center">
                <span className="text-white text-xl font-semibold">View Full Size</span>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightboxOpen(false)} className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
            <button onClick={() => setLightboxOpen(false)} className="absolute top-4 right-4 text-white text-4xl hover:text-cyan-500 transition-colors z-10">×</button>
            <button onClick={(e) => { e.stopPropagation(); prevImage(); }} className="absolute left-4 text-white text-6xl hover:text-cyan-500 transition-colors z-10">‹</button>
            <button onClick={(e) => { e.stopPropagation(); nextImage(); }} className="absolute right-4 text-white text-6xl hover:text-cyan-500 transition-colors z-10">›</button>
            <motion.img key={currentImageIndex} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.3 }} src={landingScreens[currentImageIndex]} alt={`Landing ${currentImageIndex + 1}`} className="max-w-full max-h-[90vh] object-contain rounded-lg" onClick={(e) => e.stopPropagation()} />
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm bg-black/50 px-4 py-2 rounded-full">{currentImageIndex + 1} / {landingScreens.length}</div>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="section-padding">
        <Container>
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-bold mb-4">The Challenge</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                TaskFlow startup needed a conversion-focused landing page to acquire early users. Their existing page had 6% conversion rate and failed to communicate product value clearly.
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                They targeted 15% conversion rate with clear messaging and compelling CTAs.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <h2 className="text-3xl font-bold mb-4">The Solution</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Designed a modern SaaS landing page with compelling hero section, feature highlights with icons, transparent pricing tiers, and customer testimonials carousel.
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                Implemented smooth animations and strategic CTAs throughout the page to maximize conversions.
              </p>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Key Features</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: 'Compelling Hero', desc: 'Clear value proposition with strong CTA' },
                { title: 'Feature Showcase', desc: 'Icons and descriptions highlighting benefits' },
                { title: 'Pricing Table', desc: 'Transparent pricing with comparison' },
                { title: 'Testimonials', desc: 'Social proof from satisfied customers' },
                { title: 'Newsletter Signup', desc: 'Lead capture with email integration' },
                { title: 'FAQ Section', desc: 'Address common questions upfront' }
              ].map((feature, i) => (
                <div key={i} className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
                  <h3 className="font-bold mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{feature.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      <section className="section-padding bg-gradient-to-r from-cyan-600 to-blue-600 text-white">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Boost Your Productivity</h2>
            <p className="text-xl opacity-90">Join 10,000+ teams already using TaskFlow</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="opacity-90">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/demos/saas-landing">
              <Button variant="secondary" size="lg">Start Free Trial</Button>
            </Link>
          </div>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <h2 className="text-3xl font-bold mb-12 text-center">Simple, Transparent Pricing</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricing.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-8 rounded-2xl ${
                  plan.popular 
                    ? 'bg-gradient-to-br from-cyan-600 to-blue-600 text-white shadow-2xl scale-105' 
                    : 'bg-white dark:bg-gray-800 shadow-lg'
                }`}
              >
                {plan.popular && (
                  <span className="inline-block px-4 py-1 bg-white/20 rounded-full text-sm font-semibold mb-4">
                    Most Popular
                  </span>
                )}
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className={plan.popular ? 'opacity-90' : 'text-gray-600 dark:text-gray-400'}>{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <FaCheck className={plan.popular ? 'text-white' : 'text-green-600 dark:text-green-400'} />
                      <span className={plan.popular ? '' : 'text-gray-600 dark:text-gray-400'}>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="block">
                  <Button 
                    variant={plan.popular ? 'secondary' : 'primary'} 
                    className="w-full"
                  >
                    Get Started
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-padding bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Subscribe to our newsletter for product updates and exclusive offers.
            </p>
            <NewsletterForm />
          </div>
        </Container>
      </section>

      <section className="section-padding bg-cyan-600 text-white">
        <Container>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-4xl font-bold mb-2">18%</h3>
              <p>Conversion Rate Achieved</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-2">2,500+</h3>
              <p>Sign-ups in First Month</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-2">4.8/5</h3>
              <p>User Satisfaction Score</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Need a High-Converting Landing Page?</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Let's create a landing page that turns visitors into customers and drives business growth.
            </p>
            <Link to="/contact">
              <Button variant="primary" size="lg">Start Your Project</Button>
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
};

export default SaasLanding;
