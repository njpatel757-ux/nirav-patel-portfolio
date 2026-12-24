import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FaArrowLeft, FaBars, FaTimes, FaCalendarCheck } from 'react-icons/fa';

const NAV_ITEMS = [
  { to: '/demos/ironvault-gym', label: 'Club', end: true },
  { to: '/demos/ironvault-gym/classes', label: 'Classes' },
  { to: '/demos/ironvault-gym/clubs', label: 'Locations' },
  { to: '/demos/ironvault-gym/coaches', label: 'Coaches' },
  { to: '/demos/ironvault-gym/membership', label: 'Membership' },
];

const IronVaultLayout = ({ children, bookedCount = 0 }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col font-sans antialiased">
      {/* Athletic Top Navigation */}
      <header className="sticky top-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              to="/projects/ironvault-gym"
              className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400 hover:text-white pr-4 border-r border-neutral-800"
            >
              <FaArrowLeft className="text-[10px]" /> Portfolio
            </Link>
            <Link
              to="/demos/ironvault-gym"
              className="text-xl font-black uppercase tracking-[0.08em] text-white"
            >
              IRON<span className="text-[#C8FF00]">VAULT</span>
            </Link>
          </div>

          <nav aria-label="IRONVAULT primary navigation" className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `text-xs font-bold uppercase tracking-[0.15em] py-5 border-b-2 transition ${
                    isActive
                      ? 'border-[#C8FF00] text-[#C8FF00]'
                      : 'border-transparent text-neutral-300 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/demos/ironvault-gym/classes"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-300 hover:text-[#C8FF00] transition"
              aria-label="Booked classes"
            >
              <FaCalendarCheck />
              {bookedCount > 0 && (
                <span className="px-1.5 py-0.5 bg-[#C8FF00] text-[#0A0A0A] text-[10px] font-black leading-none">
                  {bookedCount}
                </span>
              )}
            </Link>
            <Link
              to="/demos/ironvault-gym/membership"
              className="hidden sm:inline-block px-4 py-2 bg-[#C8FF00] text-[#0A0A0A] text-xs font-black uppercase tracking-[0.14em] hover:bg-white transition"
            >
              Join Now
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
              className="lg:hidden p-2 text-white"
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden bg-[#111111] border-t border-neutral-800 px-4 py-4 space-y-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-3 text-xs font-bold uppercase tracking-[0.16em] ${
                    isActive ? 'text-[#C8FF00] bg-neutral-900' : 'text-neutral-300'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 mt-2 border-t border-neutral-800 px-3">
              <Link to="/projects/ironvault-gym" className="text-xs uppercase tracking-widest text-neutral-400">
                ← Back to Portfolio
              </Link>
            </div>
          </div>
        )}
      </header>

      <div className="flex-grow">{children}</div>

      {/* Multi-Column Club Footer */}
      <footer className="bg-[#050505] border-t border-neutral-800 text-neutral-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-neutral-800">
            <div>
              <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-white mb-4">Training</h3>
              <ul className="space-y-2.5 text-sm">
                <li><Link to="/demos/ironvault-gym/classes" className="hover:text-[#C8FF00]">Weekly Timetable</Link></li>
                <li><Link to="/demos/ironvault-gym/coaches" className="hover:text-[#C8FF00]">Personal Coaches</Link></li>
                <li><Link to="/demos/ironvault-gym/clubs" className="hover:text-[#C8FF00]">Recovery &amp; Cryo</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-white mb-4">Clubs</h3>
              <ul className="space-y-2.5 text-sm">
                <li><Link to="/demos/ironvault-gym/clubs" className="hover:text-[#C8FF00]">Mumbai — Bandra</Link></li>
                <li><Link to="/demos/ironvault-gym/clubs" className="hover:text-[#C8FF00]">Delhi — Vasant Kunj</Link></li>
                <li><Link to="/demos/ironvault-gym/clubs" className="hover:text-[#C8FF00]">Bengaluru — Indiranagar</Link></li>
                <li><Link to="/demos/ironvault-gym/clubs" className="hover:text-[#C8FF00]">Hyderabad — Jubilee</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-white mb-4">Membership</h3>
              <ul className="space-y-2.5 text-sm">
                <li><Link to="/demos/ironvault-gym/membership" className="hover:text-[#C8FF00]">Compare Tiers</Link></li>
                <li><Link to="/demos/ironvault-gym/membership" className="hover:text-[#C8FF00]">3-Day Guest Pass</Link></li>
                <li className="text-neutral-500">Hotline: +91 22 6180 4200</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-black uppercase tracking-[0.08em] text-white mb-3">
                IRON<span className="text-[#C8FF00]">VAULT</span>
              </h3>
              <p className="text-sm leading-relaxed mb-4">
                High-performance training clubs built for serious athletes and everyday competitors.
              </p>
              <Link to="/projects/ironvault-gym" className="text-xs font-bold uppercase tracking-[0.14em] text-[#C8FF00] hover:underline">
                ← View Case Study
              </Link>
            </div>
          </div>
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-500">
            <span>© 2026 IRONVAULT Performance Clubs India.</span>
            <span className="uppercase tracking-[0.16em]">Strength · Conditioning · Recovery</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default IronVaultLayout;
