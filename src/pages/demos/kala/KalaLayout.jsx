import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaArrowLeft, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';

const NAV_LINKS = [
  { label: 'Studio', to: '/demos/kala-atelier', end: true },
  { label: 'Portfolio', to: '/demos/kala-atelier/portfolio' },
  { label: 'Services', to: '/demos/kala-atelier/services' },
  { label: 'Estimator', to: '/demos/kala-atelier/estimator' },
  { label: 'Consult', to: '/demos/kala-atelier/consult' },
];

const KalaLayout = ({ children }) => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1E1B18] font-sans antialiased">
      {/* Minimalist Studio Header */}
      <header className="sticky top-0 z-50 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#1E1B18]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link to="/demos/kala-atelier" className="group flex items-baseline gap-2">
            <span className="font-serif text-2xl font-bold tracking-tight text-[#1E1B18]">
              Kala<span className="text-[#B4533C]">.</span>
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#6E655D]">
              Atelier
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `text-xs font-semibold uppercase tracking-[0.16em] transition pb-1 border-b-2 ${
                    isActive
                      ? 'text-[#B4533C] border-[#B4533C]'
                      : 'text-[#5A524A] border-transparent hover:text-[#1E1B18]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-5">
            <Link
              to="/projects/kala-atelier"
              className="text-[11px] font-semibold uppercase tracking-widest text-[#6E655D] hover:text-[#1E1B18] transition inline-flex items-center gap-1.5"
            >
              <FaArrowLeft className="w-3 h-3" /> Case Study
            </Link>
            <Link
              to="/demos/kala-atelier/consult"
              className="px-5 py-2.5 bg-[#1E1B18] hover:bg-[#B4533C] text-[#FAF8F5] text-xs font-semibold uppercase tracking-[0.14em] transition"
            >
              Book Consultation
            </Link>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden p-2 text-[#1E1B18]"
            aria-label="Toggle menu"
          >
            {open ? <FaTimes className="w-5 h-5" /> : <FaBars className="w-5 h-5" />}
          </button>
        </div>

        {open && (
          <div className="md:hidden bg-[#FAF8F5] border-t border-[#1E1B18]/10 px-6 py-5 space-y-3">
            {NAV_LINKS.map((item) => {
              const active = item.end
                ? location.pathname === item.to
                : location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={`block text-xs font-semibold uppercase tracking-[0.18em] py-1.5 ${
                    active ? 'text-[#B4533C]' : 'text-[#5A524A]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-3 border-t border-[#1E1B18]/10 flex items-center justify-between">
              <Link
                to="/projects/kala-atelier"
                onClick={() => setOpen(false)}
                className="text-xs text-[#6E655D] inline-flex items-center gap-1"
              >
                <FaArrowLeft className="w-3 h-3" /> Case Study
              </Link>
              <Link
                to="/demos/kala-atelier/consult"
                onClick={() => setOpen(false)}
                className="px-4 py-2 bg-[#1E1B18] text-[#FAF8F5] text-xs font-semibold uppercase tracking-widest"
              >
                Book Visit
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Editorial 4-Column Footer */}
      <footer className="bg-[#1E1B18] text-[#E6E0D8] border-t border-[#322C27]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="font-serif text-2xl font-bold text-white mb-3">
                Kala<span className="text-[#C9735B]">.</span> Atelier
              </div>
              <p className="text-xs text-[#B8AFA6] leading-relaxed max-w-xs">
                Architectural interiors, bespoke residences, and boutique hospitality spaces crafted with enduring natural materials across India.
              </p>
            </div>

            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9735B] mb-3">
                Practice
              </h4>
              <ul className="space-y-2 text-xs text-[#D3CCC4]">
                <li><Link to="/demos/kala-atelier/portfolio" className="hover:text-white transition">Selected Works</Link></li>
                <li><Link to="/demos/kala-atelier/services" className="hover:text-white transition">Design &amp; Turnkey</Link></li>
                <li><Link to="/demos/kala-atelier/estimator" className="hover:text-white transition">Budget Estimator</Link></li>
                <li><Link to="/projects/kala-atelier" className="hover:text-[#C9735B] transition">← Portfolio Case Study</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9735B] mb-3">
                Studios
              </h4>
              <ul className="space-y-2 text-xs text-[#D3CCC4]">
                <li>Ahmedabad · Sindhu Bhavan Rd</li>
                <li>Mumbai · Kala Ghoda, Fort</li>
                <li>Bengaluru · Lavelle Road</li>
              </ul>
            </div>

            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9735B] mb-3">
                Inquiries
              </h4>
              <ul className="space-y-2 text-xs text-[#D3CCC4]">
                <li className="flex items-start gap-2">
                  <FaMapMarkerAlt className="w-3.5 h-3.5 text-[#C9735B] mt-0.5 shrink-0" />
                  <span>Mon–Sat · By Private Appointment</span>
                </li>
                <li className="flex items-center gap-2">
                  <FaPhone className="w-3 h-3 text-[#C9735B] shrink-0" />
                  <span>+91 79 2685 9010</span>
                </li>
                <li className="flex items-center gap-2">
                  <FaEnvelope className="w-3 h-3 text-[#C9735B] shrink-0" />
                  <span>studio@kalaatelier.in</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#9E948A]">
            <span>© {new Date().getFullYear()} Kala Atelier Interiors &amp; Architecture.</span>
            <div className="flex items-center gap-5">
              <span>AD India Featured</span>
              <span>COA Registered</span>
              <Link to="/demos/kala-atelier/consult" className="text-[#C9735B] hover:underline">
                Private Consultation
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default KalaLayout;
