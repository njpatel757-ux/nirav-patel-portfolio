import { Link } from 'react-router-dom';
import { FaAward, FaStar, FaArrowRight, FaFire } from 'react-icons/fa';
import { SPICE_MENU, TASTING_MENU, DINER_REVIEWS, formatINR } from './spiceData';

const SpiceHome = ({ onAddToCart }) => {
  return (
    <div className="bg-[#FBF8F3] text-[#1C1410]">
      {/* Hero */}
      <section className="relative h-[74vh] min-h-[480px] max-h-[700px] bg-[#1C1410] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=85" alt="Spice Garden warm dining hall" className="absolute inset-0 w-full h-full object-cover opacity-55" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C1410] via-[#1C1410]/30 to-transparent" />
        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col justify-end pb-14 sm:pb-20">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-amber-300 mb-3">Est. 2004 · Charcoal &amp; Heritage Spice</p>
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold text-white max-w-3xl leading-[1.03] mb-4">
            Slow-Cooked Royalty, Served Warm.
          </h1>
          <p className="text-stone-200 max-w-xl text-sm sm:text-base mb-8">
            Hand-pounded spices, 24-hour coal-simmered dals, and timeless regional recipes served in candlelit warmth across Mumbai &amp; Bengaluru.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/demos/restaurant/reserve" className="px-7 py-3.5 bg-[#C2410C] text-white text-xs font-bold uppercase tracking-[0.16em] hover:bg-amber-600 transition">
              Reserve a Table
            </Link>
            <Link to="/demos/restaurant/menu" className="px-7 py-3.5 border border-white/80 text-white text-xs font-bold uppercase tracking-[0.16em] hover:bg-white hover:text-[#1C1410] transition">
              Explore Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Awards Bar */}
      <section className="bg-white border-b border-stone-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap justify-center gap-8 text-xs font-bold uppercase tracking-[0.16em] text-stone-600">
          <span className="inline-flex items-center gap-2"><FaAward className="text-amber-600 text-base" /> Times Food Best Indian 2026</span>
          <span className="inline-flex items-center gap-2"><FaStar className="text-amber-500 text-base" /> 4.9★ Zomato Gold Partner</span>
          <span className="inline-flex items-center gap-2"><FaAward className="text-amber-600 text-base" /> Condé Nast Top 30</span>
        </div>
      </section>

      {/* Signatures */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C2410C] mb-1">From the Tandoor</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">House Signatures</h2>
          </div>
          <Link to="/demos/restaurant/menu" className="text-xs font-bold uppercase tracking-[0.14em] text-[#C2410C] inline-flex items-center gap-1.5">
            Full Menu &amp; Filters <FaArrowRight className="text-[10px]" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SPICE_MENU.slice(0, 3).map((dish) => (
            <article key={dish.id} className="bg-white border border-stone-200 rounded-xl overflow-hidden flex flex-col">
              <img src={dish.image} alt={dish.name} className="w-full h-52 object-cover" />
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase mb-2">
                    <span className={dish.veg ? 'text-emerald-700' : 'text-rose-700'}>{dish.veg ? '● VEG' : '● NON-VEG'}</span>
                    <span className="inline-flex items-center gap-0.5 text-orange-600">{Array.from({ length: dish.spice }).map((_, i) => <FaFire key={i} />)}</span>
                  </div>
                  <h3 className="font-serif text-xl font-bold mb-1.5">{dish.name}</h3>
                  <p className="text-xs text-stone-600 leading-relaxed mb-4">{dish.desc}</p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-stone-100">
                  <span className="text-base font-bold text-[#C2410C]">{formatINR(dish.price)}</span>
                  <button type="button" onClick={() => onAddToCart(dish)} className="px-4 py-2 rounded-lg bg-[#1C1410] text-white text-xs font-bold hover:bg-[#C2410C] transition">
                    + Add to Order
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Chef's Tasting Menu */}
      <section className="bg-[#1C1410] text-amber-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-amber-300 mb-2">Four-Course Experience</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">Chef’s Tasting Menu</h2>
            <p className="text-stone-300 text-sm leading-relaxed mb-6">
              A curated evening progression celebrating regional Indian heirloom techniques. Available vegetarian or non-vegetarian.
            </p>
            <p className="text-2xl font-serif text-amber-300 mb-6">₹2,450 <span className="text-xs font-sans text-stone-400">per guest</span></p>
            <Link to="/demos/restaurant/reserve" className="inline-block px-7 py-3 bg-[#C2410C] text-white text-xs font-bold uppercase tracking-[0.16em] hover:bg-amber-600 transition">
              Book Tasting Table
            </Link>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {TASTING_MENU.map((c) => (
              <div key={c.course} className="p-5 bg-stone-900/90 border border-stone-800 rounded-xl">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300 mb-1">{c.course}</p>
                <h3 className="font-serif text-lg font-bold text-white mb-1">{c.title}</h3>
                <p className="text-xs text-stone-400 leading-relaxed">{c.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Diner Reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="font-serif text-3xl font-bold text-center mb-10">Voices from the Dining Room</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {DINER_REVIEWS.map((r) => (
            <div key={r.name} className="bg-white border border-stone-200 rounded-xl p-6">
              <p className="text-amber-500 text-sm mb-3">★★★★★</p>
              <p className="text-sm text-stone-700 leading-relaxed italic mb-4">“{r.text}”</p>
              <p className="text-xs font-bold text-[#1C1410]">{r.name}</p>
              <p className="text-[11px] text-stone-500">{r.source}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default SpiceHome;
