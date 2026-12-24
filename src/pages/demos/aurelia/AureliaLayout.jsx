import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FaArrowLeft, FaBars, FaTimes, FaBalanceScale, FaMapMarkerAlt } from 'react-icons/fa';

const NAV_ITEMS = [
  { to: '/demos/luxury-showroom', label: 'Overview', end: true },
  { to: '/demos/luxury-showroom/models', label: 'Models' },
  { to: '/demos/luxury-showroom/configurator', label: 'Configurator' },
  { to: '/demos/luxury-showroom/compare', label: 'Compare' },
  { to: '/demos/luxury-showroom/dealers', label: 'Dealers' },
];

const AureliaLayout = ({ children, compareCount = 0 }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-[#111111] flex flex-col font-sans antialiased">
      {/* Global Automotive Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <Link
              to="/projects/luxury-showroom"
              className="hidden sm:inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-neutral-500 hover:text-[#111111] transition border-r border-neutral-200 pr-4"
            >
              <FaArrowLeft className="text-[10px]" /> Portfolio
            </Link>
            <Link
              to="/demos/luxury-showroom"
              className="text-base sm:text-lg font-extrabold tracking-[0.28em] uppercase text-[#111111] flex items-center gap-2"
            >
              <span className="inline-block w-1.5 h-5 bg-[#D5001C]" aria-hidden="true" />
              Aurelia
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav aria-label="Aurelia primary navigation" className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative py-5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                    isActive
                      ? 'text-[#111111] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#D5001C]'
                      : 'text-neutral-500 hover:text-[#111111]'
                  }`
                }
              >
                <span className="inline-flex items-center gap-1.5">
                  {item.label}
                  {item.label === 'Compare' && compareCount > 0 && (
                    <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-bold bg-[#D5001C] text-white">
                      {compareCount}
                    </span>
                  )}
                </span>
              </NavLink>
            ))}
          </nav>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-3">
            <Link
              to="/demos/luxury-showroom/compare"
              className="lg:hidden relative p-2 text-neutral-700 hover:text-[#111111]"
              aria-label="Compare vehicles"
            >
              <FaBalanceScale className="text-lg" />
              {compareCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 text-[9px] font-bold bg-[#D5001C] text-white flex items-center justify-center">
                  {compareCount}
                </span>
              )}
            </Link>
            <Link
              to="/demos/luxury-showroom/dealers"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-[#111111] text-white text-[11px] font-bold uppercase tracking-[0.15em] hover:bg-[#D5001C] transition-colors"
            >
              <FaMapMarkerAlt className="text-[10px]" /> Book Drive
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="lg:hidden p-2 text-[#111111]"
            >
              {menuOpen ? <FaTimes className="text-lg" /> : <FaBars className="text-lg" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="lg:hidden bg-white border-t border-neutral-200 px-4 py-4 space-y-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-3 text-xs font-bold uppercase tracking-[0.16em] border-l-2 transition ${
                    isActive
                      ? 'border-[#D5001C] text-[#111111] bg-neutral-50'
                      : 'border-transparent text-neutral-600 hover:text-[#111111] hover:bg-neutral-50'
                  }`
                }
              >
                {item.label}
                {item.label === 'Compare' && compareCount > 0 ? ` (${compareCount})` : ''}
              </NavLink>
            ))}
            <div className="pt-3 mt-2 border-t border-neutral-200 flex items-center justify-between px-3">
              <Link
                to="/projects/luxury-showroom"
                className="text-xs uppercase tracking-widest text-neutral-500 hover:text-[#111111]"
              >
                ← Back to Portfolio
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <div className="flex-grow">{children}</div>

      {/* Multi-Column Automotive Footer (Porsche-inspired) */}
      <footer className="bg-[#111111] text-neutral-300 border-t border-neutral-800">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-neutral-800">
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white mb-4">Models</h3>
              <ul className="space-y-2.5 text-sm text-neutral-400">
                <li><Link to="/demos/luxury-showroom/models?body=Hypercar" className="hover:text-white transition">Hypercars</Link></li>
                <li><Link to="/demos/luxury-showroom/models?body=Sports" className="hover:text-white transition">Sports Coupes</Link></li>
                <li><Link to="/demos/luxury-showroom/models?body=Electric" className="hover:text-white transition">All-Electric GT</Link></li>
                <li><Link to="/demos/luxury-showroom/models?body=SUV" className="hover:text-white transition">Luxury SUVs</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white mb-4">Shopping Tools</h3>
              <ul className="space-y-2.5 text-sm text-neutral-400">
                <li><Link to="/demos/luxury-showroom/configurator" className="hover:text-white transition">Build &amp; Price Configurator</Link></li>
                <li><Link to="/demos/luxury-showroom/compare" className="hover:text-white transition">Compare Models</Link></li>
                <li><Link to="/demos/luxury-showroom/models" className="hover:text-white transition">Ready-to-Deliver Lineup</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white mb-4">Dealers &amp; Visit</h3>
              <ul className="space-y-2.5 text-sm text-neutral-400">
                <li><Link to="/demos/luxury-showroom/dealers" className="hover:text-white transition">Find an Aurelia Centre</Link></li>
                <li><Link to="/demos/luxury-showroom/dealers" className="hover:text-white transition">Book Private Test Drive</Link></li>
                <li className="text-neutral-500">Concierge: +91 22 4890 2100</li>
              </ul>
            </div>
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white mb-4">Aurelia Motors</h3>
              <p className="text-sm text-neutral-400 leading-relaxed mb-4">
                Hand-built performance coupes, electric grand tourers, and luxury SUVs. Showrooms across India.
              </p>
              <Link
                to="/projects/luxury-showroom"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-white border-b border-[#D5001C] pb-1 hover:text-[#D5001C] transition"
              >
                ← View Case Study
              </Link>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
            <span className="tracking-[0.22em] uppercase text-neutral-300 font-bold">Aurelia Motors India</span>
            <span>© 2026 Aurelia Motors. Prices shown are ex-showroom indicative.</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AureliaLayout;
