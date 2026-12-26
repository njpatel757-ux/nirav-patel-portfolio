import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  FaArrowLeft,
  FaHeart,
  FaShoppingBag,
  FaBars,
  FaTimes,
  FaPlus,
  FaMinus,
  FaTrash,
  FaTag,
  FaShieldAlt,
} from 'react-icons/fa';
import { COUPONS, formatPrice } from './stylehubData';

const NAV_LINKS = [
  { to: '/demos/ecommerce', label: 'Home', end: true },
  { to: '/demos/ecommerce/shop', label: 'Shop All' },
  { to: '/demos/ecommerce/shop?cat=Dresses', label: 'Dresses' },
  { to: '/demos/ecommerce/shop?cat=Outerwear', label: 'Outerwear' },
  { to: '/demos/ecommerce/track', label: 'Track Order' },
];

const StyleHubLayout = ({ children, bag, wishlistCount, onUpdateQty, onRemove, onClearBag }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  const bagCount = bag.reduce((s, item) => s + item.qty, 0);
  const subtotal = bag.reduce((s, item) => s + item.price * item.qty, 0);
  const discount = appliedCoupon ? Math.round(subtotal * appliedCoupon.pct) : 0;
  const shipping = subtotal >= 999 || subtotal === 0 ? 0 : 99;
  const total = Math.max(0, subtotal - discount + shipping);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    const found = COUPONS[code];
    if (!found) {
      toast.error('Invalid coupon. Try WELCOME15 or FESTIVE25.');
      return;
    }
    if (found.min && subtotal < found.min) {
      toast.error(`Requires minimum order of ${formatPrice(found.min)}.`);
      return;
    }
    setAppliedCoupon({ code, ...found });
    toast.success(`Coupon ${code} applied!`);
  };

  const handleCheckout = () => {
    toast.success(`Order placed for ${formatPrice(total)}! Confirmation sent.`);
    onClearBag();
    setAppliedCoupon(null);
    setCouponInput('');
    setBagOpen(false);
  };

  return (
    <div className="min-h-screen bg-white text-[#141414] flex flex-col font-sans antialiased">
      {/* Announcement Strip */}
      <div className="bg-[#141414] text-stone-100 text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-center py-2 px-4">
        Free Express Shipping ₹999+ · Code <strong className="text-amber-300">WELCOME15</strong> for 15% Off · 30-Day Returns
      </div>

      {/* Editorial Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setMenuOpen((o) => !o)} aria-label="Toggle menu" className="lg:hidden p-1.5 text-stone-800">
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
            <Link to="/projects/ecommerce-store" className="hidden sm:inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-stone-500 hover:text-[#141414] pr-3 border-r border-stone-200">
              <FaArrowLeft className="text-[10px]" /> Portfolio
            </Link>
            <Link to="/demos/ecommerce" className="text-xl font-black tracking-[0.14em] uppercase text-[#141414]">
              Style<span className="text-[#8B1E5B]">Hub</span>
            </Link>
          </div>

          <nav aria-label="StyleHub primary navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.end}
                className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-600 hover:text-[#8B1E5B] transition"
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/demos/ecommerce-admin-login"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#141414] text-white text-[11px] font-bold hover:bg-[#8B1E5B] transition"
            >
              <FaShieldAlt className="text-[10px]" /> Admin
            </Link>
            <Link to="/demos/ecommerce/shop?view=wishlist" aria-label="Wishlist" className="relative p-1.5 text-stone-700 hover:text-[#8B1E5B] transition">
              <FaHeart />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#8B1E5B] text-white text-[9px] font-bold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <button type="button" onClick={() => setBagOpen(true)} aria-label="Open bag" className="relative p-1.5 text-stone-700 hover:text-[#8B1E5B] transition">
              <FaShoppingBag />
              {bagCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#141414] text-white text-[9px] font-bold flex items-center justify-center">
                  {bagCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden bg-white border-t border-stone-200 px-4 py-3 space-y-1">
            {NAV_LINKS.map((item) => (
              <Link key={item.label} to={item.to} onClick={() => setMenuOpen(false)} className="block px-3 py-2.5 text-xs font-semibold uppercase tracking-wider text-stone-700 hover:bg-stone-50">
                {item.label}
              </Link>
            ))}
            <Link to="/projects/ecommerce-store" onClick={() => setMenuOpen(false)} className="block px-3 py-2 text-xs text-stone-500 border-t border-stone-100 mt-2 pt-3">
              ← Back to Portfolio
            </Link>
          </div>
        )}
      </header>

      <div className="flex-grow">{children}</div>

      {/* 4-Column Fashion Footer */}
      <footer className="bg-[#141414] text-stone-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-stone-800 text-sm">
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white mb-4">Shop</h3>
              <ul className="space-y-2">
                <li><Link to="/demos/ecommerce/shop?cat=Dresses" className="hover:text-white">Dresses</Link></li>
                <li><Link to="/demos/ecommerce/shop?cat=Outerwear" className="hover:text-white">Outerwear</Link></li>
                <li><Link to="/demos/ecommerce/shop?cat=Tops" className="hover:text-white">Tops</Link></li>
                <li><Link to="/demos/ecommerce/shop?cat=Footwear" className="hover:text-white">Footwear</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white mb-4">Customer Care</h3>
              <ul className="space-y-2">
                <li><Link to="/demos/ecommerce/track" className="hover:text-white">Track Order</Link></li>
                <li><Link to="/demos/ecommerce/shop?view=wishlist" className="hover:text-white">Saved Wishlist</Link></li>
                <li className="text-stone-500">30-Day Hassle-Free Returns</li>
              </ul>
            </div>
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white mb-4">Merchant</h3>
              <ul className="space-y-2">
                <li><Link to="/demos/ecommerce-admin-login" className="hover:text-white">Admin Console</Link></li>
                <li><Link to="/projects/ecommerce-store" className="hover:text-white">Project Case Study</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-black uppercase tracking-[0.14em] text-white mb-3">
                Style<span className="text-[#D44D95]">Hub</span>
              </h3>
              <p className="text-xs leading-relaxed">
                Curated contemporary apparel, tailored essentials, and Italian footwear delivered nationwide.
              </p>
            </div>
          </div>
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-stone-500">
            <span>© 2026 StyleHub Fashion Pvt. Ltd.</span>
            <span>Secure Payments · UPI · Cards · COD</span>
          </div>
        </div>
      </footer>

      {/* Shopping Bag Drawer */}
      <AnimatePresence>
        {bagOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/45 flex justify-end" onClick={() => setBagOpen(false)}>
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl"
            >
              <div className="px-6 h-16 border-b border-stone-200 flex items-center justify-between">
                <h2 className="text-base font-bold uppercase tracking-wider">Your Bag ({bagCount})</h2>
                <button type="button" onClick={() => setBagOpen(false)} aria-label="Close bag" className="p-1.5 text-stone-500 hover:text-stone-900"><FaTimes /></button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {bag.length === 0 ? (
                  <div className="text-center py-16">
                    <FaShoppingBag className="mx-auto text-3xl text-stone-300 mb-3" />
                    <p className="font-bold text-stone-800 mb-1">Your shopping bag is empty</p>
                    <p className="text-xs text-stone-500 mb-5">Explore new season arrivals and essentials.</p>
                    <Link to="/demos/ecommerce/shop" onClick={() => setBagOpen(false)} className="inline-block px-6 py-2.5 bg-[#141414] text-white text-xs font-bold uppercase tracking-wider">
                      Shop Now
                    </Link>
                  </div>
                ) : (
                  bag.map((item) => (
                    <div key={item.key} className="flex gap-3.5 pb-4 border-b border-stone-100">
                      <img src={item.image} alt={item.name} className="w-20 h-24 object-cover bg-stone-100 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between gap-2">
                          <h3 className="text-sm font-bold text-stone-900 truncate">{item.name}</h3>
                          <button type="button" onClick={() => onRemove(item.key)} className="text-stone-400 hover:text-rose-600"><FaTrash className="text-xs" /></button>
                        </div>
                        <p className="text-[11px] text-stone-500 mt-0.5">{item.size} · {item.color}</p>
                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-stone-300">
                            <button type="button" onClick={() => onUpdateQty(item.key, item.qty - 1)} className="px-2 py-1 text-stone-600"><FaMinus className="text-[9px]" /></button>
                            <span className="px-2.5 text-xs font-semibold">{item.qty}</span>
                            <button type="button" onClick={() => onUpdateQty(item.key, item.qty + 1)} className="px-2 py-1 text-stone-600"><FaPlus className="text-[9px]" /></button>
                          </div>
                          <span className="text-sm font-bold">{formatPrice(item.price * item.qty)}</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {bag.length > 0 && (
                <div className="p-5 border-t border-stone-200 bg-[#F7F5F2] space-y-3">
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <div className="relative flex-1">
                      <FaTag className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-[10px]" />
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="Promo (WELCOME15)"
                        className="w-full pl-8 pr-3 py-2 border border-stone-300 bg-white text-xs uppercase text-stone-900"
                      />
                    </div>
                    <button type="submit" className="px-4 py-2 bg-[#141414] text-white text-xs font-bold uppercase">Apply</button>
                  </form>
                  <div className="text-xs space-y-1.5">
                    <div className="flex justify-between"><span className="text-stone-500">Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                    {discount > 0 && (
                      <div className="flex justify-between text-emerald-700 font-semibold">
                        <span>Coupon ({appliedCoupon.code})</span>
                        <span>- {formatPrice(discount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between"><span className="text-stone-500">Shipping</span><span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span></div>
                    <div className="flex justify-between text-sm font-bold pt-2 border-t border-stone-300">
                      <span>Total</span><span>{formatPrice(total)}</span>
                    </div>
                  </div>
                  <button type="button" onClick={handleCheckout} className="w-full py-3 bg-[#8B1E5B] hover:bg-[#141414] text-white text-xs font-bold uppercase tracking-[0.16em] transition">
                    Checkout Now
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

export default StyleHubLayout;
