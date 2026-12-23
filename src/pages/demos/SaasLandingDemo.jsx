import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheck, FaRocket, FaUsers, FaChartBar, FaStar, FaTimes, FaChevronDown, FaPlay, FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import SEO from '../../components/common/SEO';

const SaasLandingDemo = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);
  const [email, setEmail] = useState('');

  const features = [
    { icon: FaRocket, title: 'Fast Setup', desc: 'Get started in minutes, not hours', detail: 'Our intuitive onboarding process gets you up and running in under 5 minutes.' },
    { icon: FaUsers, title: 'Team Collaboration', desc: 'Work together seamlessly', detail: 'Real-time collaboration tools that keep your team in sync.' },
    { icon: FaChartBar, title: 'Analytics', desc: 'Track progress in real-time', detail: 'Comprehensive analytics dashboard with actionable insights.' }
  ];

  const pricing = [
    { name: 'Starter', price: '₹999', period: '/month', features: ['5 Projects', '10 GB Storage', 'Email Support', 'Basic Analytics', '1 Team Member'], popular: false },
    { name: 'Pro', price: '₹2,499', period: '/month', features: ['Unlimited Projects', '100 GB Storage', 'Priority Support', 'Advanced Analytics', 'Team Collaboration', 'Custom Integration', 'API Access'], popular: true },
    { name: 'Enterprise', price: '₹4,999', period: '/month', features: ['Unlimited Everything', 'Dedicated Support', 'Custom Integration', 'SLA Guarantee', 'Advanced Security', 'White Label', 'Dedicated Manager'], popular: false }
  ];

  const testimonials = [
    { name: 'Amit Patel', role: 'CEO, TechStart', image: 'https://randomuser.me/api/portraits/men/22.jpg', text: 'TaskFlow transformed our productivity. Our team efficiency increased by 40% in just 2 months. Highly recommended!', rating: 5 },
    { name: 'Priya Sharma', role: 'Manager, Digital Co', image: 'https://randomuser.me/api/portraits/women/44.jpg', text: 'Best project management tool we\'ve used. The interface is intuitive and the features are exactly what we needed.', rating: 5 },
    { name: 'Rahul Kumar', role: 'Founder, StartupHub', image: 'https://randomuser.me/api/portraits/men/32.jpg', text: 'Worth every penny! The ROI we got from TaskFlow is incredible. Customer support is also top-notch.', rating: 5 }
  ];

  const faqs = [
    { q: 'How does the free trial work?', a: 'You get 14 days of full access to all Pro features. No credit card required. Cancel anytime.' },
    { q: 'Can I change plans later?', a: 'Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately.' },
    { q: 'What payment methods do you accept?', a: 'We accept all major credit cards, debit cards, UPI, and net banking.' },
    { q: 'Is my data secure?', a: 'Absolutely! We use bank-level encryption and comply with all data protection regulations.' },
    { q: 'Do you offer refunds?', a: 'Yes, we offer a 30-day money-back guarantee if you\'re not satisfied.' }
  ];

  const NavBar = () => (
    <header className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg border-b border-cyan-200 dark:border-gray-700 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg">
              <FaRocket className="text-white text-xl" />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-cyan-600 cursor-pointer" onClick={() => setCurrentPage('home')}>TaskFlow</h1>
          </div>
          <nav className="hidden md:flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-full p-1">
            {['home', 'features', 'pricing', 'testimonials', 'faq'].map(page => (
              <button key={page} onClick={() => setCurrentPage(page)} className={`capitalize px-4 py-2 rounded-full transition text-sm font-medium ${currentPage === page ? 'bg-white dark:bg-gray-700 shadow-md' : 'hover:bg-white/50 dark:hover:bg-gray-700/50'}`}>
                {page}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button onClick={() => setCurrentPage('signup')} className="px-4 md:px-6 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-full hover:shadow-lg transition font-bold text-sm">
              Sign Up Free
            </button>
            <Link to="/" className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition">
              <FaArrowLeft className="text-xl" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <SEO
        title="TaskFlow SaaS Landing Page - Live Interactive Demo"
        description="High-converting productivity SaaS landing page demo featuring feature highlights, pricing comparison tiers, testimonials, FAQ accordion, and trial signup."
        keywords="saas landing page demo, pricing table, faq accordion, productivity app"
      />
      <NavBar />

      {currentPage === 'home' && (
        <div>
          <section className="py-20 min-h-screen flex items-center bg-gradient-to-br from-cyan-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
            <div className="max-w-7xl mx-auto px-4">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
                  <span className="inline-block px-4 py-2 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 rounded-full text-sm font-semibold mb-4">
                    ✨ Trusted by 10,000+ Teams Worldwide
                  </span>
                  <h2 className="text-6xl md:text-7xl font-bold mb-6">
                    Boost Your Team's <span className="text-cyan-600">Productivity</span>
                  </h2>
                  <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
                    The all-in-one project management tool that helps teams collaborate, track progress, and deliver results faster.
                  </p>
                  <div className="flex gap-4 mb-6">
                    <button onClick={() => setCurrentPage('signup')} className="px-8 py-4 bg-cyan-600 text-white rounded-lg font-bold hover:bg-cyan-700 text-lg shadow-xl">
                      Start Free Trial
                    </button>
                    <button className="px-8 py-4 border-2 border-cyan-600 text-cyan-600 rounded-lg font-bold hover:bg-cyan-50 text-lg flex items-center gap-2">
                      <FaPlay /> Watch Demo
                    </button>
                  </div>
                  <p className="text-sm text-gray-500 mb-6">✓ No credit card required • ✓ 14-day free trial • ✓ Cancel anytime</p>
                  <div className="flex items-center gap-6">
                    <div className="flex -space-x-2">
                      {['https://randomuser.me/api/portraits/women/44.jpg', 'https://randomuser.me/api/portraits/men/22.jpg', 'https://randomuser.me/api/portraits/women/32.jpg', 'https://randomuser.me/api/portraits/men/46.jpg'].map((img, i) => (
                        <img key={i} src={img} alt="User" className="w-10 h-10 rounded-full border-2 border-white" />
                      ))}
                    </div>
                    <div>
                      <div className="flex gap-1 mb-1">
                        {[...Array(5)].map((_, i) => <FaStar key={i} className="text-yellow-500 text-sm" />)}
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Rated 4.9/5 by 2,500+ users</p>
                    </div>
                  </div>
                </motion.div>
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="relative">
                  <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80" alt="Dashboard" className="rounded-2xl shadow-2xl" />
                  <div className="absolute -bottom-6 -left-6 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-xl">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Active Projects</p>
                    <p className="text-3xl font-bold text-cyan-600">1,247</p>
                  </div>
                  <div className="absolute -top-6 -right-6 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-xl">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Team Members</p>
                    <p className="text-3xl font-bold text-cyan-600">10K+</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          <section className="py-16 bg-gradient-to-r from-cyan-600 to-blue-600 text-white">
            <div className="max-w-7xl mx-auto px-4">
              <div className="grid md:grid-cols-4 gap-8 text-center">
                {[
                  { number: '10K+', label: 'Active Users', icon: FaUsers },
                  { number: '50K+', label: 'Projects Completed', icon: FaRocket },
                  { number: '99.9%', label: 'Uptime', icon: FaChartBar },
                  { number: '4.9/5', label: 'User Rating', icon: FaStar }
                ].map((stat, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                    <stat.icon className="text-4xl mx-auto mb-3" />
                    <h3 className="text-5xl font-bold mb-2">{stat.number}</h3>
                    <p className="text-lg opacity-90">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-20 max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <span className="text-cyan-600 font-semibold text-sm uppercase tracking-wide">Features</span>
              <h2 className="text-4xl font-bold mt-2 mb-4">Everything You Need to Succeed</h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Powerful features designed to streamline your workflow and boost productivity</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: FaRocket, title: 'Fast Setup', desc: 'Get started in minutes, not hours', detail: 'Our intuitive onboarding process gets you up and running in under 5 minutes with guided tutorials.' },
                { icon: FaUsers, title: 'Team Collaboration', desc: 'Work together seamlessly', detail: 'Real-time collaboration tools, comments, mentions, and file sharing keep your team in perfect sync.' },
                { icon: FaChartBar, title: 'Advanced Analytics', desc: 'Track progress in real-time', detail: 'Comprehensive analytics dashboard with actionable insights, custom reports, and data visualization.' },
                { icon: FaRocket, title: 'Task Automation', desc: 'Automate repetitive work', detail: 'Set up workflows and automations to save time and reduce manual work by up to 60%.' },
                { icon: FaUsers, title: 'Unlimited Integrations', desc: 'Connect your favorite tools', detail: 'Integrate with 100+ apps including Slack, Google Drive, Dropbox, and more.' },
                { icon: FaChartBar, title: 'Custom Workflows', desc: 'Adapt to your process', detail: 'Create custom workflows, templates, and processes that match your team\'s unique needs.' }
              ].map((feature, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-2xl transition group">
                  <div className="w-16 h-16 bg-cyan-100 dark:bg-cyan-900/30 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition">
                    <feature.icon className="text-3xl text-cyan-600" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">{feature.desc}</p>
                  <p className="text-sm text-gray-500">{feature.detail}</p>
                </motion.div>
              ))}
            </div>
          </section>

          <section className="py-20 bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
            <div className="max-w-7xl mx-auto px-4">
              <div className="text-center mb-12">
                <span className="text-cyan-600 font-semibold text-sm uppercase tracking-wide">Pricing</span>
                <h2 className="text-4xl font-bold mt-2 mb-4">Choose Your Perfect Plan</h2>
                <p className="text-gray-600 dark:text-gray-400">Flexible pricing for teams of all sizes</p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {pricing.map((plan, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className={`p-8 rounded-2xl ${plan.popular ? 'bg-gradient-to-br from-cyan-600 to-blue-600 text-white shadow-2xl scale-105 border-4 border-cyan-400' : 'bg-white dark:bg-gray-800 shadow-lg'}`}>
                    {plan.popular && (
                      <span className="inline-block px-4 py-1 bg-white/20 rounded-full text-sm font-semibold mb-4">
                        ⭐ Most Popular
                      </span>
                    )}
                    <h3 className="text-3xl font-bold mb-2">{plan.name}</h3>
                    <div className="mb-6">
                      <span className="text-5xl font-bold">{plan.price}</span>
                      <span className={plan.popular ? 'opacity-90' : 'text-gray-600 dark:text-gray-400'}>{plan.period}</span>
                    </div>
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <FaCheck className={plan.popular ? 'text-white' : 'text-green-600'} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <button onClick={() => setSelectedPlan(plan)} className={`w-full py-3 rounded-lg font-bold transition ${plan.popular ? 'bg-white text-cyan-600 hover:bg-gray-100' : 'bg-cyan-600 text-white hover:bg-cyan-700'}`}>
                      Get Started
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-20 max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <span className="text-cyan-600 font-semibold text-sm uppercase tracking-wide">Testimonials</span>
              <h2 className="text-4xl font-bold mt-2 mb-4">Loved by Teams Worldwide</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, i) => (
                <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-2xl transition">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, idx) => <FaStar key={idx} className="text-yellow-500" />)}
                  </div>
                  <p className="text-lg mb-6 italic text-gray-700 dark:text-gray-300">"{testimonial.text}"</p>
                  <div className="flex items-center gap-4">
                    <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full" />
                    <div>
                      <p className="font-bold">{testimonial.name}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          <section className="py-20 bg-white dark:bg-gray-800">
            <div className="max-w-4xl mx-auto px-4 text-center">
              <FaCheck className="text-6xl text-green-600 mx-auto mb-6" />
              <h2 className="text-4xl font-bold mb-4">Enterprise-Grade Security</h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">Bank-level encryption | SOC 2 Certified | GDPR Compliant | ISO 27001</p>
              <div className="flex flex-wrap justify-center gap-6">
                <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 px-6 py-3 rounded-lg">
                  <FaCheck className="text-green-600" /> 256-bit SSL Encryption
                </div>
                <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 px-6 py-3 rounded-lg">
                  <FaCheck className="text-green-600" /> Daily Backups
                </div>
                <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 px-6 py-3 rounded-lg">
                  <FaCheck className="text-green-600" /> 99.9% Uptime SLA
                </div>
              </div>
            </div>
          </section>

          <section className="py-20 bg-gradient-to-r from-cyan-600 to-blue-600 text-white">
            <div className="max-w-4xl mx-auto px-4 text-center">
              <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Workflow?</h2>
              <p className="text-xl mb-8 opacity-90">Join 10,000+ teams already using TaskFlow to boost productivity</p>
              <button onClick={() => setCurrentPage('signup')} className="px-8 py-4 bg-white text-cyan-600 rounded-lg font-bold hover:bg-gray-100 text-lg shadow-xl">
                Start Free Trial - No Credit Card Required
              </button>
              <p className="mt-6 text-sm opacity-75">📧 support@taskflow.com | 📞 +1 (800) 123-4567 | 🕐 24/7 Support Available</p>
            </div>
          </section>
        </div>
      )}

      {currentPage === 'features' && (
        <div className="max-w-7xl mx-auto px-4 py-20">
          <h2 className="text-5xl font-bold text-center mb-12">Powerful Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
                <feature.icon className="text-6xl text-cyan-600 mb-4" />
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{feature.desc}</p>
                <p className="text-sm text-gray-500">{feature.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {currentPage === 'pricing' && (
        <div className="max-w-7xl mx-auto px-4 py-20">
          <h2 className="text-5xl font-bold text-center mb-4">Simple, Transparent Pricing</h2>
          <p className="text-center text-xl text-gray-600 dark:text-gray-400 mb-12">Choose the plan that's right for you</p>
          <div className="grid md:grid-cols-3 gap-8">
            {pricing.map((plan, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className={`p-8 rounded-2xl ${plan.popular ? 'bg-gradient-to-br from-cyan-600 to-blue-600 text-white shadow-2xl scale-105' : 'bg-white dark:bg-gray-800 shadow-lg'}`}>
                {plan.popular && (
                  <span className="inline-block px-4 py-1 bg-white/20 rounded-full text-sm font-semibold mb-4">
                    Most Popular
                  </span>
                )}
                <h3 className="text-3xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-5xl font-bold">{plan.price}</span>
                  <span className={plan.popular ? 'opacity-90' : 'text-gray-600 dark:text-gray-400'}>{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <FaCheck className={plan.popular ? 'text-white' : 'text-green-600'} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button onClick={() => setSelectedPlan(plan)} className={`w-full py-3 rounded-lg font-bold ${plan.popular ? 'bg-white text-cyan-600 hover:bg-gray-100' : 'bg-cyan-600 text-white hover:bg-cyan-700'}`}>
                  Get Started
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {currentPage === 'testimonials' && (
        <div className="max-w-7xl mx-auto px-4 py-20">
          <h2 className="text-5xl font-bold text-center mb-12">What Our Customers Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => <FaStar key={i} className="text-yellow-500" />)}
                </div>
                <p className="text-lg mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full" />
                  <div>
                    <p className="font-bold">{testimonial.name}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {currentPage === 'faq' && (
        <div className="max-w-3xl mx-auto px-4 py-20">
          <h2 className="text-5xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full p-6 text-left flex justify-between items-center hover:bg-gray-50 dark:hover:bg-gray-700">
                  <span className="font-bold text-lg">{faq.q}</span>
                  <FaChevronDown className={`transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                      <p className="px-6 pb-6 text-gray-600 dark:text-gray-400">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {currentPage === 'signup' && (
        <div className="max-w-md mx-auto px-4 py-20">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-3">Start Your Free Trial</h2>
          <p className="text-center text-gray-600 mb-8 text-sm">14 days full access to all Pro features. No credit card required.</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              toast.success('Welcome to TaskFlow! Your 14-day free trial is ready (demo).');
              setEmail('');
              e.currentTarget.reset();
            }}
            className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100"
          >
            <div className="mb-5">
              <label className="block mb-2 text-sm font-semibold text-gray-700">Full Name *</label>
              <input type="text" required className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 outline-none transition" placeholder="John Doe" />
            </div>
            <div className="mb-5">
              <label className="block mb-2 text-sm font-semibold text-gray-700">Email *</label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 outline-none transition" placeholder="john@example.com" />
            </div>
            <div className="mb-5">
              <label className="block mb-2 text-sm font-semibold text-gray-700">Password *</label>
              <input type="password" required minLength={6} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 outline-none transition" placeholder="••••••••" />
            </div>
            <div className="mb-6">
              <label className="block mb-2 text-sm font-semibold text-gray-700">Company Size</label>
              <select className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 outline-none transition">
                <option>1-10 employees</option>
                <option>11-50 employees</option>
                <option>51-200 employees</option>
                <option>200+ employees</option>
              </select>
            </div>
            <button type="submit" className="w-full bg-cyan-600 text-white py-3.5 rounded-xl font-bold text-base hover:bg-cyan-700 shadow-md shadow-cyan-600/20 transition">
              Start Free Trial
            </button>
            <p className="text-center text-sm text-gray-500 mt-4">
              By signing up, you agree to our Terms of Service and Privacy Policy
            </p>
          </form>
        </div>
      )}

      <AnimatePresence>
        {selectedPlan && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedPlan(null)}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} onClick={(e) => e.stopPropagation()} className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-md w-full">
              <button onClick={() => setSelectedPlan(null)} className="float-right"><FaTimes className="text-2xl" /></button>
              <h3 className="text-3xl font-bold mb-4">Get Started with {selectedPlan.name}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                You've selected the {selectedPlan.name} plan at {selectedPlan.price}{selectedPlan.period}
              </p>
              <button onClick={() => { setSelectedPlan(null); setCurrentPage('signup'); }} className="w-full bg-cyan-600 text-white py-3 rounded-lg font-bold hover:bg-cyan-700">
                Continue to Sign Up
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="py-20 bg-gradient-to-r from-cyan-600 to-blue-600 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Workflow?</h2>
          <p className="text-xl mb-8 opacity-90">Join 10,000+ teams already using TaskFlow</p>
          <button onClick={() => setCurrentPage('signup')} className="px-8 py-4 bg-white text-cyan-600 rounded-lg font-bold hover:bg-gray-100 text-lg">
            Start Free Trial
          </button>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">TaskFlow</h3>
              <p className="text-gray-400">The ultimate project management solution</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Features</li>
                <li>Pricing</li>
                <li>Security</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li>About</li>
                <li>Blog</li>
                <li>Careers</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Help Center</li>
                <li>Contact</li>
                <li>Status</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400">© 2024 TaskFlow. All rights reserved.</p>
            <p className="text-sm text-gray-500 mt-2">Built by Nirav Patel</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default SaasLandingDemo;
