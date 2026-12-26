import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FaGlobeAmericas, FaBars, FaTimes, FaArrowLeft, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const NAV_ITEMS = [
  { label: 'Home', to: '/demos/globalpath-overseas', end: true },
  { label: 'Destinations', to: '/demos/globalpath-overseas/destinations' },
  { label: 'Eligibility Check', to: '/demos/globalpath-overseas/eligibility' },
  { label: 'IELTS & Coaching', to: '/demos/globalpath-overseas/coaching' },
  { label: 'Book Counseling', to: '/demos/globalpath-overseas/consult' },
];

const GlobalPathLayout = ({ children }) => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FB] text-slate-900 font-sans antialiased">
      {/* Top Intake Ribbon */}
      <div className="bg-[#0F294A] text-white text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span>
              <strong className="text-amber-300">2027 Intakes Open:</strong> Canada · UK · Australia · USA · Germany · Ireland
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-blue-100">
            <span>RCIC &amp; AIRC Guided Desk</span>
            <a href="tel:+917948005678" className="hover:text-amber-300 transition inline-flex items-center gap-1">
              <FaPhone className="w-3 h-3" /> +91 79 4800 5678
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/demos/globalpath-overseas" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0F294A] to-[#1D4ED8] flex items-center justify-center shadow-sm group-hover:scale-105 transition">
              <FaGlobeAmericas className="w-4 h-4 text-amber-400" />
            </div>
            <div className="leading-tight">
              <div className="text-lg font-extrabold tracking-tight text-[#0F294A]">
                Global<span className="text-[#1D4ED8]">Path</span>
              </div>
              <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                Overseas Education
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-lg text-sm font-semibold transition ${
                    isActive
                      ? 'bg-blue-50 text-[#1D4ED8]'
                      : 'text-slate-600 hover:text-[#0F294A] hover:bg-slate-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/projects/globalpath-overseas"
              className="text-xs font-semibold text-slate-500 hover:text-[#0F294A] transition inline-flex items-center gap-1"
            >
              <FaArrowLeft className="w-3 h-3" /> Case Study
            </Link>
            <Link
              to="/demos/globalpath-overseas/consult"
              className="px-4 py-2 rounded-xl bg-[#1D4ED8] hover:bg-[#0F294A] text-white font-bold text-sm transition shadow-sm"
            >
              Free Assessment
            </Link>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
            aria-label="Toggle Menu"
          >
            {open ? <FaTimes className="w-5 h-5" /> : <FaBars className="w-5 h-5" />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2 shadow-lg">
            {NAV_ITEMS.map((item) => {
              const active = item.end
                ? location.pathname === item.to
                : location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={`block px-3.5 py-2.5 rounded-lg text-sm font-semibold ${
                    active ? 'bg-blue-50 text-[#1D4ED8]' : 'text-slate-700'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <Link
                to="/projects/globalpath-overseas"
                onClick={() => setOpen(false)}
                className="text-xs font-semibold text-slate-500 inline-flex items-center gap-1"
              >
                <FaArrowLeft className="w-3 h-3" /> Case Study
              </Link>
              <Link
                to="/demos/globalpath-overseas/consult"
                onClick={() => setOpen(false)}
                className="px-4 py-2 rounded-xl bg-[#1D4ED8] text-white font-bold text-sm"
              >
                Free Audit
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Compact 4-Column Footer */}
      <footer className="bg-[#0F294A] text-blue-100 border-t border-blue-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-amber-400 flex items-center justify-center">
                  <FaGlobeAmericas className="w-4 h-4 text-[#0F294A]" />
                </div>
                <span className="text-lg font-extrabold text-white">
                  Global<span className="text-amber-400">Path</span>
                </span>
              </div>
              <p className="text-xs text-blue-200/80 leading-relaxed max-w-xs">
                Trusted study abroad, IELTS/PTE coaching, education loans, and visa advisory helping ambitious students reach global universities.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-3">
                Destinations
              </h4>
              <ul className="space-y-2 text-xs text-blue-100/85">
                <li><Link to="/demos/globalpath-overseas/destinations" className="hover:text-white transition">Study in Canada &amp; PGWP</Link></li>
                <li><Link to="/demos/globalpath-overseas/destinations" className="hover:text-white transition">UK 1-Year Masters</Link></li>
                <li><Link to="/demos/globalpath-overseas/destinations" className="hover:text-white transition">Australia &amp; USA STEM</Link></li>
                <li><Link to="/demos/globalpath-overseas/destinations" className="hover:text-white transition">Germany Tuition-Free</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-3">
                Student Tools
              </h4>
              <ul className="space-y-2 text-xs text-blue-100/85">
                <li><Link to="/demos/globalpath-overseas/eligibility" className="hover:text-white transition">Eligibility &amp; Match Checker</Link></li>
                <li><Link to="/demos/globalpath-overseas/coaching" className="hover:text-white transition">IELTS / PTE / GRE Batches</Link></li>
                <li><Link to="/demos/globalpath-overseas/consult" className="hover:text-white transition">Free Profile Assessment</Link></li>
                <li><Link to="/projects/globalpath-overseas" className="hover:text-amber-300 transition">← Portfolio Case Study</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-3">
                Head Office
              </h4>
              <ul className="space-y-2 text-xs text-blue-100/85">
                <li className="flex items-start gap-2">
                  <FaMapMarkerAlt className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>Navrangpura, CG Road, Ahmedabad 380009</span>
                </li>
                <li className="flex items-center gap-2">
                  <FaPhone className="w-3 h-3 text-amber-400 shrink-0" />
                  <span>+91 79 4800 5678</span>
                </li>
                <li className="flex items-center gap-2">
                  <FaEnvelope className="w-3 h-3 text-amber-400 shrink-0" />
                  <span>admissions@globalpath.in</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-blue-200/75">
            <span>© {new Date().getFullYear()} GlobalPath Overseas Education Consultants.</span>
            <div className="flex items-center gap-5">
              <span>98.4% Visa Approval</span>
              <span>350+ Partner Unis</span>
              <Link to="/demos/globalpath-overseas/consult" className="text-amber-300 hover:underline">
                Free Assessment
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default GlobalPathLayout;
