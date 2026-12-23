import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FaBrain,
  FaRobot,
  FaChartLine,
  FaComments,
  FaImage,
  FaShieldAlt,
  FaLanguage,
  FaSearch,
  FaMagic,
  FaArrowRight,
} from 'react-icons/fa';
import Container from '../common/Container';
import SpotlightCard from '../common/SpotlightCard';

const AIIntegration = () => {
  const aiPurposes = [
    {
      icon: FaBrain,
      title: 'Intelligent Automation',
      description: 'Automate complex workflows with AI-driven decision making and smart process optimization',
      features: ['Smart Workflows', 'Auto-Decisions', 'Process Mining'],
    },
    {
      icon: FaComments,
      title: 'Conversational AI',
      description: 'Deploy intelligent chatbots and virtual assistants for 24/7 customer engagement',
      features: ['AI Chatbots', 'Voice Assistants', 'NLP Processing'],
    },
    {
      icon: FaChartLine,
      title: 'Predictive Analytics',
      description: 'Leverage machine learning to forecast trends and make data-driven business decisions',
      features: ['Trend Forecasting', 'Risk Analysis', 'Smart Insights'],
    },
    {
      icon: FaImage,
      title: 'Computer Vision',
      description: 'Implement image recognition, object detection, and visual content analysis',
      features: ['Image Recognition', 'Object Detection', 'Visual Search'],
    },
    {
      icon: FaLanguage,
      title: 'Natural Language Processing',
      description: 'Extract insights from text, sentiment analysis, and intelligent content generation',
      features: ['Sentiment Analysis', 'Text Mining', 'Auto-Generation'],
    },
    {
      icon: FaShieldAlt,
      title: 'AI Security',
      description: 'Protect your applications with AI-powered threat detection and fraud prevention',
      features: ['Threat Detection', 'Fraud Prevention', 'Anomaly Detection'],
    },
    {
      icon: FaSearch,
      title: 'Smart Search',
      description: 'Enhance user experience with AI-powered semantic search and recommendations',
      features: ['Semantic Search', 'Smart Filters', 'Personalization'],
    },
    {
      icon: FaMagic,
      title: 'Content Intelligence',
      description: 'Generate, optimize, and personalize content automatically with AI algorithms',
      features: ['Auto-Content', 'SEO Optimization', 'A/B Testing'],
    },
  ];

  return (
    <section className="section-padding bg-[#090C15] relative overflow-x-clip border-t border-indigo-200/[0.08]">
      <div className="pointer-events-none absolute -left-24 bottom-0 w-96 h-96 rounded-full bg-indigo-600/15 blur-[130px]" />
      <div className="pointer-events-none absolute right-0 top-10 w-80 h-80 rounded-full bg-amber-400/[0.08] blur-[120px]" />

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-300/25 bg-amber-400/[0.08] mb-6">
            <FaRobot className="text-amber-300 text-xs" />
            <span className="text-xs font-medium text-amber-100 tracking-wide">AI-Powered Solutions</span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-semibold mb-5 tracking-[-0.03em] leading-[1.08] text-white">
            Maximize Your Web App with
            <br />
            <span className="bg-gradient-to-r from-indigo-300 via-amber-200 to-amber-400 bg-clip-text text-transparent">
              AI Integration
            </span>
          </h2>

          <p className="text-base md:text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Transform your applications into intelligent systems that learn, adapt, and deliver exceptional user experiences through cutting-edge artificial intelligence
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {aiPurposes.map((purpose, index) => (
            <motion.div
              key={purpose.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ delay: index * 0.05, duration: 0.45 }}
              whileHover={{ y: -6 }}
              className="h-full"
            >
              <SpotlightCard className="p-6 h-full">
                <div className="inline-flex w-10 h-10 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500/25 to-amber-400/15 border border-indigo-300/25 mb-5">
                  <purpose.icon className="text-base text-amber-200" />
                </div>

                <h3 className="text-base font-semibold text-white mb-2">{purpose.title}</h3>

                <p className="text-slate-400 text-sm mb-5 leading-relaxed flex-grow">
                  {purpose.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {purpose.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-2.5 py-1 bg-indigo-500/[0.08] border border-indigo-200/[0.12] rounded-md text-[11px] text-indigo-100/85"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        <SpotlightCard className="p-8 md:p-12 text-center max-w-4xl mx-auto border-amber-300/20">
          <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-white mb-3">
            Ready to Build Intelligent Applications?
          </h3>
          <p className="text-slate-400 text-base mb-8 max-w-xl mx-auto">
            Let&apos;s integrate AI into your web applications and unlock unprecedented capabilities
          </p>
          <div className="flex justify-center">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400 text-[#090C15] font-semibold text-sm rounded-xl hover:brightness-105 transition-all shadow-[0_10px_28px_-8px_rgba(212,175,55,0.45)]"
            >
              Start Your AI Journey
              <FaArrowRight className="text-xs transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </SpotlightCard>
      </Container>
    </section>
  );
};

export default AIIntegration;
