import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FaSun, FaBars, FaTimes, FaPhone, FaEnvelope, FaMapMarkerAlt, FaArrowLeft, FaShieldAlt } from 'react-icons/fa';

const NAV_ITEMS = [
  { label: 'Home', to: '/demos/sunvolt-solar', end: true },
  { label: 'Calculator', to: '/demos/sunvolt-solar/calculator' },
  { label: 'Projects', to: '/demos/sunvolt-solar/projects' },
  { label: 'Packages', to: '/demos/sunvolt-solar/packages' },
  { label: 'Book Survey', to: '/demos/sunvolt-solar/survey' },
];

const SunVoltLayout = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F7F5] text-slate-900 font-sans antialiased">
      {/* Top Subsidy Ribbon */}
      <div className="bg-[#064E3B] text-white text-xs py-2 px-4 border-b border-emerald-800/60">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <span className="inline-flex items-center justify-center w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span>
              <strong className="text-amber-300">PM Surya Ghar Yojana:</strong> Get up to{' '}
              <strong className="text-white">₹78,000 DBT subsidy</strong> on residential rooftops
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-emerald-100">
            <span className="inline-flex items-center gap-1.5">
              <FaShieldAlt className="w-3.5 h-3.5 text-amber-400" /> MNRE &amp; GEDA Empaneled
            </span>
            <a href="tel:+917940012345" className="hover:text-amber-300 transition inline-flex items-center gap-1">
              <FaPhone className="w-3 h-3" /> +91 79 4001 2345
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-emerald-900/10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/demos/sunvolt-solar" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#064E3B] to-[#047857] flex items-center justify-center shadow-sm group-hover:scale-105 transition">
              <FaSun className="w-5 h-5 text-amber-400" />
            </div>
            <div className="leading-tight">
              <div className="text-lg font-extrabold tracking-tight text-[#064E3B]">
                Sun<span className="text-amber-500">Volt</span>
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-700/80">
                Energy EPC
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-lg text-sm font-semibold transition ${
                    isActive
                      ? 'bg-emerald-50 text-[#064E3B]'
                      : 'text-slate-600 hover:text-[#064E3B] hover:bg-emerald-50/60'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/projects/sunvolt-solar"
              className="text-xs font-semibold text-slate-500 hover:text-[#064E3B] transition inline-flex items-center gap-1"
            >
              <FaArrowLeft className="w-3.5 h-3.5" /> Case Study
            </Link>
            <Link
              to="/demos/sunvolt-solar/survey"
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm transition shadow-sm shadow-amber-500/20"
            >
              Free Site Survey
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-emerald-50"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <FaTimes className="w-5 h-5" /> : <FaBars className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-emerald-900/10 px-4 py-4 space-y-2 shadow-lg">
            {NAV_ITEMS.map((item) => {
              const active = item.end
                ? location.pathname === item.to
                : location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-3.5 py-2.5 rounded-lg text-sm font-semibold ${
                    active ? 'bg-emerald-50 text-[#064E3B]' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-3">
              <Link
                to="/projects/sunvolt-solar"
                onClick={() => setMobileOpen(false)}
                className="text-xs font-semibold text-slate-500 inline-flex items-center gap-1"
              >
                <FaArrowLeft className="w-3.5 h-3.5" /> Case Study
              </Link>
              <Link
                to="/demos/sunvolt-solar/survey"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm"
              >
                Free Survey
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Page Body */}
      <main className="flex-1">{children}</main>

      {/* Compact 4-Column Footer */}
      <footer className="bg-[#064E3B] text-emerald-100 border-t border-emerald-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand */}
            <div>
              <Link to="/demos/sunvolt-solar" className="inline-flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center">
                  <FaSun className="w-4 h-4 text-slate-950" />
                </div>
                <span className="text-lg font-extrabold text-white tracking-tight">
                  Sun<span className="text-amber-400">Volt</span> Energy
                </span>
              </Link>
              <p className="text-xs text-emerald-200/80 leading-relaxed max-w-xs">
                Turnkey residential, commercial, and industrial solar EPC engineered for Gujarat &amp; pan-India rooftops with 25-year performance assurance.
              </p>
            </div>

            {/* Solutions */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-3">
                Solutions
              </h4>
              <ul className="space-y-2 text-xs text-emerald-100/85">
                <li><Link to="/demos/sunvolt-solar/packages" className="hover:text-white transition">Residential Rooftop</Link></li>
                <li><Link to="/demos/sunvolt-solar/packages" className="hover:text-white transition">Commercial &amp; SME</Link></li>
                <li><Link to="/demos/sunvolt-solar/projects" className="hover:text-white transition">Industrial Megawatt EPC</Link></li>
                <li><Link to="/demos/sunvolt-solar/calculator" className="hover:text-white transition">PM Surya Ghar Subsidy Tool</Link></li>
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-3">
                Explore
              </h4>
              <ul className="space-y-2 text-xs text-emerald-100/85">
                <li><Link to="/demos/sunvolt-solar/calculator" className="hover:text-white transition">Savings &amp; ROI Calculator</Link></li>
                <li><Link to="/demos/sunvolt-solar/projects" className="hover:text-white transition">Completed Installations</Link></li>
                <li><Link to="/demos/sunvolt-solar/survey" className="hover:text-white transition">Book Free Site Survey</Link></li>
                <li><Link to="/projects/sunvolt-solar" className="hover:text-amber-300 transition">← Portfolio Case Study</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-3">
                Headquarters
              </h4>
              <ul className="space-y-2 text-xs text-emerald-100/85">
                <li className="flex items-start gap-2">
                  <FaMapMarkerAlt className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>SG Highway, Prahlad Nagar, Ahmedabad 380015</span>
                </li>
                <li className="flex items-center gap-2">
                  <FaPhone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>+91 79 4001 2345</span>
                </li>
                <li className="flex items-center gap-2">
                  <FaEnvelope className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>hello@sunvoltenergy.in</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-5 border-t border-emerald-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-emerald-200/75">
            <span>© {new Date().getFullYear()} SunVolt Energy EPC Pvt. Ltd. All rights reserved.</span>
            <div className="flex items-center gap-5">
              <span>MNRE Empaneled</span>
              <span>ISO 9001:2015</span>
              <Link to="/demos/sunvolt-solar/survey" className="text-amber-300 hover:underline">
                Free Site Audit
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default SunVoltLayout;
