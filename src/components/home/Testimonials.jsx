import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import Container from '../common/Container';
import SpotlightCard from '../common/SpotlightCard';

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const testimonials = [
    { name: 'Sarah Johnson', role: 'CEO, TechStart Inc', country: 'USA', text: 'Nirav delivered our SaaS platform ahead of schedule. His attention to detail and technical expertise is outstanding. Highly recommended!', rating: 5, project: 'SaaS Dashboard' },
    { name: 'James Wilson', role: 'Founder, FoodHub', country: 'UK', text: 'Working with Nirav was a game-changer. He transformed our restaurant website into a modern, booking-enabled platform that increased our online orders by 300%.', rating: 5, project: 'Restaurant Website' },
    { name: 'Priya Sharma', role: 'Director, HealthCare Plus', country: 'India', text: 'Professional, responsive, and skilled. Nirav built our medical clinic website with appointment booking that our patients love. Worth every penny!', rating: 5, project: 'Medical Clinic' },
    { name: 'Michael Chen', role: 'Owner, StyleStore', country: 'Canada', text: 'Our e-commerce store built by Nirav has been running flawlessly for 6 months. The cart system and checkout process are seamless. Great work!', rating: 5, project: 'E-commerce Store' },
  ];

  const next = () => setCurrent((current + 1) % testimonials.length);
  const prev = () => setCurrent((current - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="section-padding bg-[#090C15] relative overflow-x-clip border-t border-indigo-200/[0.08]">
      <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[600px] h-72 rounded-full bg-amber-400/[0.07] blur-[120px]" />

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-300/25 bg-amber-400/[0.08] mb-6">
            <FaStar className="text-amber-300 text-xs" />
            <span className="text-xs font-medium text-amber-100 tracking-wide">Client Success Stories</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.03em] mb-4 text-white">
            Trusted by{' '}
            <span className="bg-gradient-to-r from-indigo-300 via-amber-200 to-amber-400 bg-clip-text text-transparent">
              Clients Worldwide
            </span>
          </h2>
          <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto">
            Real feedback from real clients who achieved real results
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
            >
              <SpotlightCard className="p-8 md:p-12 border-indigo-200/[0.14]">
                <div className="flex items-center justify-between mb-6">
                  <FaQuoteLeft className="text-2xl text-indigo-400/50" />
                  <div className="flex gap-1">
                    {[...Array(testimonials[current].rating)].map((_, i) => (
                      <FaStar key={i} className="text-amber-300 text-sm" />
                    ))}
                  </div>
                </div>

                <p className="text-lg md:text-2xl text-slate-100 font-normal mb-8 leading-relaxed">
                  &ldquo;{testimonials[current].text}&rdquo;
                </p>

                <div className="flex items-center gap-4 pt-6 border-t border-indigo-200/[0.1]">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-amber-300 rounded-full flex items-center justify-center text-[#090C15] text-base font-bold">
                    {testimonials[current].name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">{testimonials[current].name}</h4>
                    <p className="text-xs text-slate-400">{testimonials[current].role}</p>
                    <p className="text-xs text-amber-300/90 mt-0.5">
                      {testimonials[current].country} &bull; {testimonials[current].project}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-10 h-10 bg-indigo-500/10 border border-indigo-300/25 text-slate-200 hover:text-[#090C15] hover:bg-amber-300 hover:border-amber-300 rounded-lg flex items-center justify-center transition-colors"
            >
              <FaChevronLeft className="w-3.5 h-3.5" />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrent(i)}
                  aria-label={`View testimonial ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === current
                      ? 'bg-gradient-to-r from-indigo-400 to-amber-300 w-7'
                      : 'bg-slate-600 w-1.5 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="w-10 h-10 bg-indigo-500/10 border border-indigo-300/25 text-slate-200 hover:text-[#090C15] hover:bg-amber-300 hover:border-amber-300 rounded-lg flex items-center justify-center transition-colors"
            >
              <FaChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Testimonials;
