import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import Container from '../common/Container';

const CTA = () => {
  return (
    <section className="section-padding bg-[#090C15] border-t border-indigo-200/[0.08]">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55 }}
          className="relative bg-gradient-to-br from-[#12192E] via-[#101627] to-[#1A1A28] rounded-3xl p-10 sm:p-14 md:p-20 text-center border border-amber-300/25 overflow-hidden shadow-2xl shadow-indigo-950/50"
        >
          {/* Ambient Indigo & Gold Corner Glows */}
          <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-indigo-500/25 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-amber-400/20 blur-[100px]" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] mb-4 text-white">
              Ready to Start Your{' '}
              <span className="bg-gradient-to-r from-indigo-300 via-amber-200 to-amber-400 bg-clip-text text-transparent">
                Project?
              </span>
            </h2>

            <p className="text-base md:text-lg mb-10 text-slate-300/90 leading-relaxed">
              Let&apos;s work together to bring your ideas to life. I&apos;m available for freelance projects and ready to help your business grow online.
            </p>

            <div className="flex flex-wrap gap-3.5 justify-center">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400 text-[#090C15] font-semibold text-sm rounded-xl hover:brightness-105 transition-all shadow-[0_10px_28px_-8px_rgba(212,175,55,0.5)]"
              >
                Get Started
                <FaArrowRight className="text-xs transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center px-7 py-3.5 bg-indigo-500/15 border border-indigo-300/30 text-white font-medium text-sm rounded-xl hover:bg-indigo-500/25 hover:border-amber-300/40 transition-all"
              >
                View Services
              </Link>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default CTA;
