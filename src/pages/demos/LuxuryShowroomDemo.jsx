import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaTachometerAlt, FaBolt, FaFire, FaCalendarAlt, FaTimes, FaSyncAlt } from 'react-icons/fa';
import toast from 'react-hot-toast';
import SEO from '../../components/common/SEO';
import Tilt3DCard from '../../components/common/Tilt3DCard';

const cars = [
  {
    id: 1,
    name: 'Aurelia GT-R Apex',
    category: 'Hypercars',
    price: '₹3.8 Cr',
    zeroToHundred: '2.4s',
    hp: '1,020 HP',
    topSpeed: '362 km/h',
    engine: '4.0L Twin-Turbo V8 Hybrid',
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=900&q=80',
    badge: 'Track Edition',
  },
  {
    id: 2,
    name: 'Aurelia Solara EV',
    category: 'Electric',
    price: '₹2.1 Cr',
    zeroToHundred: '2.6s',
    hp: '890 HP',
    topSpeed: '320 km/h',
    engine: 'Tri-Motor Solid-State AWD',
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=900&q=80',
    badge: 'Zero Emissions',
  },
  {
    id: 3,
    name: 'Aurelia Veloce Coupe',
    category: 'Hypercars',
    price: '₹2.9 Cr',
    zeroToHundred: '2.8s',
    hp: '780 HP',
    topSpeed: '340 km/h',
    engine: '5.2L Naturally Aspirated V10',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80',
    badge: 'Limited Run',
  },
  {
    id: 4,
    name: 'Aurelia Terra X',
    category: 'SUVs',
    price: '₹1.8 Cr',
    zeroToHundred: '3.3s',
    hp: '650 HP',
    topSpeed: '305 km/h',
    engine: '4.0L Twin-Turbo V8',
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900&q=80',
    badge: 'Luxury SUV',
  },
  {
    id: 5,
    name: 'Aurelia Volt GT',
    category: 'Electric',
    price: '₹1.6 Cr',
    zeroToHundred: '3.1s',
    hp: '720 HP',
    topSpeed: '295 km/h',
    engine: 'Dual-Motor AWD Performance',
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=900&q=80',
    badge: '620 km Range',
  },
  {
    id: 6,
    name: 'Aurelia Atlas RS',
    category: 'SUVs',
    price: '₹2.3 Cr',
    zeroToHundred: '3.1s',
    hp: '710 HP',
    topSpeed: '312 km/h',
    engine: '4.4L Twin-Turbo Hybrid',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=900&q=80',
    badge: 'Signature Trim',
  },
];

const finishes = [
  { name: 'Obsidian Black', swatch: '#0B0D12', glow: 'rgba(148,163,184,0.28)' },
  { name: 'Champagne Gold', swatch: '#D4AF37', glow: 'rgba(212,175,55,0.45)' },
  { name: 'Crimson Rosso', swatch: '#DC2626', glow: 'rgba(220,38,38,0.4)' },
  { name: 'Midnight Sapphire', swatch: '#2563EB', glow: 'rgba(37,99,235,0.4)' },
];

const LuxuryShowroomDemo = () => {
  const [filter, setFilter] = useState('All');
  const [flippedIds, setFlippedIds] = useState({});
  const [finish, setFinish] = useState(finishes[1]);
  const [bookingCar, setBookingCar] = useState(null);

  const categories = ['All', 'Hypercars', 'Electric', 'SUVs'];
  const filteredCars = filter === 'All' ? cars : cars.filter((c) => c.category === filter);

  const toggleFlip = (id) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-[#07080B] text-white flex flex-col">
      <SEO
        title="Aurelia Motors - Luxury 3D Exotic Car Showroom Demo"
        description="Interactive bold luxury automotive showroom demo featuring 3D perspective tilt cards, specular cursor glare, flip spec cards, paint configurator, and test-drive booking."
        keywords="luxury car showroom demo, 3d tilt cards, flip cards, car configurator, react framer motion"
      />

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#07080B]/85 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              to="/projects/luxury-showroom"
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/10 transition"
            >
              <FaArrowLeft /> Back
            </Link>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="text-base sm:text-lg font-bold tracking-[0.18em] uppercase">
                Aurelia <span className="text-amber-300">Motors</span>
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setBookingCar(cars[0])}
            className="px-4 py-2 bg-gradient-to-r from-amber-300 to-amber-400 text-[#07080B] rounded-lg text-xs sm:text-sm font-bold hover:brightness-105 transition"
          >
            Book Test Drive
          </button>
        </div>
      </header>

      {/* Hero with Dynamic Finish Spotlight */}
      <section className="relative overflow-hidden py-16 sm:py-24 border-b border-white/10">
        <div
          className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full blur-[130px] transition-all duration-700"
          style={{ backgroundColor: finish.glow }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full border border-amber-300/30 bg-amber-400/10 text-amber-200 text-xs font-semibold uppercase tracking-[0.18em] mb-6">
            Interactive 3D Showroom
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-[-0.04em] leading-[1.02] mb-5">
            Sculpted for <span className="bg-gradient-to-r from-white via-amber-200 to-amber-400 bg-clip-text text-transparent">Pure Velocity</span>
          </h1>
          <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto mb-8">
            Move your cursor over any vehicle for real-time 3D perspective tilt and specular glare. Click <strong className="text-white">Specs</strong> to flip the card in 3D.
          </p>

          {/* Paint Finish Switcher */}
          <div className="inline-flex flex-wrap items-center justify-center gap-3 px-5 py-3 bg-white/[0.04] border border-white/10 rounded-2xl">
            <span className="text-xs uppercase tracking-widest text-zinc-400 mr-1">Ambient Finish:</span>
            {finishes.map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setFinish(item)}
                title={item.name}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                  finish.name === item.name
                    ? 'border-amber-300 bg-white/10 text-white'
                    : 'border-white/10 bg-transparent text-zinc-400 hover:text-white'
                }`}
              >
                <span className="w-3 h-3 rounded-full border border-white/30" style={{ backgroundColor: item.swatch }} />
                {item.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Filter & 3D Tilt + Flip Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 flex-grow w-full">
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition ${
                filter === cat
                  ? 'bg-gradient-to-r from-amber-300 to-amber-400 text-[#07080B]'
                  : 'bg-white/[0.04] border border-white/10 text-zinc-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredCars.map((car) => {
            const isFlipped = Boolean(flippedIds[car.id]);
            return (
              <Tilt3DCard
                key={car.id}
                maxTilt={12}
                glareColor={finish.glow}
                className="h-[420px] rounded-2xl"
              >
                <div className="relative w-full h-full" style={{ perspective: '1200px' }}>
                  <motion.div
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
                    className="relative w-full h-full"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {/* FRONT FACE */}
                    <div
                      style={{ backfaceVisibility: 'hidden' }}
                      className={`absolute inset-0 bg-[#101218] border border-white/10 rounded-2xl overflow-hidden flex flex-col shadow-2xl shadow-black/60 ${
                        isFlipped ? 'pointer-events-none' : 'pointer-events-auto'
                      }`}
                    >
                      <div className="relative h-56 overflow-hidden">
                        <img src={car.image} alt={car.name} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#101218] via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 px-3 py-1 bg-black/70 backdrop-blur-md border border-amber-300/35 text-amber-200 text-[11px] font-semibold uppercase tracking-wider rounded-full">
                          {car.badge}
                        </span>
                      </div>
                      <div className="p-6 flex flex-col flex-grow">
                        <span className="text-[11px] text-amber-300 font-semibold uppercase tracking-[0.16em]">
                          {car.category}
                        </span>
                        <h3 className="text-xl font-bold text-white mt-1 mb-2">{car.name}</h3>
                        <p className="text-2xl font-semibold text-zinc-200 mb-auto">{car.price}</p>
                        <div className="flex gap-2.5 mt-4">
                          <button
                            type="button"
                            onClick={() => toggleFlip(car.id)}
                            className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-white text-xs font-semibold hover:bg-white/15 transition"
                          >
                            <FaSyncAlt /> Specs
                          </button>
                          <button
                            type="button"
                            onClick={() => setBookingCar(car)}
                            className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-300 to-amber-400 text-[#07080B] text-xs font-bold hover:brightness-105 transition"
                          >
                            Test Drive
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* BACK FACE (3D FLIP SPECS) */}
                    <div
                      style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                      className={`absolute inset-0 bg-gradient-to-br from-[#141722] to-[#0C0E14] border border-amber-300/35 rounded-2xl p-6 flex flex-col justify-between shadow-2xl ${
                        isFlipped ? 'pointer-events-auto' : 'pointer-events-none'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
                          <h3 className="text-lg font-bold text-white">{car.name}</h3>
                          <span className="text-xs font-mono text-amber-300">{car.price}</span>
                        </div>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.04] border border-white/10">
                            <span className="inline-flex items-center gap-2 text-xs text-zinc-400"><FaTachometerAlt className="text-amber-300" /> 0–100 km/h</span>
                            <span className="font-bold text-white">{car.zeroToHundred}</span>
                          </div>
                          <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.04] border border-white/10">
                            <span className="inline-flex items-center gap-2 text-xs text-zinc-400"><FaFire className="text-amber-300" /> Power Output</span>
                            <span className="font-bold text-white">{car.hp}</span>
                          </div>
                          <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.04] border border-white/10">
                            <span className="inline-flex items-center gap-2 text-xs text-zinc-400"><FaBolt className="text-amber-300" /> Top Speed</span>
                            <span className="font-bold text-white">{car.topSpeed}</span>
                          </div>
                          <p className="text-xs text-zinc-400 pt-1">
                            <strong className="text-zinc-200">Powertrain:</strong> {car.engine}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2.5">
                        <button
                          type="button"
                          onClick={() => toggleFlip(car.id)}
                          className="flex-1 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-white text-xs font-semibold hover:bg-white/15 transition"
                        >
                          Back
                        </button>
                        <button
                          type="button"
                          onClick={() => setBookingCar(car)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-gradient-to-r from-amber-300 to-amber-400 text-[#07080B] text-xs font-bold hover:brightness-105 transition"
                        >
                          <FaCalendarAlt /> Book Drive
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </Tilt3DCard>
            );
          })}
        </div>
      </main>

      {/* Booking Modal */}
      <AnimatePresence>
        {bookingCar && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBookingCar(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.form
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={(e) => {
                e.preventDefault();
                toast.success(`VIP test drive requested for ${bookingCar.name}! Our concierge will reach out shortly.`);
                setBookingCar(null);
              }}
              className="bg-[#101218] border border-amber-300/30 rounded-2xl max-w-md w-full p-7 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-amber-300 font-semibold">Private Concierge</p>
                  <h3 className="text-xl font-bold text-white">{bookingCar.name}</h3>
                </div>
                <button type="button" onClick={() => setBookingCar(null)} className="p-2 text-zinc-400 hover:text-white">
                  <FaTimes />
                </button>
              </div>
              <div className="space-y-4 mb-6">
                <input type="text" required placeholder="Full Name" className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white placeholder-zinc-500 outline-none focus:border-amber-300" />
                <input type="email" required placeholder="Email Address" className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white placeholder-zinc-500 outline-none focus:border-amber-300" />
                <input type="date" required className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white outline-none focus:border-amber-300" />
              </div>
              <button type="submit" className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-300 to-amber-400 text-[#07080B] font-bold text-sm hover:brightness-105 transition">
                Confirm VIP Test Drive
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Single-Row Footer */}
      <footer className="bg-[#050608] border-t border-white/10 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <span className="font-bold tracking-[0.18em] uppercase text-white">
            Aurelia <span className="text-amber-300">Motors</span>
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            {categories.map((cat) => (
              <button key={cat} type="button" onClick={() => setFilter(cat)} className="hover:text-amber-200 transition whitespace-nowrap">
                {cat}
              </button>
            ))}
          </div>
          <p>&copy; 2026 Aurelia Motors</p>
        </div>
      </footer>
    </div>
  );
};

export default LuxuryShowroomDemo;
