import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  FaArrowLeft,
  FaChevronLeft,
  FaChevronRight,
  FaMapMarkerAlt,
  FaBed,
  FaBath,
  FaRulerCombined,
  FaTimes,
  FaCalendarAlt,
  FaCheckCircle,
  FaCalculator,
} from 'react-icons/fa';
import SEO from '../../components/common/SEO';
import Tilt3DCard from '../../components/common/Tilt3DCard';

const FEATURED_SLIDES = [
  {
    id: 'skyline-crown',
    title: 'The Skyline Crown Penthouse',
    location: 'Billionaires’ Row, Manhattan',
    price: 28500000,
    beds: 5,
    baths: 6.5,
    sqft: 7420,
    tag: 'Flagship Penthouse',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&q=80',
    summary: 'Full-floor 360° glass sanctuary featuring a private elevator foyer, wrap-around limestone terrace, and cantilevered wine gallery.',
  },
  {
    id: 'solis-waterfront',
    title: 'Villa Solis Waterfront',
    location: 'Palm Jumeirah, Dubai',
    price: 19200000,
    beds: 6,
    baths: 8,
    sqft: 11200,
    tag: 'Private Beachfront',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1400&q=80',
    summary: 'Direct sunset frontage with a 32-meter infinity pool, private yacht berth, travertine spa pavilion, and automated glass walls.',
  },
  {
    id: 'nordic-ridge',
    title: 'Chalet Lumière Ridge',
    location: 'Gstaad, Swiss Alps',
    price: 15800000,
    beds: 5,
    baths: 6,
    sqft: 6850,
    tag: 'Alpine Sanctuary',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=80',
    summary: 'Ski-in/ski-out architectural timber-and-stone residence overlooking snow-capped peaks with indoor thermal pool and cinema.',
  },
];

const PROPERTIES = [
  {
    id: 1,
    title: 'Aurelia Sky Duplex',
    category: 'Penthouse',
    location: 'Mayfair, London',
    price: 14500000,
    beds: 4,
    baths: 5,
    sqft: 4950,
    span: 'md:row-span-2',
    height: 'h-80 md:h-[520px]',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900&q=80',
    summary: 'Double-height living salon with book-matched Calacatta marble, bespoke bronze staircase, and private concierge access.',
  },
  {
    id: 2,
    title: 'Mirage Cliff Residence',
    category: 'Waterfront',
    location: 'Malibu, California',
    price: 22000000,
    beds: 5,
    baths: 6,
    sqft: 6300,
    span: '',
    height: 'h-64',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900&q=80',
    summary: 'Cantilevered oceanfront glass villa suspended above the Pacific with teak decks and private cove staircase.',
  },
  {
    id: 3,
    title: 'Ochre Horizon Pavilion',
    category: 'Desert Estate',
    location: 'Scottsdale, Arizona',
    price: 8900000,
    beds: 4,
    baths: 5,
    sqft: 5800,
    span: '',
    height: 'h-64',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=80',
    summary: 'Rammed-earth minimalist compound framed by saguaro ridges, sunken fire court, and zero-edge lap pool.',
  },
  {
    id: 4,
    title: 'Edelweiss Glass Manor',
    category: 'Alpine Villa',
    location: 'St. Moritz, Switzerland',
    price: 17400000,
    beds: 6,
    baths: 7,
    sqft: 8100,
    span: 'md:col-span-2',
    height: 'h-72',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1100&q=80',
    summary: 'Panoramic alpine estate pairing smoked oak joinery, heated stone terraces, and a private wellness wing.',
  },
  {
    id: 5,
    title: 'Marina Crest Triplex',
    category: 'Penthouse',
    location: 'Monte Carlo, Monaco',
    price: 31000000,
    beds: 4,
    baths: 5.5,
    sqft: 5400,
    span: '',
    height: 'h-72',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900&q=80',
    summary: 'Harbor-facing triplex overlooking Port Hercule with rooftop plunge pool and private underground collector garage.',
  },
];

const CATEGORIES = ['All', 'Penthouse', 'Waterfront', 'Alpine Villa', 'Desert Estate'];

const formatUSD = (value) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);

const AuraEstatesDemo = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [quickView, setQuickView] = useState(null);
  const [tourProperty, setTourProperty] = useState(null);
  const [tourForm, setTourForm] = useState({ name: '', email: '', date: '', notes: '' });

  // Mortgage Estimator state
  const [price, setPrice] = useState(14500000);
  const [downPct, setDownPct] = useState(30);
  const [rate, setRate] = useState(6.15);
  const [years, setYears] = useState(30);

  const filteredProperties = useMemo(() => {
    if (selectedCategory === 'All') return PROPERTIES;
    return PROPERTIES.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const mortgage = useMemo(() => {
    const downPayment = price * (downPct / 100);
    const principal = price - downPayment;
    const monthlyRate = rate / 100 / 12;
    const n = years * 12;
    const monthlyPI =
      monthlyRate === 0
        ? principal / n
        : (principal * (monthlyRate * Math.pow(1 + monthlyRate, n))) / (Math.pow(1 + monthlyRate, n) - 1);
    const propertyTax = (price * 0.011) / 12;
    const insurance = (price * 0.003) / 12;
    const totalMonthly = monthlyPI + propertyTax + insurance;
    return { downPayment, principal, monthlyPI, propertyTax, insurance, totalMonthly };
  }, [price, downPct, rate, years]);

  const currentSlide = FEATURED_SLIDES[activeSlide];

  const handlePrev = () => setActiveSlide((prev) => (prev - 1 + FEATURED_SLIDES.length) % FEATURED_SLIDES.length);
  const handleNext = () => setActiveSlide((prev) => (prev + 1) % FEATURED_SLIDES.length);

  const handleTourSubmit = (e) => {
    e.preventDefault();
    toast.success(`Private viewing requested for ${tourProperty?.title}. Our advisor will reach out within 2 hours.`);
    setTourForm({ name: '', email: '', date: '', notes: '' });
    setTourProperty(null);
  };

  return (
    <div className="min-h-screen bg-[#080B12] text-[#F8F6F2] selection:bg-[#C9A96E] selection:text-[#080B12]">
      <SEO
        title="AURA ESTATES | Ultra-Luxury Real Estate & Penthouses"
        description="Explore flagship penthouses, waterfront estates, and alpine villas with a 3D residence carousel, masonry gallery, and interactive mortgage estimator."
        keywords="luxury real estate demo, penthouse carousel, architectural villas, mortgage calculator"
      />

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#080B12]/90 backdrop-blur-md border-b border-[#C9A96E]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/projects/aura-estates" className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-[#E4CC9C] transition">
              <FaArrowLeft /> Case Study
            </Link>
            <span className="h-4 w-px bg-[#C9A96E]/25" />
            <a href="#top" className="font-serif text-lg sm:text-xl tracking-[0.18em] uppercase text-[#F8F6F2]">
              Aura <span className="text-[#C9A96E]">Estates</span>
            </a>
          </div>
          <nav className="hidden md:flex items-center gap-7 text-xs uppercase tracking-widest text-slate-300">
            <a href="#carousel" className="hover:text-[#E4CC9C] transition">Residences</a>
            <a href="#gallery" className="hover:text-[#E4CC9C] transition">Portfolio</a>
            <a href="#mortgage" className="hover:text-[#E4CC9C] transition">Financing</a>
          </nav>
          <button
            type="button"
            onClick={() => setTourProperty(currentSlide)}
            className="px-4 py-2 rounded-lg bg-[#C9A96E] text-[#080B12] text-xs font-bold uppercase tracking-wider hover:bg-[#E4CC9C] transition"
          >
            Private Tour
          </button>
        </div>
      </header>

      {/* Hero + Interactive 3D Residence Carousel */}
      <section id="top" className="relative pt-14 pb-20 overflow-x-clip">
        <div className="pointer-events-none absolute -top-24 right-0 w-[640px] h-[380px] rounded-full bg-[#C9A96E]/10 blur-[140px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[#E4CC9C] mb-3">Private Client Portfolio</p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-[#F8F6F2]">
                Architectural <span className="text-[#C9A96E]">Icons</span> Worldwide
              </h1>
            </div>
            <p className="text-slate-400 max-w-md text-sm sm:text-base leading-relaxed">
              Curated penthouses, beachfront compounds, and alpine sanctuaries represented exclusively by Aura Estates.
            </p>
          </div>

          <div id="carousel" className="grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, x: 36, scale: 0.97 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -36, scale: 0.97 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Tilt3DCard maxTilt={6} glareColor="rgba(201, 169, 110, 0.22)" className="rounded-2xl overflow-hidden border border-[#C9A96E]/30 shadow-2xl">
                    <div className="relative h-[320px] sm:h-[440px]">
                      <img
                        src={currentSlide.image}
                        alt={currentSlide.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B12]/90 via-[#080B12]/20 to-transparent" />
                      <div className="absolute top-5 left-5 z-20 px-3.5 py-1.5 rounded-full bg-[#080B12]/75 backdrop-blur-md border border-[#C9A96E]/40 text-[11px] uppercase tracking-widest text-[#E4CC9C]">
                        {currentSlide.tag}
                      </div>
                      <div className="absolute bottom-5 left-5 right-5 z-20 flex flex-wrap items-end justify-between gap-4">
                        <div>
                          <p className="text-xs uppercase tracking-widest text-[#E4CC9C] flex items-center gap-1.5 mb-1">
                            <FaMapMarkerAlt /> {currentSlide.location}
                          </p>
                          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">{currentSlide.title}</h2>
                        </div>
                        <p className="font-serif text-2xl sm:text-3xl text-[#E4CC9C] font-semibold">
                          {formatUSD(currentSlide.price)}
                        </p>
                      </div>
                    </div>
                  </Tilt3DCard>
                </motion.div>
              </AnimatePresence>

              {/* Carousel Controls */}
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {FEATURED_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      aria-label={`View ${s.title}`}
                      onClick={() => setActiveSlide(idx)}
                      className={`h-1.5 rounded-full transition-all ${idx === activeSlide ? 'w-10 bg-[#C9A96E]' : 'w-4 bg-slate-700 hover:bg-slate-500'}`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous residence"
                    onClick={handlePrev}
                    className="w-10 h-10 rounded-full border border-[#C9A96E]/35 bg-[#0F1420] text-[#E4CC9C] hover:bg-[#C9A96E] hover:text-[#080B12] flex items-center justify-center transition"
                  >
                    <FaChevronLeft />
                  </button>
                  <button
                    type="button"
                    aria-label="Next residence"
                    onClick={handleNext}
                    className="w-10 h-10 rounded-full border border-[#C9A96E]/35 bg-[#0F1420] text-[#E4CC9C] hover:bg-[#C9A96E] hover:text-[#080B12] flex items-center justify-center transition"
                  >
                    <FaChevronRight />
                  </button>
                </div>
              </div>
            </div>

            {/* Active Residence Details Panel */}
            <div className="lg:col-span-4 bg-[#0F1420]/90 border border-[#C9A96E]/20 rounded-2xl p-6 sm:p-8 flex flex-col justify-between h-full">
              <div>
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#E4CC9C]">
                  Residence 0{activeSlide + 1} / 0{FEATURED_SLIDES.length}
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#F8F6F2] mt-2 mb-3">{currentSlide.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-6">{currentSlide.summary}</p>
                <div className="grid grid-cols-3 gap-3 py-4 border-y border-[#C9A96E]/15 text-center">
                  <div>
                    <FaBed className="mx-auto text-[#C9A96E] mb-1" />
                    <p className="text-sm font-semibold text-white">{currentSlide.beds} Beds</p>
                  </div>
                  <div>
                    <FaBath className="mx-auto text-[#C9A96E] mb-1" />
                    <p className="text-sm font-semibold text-white">{currentSlide.baths} Baths</p>
                  </div>
                  <div>
                    <FaRulerCombined className="mx-auto text-[#C9A96E] mb-1" />
                    <p className="text-sm font-semibold text-white">{currentSlide.sqft.toLocaleString()} sf</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <button
                  type="button"
                  onClick={() => setTourProperty(currentSlide)}
                  className="w-full py-3.5 rounded-xl bg-[#C9A96E] text-[#080B12] font-bold text-xs uppercase tracking-widest hover:bg-[#E4CC9C] transition"
                >
                  Book Private Viewing
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPrice(currentSlide.price);
                    document.getElementById('mortgage')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full py-3 rounded-xl border border-[#C9A96E]/35 text-[#E4CC9C] text-xs uppercase tracking-widest hover:bg-[#C9A96E]/10 transition"
                >
                  Estimate Financing
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Masonry Gallery */}
      <section id="gallery" className="py-20 border-t border-[#C9A96E]/15 bg-[#0A0E17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#E4CC9C] mb-2">Curated Collection</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#F8F6F2]">Signature Estates</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider font-semibold transition border ${
                    selectedCategory === cat
                      ? 'bg-[#C9A96E] text-[#080B12] border-[#C9A96E]'
                      : 'bg-[#0F1420] text-slate-300 border-[#C9A96E]/20 hover:border-[#C9A96E]/55'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredProperties.map((prop) => (
              <motion.div
                key={prop.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className={selectedCategory === 'All' ? prop.span : ''}
              >
                <Tilt3DCard
                  maxTilt={7}
                  glareColor="rgba(201, 169, 110, 0.2)"
                  className="group relative rounded-2xl overflow-hidden border border-[#C9A96E]/20 bg-[#0F1420] h-full"
                >
                  <div className={`relative ${selectedCategory === 'All' ? prop.height : 'h-72'} overflow-hidden`}>
                    <img
                      src={prop.image}
                      alt={prop.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B12]/95 via-[#080B12]/25 to-transparent" />

                    {/* Bronze Corner Brackets (Hover Reveal) */}
                    <span className="pointer-events-none absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 border-[#E4CC9C] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <span className="pointer-events-none absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 border-[#E4CC9C] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <div className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full bg-[#080B12]/75 backdrop-blur-sm border border-[#C9A96E]/35 text-[10px] uppercase tracking-widest text-[#E4CC9C]">
                      {prop.category}
                    </div>

                    <div className="absolute bottom-0 inset-x-0 p-5 z-20">
                      <p className="text-[11px] uppercase tracking-widest text-[#E4CC9C] flex items-center gap-1 mb-1">
                        <FaMapMarkerAlt /> {prop.location}
                      </p>
                      <div className="flex items-end justify-between gap-3">
                        <h3 className="font-serif text-xl font-bold text-white">{prop.title}</h3>
                        <span className="text-sm font-semibold text-[#E4CC9C] whitespace-nowrap">{formatUSD(prop.price)}</span>
                      </div>

                      {/* Click-safe slide-up action bar */}
                      <div className="mt-3 pt-3 border-t border-[#C9A96E]/20 flex items-center justify-between gap-2 z-30 relative">
                        <span className="text-[11px] text-slate-300">
                          {prop.beds} bd · {prop.baths} ba · {prop.sqft.toLocaleString()} sf
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setQuickView(prop)}
                            className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-white transition"
                          >
                            Details
                          </button>
                          <button
                            type="button"
                            onClick={() => setTourProperty(prop)}
                            className="px-3 py-1.5 rounded-lg bg-[#C9A96E] hover:bg-[#E4CC9C] text-[#080B12] text-[11px] font-bold transition"
                          >
                            Tour
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Mortgage & Financing Estimator */}
      <section id="mortgage" className="py-20 border-t border-[#C9A96E]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-[#0F1420]/90 border border-[#C9A96E]/20 rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-2">
                <FaCalculator className="text-[#C9A96E] text-xl" />
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#F8F6F2]">Private Mortgage Estimator</h2>
              </div>
              <p className="text-sm text-slate-400 mb-8">
                Model acquisition financing across jumbo terms, down payments, and interest rates in real time.
              </p>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-300">Property Price</span>
                    <span className="font-semibold text-[#E4CC9C]">{formatUSD(price)}</span>
                  </div>
                  <input
                    type="range"
                    min={2000000}
                    max={35000000}
                    step={250000}
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full accent-[#C9A96E]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-300">Down Payment ({downPct}%)</span>
                    <span className="font-semibold text-[#E4CC9C]">{formatUSD(mortgage.downPayment)}</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={60}
                    step={5}
                    value={downPct}
                    onChange={(e) => setDownPct(Number(e.target.value))}
                    className="w-full accent-[#C9A96E]"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-300">Interest Rate</span>
                      <span className="font-semibold text-[#E4CC9C]">{rate.toFixed(2)}%</span>
                    </div>
                    <input
                      type="range"
                      min={3.5}
                      max={9.0}
                      step={0.05}
                      value={rate}
                      onChange={(e) => setRate(Number(e.target.value))}
                      className="w-full accent-[#C9A96E]"
                    />
                  </div>
                  <div>
                    <span className="block text-sm text-slate-300 mb-2">Loan Term</span>
                    <div className="grid grid-cols-3 gap-2">
                      {[15, 20, 30].map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setYears(t)}
                          className={`py-2 rounded-lg text-xs font-bold border transition ${
                            years === t
                              ? 'bg-[#C9A96E] text-[#080B12] border-[#C9A96E]'
                              : 'bg-[#080B12] text-slate-300 border-[#C9A96E]/25 hover:border-[#C9A96E]/60'
                          }`}
                        >
                          {t} Yrs
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-gradient-to-br from-[#131A29] to-[#0B0F19] border border-[#C9A96E]/35 rounded-2xl p-6 sm:p-8 shadow-xl">
              <p className="text-xs uppercase tracking-[0.22em] text-[#E4CC9C] mb-2">Estimated Monthly Obligation</p>
              <p className="font-serif text-4xl sm:text-5xl font-bold text-white mb-6">
                {formatUSD(mortgage.totalMonthly)}
                <span className="text-sm font-sans font-normal text-slate-400"> /mo</span>
              </p>

              <div className="space-y-3 text-sm border-t border-[#C9A96E]/20 pt-5 mb-6">
                <div className="flex justify-between">
                  <span className="text-slate-400">Principal &amp; Interest</span>
                  <span className="text-white font-medium">{formatUSD(mortgage.monthlyPI)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Est. Property Tax (1.1%)</span>
                  <span className="text-white font-medium">{formatUSD(mortgage.propertyTax)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Est. Hazard Insurance</span>
                  <span className="text-white font-medium">{formatUSD(mortgage.insurance)}</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-[#C9A96E]/15">
                  <span className="text-slate-300 font-medium">Financed Principal</span>
                  <span className="text-[#E4CC9C] font-semibold">{formatUSD(mortgage.principal)}</span>
                </div>
              </div>

              <div className="h-2.5 w-full rounded-full bg-[#080B12] overflow-hidden flex mb-6">
                <div className="bg-[#C9A96E]" style={{ width: `${(mortgage.monthlyPI / mortgage.totalMonthly) * 100}%` }} />
                <div className="bg-indigo-400" style={{ width: `${(mortgage.propertyTax / mortgage.totalMonthly) * 100}%` }} />
                <div className="bg-emerald-400" style={{ width: `${(mortgage.insurance / mortgage.totalMonthly) * 100}%` }} />
              </div>

              <button
                type="button"
                onClick={() => toast.success('Financing summary emailed to our private banking desk.')}
                className="w-full py-3.5 rounded-xl bg-[#C9A96E] text-[#080B12] font-bold text-xs uppercase tracking-widest hover:bg-[#E4CC9C] transition inline-flex items-center justify-center gap-2"
              >
                <FaCheckCircle /> Request Pre-Approval Brief
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Single-Row Footer */}
      <footer className="border-t border-[#C9A96E]/20 bg-[#06090F] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="font-serif tracking-[0.18em] uppercase text-[#F8F6F2]">
            Aura <span className="text-[#C9A96E]">Estates</span>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-5">
            <a href="#carousel" className="hover:text-[#E4CC9C] transition">Residences</a>
            <a href="#gallery" className="hover:text-[#E4CC9C] transition">Portfolio</a>
            <a href="#mortgage" className="hover:text-[#E4CC9C] transition">Financing</a>
            <Link to="/projects/aura-estates" className="hover:text-[#E4CC9C] transition">Case Study</Link>
            <Link to="/projects" className="hover:text-[#E4CC9C] transition">All Projects</Link>
          </nav>
          <span>© 2026 Aura Estates</span>
        </div>
      </footer>

      {/* Quick View Modal */}
      <AnimatePresence>
        {quickView && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setQuickView(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0F1420] border border-[#C9A96E]/35 rounded-2xl overflow-hidden max-w-2xl w-full shadow-2xl"
            >
              <div className="relative h-64">
                <img src={quickView.image} alt={quickView.title} className="w-full h-full object-cover" />
                <button
                  type="button"
                  aria-label="Close details"
                  onClick={() => setQuickView(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-[#C9A96E] hover:text-[#080B12] transition"
                >
                  <FaTimes />
                </button>
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-widest text-[#E4CC9C] mb-1">{quickView.location}</p>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <h3 className="font-serif text-2xl font-bold text-white">{quickView.title}</h3>
                  <span className="font-serif text-xl text-[#E4CC9C]">{formatUSD(quickView.price)}</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed mb-5">{quickView.summary}</p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const chosen = quickView;
                      setQuickView(null);
                      setTourProperty(chosen);
                    }}
                    className="flex-1 py-3 rounded-xl bg-[#C9A96E] text-[#080B12] font-bold text-xs uppercase tracking-widest hover:bg-[#E4CC9C] transition"
                  >
                    Schedule Private Viewing
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPrice(quickView.price);
                      setQuickView(null);
                      document.getElementById('mortgage')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-5 py-3 rounded-xl border border-[#C9A96E]/35 text-[#E4CC9C] text-xs uppercase tracking-widest hover:bg-[#C9A96E]/10 transition"
                  >
                    Run Mortgage
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Private Viewing Modal */}
      <AnimatePresence>
        {tourProperty && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setTourProperty(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0F1420] border border-[#C9A96E]/35 rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-[#E4CC9C] flex items-center gap-1.5">
                    <FaCalendarAlt /> Private Viewing
                  </p>
                  <h3 className="font-serif text-2xl font-bold text-white mt-1">{tourProperty.title}</h3>
                </div>
                <button
                  type="button"
                  aria-label="Close modal"
                  onClick={() => setTourProperty(null)}
                  className="text-slate-400 hover:text-white transition"
                >
                  <FaTimes />
                </button>
              </div>
              <form onSubmit={handleTourSubmit} className="space-y-4">
                <input
                  required
                  type="text"
                  placeholder="Full Name"
                  value={tourForm.name}
                  onChange={(e) => setTourForm({ ...tourForm, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#080B12] border border-[#C9A96E]/25 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#C9A96E]"
                />
                <input
                  required
                  type="email"
                  placeholder="Private Email"
                  value={tourForm.email}
                  onChange={(e) => setTourForm({ ...tourForm, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#080B12] border border-[#C9A96E]/25 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#C9A96E]"
                />
                <input
                  required
                  type="date"
                  value={tourForm.date}
                  onChange={(e) => setTourForm({ ...tourForm, date: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#080B12] border border-[#C9A96E]/25 text-white text-sm focus:outline-none focus:border-[#C9A96E]"
                />
                <textarea
                  rows={2}
                  placeholder="Preferred arrival time or special requests"
                  value={tourForm.notes}
                  onChange={(e) => setTourForm({ ...tourForm, notes: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#080B12] border border-[#C9A96E]/25 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#C9A96E]"
                />
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#C9A96E] text-[#080B12] font-bold text-xs uppercase tracking-widest hover:bg-[#E4CC9C] transition"
                >
                  Confirm Viewing Request
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AuraEstatesDemo;
