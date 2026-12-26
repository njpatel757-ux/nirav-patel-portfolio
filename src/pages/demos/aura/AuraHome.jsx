import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSearch, FaHeart, FaRegHeart, FaShieldAlt, FaCheckCircle, FaCalculator, FaArrowRight, FaBuilding } from 'react-icons/fa';
import { CITIES, POPULAR_CITY_CARDS } from './auraData';

const TABS = ['Buy', 'Rent', 'New Projects', 'Commercial'];

const AuraHome = ({ properties, shortlistIds, onToggleShortlist }) => {
  const navigate = useNavigate();
  const [intent, setIntent] = useState('Buy');
  const [city, setCity] = useState('All Cities');
  const [query, setQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set('intent', intent);
    if (city !== 'All Cities') params.set('city', city);
    if (query.trim()) params.set('q', query.trim());
    navigate(`/demos/aura-estates/listings?${params.toString()}`);
  };

  const featured = properties.filter((p) => p.featured).slice(0, 4);

  return (
    <div className="bg-[#F4F6F9]">
      {/* 99acres / Housing Style Search Hero */}
      <section className="relative bg-[#0B3B8C] text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1600&q=80"
          alt="Modern residential skyline"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20 text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold mb-4">
            <FaShieldAlt className="text-emerald-300" /> 100% RERA-Verified Listings Across 5 Major Cities
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-3">
            Find a Home You’ll Love to Live In
          </h1>
          <p className="text-blue-100 text-sm sm:text-base mb-8">
            Search verified apartments, villas, commercial offices, and new launch projects with zero guesswork.
          </p>

          {/* Tabbed Search Card */}
          <div className="bg-white text-slate-900 rounded-2xl shadow-2xl overflow-hidden text-left">
            <div className="flex overflow-x-auto border-b border-slate-200 bg-slate-50 px-2">
              {TABS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setIntent(t)}
                  className={`px-5 py-3.5 text-sm font-bold whitespace-nowrap border-b-2 transition ${
                    intent === t
                      ? 'border-[#0052CC] text-[#0052CC] bg-white'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <form onSubmit={handleSearch} className="p-4 sm:p-5 grid sm:grid-cols-12 gap-3 items-center">
              <div className="sm:col-span-3">
                <select
                  aria-label="Select city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-800 focus:outline-none focus:border-[#0052CC]"
                >
                  {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="sm:col-span-6 relative">
                <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search locality, project name, or 3 BHK..."
                  className="w-full pl-9 pr-4 py-3 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#0052CC]"
                />
              </div>
              <div className="sm:col-span-3">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#0052CC] hover:bg-[#0041A8] text-white text-sm font-bold transition shadow-sm"
                >
                  Search Properties
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Popular Cities Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Explore Popular Cities</h2>
            <p className="text-sm text-slate-500">Top residential and commercial hubs with active verified inventory</p>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {POPULAR_CITY_CARDS.map((card) => (
            <Link
              key={card.city}
              to={`/demos/aura-estates/listings?city=${encodeURIComponent(card.city)}`}
              className="group relative h-44 rounded-xl overflow-hidden shadow-sm border border-slate-200 bg-slate-900"
            >
              <img src={card.image} alt={card.city} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="text-lg font-extrabold">{card.city}</h3>
                <p className="text-xs text-slate-200">{card.count}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Recommended Verified Properties */}
      <section className="bg-white border-y border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Handpicked Verified Homes</h2>
              <p className="text-sm text-slate-500">RERA-registered properties inspected by Aura field teams</p>
            </div>
            <Link
              to="/demos/aura-estates/listings"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0052CC] hover:underline"
            >
              View All Listings <FaArrowRight className="text-xs" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featured.map((prop) => {
              const saved = shortlistIds.includes(prop.id);
              return (
                <article key={prop.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col">
                  <div className="relative h-44 bg-slate-100">
                    <Link to={`/demos/aura-estates/property/${prop.slug}`}>
                      <img src={prop.image} alt={prop.title} className="w-full h-full object-cover" />
                    </Link>
                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-bold uppercase inline-flex items-center gap-1">
                      <FaCheckCircle className="text-[9px]" /> RERA Verified
                    </span>
                    <button
                      type="button"
                      aria-label="Shortlist property"
                      onClick={() => onToggleShortlist(prop.id)}
                      className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/95 flex items-center justify-center shadow"
                    >
                      {saved ? <FaHeart className="text-rose-500 text-sm" /> : <FaRegHeart className="text-slate-500 text-sm" />}
                    </button>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-lg font-extrabold text-slate-900">{prop.priceLabel}</p>
                      <Link to={`/demos/aura-estates/property/${prop.slug}`}>
                        <h3 className="text-sm font-bold text-slate-800 hover:text-[#0052CC] line-clamp-1 mt-0.5">{prop.title}</h3>
                      </Link>
                      <p className="text-xs text-slate-500 mt-1">{prop.locality}, {prop.city}</p>
                    </div>
                    <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-600">
                      <span>{prop.bhk > 0 ? `${prop.bhk} BHK` : prop.type} · {prop.area} sq ft</span>
                      <span className="text-[#0052CC]">{prop.intent}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dual Utility CTA Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-[#0052CC] to-[#003580] text-white rounded-2xl p-8 flex flex-col justify-between">
          <div>
            <FaCalculator className="text-3xl text-blue-200 mb-4" />
            <h3 className="text-2xl font-extrabold mb-2">Plan Your Home Loan EMI</h3>
            <p className="text-sm text-blue-100 mb-6">
              Instantly calculate monthly EMIs, total interest outgo, and bank eligibility across 10–30 year tenures.
            </p>
          </div>
          <Link to="/demos/aura-estates/emi" className="self-start px-6 py-2.5 rounded-lg bg-white text-[#0052CC] text-xs font-bold hover:bg-blue-50 transition">
            Open EMI Calculator →
          </Link>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-8 flex flex-col justify-between shadow-sm">
          <div>
            <FaBuilding className="text-3xl text-emerald-600 mb-4" />
            <h3 className="text-2xl font-extrabold text-slate-900 mb-2">Have a Property to Sell or Rent?</h3>
            <p className="text-sm text-slate-600 mb-6">
              List directly with zero commission and reach thousands of verified buyers and tenants instantly.
            </p>
          </div>
          <Link to="/demos/aura-estates/post-property" className="self-start px-6 py-2.5 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition">
            Post Property FREE →
          </Link>
        </div>
      </section>

      {/* Top Developers Strip */}
      <section className="bg-white border-y border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">Featured RERA Developers</h2>
          <p className="text-sm text-slate-500 mb-8">Trusted builders with proven on-time possession track records</p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              ['Skyline Realty', '14 Delivered · Mumbai'],
              ['Aurum Group', '9 Delivered · Ahmedabad'],
              ['Vertex Homes', '21 Delivered · Bengaluru'],
              ['Solstice Estates', '11 Delivered · Pune'],
            ].map(([name, meta]) => (
              <Link key={name} to="/demos/aura-estates/listings?intent=New+Projects" className="p-5 rounded-xl border border-slate-200 bg-[#F4F6F9] hover:border-[#0052CC] transition">
                <p className="text-base font-extrabold text-slate-900">{name}</p>
                <p className="text-xs text-slate-500 mt-1">{meta}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Buyer Guides & Trust Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6">Homebuyer Advice &amp; Tools</h2>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            ['RERA Verification Guide', 'How to verify project registration, carpet area, and completion dates before booking.'],
            ['Home Loan Checklist', 'Compare floating vs. fixed rates, processing fees, and tax deductions under Sec 80C & 24(b).'],
            ['Stamp Duty & Registration', 'City-wise indicative registration charges for Mumbai, Bengaluru, Delhi NCR, and Ahmedabad.'],
          ].map(([title, desc]) => (
            <div key={title} className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#0052CC] mb-2">Buyer Guide</p>
              <h3 className="text-base font-extrabold text-slate-900 mb-2">{title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AuraHome;
