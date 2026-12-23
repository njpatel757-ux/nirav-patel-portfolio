import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaGem, FaShieldAlt, FaGlobe, FaAward, FaTimes, FaEye, FaCalendarAlt } from 'react-icons/fa';
import toast from 'react-hot-toast';
import SEO from '../../components/common/SEO';
import Tilt3DCard from '../../components/common/Tilt3DCard';

const collection = [
  {
    id: 1,
    name: 'Celestia Solitaire Ring',
    category: 'Solitaire Rings',
    price: 385000,
    carat: '2.10 ct',
    clarity: 'VVS1',
    color: 'D Color',
    cut: 'Ideal Round',
    cert: 'GIA Certified',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=900&q=80',
  },
  {
    id: 2,
    name: 'Aurora Diamond Choker',
    category: 'Necklaces',
    price: 690000,
    carat: '4.80 ct',
    clarity: 'IF',
    color: 'E Color',
    cut: 'Emerald Cut',
    cert: 'GIA Certified',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=900&q=80',
  },
  {
    id: 3,
    name: 'Lumière Bridal Set',
    category: 'Bridal Sets',
    price: 920000,
    carat: '6.25 ct',
    clarity: 'VVS2',
    color: 'D Color',
    cut: 'Oval Brilliant',
    cert: 'IGI Certified',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=900&q=80',
  },
  {
    id: 4,
    name: 'Éclat Pavé Band',
    category: 'Solitaire Rings',
    price: 215000,
    carat: '1.45 ct',
    clarity: 'VS1',
    color: 'F Color',
    cut: 'Princess Cut',
    cert: 'GIA Certified',
    image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=900&q=80',
  },
  {
    id: 5,
    name: 'Sovereign Tourbillon',
    category: 'Watches',
    price: 1250000,
    carat: '3.10 ct',
    clarity: 'VVS1',
    color: 'D Color',
    cut: 'Baguette Set',
    cert: 'Swiss COSC',
    image: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=900&q=80',
  },
  {
    id: 6,
    name: 'Solstice Drop Pendant',
    category: 'Necklaces',
    price: 340000,
    carat: '2.40 ct',
    clarity: 'VVS1',
    color: 'E Color',
    cut: 'Pear Brilliant',
    cert: 'GIA Certified',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=900&q=80',
  },
];

const DiamondAtelierDemo = () => {
  const [category, setCategory] = useState('All');
  const [quickView, setQuickView] = useState(null);
  const [bookingPiece, setBookingPiece] = useState(null);

  // Interactive 4Cs Estimator state
  const [caratVal, setCaratVal] = useState(1.5);
  const [clarity, setClarity] = useState('VVS1');
  const [colorGrade, setColorGrade] = useState('E');
  const [cutGrade, setCutGrade] = useState('Ideal');

  const clarityMult = { IF: 1.45, VVS1: 1.25, VVS2: 1.12, VS1: 1.0 };
  const colorMult = { D: 1.35, E: 1.2, F: 1.08, G: 0.95 };
  const cutMult = { Ideal: 1.25, Excellent: 1.1, 'Very Good': 0.96 };
  const estimatedPrice = Math.round(
    180000 * Math.pow(caratVal, 1.55) * clarityMult[clarity] * colorMult[colorGrade] * cutMult[cutGrade]
  );

  const categories = ['All', 'Solitaire Rings', 'Necklaces', 'Bridal Sets', 'Watches'];
  const filtered = category === 'All' ? collection : collection.filter((item) => item.category === category);

  const formatINR = (num) => `₹${num.toLocaleString('en-IN')}`;

  return (
    <div className="min-h-screen bg-[#07080D] text-slate-100 flex flex-col">
      <SEO
        title="Carat & Crown - Bespoke Diamond & Fine Jewelry Atelier Demo"
        description="Luxury diamond and fine jewelry showcase featuring diagonal shimmer hover cards, 3D perspective tilt, slide-up curtain overlays, interactive 4Cs price estimator, and private consultation booking."
        keywords="diamond jewelry website demo, 4cs diamond calculator, shimmer hover cards, luxury ecommerce ui"
      />

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#07080D]/85 backdrop-blur-xl border-b border-amber-300/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              to="/projects/diamond-atelier"
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition"
            >
              <FaArrowLeft /> Back
            </Link>
            <div className="flex items-center gap-2">
              <FaGem className="text-amber-300 text-sm" />
              <span className="text-sm sm:text-base font-semibold tracking-[0.22em] uppercase text-white">
                Carat <span className="text-amber-300">&amp;</span> Crown
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setBookingPiece(collection[0])}
            className="px-4 py-2 bg-gradient-to-r from-amber-200 via-amber-300 to-amber-400 text-[#07080D] rounded-lg text-xs sm:text-sm font-bold hover:brightness-105 transition"
          >
            Private Viewing
          </button>
        </div>
      </header>

      {/* Hero with Subtle Prismatic Diamond Aura */}
      <section className="relative overflow-hidden py-16 sm:py-24 border-b border-white/10">
        <motion.div
          animate={{ opacity: [0.35, 0.65, 0.35], scale: [1, 1.08, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[380px] rounded-full bg-gradient-to-r from-sky-200/15 via-amber-300/20 to-indigo-200/15 blur-[120px]"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-300/30 bg-amber-300/[0.07] text-amber-200 text-xs font-semibold uppercase tracking-[0.2em] mb-6">
            <FaGem className="text-[11px]" /> Haute Joaillerie &bull; Est. 1998
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-[-0.03em] leading-[1.04] mb-5 text-white">
            Timeless Brilliance,{' '}
            <span className="bg-gradient-to-r from-white via-amber-100 to-amber-300 bg-clip-text text-transparent">
              Ethically Forged
            </span>
          </h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto mb-10">
            Hover over any creation for diagonal diamond light-sweep shimmer, 3D tilt, and slide-up detail curtains — crafted natively at 60fps.
          </p>

          {/* Trust Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[
              { icon: FaShieldAlt, val: '100%', label: 'GIA / IGI Certified' },
              { icon: FaGem, val: '2,400+', label: 'Bespoke Creations' },
              { icon: FaGlobe, val: '18', label: 'Global Boutiques' },
              { icon: FaAward, val: '28 Yrs', label: 'Master Craftsmanship' },
            ].map((m) => (
              <div key={m.label} className="bg-white/[0.03] border border-white/10 rounded-xl p-4">
                <m.icon className="text-amber-300 text-base mx-auto mb-2" />
                <div className="text-xl sm:text-2xl font-semibold text-white">{m.val}</div>
                <div className="text-[11px] uppercase tracking-widest text-slate-400 mt-0.5">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collection Grid with Shimmer Sweep + Slide-Up Curtain */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 w-full flex-grow">
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition ${
                category === cat
                  ? 'bg-gradient-to-r from-amber-200 to-amber-400 text-[#07080D]'
                  : 'bg-white/[0.04] border border-white/10 text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7 mb-20">
          {filtered.map((item) => (
            <Tilt3DCard
              key={item.id}
              maxTilt={9}
              glareColor="rgba(255, 248, 220, 0.18)"
              className="rounded-2xl"
            >
              <div className="group relative bg-[#0E1018] border border-white/10 hover:border-amber-300/40 rounded-2xl overflow-hidden shadow-2xl shadow-black/50 transition-colors duration-300">
                {/* Image + Diagonal Shimmer Sweep + Slide-Up Curtain */}
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Diagonal prismatic shimmer sweep (classic bestjquery hover effect) */}
                  <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1018] via-transparent to-transparent opacity-80" />

                  <span className="absolute top-3.5 left-3.5 px-3 py-1 bg-black/70 backdrop-blur-md border border-amber-300/35 text-amber-200 text-[10px] font-semibold uppercase tracking-[0.15em] rounded-full">
                    {item.cert}
                  </span>

                  {/* Slide-Up Curtain Actions (z-30 guaranteed clickable!) */}
                  <div className="absolute inset-x-0 bottom-0 z-30 p-4 flex gap-2.5 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-gradient-to-t from-black/90 via-black/75 to-transparent">
                    <button
                      type="button"
                      onClick={() => setQuickView(item)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs font-semibold hover:bg-white/25 transition"
                    >
                      <FaEye /> Quick View
                    </button>
                    <button
                      type="button"
                      onClick={() => setBookingPiece(item)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-gradient-to-r from-amber-200 to-amber-400 text-[#07080D] text-xs font-bold hover:brightness-105 transition"
                    >
                      <FaCalendarAlt /> Inquire
                    </button>
                  </div>
                </div>

                <div className="p-6 relative z-30">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-amber-300 font-semibold">
                      {item.category}
                    </span>
                    <span className="text-xs font-mono text-slate-400">{item.carat}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{item.name}</h3>
                  <div className="flex items-baseline justify-between">
                    <p className="text-xl font-semibold bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">
                      {formatINR(item.price)}
                    </p>
                    <span className="text-[11px] text-slate-400">{item.clarity} &bull; {item.color}</span>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          ))}
        </div>

        {/* Interactive 4Cs Diamond Value Estimator */}
        <section className="bg-gradient-to-br from-[#10131F] to-[#0B0D14] border border-amber-300/25 rounded-3xl p-7 sm:p-10 md:p-12 shadow-2xl">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-300">
                  Interactive Atelier Tool
                </span>
                <h2 className="text-2xl sm:text-3xl font-semibold text-white mt-2">
                  Bespoke 4Cs Diamond Estimator
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  Customize carat, clarity, color, and cut to estimate your custom solitaire in real time.
                </p>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-300 font-medium">Carat Weight</span>
                  <span className="font-mono text-amber-300 font-semibold">{caratVal.toFixed(2)} ct</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="5.0"
                  step="0.25"
                  value={caratVal}
                  onChange={(e) => setCaratVal(parseFloat(e.target.value))}
                  className="w-full accent-amber-300 cursor-pointer"
                />
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-2">Clarity</p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {Object.keys(clarityMult).map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setClarity(c)}
                        className={`py-2 rounded-lg text-xs font-semibold border transition ${
                          clarity === c ? 'bg-amber-300 text-[#07080D] border-amber-300' : 'bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-2">Color Grade</p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {Object.keys(colorMult).map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setColorGrade(c)}
                        className={`py-2 rounded-lg text-xs font-semibold border transition ${
                          colorGrade === c ? 'bg-amber-300 text-[#07080D] border-amber-300' : 'bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-2">Cut Quality</p>
                  <div className="space-y-1.5">
                    {Object.keys(cutMult).map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setCutGrade(c)}
                        className={`w-full py-1.5 rounded-lg text-xs font-semibold border transition ${
                          cutGrade === c ? 'bg-amber-300 text-[#07080D] border-amber-300' : 'bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-black/40 border border-amber-300/25 rounded-2xl p-8 text-center">
              <FaGem className="text-3xl text-amber-300 mx-auto mb-3" />
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400 mb-2">Estimated Valuation</p>
              <p className="text-4xl sm:text-5xl font-semibold bg-gradient-to-r from-white via-amber-200 to-amber-400 bg-clip-text text-transparent mb-3">
                {formatINR(estimatedPrice)}
              </p>
              <p className="text-xs text-slate-400 mb-6">
                {caratVal.toFixed(2)} ct &bull; {clarity} &bull; Color {colorGrade} &bull; {cutGrade} Cut
              </p>
              <button
                type="button"
                onClick={() =>
                  setBookingPiece({
                    name: `Custom ${caratVal.toFixed(2)} ct (${clarity}, Color ${colorGrade}, ${cutGrade})`,
                  })
                }
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-200 via-amber-300 to-amber-400 text-[#07080D] font-bold text-sm hover:brightness-105 transition"
              >
                Request Bespoke Quote
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Quick View Modal */}
      <AnimatePresence>
        {quickView && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuickView(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0E1018] border border-amber-300/30 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl grid sm:grid-cols-2"
            >
              <img src={quickView.image} alt={quickView.name} className="w-full h-64 sm:h-full object-cover" />
              <div className="p-6 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-[10px] uppercase tracking-widest text-amber-300 font-semibold">{quickView.cert}</span>
                    <button type="button" onClick={() => setQuickView(null)} className="text-slate-400 hover:text-white"><FaTimes /></button>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{quickView.name}</h3>
                  <p className="text-2xl font-semibold text-amber-200 mb-4">{formatINR(quickView.price)}</p>
                  <div className="space-y-2 text-xs text-slate-300">
                    <p><strong>Carat:</strong> {quickView.carat}</p>
                    <p><strong>Clarity:</strong> {quickView.clarity}</p>
                    <p><strong>Color:</strong> {quickView.color}</p>
                    <p><strong>Cut:</strong> {quickView.cut}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const p = quickView;
                    setQuickView(null);
                    setBookingPiece(p);
                  }}
                  className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-amber-200 to-amber-400 text-[#07080D] font-bold text-sm hover:brightness-105 transition"
                >
                  Book Private Viewing
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Private Viewing Modal */}
      <AnimatePresence>
        {bookingPiece && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBookingPiece(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.form
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={(e) => {
                e.preventDefault();
                toast.success(`Private viewing requested for ${bookingPiece.name}. Our gemologist will contact you shortly.`);
                setBookingPiece(null);
              }}
              className="bg-[#0E1018] border border-amber-300/30 rounded-2xl max-w-md w-full p-7 shadow-2xl"
            >
              <div className="flex items-start justify-between mb-5">
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-amber-300 font-semibold">Private Atelier</p>
                  <h3 className="text-lg font-bold text-white mt-0.5">{bookingPiece.name}</h3>
                </div>
                <button type="button" onClick={() => setBookingPiece(null)} className="text-slate-400 hover:text-white"><FaTimes /></button>
              </div>
              <div className="space-y-4 mb-6">
                <input type="text" required placeholder="Full Name" className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white placeholder-slate-500 outline-none focus:border-amber-300" />
                <input type="email" required placeholder="Email Address" className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white placeholder-slate-500 outline-none focus:border-amber-300" />
                <input type="date" required className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white outline-none focus:border-amber-300" />
              </div>
              <button type="submit" className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-200 to-amber-400 text-[#07080D] font-bold text-sm hover:brightness-105 transition">
                Confirm Private Viewing
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Single-Row Footer */}
      <footer className="bg-[#05060A] border-t border-white/10 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <span className="inline-flex items-center gap-2 font-semibold tracking-[0.2em] uppercase text-white">
            <FaGem className="text-amber-300 text-xs" /> Carat &amp; Crown
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            {categories.map((cat) => (
              <button key={cat} type="button" onClick={() => setCategory(cat)} className="hover:text-amber-200 transition whitespace-nowrap">
                {cat}
              </button>
            ))}
          </div>
          <p>&copy; 2026 Carat &amp; Crown</p>
        </div>
      </footer>
    </div>
  );
};

export default DiamondAtelierDemo;
