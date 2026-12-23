import { motion } from 'framer-motion';
import { FaEnvelope, FaLinkedin, FaGithub, FaMapMarkerAlt, FaClock, FaPaperPlane } from 'react-icons/fa';
import SEO from '../components/common/SEO';
import Container from '../components/common/Container';
import ContactForm from '../components/contact/ContactForm';
import { siteConfig } from '../config/siteConfig';

const Contact = () => {
  const contactInfo = [
    {
      icon: FaEnvelope,
      title: 'Email',
      value: siteConfig.email,
      link: `mailto:${siteConfig.email}`,
    },
    {
      icon: FaLinkedin,
      title: 'LinkedIn',
      value: siteConfig.social.linkedin.replace('https://', ''),
      link: siteConfig.social.linkedin,
    },
    {
      icon: FaGithub,
      title: 'GitHub',
      value: siteConfig.social.github.replace('https://', ''),
      link: siteConfig.social.github,
    },
    {
      icon: FaMapMarkerAlt,
      title: 'Location',
      value: siteConfig.location,
      link: null,
    },
  ];

  return (
    <>
      <SEO
        title="Contact Me - Nirav Patel | Get In Touch"
        description="Get in touch for freelance web development projects. Available for custom websites, React applications, and SaaS development. Response within 24 hours."
      />

      <section className="relative pt-32 pb-16 bg-[#09090B] overflow-x-clip">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_40%_at_50%_-10%,rgba(255,255,255,0.07),transparent_70%)]" />
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] mb-6">
              <FaPaperPlane className="text-zinc-400 text-xs" />
              <span className="text-xs font-medium text-zinc-300 tracking-wide">Let&apos;s Connect</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-[-0.03em] mb-5 text-white">
              Get In{' '}
              <span className="bg-gradient-to-b from-zinc-200 to-zinc-500 bg-clip-text text-transparent">
                Touch
              </span>
            </h1>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
              Have a project in mind? Let&apos;s discuss how I can help bring your ideas to life.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.07, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="text-center h-full bg-[#111114] p-6 rounded-2xl border border-white/[0.08] hover:border-white/[0.18] transition-colors"
              >
                <div className="w-12 h-12 bg-white/[0.04] border border-white/[0.08] rounded-xl flex items-center justify-center mx-auto mb-4">
                  <info.icon className="w-5 h-5 text-zinc-200" />
                </div>
                <h3 className="font-semibold text-sm mb-2 text-white">{info.title}</h3>
                {info.link ? (
                  <a
                    href={info.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 hover:text-white transition-colors text-xs break-all"
                  >
                    {info.value}
                  </a>
                ) : (
                  <p className="text-zinc-400 text-xs">{info.value}</p>
                )}
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-padding bg-[#0C0C0F] border-t border-white/[0.06]">
        <Container>
          <div className="max-w-3xl mx-auto space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              className="bg-[#111114] p-8 rounded-2xl border border-white/[0.08]"
            >
              <h2 className="text-2xl font-semibold mb-6 text-white">Send Me a Message</h2>
              <ContactForm />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              className="bg-[#111114] rounded-2xl p-8 border border-white/[0.08]"
            >
              <h3 className="text-lg font-semibold mb-3 text-white">Availability</h3>
              <p className="text-zinc-400 text-sm mb-5 leading-relaxed">
                I&apos;m currently available for freelance projects and open to discussing new opportunities.
                Whether you need a complete website, a React application, or help with an existing project,
                I&apos;m here to help.
              </p>
              <div className="flex flex-wrap items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                  <span className="font-medium text-emerald-400">Available for new projects</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-400">
                  <FaClock className="text-zinc-500 text-xs" />
                  <span>
                    Typical response time: <strong className="text-white">Within 24 hours</strong>
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Contact;
