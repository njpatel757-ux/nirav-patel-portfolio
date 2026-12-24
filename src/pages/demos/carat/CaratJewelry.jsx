import { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FaHeart, FaRegHeart, FaSearch } from 'react-icons/fa';
import { JEWELRY_ITEMS, formatDiamondPrice } from './caratData';

const CATEGORIES = ['All', 'Rings', 'Necklaces', 'Earrings', 'Bracelets'];

const CaratJewelry = ({ wishlistIds, onToggleWishlist }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState(searchParams.get('cat') || 'All');
  const [onlyWishlist, setOnlyWishlist] = useState(searchParams.get('view') === 'wishlist');
  const [sortBy, setSortBy] = useState('featured');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const paramCat = searchParams.get('cat');
    if (paramCat && CATEGORIES.includes(paramCat)) setCategory(paramCat);
    setOnlyWishlist(searchParams.get('view') === 'wishlist');
  }, [searchParams]);

  const handleCatChange = (val) => {
    setCategory(val);
    setOnlyWishlist(false);
    if (val === 'All') {
      searchParams.delete('cat');
      searchParams.delete('view');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ cat: val }, { replace: true });
    }
  };

  const filtered = useMemo(() => {
    let list = [...JEWELRY_ITEMS];
    if (onlyWishlist) list = list.filter((i) => wishlistIds.includes(i.id));
    if (category !== 'All') list = list.filter((i) => i.category === category);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((i) => i.name.toLowerCase().includes(q) || i.collection.toLowerCase().includes(q));
    }
    if (sortBy === 'price-asc') list.sort((a, b) => a.basePrice - b.basePrice);
    if (sortBy === 'price-desc') list.sort((a, b) => b.basePrice - a.basePrice);
    return list;
  }, [category, onlyWishlist, wishlistIds, query, sortBy]);

  return (
    <div className="bg-[#FAF9F6] min-h-[75vh] pb-20">
      <div className="bg-white border-b border-[#E7E2D8] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#0F5C5C] mb-2">
            {onlyWishlist ? 'Saved Favorites' : 'Fine Jewelry Collection'}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#1C1917] mb-3">
            {onlyWishlist ? 'Your Wishlist' : 'Handcrafted Creations'}
          </h1>
          <p className="text-stone-500 text-sm max-w-xl mx-auto">
            Select any creation to customize metal finish, choose ring size, and review independent grading certificates.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border-b border-[#E7E2D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => handleCatChange(c)}
                className={`px-4 py-2 text-[11px] uppercase tracking-[0.16em] border transition ${
                  category === c && !onlyWishlist
                    ? 'bg-[#0F5C5C] text-white border-[#0F5C5C]'
                    : 'bg-white text-stone-600 border-[#E7E2D8] hover:border-[#0F5C5C]'
                }`}
              >
                {c}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setOnlyWishlist((w) => !w)}
              className={`px-4 py-2 text-[11px] uppercase tracking-[0.16em] border transition inline-flex items-center gap-1.5 ${
                onlyWishlist
                  ? 'bg-[#1C1917] text-white border-[#1C1917]'
                  : 'bg-white text-stone-600 border-[#E7E2D8] hover:border-[#1C1917]'
              }`}
            >
              <FaHeart className="text-[10px]" /> Wishlist ({wishlistIds.length})
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-xs" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search jewelry..."
                className="pl-8 pr-3 py-2 text-xs border border-[#E7E2D8] bg-white text-[#1C1917] focus:outline-none focus:border-[#0F5C5C]"
              />
            </div>
            <select
              aria-label="Sort jewelry"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 text-xs border border-[#E7E2D8] bg-white text-[#1C1917] focus:outline-none focus:border-[#0F5C5C]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
        {filtered.length === 0 ? (
          <div className="bg-white border border-[#E7E2D8] p-12 text-center">
            <p className="font-serif text-xl text-[#1C1917] mb-2">No pieces found</p>
            <p className="text-sm text-stone-500 mb-6">
              {onlyWishlist ? 'Save your favorite pieces using the heart icon.' : 'Try adjusting your filters or search term.'}
            </p>
            <button
              type="button"
              onClick={() => {
                handleCatChange('All');
                setQuery('');
              }}
              className="px-6 py-2.5 bg-[#0F5C5C] text-white text-xs uppercase tracking-[0.16em]"
            >
              Show All Jewelry
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => {
              const saved = wishlistIds.includes(item.id);
              return (
                <article key={item.id} className="group bg-white border border-[#E7E2D8] flex flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#FAF9F6]">
                    <Link to={`/demos/diamond-atelier/jewelry/${item.slug}`}>
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </Link>
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(item.id)}
                      aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 border border-[#E7E2D8] flex items-center justify-center text-[#0F5C5C]"
                    >
                      {saved ? <FaHeart /> : <FaRegHeart />}
                    </button>
                    <span className="absolute bottom-3 left-3 px-2.5 py-1 bg-white/95 text-[10px] uppercase tracking-[0.14em] text-stone-700">
                      {item.cert.split(' ')[0]} Certified
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-stone-500 mb-1">{item.collection}</p>
                      <Link to={`/demos/diamond-atelier/jewelry/${item.slug}`}>
                        <h2 className="font-serif text-xl text-[#1C1917] hover:text-[#0F5C5C] transition mb-2">{item.name}</h2>
                      </Link>
                      <p className="text-xs text-stone-500 mb-4">{item.carat} · {item.color} · {item.clarity}</p>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-[#EFECE6]">
                      <span className="text-base font-semibold text-[#1C1917]">{formatDiamondPrice(item.basePrice)}</span>
                      <Link
                        to={`/demos/diamond-atelier/jewelry/${item.slug}`}
                        className="text-[11px] uppercase tracking-[0.16em] text-[#0F5C5C] font-semibold hover:text-[#1C1917]"
                      >
                        Customize →
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default CaratJewelry;
