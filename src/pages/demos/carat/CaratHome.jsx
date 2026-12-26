import { Link } from 'react-router-dom';
import { FaHeart, FaRegHeart, FaArrowRight, FaGem, FaCertificate, FaShieldAlt } from 'react-icons/fa';
import { JEWELRY_ITEMS, formatDiamondPrice } from './caratData';

const CATEGORY_CARDS = [
  { label: 'Rings', subtitle: 'Solitaires & Bands', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80' },
  { label: 'Necklaces', subtitle: 'Rivière & Pendants', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80' },
  { label: 'Earrings', subtitle: 'Studs & Halos', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80' },
  { label: 'Bracelets', subtitle: 'Tennis & Cuffs', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80' },
];

const CaratHome = ({ wishlistIds, onToggleWishlist }) => {
  return (
    <div className="bg-[#FAF9F6] text-[#1C1917]">
      {/* Editorial Split Hero */}
      <section className="bg-white border-b border-[#E7E2D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-center py-12 lg:py-0">
          <div className="lg:col-span-5 py-6 lg:py-20">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#0F5C5C] mb-4">High Jewelry &amp; Bridal</p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-[#1C1917] mb-5">
              Timeless Light, Ethically Cut.
            </h1>
            <p className="text-stone-600 leading-relaxed mb-8 max-w-md">
              Explore GIA-certified natural and lab-grown loose diamonds alongside heirloom solitaires crafted by master setters in Mumbai and Surat.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/demos/diamond-atelier/diamonds"
                className="px-7 py-3.5 bg-[#0F5C5C] text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#1C1917] transition-colors"
              >
                Search Loose Diamonds
              </Link>
              <Link
                to="/demos/diamond-atelier/jewelry"
                className="px-7 py-3.5 border border-[#1C1917] text-[#1C1917] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#1C1917] hover:text-white transition-colors"
              >
                Shop Fine Jewelry
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 lg:py-10">
            <div className="overflow-hidden aspect-[4/3] lg:aspect-[16/11] bg-[#EFECE6]">
              <img
                src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1400&q=85"
                alt="Signature diamond solitaire ring"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="text-center mb-12">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#0F5C5C] mb-2">Shop by Category</p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1917]">Curated Atelier Icons</h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {CATEGORY_CARDS.map((cat) => (
            <Link
              key={cat.label}
              to={`/demos/diamond-atelier/jewelry?cat=${cat.label}`}
              className="group bg-white border border-[#E7E2D8] overflow-hidden text-center hover:border-[#0F5C5C] transition-colors"
            >
              <div className="aspect-square overflow-hidden bg-[#F4F1EC]">
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="font-serif text-xl text-[#1C1917] mb-0.5">{cat.label}</h3>
                <p className="text-[11px] uppercase tracking-[0.16em] text-stone-500">{cat.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Pieces */}
      <section className="bg-white border-y border-[#E7E2D8] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#0F5C5C] mb-2">Signature Pieces</p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1917]">Most Coveted Creations</h2>
            </div>
            <Link
              to="/demos/diamond-atelier/jewelry"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#0F5C5C] border-b border-[#0F5C5C] pb-0.5 hover:text-[#1C1917] hover:border-[#1C1917]"
            >
              View All Jewelry <FaArrowRight className="text-[10px]" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {JEWELRY_ITEMS.slice(0, 3).map((item) => {
              const saved = wishlistIds.includes(item.id);
              return (
                <article key={item.id} className="group border border-[#E7E2D8] bg-[#FAF9F6] flex flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden bg-white">
                    <Link to={`/demos/diamond-atelier/jewelry/${item.slug}`}>
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </Link>
                    <button
                      type="button"
                      aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                      onClick={() => onToggleWishlist(item.id)}
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 border border-[#E7E2D8] flex items-center justify-center text-[#0F5C5C] hover:scale-105 transition"
                    >
                      {saved ? <FaHeart /> : <FaRegHeart />}
                    </button>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-stone-500 mb-1">{item.collection}</p>
                      <Link to={`/demos/diamond-atelier/jewelry/${item.slug}`}>
                        <h3 className="font-serif text-xl text-[#1C1917] hover:text-[#0F5C5C] transition mb-2">{item.name}</h3>
                      </Link>
                      <p className="text-xs text-stone-500 mb-4">
                        {item.carat} · {item.color} Color · {item.clarity} · {item.metalDefault}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-[#E7E2D8]">
                      <span className="text-base font-semibold text-[#1C1917]">{formatDiamondPrice(item.basePrice)}</span>
                      <Link
                        to={`/demos/diamond-atelier/jewelry/${item.slug}`}
                        className="text-[11px] uppercase tracking-[0.16em] text-[#0F5C5C] font-semibold hover:text-[#1C1917]"
                      >
                        View Piece →
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Loose Diamond Utility Callout (Blue Nile-inspired) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="grid lg:grid-cols-12 bg-[#0F5C5C] text-[#FAF9F6] overflow-hidden">
          <div className="lg:col-span-6 p-8 sm:p-14 flex flex-col justify-center">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#D8EAE9] mb-3">Transparent Grading</p>
            <h2 className="font-serif text-3xl sm:text-4xl mb-4">Search 100% Certified Loose Diamonds</h2>
            <p className="text-[#E3F1F0] text-sm sm:text-base leading-relaxed mb-8">
              Filter GIA natural and IGI lab-grown stones by shape, carat, cut, color, and clarity. Inspect exact depth, table ratios, and certificate numbers before adding to your bag.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/demos/diamond-atelier/diamonds"
                className="px-7 py-3.5 bg-white text-[#0F5C5C] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#FAF9F6] transition"
              >
                Open Diamond Finder
              </Link>
              <Link
                to="/demos/diamond-atelier/education"
                className="px-7 py-3.5 border border-white/60 text-white text-xs uppercase tracking-[0.18em] hover:bg-white/10 transition"
              >
                Learn the 4Cs
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 min-h-[280px]">
            <img
              src="https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=1200&q=80"
              alt="Certified loose diamonds inspection"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Brand Promise Strip */}
      <section className="bg-white border-t border-[#E7E2D8] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-3 gap-8 text-center">
          <div>
            <FaCertificate className="mx-auto text-2xl text-[#0F5C5C] mb-3" />
            <h3 className="font-serif text-xl mb-1">GIA &amp; IGI Certified</h3>
            <p className="text-sm text-stone-500">Every center stone is laser-inscribed and independently graded.</p>
          </div>
          <div>
            <FaGem className="mx-auto text-2xl text-[#0F5C5C] mb-3" />
            <h3 className="font-serif text-xl mb-1">Ethically Traceable</h3>
            <p className="text-sm text-stone-500">100% conflict-free sourcing with mine-to-finger documentation.</p>
          </div>
          <div>
            <FaShieldAlt className="mx-auto text-2xl text-[#0F5C5C] mb-3" />
            <h3 className="font-serif text-xl mb-1">Lifetime Care &amp; Upgrade</h3>
            <p className="text-sm text-stone-500">Complimentary resizing, ultrasonic cleaning, and buyback credit.</p>
          </div>
        </div>
      </section>

      {/* Bespoke Commission Journey */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="text-center mb-12">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#0F5C5C] mb-2">Bespoke Atelier</p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1917]">From Rough Selection to Heirloom</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            ['01', 'Private Consultation', 'Meet a GIA gemologist in our salon or via live HD loupe video.'],
            ['02', 'Diamond Curation', 'Compare certified natural and lab-grown stones side by side.'],
            ['03', 'Master Setting', 'Hand-forged in Platinum 950 or 18k gold over 14 artisan days.'],
            ['04', 'Lifetime Stewardship', 'Annual prong inspection, resizing, and full upgrade credit.'],
          ].map(([num, title, desc]) => (
            <div key={num} className="bg-white border border-[#E7E2D8] p-6">
              <p className="font-serif text-2xl text-[#0F5C5C] mb-2">{num}</p>
              <h3 className="font-serif text-lg text-[#1C1917] mb-1.5">{title}</h3>
              <p className="text-xs text-stone-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Client Heirloom Stories */}
      <section className="bg-white border-y border-[#E7E2D8] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="font-serif text-3xl text-[#1C1917] text-center mb-10">Client Stories</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Ishaan & Diya M.', city: 'Mumbai', text: 'Being able to inspect the exact GIA proportions before our private Kala Ghoda appointment gave us complete confidence.' },
              { name: 'Meera Patel', city: 'Surat', text: 'The Verona Emerald-Cut ring arrived in museum-grade packaging with laser inscription verification matching the dossier.' },
              { name: 'Aarav Kapoor', city: 'Delhi NCR', text: 'Their video loupe session was effortless. My partner cried the moment she saw the Crown Solitaire.' },
            ].map((s) => (
              <div key={s.name} className="bg-[#FAF9F6] border border-[#E7E2D8] p-6">
                <p className="text-[#0F5C5C] text-xs mb-3">★★★★★</p>
                <p className="text-sm text-stone-700 leading-relaxed italic mb-4">“{s.text}”</p>
                <p className="font-serif text-sm font-semibold text-[#1C1917]">{s.name}</p>
                <p className="text-[11px] text-stone-500">{s.city}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Private Salon Invitation */}
      <section className="bg-[#1C1917] text-[#FAF9F6] py-16 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#C5DBD9] mb-3">By Appointment</p>
          <h2 className="font-serif text-3xl sm:text-4xl mb-4">Experience Carat &amp; Crown in Person</h2>
          <p className="text-sm text-stone-300 mb-8">Visit our Mumbai, Surat, or Delhi salons — or book a private video consultation worldwide.</p>
          <Link to="/demos/diamond-atelier/appointments" className="inline-block px-8 py-3.5 bg-white text-[#1C1917] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#0F5C5C] hover:text-white transition">
            Book Private Viewing
          </Link>
        </div>
      </section>
    </div>
  );
};

export default CaratHome;
