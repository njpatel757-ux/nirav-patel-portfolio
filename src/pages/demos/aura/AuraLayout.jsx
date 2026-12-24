import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FaArrowLeft, FaHeart, FaBars, FaTimes, FaHome } from 'react-icons/fa';

const NAV_LINKS = [
  { to: '/demos/aura-estates/listings?intent=Buy', label: 'Buy' },
  { to: '/demos/aura-estates/listings?intent=Rent', label: 'Rent' },
  { to: '/demos/aura-estates/listings?intent=New+Projects', label: 'New Projects' },
  { to: '/demos/aura-estates/listings?intent=Commercial', label: 'Commercial' },
  { to: '/demos/aura-estates/emi', label: 'EMI Calculator' },
];

const AuraLayout = ({ children, shortlistCount = 0 }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F4F6F9] text-slate-900 flex flex-col font-sans antialiased">
      {/* High-Trust Real Estate Portal Header (99acres / Housing style) */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              to="/projects/aura-estates"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#0052CC] pr-3 border-r border-slate-200"
            >
              <FaArrowLeft className="text-[10px]" /> Portfolio
            </Link>
            <Link
              to="/demos/aura-estates"
              className="flex items-center gap-2 text-lg sm:text-xl font-extrabold tracking-tight text-[#0052CC]"
            >
              <span className="w-8 h-8 rounded-lg bg-[#0052CC] text-white flex items-center justify-center text-sm">
                <FaHome />
              </span>
              <span>Aura<span className="text-slate-900">Estates</span></span>
            </Link>
          </div>

          <nav aria-label="Aura Estates navigation" className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                className="text-sm font-semibold text-slate-700 hover:text-[#0052CC] transition"
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/demos/aura-estates/listings?view=shortlist"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:border-[#0052CC] hover:text-[#0052CC] transition"
            >
              <FaHeart className={shortlistCount > 0 ? 'text-rose-500' : 'text-slate-400'} />
              <span className="hidden sm:inline">Shortlist</span>
              <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-800 text-[10px] font-bold">{shortlistCount}</span>
            </Link>
            <Link
              to="/demos/aura-estates/post-property"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0052CC] text-white text-xs font-bold hover:bg-[#0041A8] transition shadow-sm"
            >
              Post Property <span className="px-1.5 py-0.5 rounded bg-emerald-400 text-slate-900 text-[9px] font-black uppercase">Free</span>
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle navigation"
              className="lg:hidden p-2 text-slate-700"
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-3 space-y-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-[#0052CC]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/demos/aura-estates/post-property"
              onClick={() => setMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-bold text-[#0052CC] bg-blue-50"
            >
              Post Property (FREE)
            </Link>
            <Link
              to="/projects/aura-estates"
              onClick={() => setMenuOpen(false)}
              className="block px-3 py-2 text-xs text-slate-500 border-t border-slate-100 mt-2 pt-3"
            >
              ← Back to Portfolio
            </Link>
          </div>
        )}
      </header>

      <div className="flex-grow">{children}</div>

      {/* Portal Footer */}
      <footer className="bg-[#0F172A] text-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Properties</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link to="/demos/aura-estates/listings?intent=Buy" className="hover:text-white">Buy Homes</Link></li>
                <li><Link to="/demos/aura-estates/listings?intent=Rent" className="hover:text-white">Flats for Rent</Link></li>
                <li><Link to="/demos/aura-estates/listings?intent=New+Projects" className="hover:text-white">New Projects</Link></li>
                <li><Link to="/demos/aura-estates/listings?intent=Commercial" className="hover:text-white">Commercial Spaces</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Popular Cities</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link to="/demos/aura-estates/listings?city=Mumbai" className="hover:text-white">Mumbai</Link></li>
                <li><Link to="/demos/aura-estates/listings?city=Bengaluru" className="hover:text-white">Bengaluru</Link></li>
                <li><Link to="/demos/aura-estates/listings?city=Delhi+NCR" className="hover:text-white">Delhi NCR</Link></li>
                <li><Link to="/demos/aura-estates/listings?city=Ahmedabad" className="hover:text-white">Ahmedabad</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Tools &amp; Services</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link to="/demos/aura-estates/emi" className="hover:text-white">Home Loan EMI Calculator</Link></li>
                <li><Link to="/demos/aura-estates/post-property" className="hover:text-white">Post Property Free</Link></li>
                <li><Link to="/demos/aura-estates/listings?view=shortlist" className="hover:text-white">Saved Shortlist</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-white mb-3">Aura<span className="text-blue-400">Estates</span></h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                India’s trusted RERA-verified property portal for buying, renting, and discovering new launch projects.
              </p>
              <Link to="/projects/aura-estates" className="text-xs font-semibold text-blue-400 hover:underline">
                ← View Case Study
              </Link>
            </div>
          </div>
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <span>© 2026 Aura Estates Realty Portal. Demo data for showcase.</span>
            <span>RERA Verified Listings · Zero Brokerage Owner Filter</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AuraLayout;
