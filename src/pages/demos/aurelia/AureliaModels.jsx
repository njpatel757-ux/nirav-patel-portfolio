import { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FaSearch, FaBalanceScale, FaArrowRight } from 'react-icons/fa';
import { AURELIA_MODELS, formatINR } from './aureliaData';

const BODY_STYLES = ['All', 'Hypercar', 'Sports', 'Electric', 'SUV'];
const POWERTRAINS = ['All', 'Petrol', 'Hybrid', 'Electric'];

const AureliaModels = ({ compareIds, onToggleCompare }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [bodyFilter, setBodyFilter] = useState(searchParams.get('body') || 'All');
  const [powertrainFilter, setPowertrainFilter] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const paramBody = searchParams.get('body');
    if (paramBody && BODY_STYLES.includes(paramBody)) {
      setBodyFilter(paramBody);
    }
  }, [searchParams]);

  const handleBodyChange = (val) => {
    setBodyFilter(val);
    if (val === 'All') {
      searchParams.delete('body');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ body: val }, { replace: true });
    }
  };

  const filtered = useMemo(() => {
    let list = [...AURELIA_MODELS];
    if (bodyFilter !== 'All') list = list.filter((m) => m.bodyStyle === bodyFilter);
    if (powertrainFilter !== 'All') list = list.filter((m) => m.powertrain === powertrainFilter);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((m) => m.name.toLowerCase().includes(q) || m.series.toLowerCase().includes(q) || m.specs.engine.toLowerCase().includes(q));
    }
    if (sortBy === 'price-asc') list.sort((a, b) => a.basePrice - b.basePrice);
    if (sortBy === 'price-desc') list.sort((a, b) => b.basePrice - a.basePrice);
    if (sortBy === 'power-desc') list.sort((a, b) => b.specs.powerNum - a.specs.powerNum);
    return list;
  }, [bodyFilter, powertrainFilter, sortBy, query]);

  return (
    <div className="bg-[#F4F4F2] min-h-[75vh] pb-24">
      {/* Page Title Band */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12">
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#D5001C] mb-2">Model Finder</p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111111] mb-3">Aurelia Model Range</h1>
          <p className="text-neutral-600 max-w-2xl">
            Filter the complete lineup by body style and powertrain, compare technical data side by side, or jump straight into the configurator.
          </p>
        </div>
      </div>

      {/* Sticky Filter Toolbar */}
      <div className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {BODY_STYLES.map((style) => (
              <button
                key={style}
                type="button"
                onClick={() => handleBodyChange(style)}
                className={`px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] border transition-colors ${
                  bodyFilter === style
                    ? 'bg-[#111111] text-white border-[#111111]'
                    : 'bg-white text-neutral-600 border-neutral-300 hover:border-[#111111] hover:text-[#111111]'
                }`}
              >
                {style}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:flex-none">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-xs" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search model or engine..."
                className="w-full sm:w-52 pl-8 pr-3 py-2 text-xs border border-neutral-300 bg-white text-[#111111] placeholder-neutral-400 focus:outline-none focus:border-[#111111]"
              />
            </div>
            <select
              aria-label="Filter by powertrain"
              value={powertrainFilter}
              onChange={(e) => setPowertrainFilter(e.target.value)}
              className="px-3 py-2 text-xs border border-neutral-300 bg-white text-[#111111] focus:outline-none focus:border-[#111111]"
            >
              {POWERTRAINS.map((p) => (
                <option key={p} value={p}>{p === 'All' ? 'All Powertrains' : p}</option>
              ))}
            </select>
            <select
              aria-label="Sort models"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 text-xs border border-neutral-300 bg-white text-[#111111] focus:outline-none focus:border-[#111111]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="power-desc">Highest Output (PS)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-10">
        <p className="text-xs uppercase tracking-[0.16em] text-neutral-500 mb-6">
          Showing <strong className="text-[#111111]">{filtered.length}</strong> of {AURELIA_MODELS.length} models
        </p>

        {filtered.length === 0 ? (
          <div className="bg-white border border-neutral-200 p-12 text-center">
            <p className="text-lg font-bold text-[#111111] mb-2">No models match your filters</p>
            <p className="text-sm text-neutral-500 mb-6">Try clearing the search query or selecting another body style.</p>
            <button
              type="button"
              onClick={() => {
                handleBodyChange('All');
                setPowertrainFilter('All');
                setQuery('');
              }}
              className="px-6 py-2.5 bg-[#111111] text-white text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#D5001C] transition"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((car) => {
              const inCompare = compareIds.includes(car.id);
              return (
                <article key={car.id} className="bg-white border border-neutral-200 flex flex-col justify-between">
                  <div>
                    <Link to={`/demos/luxury-showroom/models/${car.slug}`} className="block relative h-56 overflow-hidden bg-neutral-100">
                      <img
                        src={car.heroImage}
                        alt={car.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#111111] text-white text-[10px] font-bold uppercase tracking-[0.14em]">
                        {car.bodyStyle}
                      </span>
                      <span className="absolute top-3 right-3 px-2.5 py-1 bg-white/95 text-[#111111] text-[10px] font-bold uppercase tracking-[0.12em]">
                        {car.powertrain}
                      </span>
                    </Link>

                    <div className="p-6">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-500 mb-1">{car.series}</p>
                      <h2 className="text-xl font-bold text-[#111111] mb-1">{car.name}</h2>
                      <p className="text-sm font-semibold text-neutral-700 mb-4">From {formatINR(car.basePrice)}</p>
                      <p className="text-xs text-neutral-500 leading-relaxed mb-5">{car.specs.engine}</p>

                      <div className="grid grid-cols-3 gap-2 py-3.5 border-y border-neutral-200 text-xs">
                        <div>
                          <span className="block text-neutral-400">Output</span>
                          <span className="font-bold text-[#111111]">{car.specs.power}</span>
                        </div>
                        <div>
                          <span className="block text-neutral-400">0–100 km/h</span>
                          <span className="font-bold text-[#111111]">{car.specs.zeroToHundred}</span>
                        </div>
                        <div>
                          <span className="block text-neutral-400">Top Speed</span>
                          <span className="font-bold text-[#111111]">{car.specs.topSpeed}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 space-y-2">
                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        to={`/demos/luxury-showroom/configurator/${car.slug}`}
                        className="py-2.5 bg-[#111111] text-white text-[11px] font-bold uppercase tracking-[0.14em] text-center hover:bg-[#D5001C] transition-colors"
                      >
                        Configure
                      </Link>
                      <Link
                        to={`/demos/luxury-showroom/models/${car.slug}`}
                        className="py-2.5 border border-neutral-300 text-[#111111] text-[11px] font-bold uppercase tracking-[0.14em] text-center hover:border-[#111111] transition-colors"
                      >
                        Explore
                      </Link>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleCompare(car.id)}
                      className={`w-full py-2 text-[11px] font-semibold uppercase tracking-[0.12em] border transition-colors ${
                        inCompare
                          ? 'bg-[#D5001C]/10 border-[#D5001C] text-[#D5001C]'
                          : 'border-neutral-200 text-neutral-600 hover:border-[#111111] hover:text-[#111111]'
                      }`}
                    >
                      {inCompare ? '✓ Selected for Compare' : '+ Compare'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Floating Compare Tray */}
      {compareIds.length > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-2xl bg-[#111111] text-white px-5 py-3.5 shadow-2xl flex items-center justify-between gap-4 border border-neutral-700">
          <div className="flex items-center gap-3 min-w-0">
            <FaBalanceScale className="text-[#D5001C] shrink-0" />
            <p className="text-xs sm:text-sm truncate">
              <strong>{compareIds.length}</strong> / 3 models selected for comparison
            </p>
          </div>
          <Link
            to="/demos/luxury-showroom/compare"
            className="shrink-0 inline-flex items-center gap-2 px-4 py-2 bg-[#D5001C] text-white text-[11px] font-bold uppercase tracking-[0.14em] hover:bg-white hover:text-[#111111] transition-colors"
          >
            Compare Now <FaArrowRight className="text-[10px]" />
          </Link>
        </div>
      )}
    </div>
  );
};

export default AureliaModels;
