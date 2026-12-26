import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  FaHeart,
  FaRegHeart,
  FaStar,
  FaTruck,
  FaUndo,
  FaShieldAlt,
  FaCheckCircle,
  FaArrowRight,
  FaChevronDown,
  FaChevronUp,
} from 'react-icons/fa';
import { STYLEHUB_PRODUCTS, formatPrice } from './stylehubData';

const CATEGORY_TILES = [
  { label: 'Dresses', count: '48 Styles', image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=700&q=80' },
  { label: 'Outerwear', count: '26 Styles', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700&q=80' },
  { label: 'Tops', count: '64 Styles', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=700&q=80' },
  { label: 'Footwear', count: '32 Styles', image: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=700&q=80' },
];

const REVIEWS = [
  { name: 'Ananya Verma', city: 'Mumbai', item: 'Silk Wrap Evening Dress', text: 'The silk weight and drape easily rival designer boutiques at triple the price. Delivered in 2 days!' },
  { name: 'Rohan Kulkarni', city: 'Bengaluru', item: 'Tailored Wool Blend Blazer', text: 'Razor-sharp shoulders and breathable lining. My new go-to for client pitches and dinners.' },
  { name: 'Priya Shah', city: 'Ahmedabad', item: 'Linen Oversized Shirt', text: 'Ordered three colors after the first one arrived. Effortless fit and zero shrinkage after washing.' },
];

const FAQS = [
  { q: 'How fast is express delivery across India?', a: 'Metro orders dispatch within 24 hours and arrive in 2–3 business days. Free shipping applies automatically on orders ₹999+.' },
  { q: 'What is your return & exchange policy?', a: 'Enjoy 30-day hassle-free returns and instant size exchanges with complimentary doorstep pickup.' },
  { q: 'Do you support Cash on Delivery (COD)?', a: 'Yes, COD is available across 18,000+ pincodes alongside UPI, cards, and no-cost EMI.' },
];

const STATS = [
  { value: '120K+', label: 'Orders Delivered' },
  { value: '4.8★', label: 'Verified Rating' },
  { value: '45+', label: 'Partner Labels' },
  { value: '28', label: 'States Shipped' },
];

const StyleHubHome = ({ wishlistIds, onToggleWishlist }) => {
  const [secondsLeft, setSecondsLeft] = useState(5 * 3600 + 42 * 60 + 18);
  const [email, setEmail] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSecondsLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success('Subscribed! Use code WELCOME15 at checkout for 15% off.');
    setEmail('');
  };

  return (
    <div className="bg-white text-[#141414]">
      {/* 1. Editorial Hero Campaign */}
      <section className="relative bg-[#F7F5F2] border-b border-stone-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 py-14 lg:py-20">
            <span className="inline-block px-3 py-1 bg-[#8B1E5B] text-white text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
              Autumn / Winter 2026
            </span>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.03] mb-5">
              Modern Tailoring, Everyday Ease.
            </h1>
            <p className="text-stone-600 leading-relaxed mb-8 max-w-md">
              Discover silk evening silhouettes, European flax linen, and Italian calfskin essentials crafted to outlast seasonal trends.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/demos/ecommerce/shop" className="px-7 py-3.5 bg-[#141414] text-white text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#8B1E5B] transition">
                Shop Collection
              </Link>
              <Link to="/demos/ecommerce/shop?cat=Dresses" className="px-7 py-3.5 border border-[#141414] text-[#141414] text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#141414] hover:text-white transition">
                Explore Dresses
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7 py-6 lg:py-10">
            <div className="aspect-[16/11] overflow-hidden bg-stone-200">
              <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1400&q=85" alt="StyleHub seasonal fashion campaign" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Flash Sale Countdown Strip */}
      <section className="bg-[#8B1E5B] text-white py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="text-[11px] uppercase tracking-[0.2em] text-pink-200 font-semibold">Flash Event · Extra 25% Off</p>
            <p className="text-lg font-bold">Use code <span className="font-mono bg-white/15 px-2 py-0.5 rounded">FESTIVE25</span> on orders ₹4,999+</p>
          </div>
          <div className="flex items-center gap-2 font-mono text-sm font-bold">
            <span className="px-3 py-1.5 bg-white text-[#8B1E5B] rounded">{hrs}h</span>
            <span className="px-3 py-1.5 bg-white text-[#8B1E5B] rounded">{mins}m</span>
            <span className="px-3 py-1.5 bg-white text-[#8B1E5B] rounded">{secs}s</span>
          </div>
        </div>
      </section>

      {/* 3. Stats & Proof Strip */}
      <section className="border-b border-stone-200 py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {STATS.map((s) => (
            <div key={s.label}>
              <p className="text-2xl sm:text-3xl font-black text-[#141414]">{s.value}</p>
              <p className="text-[11px] uppercase tracking-[0.16em] text-stone-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Category Tiles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#8B1E5B] font-bold mb-1">Curated Departments</p>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">Shop by Category</h2>
          </div>
          <Link to="/demos/ecommerce/shop" className="text-xs font-bold uppercase tracking-[0.14em] text-[#8B1E5B] inline-flex items-center gap-1.5">
            View All <FaArrowRight className="text-[10px]" />
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORY_TILES.map((c) => (
            <Link key={c.label} to={`/demos/ecommerce/shop?cat=${c.label}`} className="group relative h-64 overflow-hidden bg-stone-100">
              <img src={c.image} alt={c.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <span className="block text-[10px] uppercase tracking-wider text-stone-200">{c.count}</span>
                <span className="text-xl font-bold">{c.label}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Trending Arrivals */}
      <section className="bg-[#F7F5F2] border-y border-stone-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#8B1E5B] font-bold mb-1">Editor’s Edit</p>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">Trending This Week</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {STYLEHUB_PRODUCTS.map((p) => {
              const saved = wishlistIds.includes(p.id);
              const off = Math.round(((p.mrp - p.price) / p.mrp) * 100);
              return (
                <article key={p.id} className="group bg-white border border-stone-200 flex flex-col">
                  <div className="relative aspect-[4/5] overflow-hidden bg-stone-100">
                    <Link to={`/demos/ecommerce/product/${p.slug}`}>
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </Link>
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#141414] text-white text-[10px] font-bold uppercase tracking-wider">{p.tag}</span>
                    <button type="button" aria-label="Toggle wishlist" onClick={() => onToggleWishlist(p.id)} className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 flex items-center justify-center shadow">
                      {saved ? <FaHeart className="text-[#8B1E5B] text-sm" /> : <FaRegHeart className="text-stone-600 text-sm" />}
                    </button>
                    <span className="absolute bottom-3 left-3 px-2 py-0.5 bg-white/95 text-[11px] font-semibold inline-flex items-center gap-1">
                      <FaStar className="text-amber-500 text-[10px]" /> {p.rating} ({p.reviewsCount})
                    </span>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-stone-500">{p.brand}</p>
                      <Link to={`/demos/ecommerce/product/${p.slug}`}>
                        <h3 className="text-sm font-bold text-[#141414] hover:text-[#8B1E5B] mt-0.5">{p.name}</h3>
                      </Link>
                    </div>
                    <div className="flex items-baseline gap-2 mt-2">
                      <span className="text-sm font-black">{formatPrice(p.price)}</span>
                      <span className="text-xs text-stone-400 line-through">{formatPrice(p.mrp)}</span>
                      <span className="text-xs font-bold text-emerald-700">{off}% OFF</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Shop The Look Editorial Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 overflow-hidden bg-stone-100 aspect-[4/3]">
          <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&q=80" alt="Curated StyleHub Capsule Wardrobe" className="w-full h-full object-cover" />
        </div>
        <div className="lg:col-span-6 space-y-5">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#8B1E5B] font-bold">Lookbook · Capsule 04</p>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">Shop the Complete Evening Edit</h2>
          <p className="text-sm text-stone-600 leading-relaxed">
            Pair our signature mulberry silk wrap dress with structured vegan-leather carry and brushed gold accents — effortlessly styled from gallery opening to midnight dinner.
          </p>
          <div className="space-y-3 border-y border-stone-200 py-5">
            {STYLEHUB_PRODUCTS.slice(0, 3).map((item) => (
              <Link key={item.id} to={`/demos/ecommerce/product/${item.slug}`} className="flex items-center justify-between gap-3 group">
                <div className="flex items-center gap-3">
                  <img src={item.image} alt={item.name} className="w-12 h-12 object-cover border border-stone-200" />
                  <div>
                    <p className="text-xs font-bold text-[#141414] group-hover:text-[#8B1E5B]">{item.name}</p>
                    <p className="text-[11px] text-stone-500">{item.brand}</p>
                  </div>
                </div>
                <span className="text-xs font-bold">{formatPrice(item.price)} →</span>
              </Link>
            ))}
          </div>
          <Link to="/demos/ecommerce/shop" className="inline-block px-7 py-3.5 bg-[#141414] hover:bg-[#8B1E5B] text-white text-xs font-bold uppercase tracking-[0.16em] transition">
            Explore Full Lookbook
          </Link>
        </div>
      </section>

      {/* 7. Customer Stories */}
      <section className="bg-[#F7F5F2] border-y border-stone-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#8B1E5B] font-bold mb-1">Verified Buyers</p>
            <h2 className="text-3xl font-black tracking-tight">Loved Across India</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {REVIEWS.map((r) => (
              <div key={r.name} className="bg-white border border-stone-200 p-6">
                <p className="text-amber-500 text-sm mb-3">★★★★★</p>
                <p className="text-sm text-stone-700 leading-relaxed mb-4">“{r.text}”</p>
                <p className="text-xs font-bold text-[#141414]">{r.name} <span className="font-normal text-stone-500">· {r.city}</span></p>
                <p className="text-[11px] text-[#8B1E5B] font-semibold mt-0.5">Verified: {r.item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. VIP Newsletter Drop */}
      <section className="bg-[#141414] text-white py-14 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-[11px] uppercase tracking-[0.24em] text-amber-300 font-bold mb-2">Private Access</p>
          <h2 className="text-2xl sm:text-3xl font-black mb-3">Unlock 15% Off Your First Order</h2>
          <p className="text-xs sm:text-sm text-stone-400 mb-6">Join our insider list for early access to limited-run drops and private seasonal sales.</p>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto">
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" className="flex-1 px-4 py-3 bg-white text-stone-900 text-sm focus:outline-none" />
            <button type="submit" className="px-6 py-3 bg-[#8B1E5B] hover:bg-amber-500 hover:text-[#141414] text-white text-xs font-bold uppercase tracking-wider transition">
              Join Now
            </button>
          </form>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-2xl sm:text-3xl font-black text-center mb-8">Shopping FAQs</h2>
        <div className="border-t border-stone-200">
          {FAQS.map((f, idx) => (
            <div key={f.q} className="border-b border-stone-200">
              <button type="button" onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)} className="w-full py-4 flex items-center justify-between text-left gap-3">
                <span className="text-sm font-bold text-[#141414]">{f.q}</span>
                {openFaq === idx ? <FaChevronUp className="text-xs text-stone-500" /> : <FaChevronDown className="text-xs text-stone-500" />}
              </button>
              {openFaq === idx && <p className="pb-4 text-xs sm:text-sm text-stone-600 leading-relaxed">{f.a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* 10. Trust Strip */}
      <section className="bg-[#F7F5F2] border-t border-stone-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {[
            { icon: FaTruck, title: 'Express Delivery', desc: 'Free shipping over ₹999' },
            { icon: FaUndo, title: '30-Day Returns', desc: 'Doorstep pickup included' },
            { icon: FaCheckCircle, title: '100% Authentic', desc: 'Direct designer sourcing' },
            { icon: FaShieldAlt, title: 'Secure Checkout', desc: 'UPI, Cards & COD' },
          ].map((item) => (
            <div key={item.title} className="p-3">
              <item.icon className="mx-auto text-xl text-[#8B1E5B] mb-2.5" />
              <h3 className="text-sm font-bold text-[#141414]">{item.title}</h3>
              <p className="text-xs text-stone-500 mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default StyleHubHome;
