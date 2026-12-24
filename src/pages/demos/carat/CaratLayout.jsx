import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { FaArrowLeft, FaHeart, FaShoppingBag, FaBars, FaTimes, FaTrash, FaPlus, FaMinus } from 'react-icons/fa';
import { formatDiamondPrice } from './caratData';

const NAV_LINKS = [
  { to: '/demos/diamond-atelier', label: 'Maison', end: true },
  { to: '/demos/diamond-atelier/jewelry', label: 'Fine Jewelry' },
  { to: '/demos/diamond-atelier/diamonds', label: 'Loose Diamonds' },
  { to: '/demos/diamond-atelier/education', label: '4Cs Guide' },
  { to: '/demos/diamond-atelier/appointments', label: 'Appointments' },
];

const CaratLayout = ({ children, bag, wishlistCount, onUpdateQty, onRemoveFromBag, onClearBag }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);

  const bagCount = bag.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckout = () => {
    toast.success('Order dossier created! Our concierge will confirm insured delivery.');
    onClearBag();
    setBagOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1917] flex flex-col font-sans antialiased">
      {/* Top Announcement Ribbon */}
      <div className="bg-[#0F5C5C] text-[#FAF9F6] text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-center py-2 px-4">
        Complimentary Insured Delivery &amp; Lifetime Ultrasonic Care · GIA &amp; IGI Certified
      </div>

      {/* Heritage Centered Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E7E2D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
              className="lg:hidden p-1.5 text-[#1C1917]"
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
            <Link
              to="/projects/diamond-atelier"
              className="hidden sm:inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-stone-500 hover:text-[#1C1917] transition"
            >
              <FaArrowLeft className="text-[10px]" /> Portfolio
            </Link>
          </div>

          <Link
            to="/demos/diamond-atelier"
            className="font-serif text-lg sm:text-2xl tracking-[0.2em] uppercase text-[#1C1917] whitespace-nowrap"
          >
            Carat <span className="text-[#0F5C5C]">&amp;</span> Crown
          </Link>

          <div className="flex items-center gap-4">
            <Link
              to="/demos/diamond-atelier/jewelry?view=wishlist"
              aria-label="Wishlist"
              className="relative text-stone-700 hover:text-[#0F5C5C] transition"
            >
              <FaHeart className="text-base" />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-[#0F5C5C] text-white text-[9px] font-bold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              aria-label="Open shopping bag"
              className="relative text-stone-700 hover:text-[#0F5C5C] transition"
            >
              <FaShoppingBag className="text-base" />
              {bagCount > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-[#0F5C5C] text-white text-[9px] font-bold flex items-center justify-center">
                  {bagCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Desktop Sub-Navigation Bar */}
        <nav aria-label="Carat and Crown navigation" className="hidden lg:flex items-center justify-center gap-9 border-t border-[#EFECE6] h-11 bg-[#FAF9F6]/70">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `text-[11px] uppercase tracking-[0.18em] py-2 border-b transition-colors ${
                  isActive
                    ? 'border-[#0F5C5C] text-[#0F5C5C] font-semibold'
                    : 'border-transparent text-stone-600 hover:text-[#1C1917]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="lg:hidden bg-white border-t border-[#E7E2D8] px-4 py-4 space-y-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2.5 text-xs uppercase tracking-[0.16em] ${
                    isActive ? 'text-[#0F5C5C] font-semibold bg-[#FAF9F6]' : 'text-stone-600'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 mt-2 border-t border-[#E7E2D8] px-3">
              <Link to="/projects/diamond-atelier" className="text-xs uppercase tracking-widest text-stone-500">
                ← Back to Portfolio
              </Link>
            </div>
          </div>
        )}
      </header>

      <div className="flex-grow">{children}</div>

      {/* Heritage 4-Column Footer */}
      <footer className="bg-white border-t border-[#E7E2D8] text-stone-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-[#EFECE6]">
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1C1917] mb-4">Collections</h3>
              <ul className="space-y-2.5 text-sm">
                <li><Link to="/demos/diamond-atelier/jewelry?cat=Rings" className="hover:text-[#0F5C5C]">Engagement Rings</Link></li>
                <li><Link to="/demos/diamond-atelier/jewelry?cat=Necklaces" className="hover:text-[#0F5C5C]">Necklaces &amp; Pendants</Link></li>
                <li><Link to="/demos/diamond-atelier/jewelry?cat=Earrings" className="hover:text-[#0F5C5C]">Earrings</Link></li>
                <li><Link to="/demos/diamond-atelier/jewelry?cat=Bracelets" className="hover:text-[#0F5C5C]">Bracelets</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1C1917] mb-4">Diamonds</h3>
              <ul className="space-y-2.5 text-sm">
                <li><Link to="/demos/diamond-atelier/diamonds" className="hover:text-[#0F5C5C]">Search Loose Diamonds</Link></li>
                <li><Link to="/demos/diamond-atelier/diamonds?origin=Natural" className="hover:text-[#0F5C5C]">Natural GIA Certified</Link></li>
                <li><Link to="/demos/diamond-atelier/diamonds?origin=Lab-Grown" className="hover:text-[#0F5C5C]">Lab-Grown IGI Certified</Link></li>
                <li><Link to="/demos/diamond-atelier/education" className="hover:text-[#0F5C5C]">The 4Cs Guide</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1C1917] mb-4">Client Care</h3>
              <ul className="space-y-2.5 text-sm">
                <li><Link to="/demos/diamond-atelier/appointments" className="hover:text-[#0F5C5C]">Book Private Viewing</Link></li>
                <li><Link to="/demos/diamond-atelier/education" className="hover:text-[#0F5C5C]">Ring Size Guide</Link></li>
                <li className="text-stone-400">Concierge: +91 22 4019 8800</li>
              </ul>
            </div>
            <div>
              <h3 className="font-serif text-lg tracking-[0.16em] uppercase text-[#1C1917] mb-3">Carat &amp; Crown</h3>
              <p className="text-sm leading-relaxed mb-4">
                Independent gemologists crafting heirloom engagement rings and certified solitaire diamonds since 1984.
              </p>
              <Link to="/projects/diamond-atelier" className="text-xs uppercase tracking-[0.16em] text-[#0F5C5C] border-b border-[#0F5C5C] pb-0.5">
                ← View Case Study
              </Link>
            </div>
          </div>
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-stone-400">
            <span>© 2026 Carat &amp; Crown Diamond Atelier. All prices inclusive of indicative duties.</span>
            <span className="uppercase tracking-[0.18em]">Mumbai · Surat · Delhi</span>
          </div>
        </div>
      </footer>

      {/* Slide-out Shopping Bag Drawer */}
      <AnimatePresence>
        {bagOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex justify-end"
            onClick={() => setBagOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl"
            >
              <div className="px-6 h-16 border-b border-[#E7E2D8] flex items-center justify-between">
                <h2 className="font-serif text-xl tracking-wide text-[#1C1917]">Shopping Bag ({bagCount})</h2>
                <button type="button" onClick={() => setBagOpen(false)} aria-label="Close bag" className="p-2 text-stone-500 hover:text-[#1C1917]">
                  <FaTimes />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-5">
                {bag.length === 0 ? (
                  <div className="text-center py-16">
                    <FaShoppingBag className="mx-auto text-3xl text-stone-300 mb-3" />
                    <p className="font-serif text-lg text-stone-700 mb-1">Your bag is currently empty</p>
                    <p className="text-xs text-stone-500 mb-6">Explore certified diamonds or house jewelry icons.</p>
                    <Link
                      to="/demos/diamond-atelier/jewelry"
                      onClick={() => setBagOpen(false)}
                      className="inline-block px-6 py-2.5 bg-[#0F5C5C] text-white text-xs uppercase tracking-[0.16em]"
                    >
                      Explore Jewelry
                    </Link>
                  </div>
                ) : (
                  bag.map((item) => (
                    <div key={item.key} className="flex gap-4 pb-5 border-b border-[#EFECE6]">
                      {item.image ? (
                        <img src={item.image} alt={item.name} className="w-20 h-20 object-cover bg-[#FAF9F6] border border-[#E7E2D8]" />
                      ) : (
                        <div className="w-20 h-20 bg-[#FAF9F6] border border-[#E7E2D8] flex items-center justify-center text-[10px] font-serif uppercase tracking-wider text-[#0F5C5C]">
                          {item.meta?.split(' ')[0] || 'GIA'}
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between gap-2">
                          <h3 className="font-serif text-sm text-[#1C1917] truncate">{item.name}</h3>
                          <button type="button" onClick={() => onRemoveFromBag(item.key)} className="text-stone-400 hover:text-red-600">
                            <FaTrash className="text-xs" />
                          </button>
                        </div>
                        {item.meta && <p className="text-[11px] text-stone-500 mt-0.5">{item.meta}</p>}
                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-[#E7E2D8]">
                            <button type="button" onClick={() => onUpdateQty(item.key, item.qty - 1)} className="px-2 py-1 text-stone-600 hover:bg-[#FAF9F6]">
                              <FaMinus className="text-[9px]" />
                            </button>
                            <span className="px-3 text-xs font-medium">{item.qty}</span>
                            <button type="button" onClick={() => onUpdateQty(item.key, item.qty + 1)} className="px-2 py-1 text-stone-600 hover:bg-[#FAF9F6]">
                              <FaPlus className="text-[9px]" />
                            </button>
                          </div>
                          <span className="text-sm font-semibold text-[#1C1917]">{formatDiamondPrice(item.price * item.qty)}</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {bag.length > 0 && (
                <div className="p-6 border-t border-[#E7E2D8] bg-[#FAF9F6]">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-stone-500">Insured Delivery</span>
                    <span className="text-[#0F5C5C] font-medium">Complimentary</span>
                  </div>
                  <div className="flex justify-between text-base font-semibold mb-5">
                    <span>Subtotal</span>
                    <span>{formatDiamondPrice(subtotal)}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="w-full py-3.5 bg-[#0F5C5C] text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#1C1917] transition-colors"
                  >
                    Proceed to Insured Checkout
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

export default CaratLayout;
