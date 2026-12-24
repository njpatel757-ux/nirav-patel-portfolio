import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FaArrowLeft, FaBars, FaTimes } from 'react-icons/fa';

const NAV_ITEMS = [
  { to: '/demos/veloce-ai', label: 'Overview', end: true },
  { to: '/demos/veloce-ai/playground', label: 'Playground' },
  { to: '/demos/veloce-ai/solutions', label: 'Customers' },
  { to: '/demos/veloce-ai/docs', label: 'Docs' },
  { to: '/demos/veloce-ai/pricing', label: 'Pricing' },
];

const VeloceLayout = ({ children }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 flex flex-col font-sans antialiased">
      {/* Minimal Precision Header (Linear / Vercel style) */}
      <header className="sticky top-0 z-40 bg-[#09090B]/90 backdrop-blur-md border-b border-zinc-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              to="/projects/veloce-ai"
              className="hidden sm:inline-flex items-center gap-1.5 text-[11px] text-zinc-500 hover:text-zinc-200 pr-3 border-r border-zinc-800"
            >
              <FaArrowLeft className="text-[10px]" /> Portfolio
            </Link>
            <Link to="/demos/veloce-ai" className="text-sm font-semibold tracking-tight text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-white inline-block rotate-45" aria-hidden="true" />
              Veloce
            </Link>
          </div>

          <nav aria-label="Veloce navigation" className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `text-xs transition-colors ${isActive ? 'text-white font-medium' : 'text-zinc-400 hover:text-white'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/demos/veloce-ai/pricing#book-audit"
              className="hidden sm:inline-block px-3.5 py-1.5 rounded-md bg-white text-[#09090B] text-xs font-medium hover:bg-zinc-200 transition"
            >
              Book Demo
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
              className="md:hidden p-1.5 text-zinc-300"
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-[#0E0E11] border-t border-zinc-800 px-4 py-3 space-y-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded text-xs ${isActive ? 'bg-zinc-800 text-white font-medium' : 'text-zinc-400'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link to="/projects/veloce-ai" onClick={() => setMenuOpen(false)} className="block px-3 py-2 text-xs text-zinc-500 border-t border-zinc-800 mt-2 pt-3">
              ← Back to Portfolio
            </Link>
          </div>
        )}
      </header>

      <div className="flex-grow">{children}</div>

      {/* Minimal 4-Column Developer Footer */}
      <footer className="border-t border-zinc-800/80 bg-[#09090B] text-zinc-500 text-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-zinc-900">
            <div>
              <h3 className="text-zinc-200 font-medium mb-3">Product</h3>
              <ul className="space-y-2">
                <li><Link to="/demos/veloce-ai/playground" className="hover:text-zinc-200">Workflow Playground</Link></li>
                <li><Link to="/demos/veloce-ai/docs" className="hover:text-zinc-200">API Reference</Link></li>
                <li><Link to="/demos/veloce-ai/pricing" className="hover:text-zinc-200">Pricing &amp; FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-zinc-200 font-medium mb-3">Solutions</h3>
              <ul className="space-y-2">
                <li><Link to="/demos/veloce-ai/solutions" className="hover:text-zinc-200">FinTech</Link></li>
                <li><Link to="/demos/veloce-ai/solutions" className="hover:text-zinc-200">Logistics</Link></li>
                <li><Link to="/demos/veloce-ai/solutions" className="hover:text-zinc-200">Healthcare</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-zinc-200 font-medium mb-3">Status</h3>
              <ul className="space-y-2">
                <li className="inline-flex items-center gap-2 text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> All systems operational
                </li>
                <li>99.95% trailing uptime</li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-3">Veloce AI</h3>
              <p className="leading-relaxed mb-3">Deterministic orchestration for production AI agents.</p>
              <Link to="/projects/veloce-ai" className="text-zinc-300 hover:text-white underline underline-offset-4">
                ← View Case Study
              </Link>
            </div>
          </div>
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px]">
            <span>© 2026 Veloce Systems Inc.</span>
            <span>SOC 2 Type II · Zero-Retention Inference</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default VeloceLayout;
