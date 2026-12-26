import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FaLeaf, FaShoppingBag, FaBars, FaTimes, FaArrowLeft, FaTrash, FaPlus, FaMinus, FaCheckCircle } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { FORMAT_INR } from './vedaData';

const NAV_ITEMS = [
  { label: 'Home', to: '/demos/vedaroots', end: true },
  { label: 'Shop', to: '/demos/vedaroots/shop' },
  { label: 'Dosha Quiz', to: '/demos/vedaroots/dosha-quiz' },
  { label: 'Ingredients', to: '/demos/vedaroots/ingredients' },
];

const VedaLayout = ({ children, cart, onUpdateQty, onRemove, onClearCart }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [coupon, setCoupon] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const location = useLocation();

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = discountApplied ? Math.round(subtotal * 0.15) : 0;
  const total = Math.max(0, subtotal - discount);

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === 'VEDA15') {
      setDiscountApplied(true);
      toast.success('Code VEDA15 applied — 15% off!');
    } else {
      toast.error('Try code VEDA15 for 15% off');
    }
  };

  const handleCheckout = () => {
    toast.success(`Order placed! Ref VR-${Math.floor(10000 + Math.random() * 90000)}`);
    onClearCart();
    setDiscountApplied(false);
    setCoupon('');
    setBagOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF8F3] text-[#232B24] font-sans antialiased">
      {/* Top Ribbon */}
      <div className="bg-[#2F4234] text-[#FBF8F3] text-xs py-2 px-4 text-center tracking-wide">
        Complimentary Pan-India Shipping on ₹999+ · Use code{' '}
        <strong className="text-[#E0B973]">VEDA15</strong> for 15% off your first ritual
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#FBF8F3]/95 backdrop-blur-md border-b border-[#2F4234]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/demos/vedaroots" className="flex items-center gap-2">
            <FaLeaf className="w-5 h-5 text-[#2F4234]" />
            <div className="leading-none">
              <div className="font-serif text-xl font-bold tracking-tight text-[#2F4234]">
                Veda<span className="text-[#B88A44]">Roots</span>
              </div>
              <div className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#667268]">
                Botanicals
              </div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `text-xs font-semibold uppercase tracking-[0.16em] transition pb-0.5 border-b-2 ${
                    isActive
                      ? 'text-[#2F4234] border-[#B88A44]'
                      : 'text-[#5C675E] border-transparent hover:text-[#2F4234]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              to="/projects/vedaroots"
              className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-[#667268] hover:text-[#2F4234] transition"
            >
              <FaArrowLeft className="w-3 h-3" /> Case Study
            </Link>
            <button
              onClick={() => setBagOpen(true)}
              className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#2F4234] hover:bg-[#3F5745] text-[#FBF8F3] text-xs font-bold transition"
            >
              <FaShoppingBag className="w-3.5 h-3.5 text-[#E0B973]" />
              <span>Bag ({totalItems})</span>
            </button>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="md:hidden p-2 text-[#2F4234]"
              aria-label="Toggle menu"
            >
              {menuOpen ? <FaTimes className="w-5 h-5" /> : <FaBars className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-[#FBF8F3] border-t border-[#2F4234]/10 px-6 py-4 space-y-3">
            {NAV_ITEMS.map((item) => {
              const active = item.end ? location.pathname === item.to : location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={`block text-xs font-semibold uppercase tracking-[0.18em] ${active ? 'text-[#B88A44]' : 'text-[#2F4234]'}`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              to="/projects/vedaroots"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-1 text-xs text-[#667268] pt-2 border-t border-[#2F4234]/10"
            >
              <FaArrowLeft className="w-3 h-3" /> Case Study
            </Link>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Bag Drawer */}
      {bagOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/50" onClick={() => setBagOpen(false)} />
          <div className="relative bg-[#FBF8F3] w-full max-w-md h-full shadow-2xl flex flex-col">
            <div className="px-6 py-5 border-b border-[#2F4234]/10 flex items-center justify-between">
              <h3 className="font-serif text-xl font-bold text-[#2F4234]">Your Ritual Bag ({totalItems})</h3>
              <button onClick={() => setBagOpen(false)} className="p-2 text-[#5C675E] hover:text-[#2F4234]">
                <FaTimes className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-16 text-sm text-[#667268]">
                  Your bag is empty. Explore our Ayurvedic formulations or take the Dosha Quiz.
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-4 bg-white border border-[#2F4234]/10 rounded-xl p-3">
                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-xs text-[#2F4234] truncate">{item.name}</div>
                      <div className="text-[11px] text-[#667268]">{item.size} · {FORMAT_INR(item.price)}</div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="inline-flex items-center gap-2 border border-[#2F4234]/15 rounded-full px-2 py-0.5 text-xs">
                          <button onClick={() => onUpdateQty(item.id, -1)} className="p-1"><FaMinus className="w-2.5 h-2.5" /></button>
                          <span className="font-bold tabular-nums">{item.qty}</span>
                          <button onClick={() => onUpdateQty(item.id, 1)} className="p-1"><FaPlus className="w-2.5 h-2.5" /></button>
                        </div>
                        <button onClick={() => onRemove(item.id)} className="text-[#A46450] hover:text-red-700 p-1">
                          <FaTrash className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-[#2F4234]/10 bg-white space-y-4">
                <div className="flex gap-2">
                  <input
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    placeholder="Coupon (try VEDA15)"
                    className="flex-1 rounded-lg border border-[#2F4234]/20 px-3 py-2 text-xs"
                  />
                  <button
                    onClick={applyCoupon}
                    className="px-4 py-2 rounded-lg bg-[#EEF2EA] text-[#2F4234] text-xs font-bold hover:bg-[#dfe6d8]"
                  >
                    Apply
                  </button>
                </div>
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between"><span>Subtotal</span><span className="font-bold tabular-nums">{FORMAT_INR(subtotal)}</span></div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-700"><span>VEDA15 (15%)</span><span className="font-bold tabular-nums">− {FORMAT_INR(discount)}</span></div>
                  )}
                  <div className="flex justify-between text-sm font-extrabold text-[#2F4234] pt-2 border-t border-[#2F4234]/10">
                    <span>Total</span><span className="tabular-nums">{FORMAT_INR(total)}</span>
                  </div>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full py-3.5 rounded-xl bg-[#2F4234] hover:bg-[#3F5745] text-[#FBF8F3] font-bold text-xs uppercase tracking-widest transition inline-flex items-center justify-center gap-2"
                >
                  <FaCheckCircle className="text-[#E0B973]" /> Place Demo Order
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-[#2F4234] text-[#EAECE7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="font-serif text-2xl font-bold text-white mb-2">
                Veda<span className="text-[#E0B973]">Roots</span>
              </div>
              <p className="text-xs text-[#C8D1C9] leading-relaxed max-w-xs">
                Classical Ayurvedic formulations crafted in small batches with traceable Indian botanicals and modern dermatological safety.
              </p>
            </div>
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E0B973] mb-3">Shop</h4>
              <ul className="space-y-2 text-xs text-[#D5DDD6]">
                <li><Link to="/demos/vedaroots/shop" className="hover:text-white">Serums &amp; Elixirs</Link></li>
                <li><Link to="/demos/vedaroots/shop" className="hover:text-white">Face Care</Link></li>
                <li><Link to="/demos/vedaroots/shop" className="hover:text-white">Hair &amp; Scalp</Link></li>
                <li><Link to="/demos/vedaroots/shop" className="hover:text-white">Body &amp; Hydrosols</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E0B973] mb-3">Rituals</h4>
              <ul className="space-y-2 text-xs text-[#D5DDD6]">
                <li><Link to="/demos/vedaroots/dosha-quiz" className="hover:text-white">Take the Dosha Quiz</Link></li>
                <li><Link to="/demos/vedaroots/ingredients" className="hover:text-white">Botanical Glossary</Link></li>
                <li><Link to="/projects/vedaroots" className="hover:text-[#E0B973]">← Portfolio Case Study</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E0B973] mb-3">Promise</h4>
              <p className="text-xs text-[#C8D1C9] leading-relaxed">
                Ayush Certified · Cruelty-Free · Zero Parabens or SLS · Ships Pan-India &amp; Globally.
              </p>
            </div>
          </div>
          <div className="mt-10 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#B7C2B8]">
            <span>© {new Date().getFullYear()} VedaRoots Botanicals Pvt. Ltd.</span>
            <span>Code VEDA15 · Clean Ayurveda D2C</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default VedaLayout;
