import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { FaArrowLeft, FaUtensils, FaShoppingBag, FaBars, FaTimes, FaPlus, FaMinus, FaTrash, FaShieldAlt } from 'react-icons/fa';
import { formatINR } from './spiceData';

const NAV_LINKS = [
  { to: '/demos/restaurant', label: 'Home', end: true },
  { to: '/demos/restaurant/menu', label: 'Menu & Order' },
  { to: '/demos/restaurant/reserve', label: 'Reserve Table' },
  { to: '/demos/restaurant/events', label: 'Private Dining' },
];

const SpiceLayout = ({ children, cart, onUpdateQty, onRemove, onClearCart }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const count = cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + gst;

  const handleCheckout = () => {
    toast.success(`Kitchen order confirmed for ${formatINR(total)}! Est. prep 25 mins.`);
    onClearCart();
    setCartOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FBF8F3] text-[#1C1410] flex flex-col font-sans antialiased">
      <div className="bg-[#1C1410] text-amber-200 text-[10px] sm:text-[11px] tracking-[0.16em] uppercase text-center py-2 px-4">
        Award-Winning Heritage Indian Kitchen · Open Daily 12 PM – 11:30 PM · Mumbai &amp; Bengaluru
      </div>

      <header className="sticky top-0 z-40 bg-[#FBF8F3]/95 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setMenuOpen((o) => !o)} aria-label="Toggle menu" className="lg:hidden p-1.5 text-stone-800">
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
            <Link to="/projects/restaurant-website" className="hidden sm:inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-stone-500 hover:text-[#1C1410] pr-3 border-r border-stone-300">
              <FaArrowLeft className="text-[10px]" /> Portfolio
            </Link>
            <Link to="/demos/restaurant" className="font-serif text-xl sm:text-2xl font-bold tracking-wide text-[#1C1410] flex items-center gap-2">
              <FaUtensils className="text-[#C2410C] text-base" /> Spice Garden
            </Link>
          </div>

          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `text-xs font-bold uppercase tracking-[0.14em] transition ${
                    isActive ? 'text-[#C2410C] border-b-2 border-[#C2410C] py-1' : 'text-stone-600 hover:text-[#1C1410]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link to="/demos/restaurant-admin-login" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#1C1410] text-amber-100 text-[11px] font-bold hover:bg-[#C2410C] transition">
              <FaShieldAlt className="text-[10px]" /> Admin
            </Link>
            <button type="button" onClick={() => setCartOpen(true)} className="relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#C2410C] text-white text-xs font-bold hover:bg-[#9A3412] transition">
              <FaShoppingBag className="text-[11px]" />
              <span className="hidden sm:inline">Order</span>
              {count > 0 && <span className="px-1.5 py-0.5 rounded bg-white text-[#C2410C] text-[10px] font-black leading-none">{count}</span>}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden bg-white border-t border-stone-200 px-4 py-3 space-y-1">
            {NAV_LINKS.map((item) => (
              <Link key={item.to} to={item.to} onClick={() => setMenuOpen(false)} className="block px-3 py-2.5 text-xs font-bold uppercase tracking-wider text-stone-700 hover:bg-amber-50">
                {item.label}
              </Link>
            ))}
            <Link to="/projects/restaurant-website" onClick={() => setMenuOpen(false)} className="block px-3 py-2 text-xs text-stone-500 border-t border-stone-100 mt-2 pt-3">
              ← Back to Portfolio
            </Link>
          </div>
        )}
      </header>

      <div className="flex-grow">{children}</div>

      <footer className="bg-[#1C1410] text-stone-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-stone-800 text-sm">
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-200 mb-4">Dine</h3>
              <ul className="space-y-2">
                <li><Link to="/demos/restaurant/menu" className="hover:text-white">Full Menu</Link></li>
                <li><Link to="/demos/restaurant/reserve" className="hover:text-white">Book a Table</Link></li>
                <li><Link to="/demos/restaurant/events" className="hover:text-white">Private Dining</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-200 mb-4">Locations</h3>
              <ul className="space-y-2 text-xs">
                <li>Bandra West, Mumbai · +91 22 4018 7700</li>
                <li>Indiranagar, Bengaluru · +91 80 4912 3300</li>
              </ul>
            </div>
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-200 mb-4">Management</h3>
              <ul className="space-y-2">
                <li><Link to="/demos/restaurant-admin-login" className="hover:text-white">POS &amp; Kitchen Admin</Link></li>
                <li><Link to="/projects/restaurant-website" className="hover:text-white">Case Study</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-white mb-2">Spice Garden</h3>
              <p className="text-xs leading-relaxed">Coal-fired heritage curries, house-ground spices, and warm hospitality since 2004.</p>
            </div>
          </div>
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-stone-500">
            <span>© 2026 Spice Garden Hospitality Group.</span>
            <span>Times Food Award Winner · 4.9★ Rated</span>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {cartOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/45 flex justify-end" onClick={() => setCartOpen(false)}>
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#FBF8F3] h-full flex flex-col shadow-2xl"
            >
              <div className="px-6 h-16 border-b border-stone-200 bg-white flex items-center justify-between">
                <h2 className="font-serif text-xl font-bold">Your Order ({count})</h2>
                <button type="button" onClick={() => setCartOpen(false)} className="text-stone-500 hover:text-stone-900"><FaTimes /></button>
              </div>
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-16">
                    <FaUtensils className="mx-auto text-3xl text-stone-300 mb-3" />
                    <p className="font-serif text-lg mb-4">Your plate is empty</p>
                    <Link to="/demos/restaurant/menu" onClick={() => setCartOpen(false)} className="px-5 py-2.5 bg-[#C2410C] text-white text-xs font-bold uppercase">
                      Browse Menu
                    </Link>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="flex gap-3.5 pb-4 border-b border-stone-200">
                      <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between gap-2">
                          <h3 className="font-serif font-bold text-sm truncate">{item.name}</h3>
                          <button type="button" onClick={() => onRemove(item.id)} className="text-stone-400 hover:text-rose-600"><FaTrash className="text-xs" /></button>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="inline-flex items-center border border-stone-300 bg-white rounded">
                            <button type="button" onClick={() => onUpdateQty(item.id, item.qty - 1)} className="px-2 py-1"><FaMinus className="text-[9px]" /></button>
                            <span className="px-2.5 text-xs font-bold">{item.qty}</span>
                            <button type="button" onClick={() => onUpdateQty(item.id, item.qty + 1)} className="px-2 py-1"><FaPlus className="text-[9px]" /></button>
                          </div>
                          <span className="text-sm font-bold text-[#C2410C]">{formatINR(item.price * item.qty)}</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
              {cart.length > 0 && (
                <div className="p-5 bg-white border-t border-stone-200 space-y-2.5 text-xs">
                  <div className="flex justify-between"><span className="text-stone-500">Subtotal</span><span>{formatINR(subtotal)}</span></div>
                  <div className="flex justify-between"><span className="text-stone-500">GST (5%)</span><span>{formatINR(gst)}</span></div>
                  <div className="flex justify-between text-base font-bold pt-2 border-t border-stone-200">
                    <span>Total</span><span>{formatINR(total)}</span>
                  </div>
                  <button type="button" onClick={handleCheckout} className="w-full py-3 mt-2 bg-[#C2410C] hover:bg-[#1C1410] text-white text-xs font-bold uppercase tracking-wider transition">
                    Send Order to Kitchen
                  </button>
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SpiceLayout;
