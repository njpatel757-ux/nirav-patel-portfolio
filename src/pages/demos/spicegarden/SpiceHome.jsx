import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaAward, FaStar, FaArrowRight, FaFire, FaMapMarkerAlt, FaClock, FaPhoneAlt, FaGift } from 'react-icons/fa';
import { SPICE_MENU, TASTING_MENU, DINER_REVIEWS, LOCATIONS, formatINR } from './spiceData';

const GALLERY = [
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700&q=80',
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=700&q=80',
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=700&q=80',
];

const STATS = [
  { val: '22+', label: 'Years of Heritage' },
  { val: '4.9★', label: 'Diner Rating' },
  { val: '65K+', label: 'Annual Guests' },
  { val: '100%', label: 'House-Ground Spices' },
];

const SpiceHome = ({ onAddToCart }) => {
  const [email, setEmail] = useState('');

  const handleJoin = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success('Welcome to the Spice Garden Supper Club! ₹300 voucher sent.');
    setEmail('');
  };

  return (
    <div className="bg-[#FBF8F3] text-[#1C1410]">
      {/* 1. Hero */}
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

      {/* 2. Awards & Press Bar */}
      <section className="bg-white border-b border-stone-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap justify-center gap-8 text-xs font-bold uppercase tracking-[0.16em] text-stone-600">
          <span className="inline-flex items-center gap-2"><FaAward className="text-amber-600 text-base" /> Times Food Best Indian 2026</span>
          <span className="inline-flex items-center gap-2"><FaStar className="text-amber-500 text-base" /> 4.9★ Zomato Gold Partner</span>
          <span className="inline-flex items-center gap-2"><FaAward className="text-amber-600 text-base" /> Condé Nast Top 30</span>
        </div>
      </section>

      {/* 3. Heritage Story & Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#C2410C]">Our Philosophy</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold leading-tight">
            Crafted Over Oak Embers, Never Rushed
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed">
            Every morning at 5 AM, our spice room roasts whole Kashmiri chilies, green cardamom, and black peppercorns from small family farms in Kerala. Our signature Dal Makhani rests over dying clay-oven coals for a full 24 hours before reaching your table.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-stone-200">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="font-serif text-2xl font-bold text-[#C2410C]">{s.val}</p>
                <p className="text-[10px] uppercase tracking-wider text-stone-500 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-stone-200 aspect-[4/3]">
          <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1100&q=80" alt="Spice Garden evening dining" className="w-full h-full object-cover" />
        </div>
      </section>

      {/* 4. Signatures */}
      <section className="bg-white border-y border-stone-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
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
            {SPICE_MENU.slice(0, 6).map((dish) => (
              <article key={dish.id} className="bg-[#FBF8F3] border border-stone-200 rounded-xl overflow-hidden flex flex-col">
                <img src={dish.image} alt={dish.name} className="w-full h-48 object-cover" />
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-bold uppercase mb-2">
                      <span className={dish.veg ? 'text-emerald-700' : 'text-rose-700'}>{dish.veg ? '● VEG' : '● NON-VEG'}</span>
                      <span className="inline-flex items-center gap-0.5 text-orange-600">{Array.from({ length: dish.spice }).map((_, i) => <FaFire key={i} />)}</span>
                    </div>
                    <h3 className="font-serif text-xl font-bold mb-1.5">{dish.name}</h3>
                    <p className="text-xs text-stone-600 leading-relaxed mb-4">{dish.desc}</p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-stone-200">
                    <span className="text-base font-bold text-[#C2410C]">{formatINR(dish.price)}</span>
                    <button type="button" onClick={() => onAddToCart(dish)} className="px-4 py-2 rounded-lg bg-[#1C1410] text-white text-xs font-bold hover:bg-[#C2410C] transition">
                      + Add to Order
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Chef's Tasting Menu */}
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

      {/* 6. Ambiance Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C2410C] mb-1">Atmosphere</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold">Inside the Dining Room</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {GALLERY.map((img, i) => (
            <div key={img} className="overflow-hidden rounded-xl border border-stone-200 h-56">
              <img src={img} alt={`Spice Garden ambiance ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
          ))}
        </div>
      </section>

      {/* 7. Diner Reviews */}
      <section className="bg-white border-y border-stone-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="font-serif text-3xl font-bold text-center mb-10">Voices from the Dining Room</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {DINER_REVIEWS.map((r) => (
              <div key={r.name} className="bg-[#FBF8F3] border border-stone-200 rounded-xl p-6">
                <p className="text-amber-500 text-sm mb-3">★★★★★</p>
                <p className="text-sm text-stone-700 leading-relaxed italic mb-4">“{r.text}”</p>
                <p className="text-xs font-bold text-[#1C1410]">{r.name}</p>
                <p className="text-[11px] text-stone-500">{r.source}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Private Dining & Catering Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-[#C2410C] text-white rounded-2xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-200 mb-2">Events &amp; Celebrations</p>
            <h2 className="font-serif text-3xl font-bold mb-2">Host Private Dinners &amp; Weddings</h2>
            <p className="text-sm text-orange-100 max-w-xl">From 12-guest family salons to 300-guest live tandoor catering — tailored menus by our Executive Chef.</p>
          </div>
          <Link to="/demos/restaurant/events" className="self-start lg:self-auto px-7 py-3.5 bg-white text-[#C2410C] text-xs font-bold uppercase tracking-[0.16em] hover:bg-amber-100 transition shrink-0">
            Explore Private Dining
          </Link>
        </div>
      </section>

      {/* 9. Gift Card & Supper Club Newsletter */}
      <section className="bg-[#1C1410] text-amber-50 py-14 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <FaGift className="mx-auto text-2xl text-amber-300 mb-3" />
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-2">Join the Supper Club</h2>
          <p className="text-xs sm:text-sm text-stone-400 mb-6">Get seasonal tasting menu previews, chef’s table invites, and ₹300 off your next online order.</p>
          <form onSubmit={handleJoin} className="flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto">
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" className="flex-1 px-4 py-3 bg-white text-stone-900 text-sm focus:outline-none" />
            <button type="submit" className="px-6 py-3 bg-[#C2410C] hover:bg-amber-500 hover:text-[#1C1410] text-white text-xs font-bold uppercase tracking-wider transition">
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* 10. Locations & Hours */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid md:grid-cols-2 gap-6">
        {LOCATIONS.map((l) => (
          <div key={l.id} className="bg-white border border-stone-200 rounded-2xl p-6 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <p className="font-serif text-2xl font-bold text-[#1C1410]">{l.name}</p>
              <p className="text-xs text-stone-600 flex items-center gap-2"><FaMapMarkerAlt className="text-[#C2410C]" /> {l.address}</p>
              <p className="text-xs text-stone-500 flex items-center gap-2"><FaClock className="text-[#C2410C]" /> Daily: {l.hours}</p>
              <p className="text-xs text-stone-500 flex items-center gap-2"><FaPhoneAlt className="text-[#C2410C]" /> {l.phone}</p>
            </div>
            <Link to="/demos/restaurant/reserve" className="self-start px-5 py-2.5 bg-[#1C1410] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#C2410C] transition">
              Reserve Here →
            </Link>
          </div>
        ))}
      </section>
    </div>
  );
};

export default SpiceHome;
