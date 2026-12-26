import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FaArrowLeft, FaHospital, FaPhoneAlt, FaBars, FaTimes, FaShieldAlt } from 'react-icons/fa';

const NAV_LINKS = [
  { to: '/demos/medical-clinic', label: 'Home', end: true },
  { to: '/demos/medical-clinic/doctors', label: 'Find Doctors' },
  { to: '/demos/medical-clinic/packages', label: 'Health Packages' },
  { to: '/demos/medical-clinic/book', label: 'Book Visit' },
];

const HealthLayout = ({ children }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F2F7FC] text-slate-900 flex flex-col font-sans antialiased">
      {/* 24x7 Emergency Strip */}
      <div className="bg-[#0369A1] text-white text-[11px] py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <FaPhoneAlt className="text-[10px]" /> 24×7 Emergency &amp; Ambulance: +91 98765 43210
          </span>
          <span className="text-sky-100 hidden sm:inline">NABH Accredited · Cashless TPA Insurance Accepted</span>
        </div>
      </div>

      {/* Clinical Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-sky-100 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setMenuOpen((o) => !o)} aria-label="Toggle menu" className="lg:hidden p-1.5 text-slate-700">
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
            <Link to="/projects/medical-clinic" className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-[#0369A1] pr-3 border-r border-slate-200">
              <FaArrowLeft className="text-[10px]" /> Portfolio
            </Link>
            <Link to="/demos/medical-clinic" className="flex items-center gap-2 text-lg font-extrabold text-[#0369A1]">
              <span className="w-8 h-8 rounded-lg bg-[#0369A1] text-white flex items-center justify-center text-sm">
                <FaHospital />
              </span>
              <span>HealthCare<span className="text-teal-600">+</span></span>
            </Link>
          </div>

          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `text-xs font-bold uppercase tracking-wider transition ${
                    isActive ? 'text-[#0369A1] border-b-2 border-[#0369A1] py-1' : 'text-slate-600 hover:text-[#0369A1]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link to="/demos/medical-admin-login" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-[11px] font-bold hover:bg-[#0369A1] transition">
              <FaShieldAlt className="text-[10px]" /> Admin
            </Link>
            <Link to="/demos/medical-clinic/book" className="hidden sm:inline-block px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition">
              Book Appointment
            </Link>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden bg-white border-t border-sky-100 px-4 py-3 space-y-1">
            {NAV_LINKS.map((item) => (
              <Link key={item.to} to={item.to} onClick={() => setMenuOpen(false)} className="block px-3 py-2.5 text-xs font-bold uppercase text-slate-700 hover:bg-sky-50">
                {item.label}
              </Link>
            ))}
            <Link to="/projects/medical-clinic" onClick={() => setMenuOpen(false)} className="block px-3 py-2 text-xs text-slate-500 border-t border-slate-100 mt-2 pt-3">
              ← Back to Portfolio
            </Link>
          </div>
        )}
      </header>

      <div className="flex-grow">{children}</div>

      <footer className="bg-slate-900 text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800 text-sm">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Patient Services</h3>
              <ul className="space-y-2">
                <li><Link to="/demos/medical-clinic/doctors" className="hover:text-white">Find a Specialist</Link></li>
                <li><Link to="/demos/medical-clinic/packages" className="hover:text-white">Health Checkups</Link></li>
                <li><Link to="/demos/medical-clinic/book" className="hover:text-white">Video Teleconsult</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Departments</h3>
              <ul className="space-y-2 text-xs">
                <li>Cardiology &amp; Heart Care</li>
                <li>Orthopedics &amp; Spine</li>
                <li>Pediatrics &amp; Maternity</li>
                <li>Internal Medicine</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Staff Portal</h3>
              <ul className="space-y-2">
                <li><Link to="/demos/medical-admin-login" className="hover:text-white">Clinical EHR Admin</Link></li>
                <li><Link to="/projects/medical-clinic" className="hover:text-white">Project Case Study</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-white mb-2">HealthCare<span className="text-teal-400">+</span></h3>
              <p className="text-xs leading-relaxed">NABH-accredited multi-specialty clinic delivering compassionate, evidence-based medical care.</p>
            </div>
          </div>
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <span>© 2026 HealthCare Plus Clinics.</span>
            <span>Emergency 24/7 · NABH &amp; ISO 9001 Certified</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HealthLayout;
