import { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FaHeart, FaRegHeart, FaStar, FaSearch } from 'react-icons/fa';
import { STYLEHUB_PRODUCTS, formatPrice } from './stylehubData';

const CATEGORIES = ['All', 'Dresses', 'Outerwear', 'Tops', 'Bottoms', 'Footwear', 'Accessories'];

const StyleHubShop = ({ wishlistIds, onToggleWishlist }) => {
  const [searchParams] = useSearchParams();
  const [category, setCategory] = useState(searchParams.get('cat') || 'All');
  const [onlyWishlist, setOnlyWishlist] = useState(searchParams.get('view') === 'wishlist');
  const [maxPrice, setMaxPrice] = useState(8000);
  const [sortBy, setSortBy] = useState('featured');
  const [query, setQuery] = useState('');

  useEffect(() => {
    setCategory(searchParams.get('cat') || 'All');
    setOnlyWishlist(searchParams.get('view') === 'wishlist');
  }, [searchParams]);

  const filtered = useMemo(() => {
    let list = STYLEHUB_PRODUCTS.filter((p) => {
      if (onlyWishlist && !wishlistIds.includes(p.id)) return false;
      if (category !== 'All' && p.category !== category) return false;
      if (p.price > maxPrice) return false;
      if (query.trim() && !p.name.toLowerCase().includes(query.toLowerCase()) && !p.brand.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating-desc') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [onlyWishlist, wishlistIds, category, maxPrice, query, sortBy]);

  return (
    <div className="bg-[#F7F5F2] min-h-[75vh] pb-20">
      <div className="bg-white border-b border-stone-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8B1E5B] mb-1">
              {onlyWishlist ? 'Saved Favorites' : 'Catalog'}
            </p>
            <h1 className="text-3xl font-black tracking-tight">
              {onlyWishlist ? 'Your Wishlist' : category === 'All' ? 'All Apparel & Footwear' : category}
            </h1>
          </div>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-3 py-2 border border-stone-300 bg-white text-xs font-semibold">
            <option value="featured">Sort: Recommended</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating-desc">Customer Rating</option>
          </select>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 grid lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-3 bg-white border border-stone-200 p-5 space-y-5 lg:sticky lg:top-20">
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-xs" />
            <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search brand or item..." className="w-full pl-8 pr-3 py-2 border border-stone-300 text-xs text-stone-900" />
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-2">Category</p>
            <div className="flex flex-col gap-1">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => { setCategory(c); setOnlyWishlist(false); }}
                  className={`text-left px-3 py-1.5 text-xs transition ${
                    category === c && !onlyWishlist ? 'bg-[#141414] text-white font-bold' : 'text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="font-bold text-stone-600">Max Price</span>
              <span className="font-bold text-[#8B1E5B]">{formatPrice(maxPrice)}</span>
            </div>
            <input type="range" min={1500} max={8000} step={500} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="w-full accent-[#8B1E5B]" />
          </div>

          <label className="flex items-center gap-2 text-xs font-semibold text-stone-700 cursor-pointer pt-2 border-t border-stone-100">
            <input type="checkbox" checked={onlyWishlist} onChange={(e) => setOnlyWishlist(e.target.checked)} className="accent-[#8B1E5B]" />
            Wishlist Only ({wishlistIds.length})
          </label>
        </aside>

        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="bg-white border border-stone-200 p-12 text-center">
              <p className="font-bold text-lg mb-2">No products match your filters</p>
              <button type="button" onClick={() => { setCategory('All'); setOnlyWishlist(false); setMaxPrice(8000); setQuery(''); }} className="px-5 py-2 bg-[#141414] text-white text-xs font-bold uppercase">
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((p) => {
                const saved = wishlistIds.includes(p.id);
                const off = Math.round(((p.mrp - p.price) / p.mrp) * 100);
                return (
                  <article key={p.id} className="group bg-white border border-stone-200 flex flex-col">
                    <div className="relative aspect-[4/5] overflow-hidden bg-stone-100">
                      <Link to={`/demos/ecommerce/product/${p.slug}`}>
                        <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </Link>
                      <button type="button" aria-label="Wishlist" onClick={() => onToggleWishlist(p.id)} className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 flex items-center justify-center shadow">
                        {saved ? <FaHeart className="text-[#8B1E5B] text-sm" /> : <FaRegHeart className="text-stone-600 text-sm" />}
                      </button>
                      <span className="absolute bottom-3 left-3 px-2 py-0.5 bg-white/95 text-[11px] font-semibold inline-flex items-center gap-1">
                        <FaStar className="text-amber-500 text-[10px]" /> {p.rating}
                      </span>
                    </div>
                    <div className="p-4">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-stone-500">{p.brand}</p>
                      <Link to={`/demos/ecommerce/product/${p.slug}`}>
                        <h2 className="text-sm font-bold text-[#141414] hover:text-[#8B1E5B] mt-0.5">{p.name}</h2>
                      </Link>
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
          )}
        </div>
      </div>
    </div>
  );
};

export default StyleHubShop;
