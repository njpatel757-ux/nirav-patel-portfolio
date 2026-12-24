import { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FaHeart, FaRegHeart, FaCheckCircle, FaThLarge, FaList, FaMapMarkerAlt, FaUserCheck } from 'react-icons/fa';
import { CITIES } from './auraData';

const INTENTS = ['All', 'Buy', 'Rent', 'New Projects', 'Commercial'];
const BHK_OPTIONS = ['All', '1', '2', '3', '4'];

const AuraListings = ({ properties, shortlistIds, onToggleShortlist }) => {
  const [searchParams] = useSearchParams();
  const [intent, setIntent] = useState(searchParams.get('intent') || 'All');
  const [city, setCity] = useState(searchParams.get('city') || 'All Cities');
  const [bhk, setBhk] = useState('All');
  const [ownerOnly, setOwnerOnly] = useState(false);
  const [onlyShortlist, setOnlyShortlist] = useState(searchParams.get('view') === 'shortlist');
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState('list');

  useEffect(() => {
    setIntent(searchParams.get('intent') || 'All');
    setCity(searchParams.get('city') || 'All Cities');
    setQuery(searchParams.get('q') || '');
    setOnlyShortlist(searchParams.get('view') === 'shortlist');
  }, [searchParams]);

  const filtered = useMemo(() => {
    let list = [...properties];
    if (onlyShortlist) list = list.filter((p) => shortlistIds.includes(p.id));
    if (intent !== 'All') list = list.filter((p) => p.intent === intent);
    if (city !== 'All Cities') list = list.filter((p) => p.city === city);
    if (bhk !== 'All') list = list.filter((p) => p.bhk === Number(bhk));
    if (ownerOnly) list = list.filter((p) => p.ownerDirect);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.locality.toLowerCase().includes(q) ||
          p.city.toLowerCase().includes(q) ||
          p.type.toLowerCase().includes(q)
      );
    }
    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sortBy === 'area-desc') list.sort((a, b) => b.area - a.area);
    return list;
  }, [properties, onlyShortlist, shortlistIds, intent, city, bhk, ownerOnly, query, sortBy]);

  return (
    <div className="bg-[#F4F6F9] min-h-[75vh] pb-16">
      <div className="bg-white border-b border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {onlyShortlist ? 'Your Shortlisted Properties' : `${intent === 'All' ? 'All Properties' : intent} in ${city}`}
            </h1>
            <p className="text-xs text-slate-500 mt-1">{filtered.length} verified listings available</p>
          </div>
          <div className="flex items-center gap-3">
            <select
              aria-label="Sort listings"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700"
            >
              <option value="featured">Sort: Relevance</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="area-desc">Largest Area (sq ft)</option>
            </select>
            <div className="inline-flex border border-slate-300 rounded-lg overflow-hidden bg-white">
              <button type="button" aria-label="List view" onClick={() => setViewMode('list')} className={`p-2 ${viewMode === 'list' ? 'bg-[#0052CC] text-white' : 'text-slate-600'}`}>
                <FaList className="text-xs" />
              </button>
              <button type="button" aria-label="Grid view" onClick={() => setViewMode('grid')} className={`p-2 ${viewMode === 'grid' ? 'bg-[#0052CC] text-white' : 'text-slate-600'}`}>
                <FaThLarge className="text-xs" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Filter Sidebar */}
        <aside className="lg:col-span-3 bg-white border border-slate-200 rounded-xl p-5 space-y-5 lg:sticky lg:top-20">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-slate-900">Filters</h2>
            <button
              type="button"
              onClick={() => { setIntent('All'); setCity('All Cities'); setBhk('All'); setOwnerOnly(false); setOnlyShortlist(false); setQuery(''); }}
              className="text-xs font-semibold text-[#0052CC] hover:underline"
            >
              Clear All
            </button>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Search</label>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Locality or project..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Listing Type</label>
            <div className="flex flex-wrap gap-1.5">
              {INTENTS.map((i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIntent(i)}
                  className={`px-2.5 py-1 rounded text-[11px] font-semibold border transition ${
                    intent === i ? 'bg-[#0052CC] text-white border-[#0052CC]' : 'border-slate-200 text-slate-600 hover:border-[#0052CC]'
                  }`}
                >
                  {i}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">City</label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs text-slate-800"
            >
              {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">BHK Configuration</label>
            <div className="grid grid-cols-5 gap-1">
              {BHK_OPTIONS.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBhk(b)}
                  className={`py-1.5 rounded text-xs font-bold border ${
                    bhk === b ? 'bg-[#0052CC] text-white border-[#0052CC]' : 'border-slate-200 text-slate-600'
                  }`}
                >
                  {b === 'All' ? 'All' : `${b}`}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100">
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input type="checkbox" checked={ownerOnly} onChange={(e) => setOwnerOnly(e.target.checked)} className="accent-[#0052CC]" />
              Owner Direct Only (Zero Brokerage)
            </label>
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input type="checkbox" checked={onlyShortlist} onChange={(e) => setOnlyShortlist(e.target.checked)} className="accent-[#0052CC]" />
              Show Shortlist Only ({shortlistIds.length})
            </label>
          </div>
        </aside>

        {/* Results */}
        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
              <p className="text-lg font-extrabold text-slate-900 mb-1">No matching properties</p>
              <p className="text-sm text-slate-500">Try clearing a filter or broadening your city selection.</p>
            </div>
          ) : (
            <div className={viewMode === 'grid' ? 'grid sm:grid-cols-2 gap-5' : 'space-y-4'}>
              {filtered.map((prop) => {
                const saved = shortlistIds.includes(prop.id);
                return (
                  <article
                    key={prop.id}
                    className={`bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition ${
                      viewMode === 'list' ? 'flex flex-col sm:flex-row' : 'flex flex-col'
                    }`}
                  >
                    <div className={`relative bg-slate-100 shrink-0 ${viewMode === 'list' ? 'sm:w-72 h-52 sm:h-auto' : 'h-48'}`}>
                      <Link to={`/demos/aura-estates/property/${prop.slug}`}>
                        <img src={prop.image} alt={prop.title} className="w-full h-full object-cover" />
                      </Link>
                      <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-bold uppercase inline-flex items-center gap-1">
                        <FaCheckCircle className="text-[9px]" /> RERA
                      </span>
                      <button
                        type="button"
                        aria-label="Toggle shortlist"
                        onClick={() => onToggleShortlist(prop.id)}
                        className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/95 flex items-center justify-center shadow"
                      >
                        {saved ? <FaHeart className="text-rose-500 text-sm" /> : <FaRegHeart className="text-slate-500 text-sm" />}
                      </button>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                          <div className="flex items-baseline gap-2">
                            <span className="text-xl font-extrabold text-slate-900">{prop.priceLabel}</span>
                            <span className="text-xs text-slate-500">{prop.pricePerSqft}</span>
                          </div>
                          {prop.ownerDirect && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-50 text-[#0052CC] text-[10px] font-bold">
                              <FaUserCheck /> Owner Direct
                            </span>
                          )}
                        </div>
                        <Link to={`/demos/aura-estates/property/${prop.slug}`}>
                          <h2 className="text-base font-bold text-slate-900 hover:text-[#0052CC] transition mb-1">{prop.title}</h2>
                        </Link>
                        <p className="text-xs text-slate-500 flex items-center gap-1 mb-3">
                          <FaMapMarkerAlt className="text-slate-400" /> {prop.locality}, {prop.city}
                        </p>

                        <div className="grid grid-cols-3 gap-2 py-2.5 px-3 rounded-lg bg-[#F4F6F9] text-xs mb-3">
                          <div>
                            <span className="block text-[10px] text-slate-500">Carpet Area</span>
                            <strong className="text-slate-800">{prop.area} sq ft</strong>
                          </div>
                          <div>
                            <span className="block text-[10px] text-slate-500">Furnishing</span>
                            <strong className="text-slate-800">{prop.furnishing}</strong>
                          </div>
                          <div>
                            <span className="block text-[10px] text-slate-500">Status</span>
                            <strong className="text-slate-800">{prop.status}</strong>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
                        <span className="text-xs text-slate-500">{prop.agent.name}</span>
                        <div className="flex gap-2">
                          <Link
                            to={`/demos/aura-estates/property/${prop.slug}`}
                            className="px-4 py-2 rounded-lg border border-[#0052CC] text-[#0052CC] text-xs font-bold hover:bg-blue-50 transition"
                          >
                            View Details
                          </Link>
                          <Link
                            to={`/demos/aura-estates/property/${prop.slug}#contact-agent`}
                            className="px-4 py-2 rounded-lg bg-[#0052CC] text-white text-xs font-bold hover:bg-[#0041A8] transition"
                          >
                            Contact {prop.ownerDirect ? 'Owner' : 'Agent'}
                          </Link>
                        </div>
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

export default AuraListings;
