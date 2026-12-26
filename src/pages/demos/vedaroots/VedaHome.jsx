import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaStar, FaLeaf, FaCheckCircle, FaShoppingBag } from 'react-icons/fa';
import {
  VEDA_IMAGES,
  VEDA_PRODUCTS,
  CONCERNS,
  CLEAN_PILLARS,
  INGREDIENTS,
  VEDA_REVIEWS,
  FORMAT_INR,
} from './vedaData';

const VedaHome = ({ onAddToCart }) => {
  return (
    <div className="bg-[#FBF8F3]">
      {/* 1. HERO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-22 grid lg:grid-cols-12 gap-10 items-center">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-6">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.24em] text-[#B88A44] mb-5">
            <FaLeaf className="w-3 h-3" /> Modern Ayurvedic Skincare
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.08] text-[#2F4234] mb-6">
            Ancient Botanicals, <span className="italic font-normal text-[#A46450]">Clinically</span> Balanced for Today
          </h1>
          <p className="text-base text-[#5C675E] leading-relaxed mb-8 max-w-lg">
            Small-batch saffron elixirs, copper-distilled rose mists, and gentle bakuchiol serums crafted from traceable Indian farms.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <Link
              to="/demos/vedaroots/shop"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#2F4234] hover:bg-[#3F5745] text-[#FBF8F3] text-xs font-bold uppercase tracking-[0.16em] transition"
            >
              Shop Bestsellers <FaArrowRight className="w-3 h-3" />
            </Link>
            <Link
              to="/demos/vedaroots/dosha-quiz"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#2F4234]/30 hover:border-[#B88A44] text-[#2F4234] text-xs font-bold uppercase tracking-[0.16em] transition"
            >
              Take Dosha Quiz
            </Link>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="lg:col-span-6">
          <div className="rounded-3xl overflow-hidden border border-[#2F4234]/10 shadow-2xl">
            <img src={VEDA_IMAGES.hero} alt="VedaRoots Ayurvedic botanical skincare bottles" className="w-full h-[380px] sm:h-[470px] object-cover" />
          </div>
        </motion.div>
      </section>

      {/* 2. CLEAN PILLARS STRIP */}
      <section className="bg-[#EEF2EA] border-y border-[#2F4234]/10 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-center lg:justify-between gap-4 text-xs font-semibold text-[#2F4234]">
          {CLEAN_PILLARS.map((p) => (
            <span key={p} className="inline-flex items-center gap-2">
              <FaCheckCircle className="text-[#B88A44]" /> {p}
            </span>
          ))}
        </div>
      </section>

      {/* 3. SHOP BY CONCERN */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CONCERNS.map((c) => (
            <Link
              key={c.title}
              to="/demos/vedaroots/shop"
              className="bg-white rounded-2xl border border-[#2F4234]/10 p-6 hover:border-[#B88A44] hover:shadow-md transition"
            >
              <div className="font-serif text-lg font-bold text-[#2F4234]">{c.title}</div>
              <div className="text-xs text-[#667268] mt-1">{c.desc}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. BESTSELLERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#B88A44]">Signature Formulations</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2F4234] mt-1">Community Bestsellers</h2>
          </div>
          <Link to="/demos/vedaroots/shop" className="text-xs font-bold uppercase tracking-widest text-[#2F4234] hover:text-[#B88A44] inline-flex items-center gap-1.5">
            Shop All 8 <FaArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VEDA_PRODUCTS.slice(0, 4).map((p) => (
            <div key={p.id} className="bg-white rounded-2xl overflow-hidden border border-[#2F4234]/10 flex flex-col hover:shadow-lg transition">
              <div className="relative h-60 overflow-hidden bg-[#EEF2EA]">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover hover:scale-105 transition duration-500" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#2F4234] text-[#FBF8F3] text-[10px] font-bold">
                  {p.tag}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="text-[10px] uppercase tracking-wider text-[#B88A44] font-bold mb-1">
                  {p.dosha} Balancing · {p.size}
                </div>
                <h3 className="font-serif text-lg font-bold text-[#2F4234] mb-1">{p.name}</h3>
                <div className="text-[11px] text-[#667268] mb-3 flex-1">{p.keyActives}</div>
                <div className="flex items-center justify-between pt-3 border-t border-[#2F4234]/10">
                  <span className="font-bold text-base text-[#2F4234] tabular-nums">{FORMAT_INR(p.price)}</span>
                  <button
                    onClick={() => onAddToCart(p)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#2F4234] hover:bg-[#B88A44] text-white text-[11px] font-bold transition"
                  >
                    <FaShoppingBag className="w-3 h-3" /> Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. DOSHA QUIZ BANNER */}
      <section className="bg-[#2F4234] text-[#FBF8F3] py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#E0B973]">Personalized Ayurveda</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-2 mb-4">
              Unsure What Your Skin Truly Needs?
            </h2>
            <p className="text-sm text-[#D5DDD6] leading-relaxed mb-7">
              Take our 60-second Dosha &amp; skin profile quiz to discover whether your skin leans Vata, Pitta, or Kapha — and get a tailored two-step morning &amp; evening ritual.
            </p>
            <Link
              to="/demos/vedaroots/dosha-quiz"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#B88A44] hover:bg-[#E0B973] text-[#1E2720] text-xs font-extrabold uppercase tracking-[0.16em] transition"
            >
              Start 60-Sec Quiz <FaArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-white/15">
            <img src={VEDA_IMAGES.spa} alt="Ayurvedic herbal ritual ingredients" className="w-full h-72 object-cover" />
          </div>
        </div>
      </section>

      {/* 6. INGREDIENTS SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#B88A44]">Farm-to-Bottle Sourcing</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2F4234] mt-1">Pure Traceable Actives</h2>
          </div>
          <Link to="/demos/vedaroots/ingredients" className="text-xs font-bold uppercase tracking-widest text-[#2F4234] hover:text-[#B88A44] inline-flex items-center gap-1.5">
            Explore Glossary <FaArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {INGREDIENTS.slice(0, 3).map((ing) => (
            <div key={ing.name} className="bg-white rounded-2xl border border-[#2F4234]/10 p-6">
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A46450]">{ing.origin}</div>
              <h3 className="font-serif text-xl font-bold text-[#2F4234] mt-1">{ing.name}</h3>
              <div className="text-xs italic text-[#667268] mb-2">{ing.sanskrit}</div>
              <p className="text-xs text-[#5C675E] leading-relaxed">{ing.benefit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. REVIEWS */}
      <section className="bg-[#EEF2EA] border-t border-[#2F4234]/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-[#2F4234] text-center mb-12">Loved Across India</h2>
          <div className="grid md:grid-cols-3 gap-7">
            {VEDA_REVIEWS.map((r) => (
              <div key={r.name} className="bg-white rounded-2xl border border-[#2F4234]/10 p-7">
                <div className="flex gap-1 text-[#B88A44] mb-3">
                  {[1, 2, 3, 4, 5].map((i) => <FaStar key={i} className="w-3.5 h-3.5" />)}
                </div>
                <p className="text-sm text-[#39423A] leading-relaxed mb-5">&ldquo;{r.quote}&rdquo;</p>
                <div className="text-xs font-bold text-[#2F4234]">{r.name} · {r.city}</div>
                <div className="text-[11px] text-[#667268]">{r.product}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default VedaHome;
