import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaRegHeart, FaStar, FaTruck, FaUndo, FaShieldAlt, FaCheckCircle, FaArrowRight } from 'react-icons/fa';
import { STYLEHUB_PRODUCTS, formatPrice } from './stylehubData';

const CATEGORY_TILES = [
  { label: 'Dresses', image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=700&q=80' },
  { label: 'Outerwear', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700&q=80' },
  { label: 'Tops', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=700&q=80' },
  { label: 'Footwear', image: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=700&q=80' },
];

const StyleHubHome = ({ wishlistIds, onToggleWishlist }) => {
  const [secondsLeft, setSecondsLeft] = useState(5 * 3600 + 42 * 60 + 18);

  useEffect(() => {
    const id = setInterval(() => setSecondsLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="bg-white text-[#141414]">
      {/* Editorial Fashion Hero */}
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
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1400&q=85"
                alt="StyleHub seasonal fashion campaign"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Flash Sale Countdown Banner */}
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

      {/* Category Tiles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">Shop by Category</h2>
          <Link to="/demos/ecommerce/shop" className="text-xs font-bold uppercase tracking-[0.14em] text-[#8B1E5B] inline-flex items-center gap-1.5">
            View All <FaArrowRight className="text-[10px]" />
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORY_TILES.map((c) => (
            <Link key={c.label} to={`/demos/ecommerce/shop?cat=${c.label}`} className="group relative h-64 overflow-hidden bg-stone-100">
              <img src={c.image} alt={c.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 text-white text-xl font-bold">{c.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending Arrivals */}
      <section className="bg-[#F7F5F2] border-y border-stone-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#8B1E5B] font-bold mb-1">Editor’s Edit</p>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">Trending This Week</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {STYLEHUB_PRODUCTS.slice(0, 6).map((p) => {
              const saved = wishlistIds.includes(p.id);
              const off = Math.round(((p.mrp - p.price) / p.mrp) * 100);
              return (
                <article key={p.id} className="group bg-white border border-stone-200 flex flex-col">
                  <div className="relative aspect-[4/5] overflow-hidden bg-stone-100">
                    <Link to={`/demos/ecommerce/product/${p.slug}`}>
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </Link>
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#141414] text-white text-[10px] font-bold uppercase tracking-wider">{p.tag}</span>
                    <button
                      type="button"
                      aria-label="Toggle wishlist"
                      onClick={() => onToggleWishlist(p.id)}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 flex items-center justify-center shadow"
                    >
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

      {/* Trust & Promise Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
        {[
          { icon: FaTruck, title: 'Express Delivery', desc: 'Free shipping over ₹999' },
          { icon: FaUndo, title: '30-Day Returns', desc: 'Doorstep pickup included' },
          { icon: FaCheckCircle, title: '100% Authentic', desc: 'Direct designer sourcing' },
          { icon: FaShieldAlt, title: 'Secure Checkout', desc: 'UPI, Cards & COD' },
        ].map((item) => (
          <div key={item.title} className="p-4">
            <item.icon className="mx-auto text-xl text-[#8B1E5B] mb-2.5" />
            <h3 className="text-sm font-bold text-[#141414]">{item.title}</h3>
            <p className="text-xs text-stone-500 mt-1">{item.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default StyleHubHome;
