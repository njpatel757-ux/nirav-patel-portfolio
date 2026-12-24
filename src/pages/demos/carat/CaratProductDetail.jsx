import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FaArrowLeft, FaHeart, FaRegHeart, FaCertificate, FaCalendarAlt } from 'react-icons/fa';
import { JEWELRY_ITEMS, formatDiamondPrice } from './caratData';

const RING_SIZES = ['US 5', 'US 6', 'US 7', 'US 8', 'US 9'];

const CaratProductDetail = ({ wishlistIds, onToggleWishlist, onAddToBag }) => {
  const { slug } = useParams();
  const product = JEWELRY_ITEMS.find((i) => i.slug === slug) || JEWELRY_ITEMS[0];

  const [activeImage, setActiveImage] = useState(0);
  const [metalIdx, setMetalIdx] = useState(0);
  const [ringSize, setRingSize] = useState('US 6');

  useEffect(() => {
    setActiveImage(0);
    setMetalIdx(0);
  }, [slug]);

  const metal = product.metals[metalIdx] || product.metals[0];
  const finalPrice = product.basePrice + metal.priceDelta;
  const saved = wishlistIds.includes(product.id);
  const related = JEWELRY_ITEMS.filter((i) => i.id !== product.id).slice(0, 3);

  const handleAdd = () => {
    onAddToBag({
      key: `${product.id}-${metal.name}-${product.hasRingSize ? ringSize : 'std'}`,
      name: product.name,
      price: finalPrice,
      image: product.image,
      meta: `${metal.name}${product.hasRingSize ? ` · ${ringSize}` : ''} · ${product.carat}`,
    });
  };

  return (
    <div className="bg-[#FAF9F6] pb-20">
      <div className="bg-white border-b border-[#E7E2D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between text-xs text-stone-500">
          <Link to="/demos/diamond-atelier/jewelry" className="inline-flex items-center gap-2 hover:text-[#0F5C5C]">
            <FaArrowLeft className="text-[10px]" /> Back to Fine Jewelry
          </Link>
          <span className="uppercase tracking-[0.16em]">{product.collection}</span>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7">
          <div className="bg-white border border-[#E7E2D8] overflow-hidden aspect-[4/3] mb-3">
            <img
              src={product.gallery[activeImage] || product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex gap-3">
            {product.gallery.map((img, idx) => (
              <button
                key={img}
                type="button"
                onClick={() => setActiveImage(idx)}
                className={`w-24 h-20 overflow-hidden border-2 transition ${
                  idx === activeImage ? 'border-[#0F5C5C]' : 'border-[#E7E2D8] opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-[#E7E2D8] p-6 sm:p-8">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#0F5C5C] mb-2">{product.collection}</p>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#1C1917] mb-3">{product.name}</h1>
          <p className="text-2xl font-semibold text-[#1C1917] mb-5">{formatDiamondPrice(finalPrice)}</p>
          <p className="text-sm text-stone-600 leading-relaxed mb-6">{product.description}</p>

          {/* Metal Selector */}
          <div className="mb-6">
            <p className="text-[11px] uppercase tracking-[0.16em] text-stone-500 mb-2.5">
              Metal: <strong className="text-[#1C1917]">{metal.name}</strong>
            </p>
            <div className="flex flex-wrap gap-2">
              {product.metals.map((m, idx) => (
                <button
                  key={m.name}
                  type="button"
                  onClick={() => setMetalIdx(idx)}
                  className={`px-3 py-2 border text-xs flex items-center gap-2 transition ${
                    idx === metalIdx ? 'border-[#0F5C5C] bg-[#FAF9F6] font-semibold' : 'border-[#E7E2D8] hover:border-stone-400'
                  }`}
                >
                  <span className="w-3.5 h-3.5 rounded-full border border-stone-300 inline-block" style={{ backgroundColor: m.hex }} />
                  {m.name}
                </button>
              ))}
            </div>
          </div>

          {/* Ring Size */}
          {product.hasRingSize && (
            <div className="mb-6">
              <div className="flex justify-between text-[11px] uppercase tracking-[0.16em] text-stone-500 mb-2.5">
                <span>Ring Size</span>
                <Link to="/demos/diamond-atelier/education" className="text-[#0F5C5C] underline">Size Guide</Link>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {RING_SIZES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setRingSize(s)}
                    className={`py-2 text-xs border transition ${
                      ringSize === s ? 'bg-[#0F5C5C] text-white border-[#0F5C5C]' : 'border-[#E7E2D8] text-stone-700 hover:border-[#0F5C5C]'
                    }`}
                  >
                    {s.replace('US ', '')}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 mb-6">
            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 py-3.5 bg-[#0F5C5C] text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#1C1917] transition"
            >
              Add to Shopping Bag
            </button>
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label="Toggle wishlist"
              className="w-12 border border-[#E7E2D8] flex items-center justify-center text-[#0F5C5C] hover:border-[#0F5C5C]"
            >
              {saved ? <FaHeart /> : <FaRegHeart />}
            </button>
          </div>

          <Link
            to="/demos/diamond-atelier/appointments"
            className="w-full py-3 border border-[#1C1917] text-[#1C1917] text-xs uppercase tracking-[0.16em] flex items-center justify-center gap-2 hover:bg-[#1C1917] hover:text-white transition mb-6"
          >
            <FaCalendarAlt className="text-[11px]" /> Book Private Viewing
          </Link>

          {/* Specification Table */}
          <div className="border-t border-[#EFECE6] pt-5 space-y-2.5 text-xs">
            <div className="flex justify-between">
              <span className="text-stone-500">Carat Weight</span>
              <span className="font-semibold text-[#1C1917]">{product.carat}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Color / Clarity / Cut</span>
              <span className="font-semibold text-[#1C1917]">{product.color} · {product.clarity} · {product.cut}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Lab Certificate</span>
              <span className="font-semibold text-[#0F5C5C] inline-flex items-center gap-1">
                <FaCertificate /> {product.cert}
              </span>
            </div>
            <p className="text-[11px] text-stone-500 pt-2 leading-relaxed">{product.provenance}</p>
          </div>
        </div>
      </section>

      {/* Related Creations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1917] mb-6">You May Also Admire</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {related.map((r) => (
            <Link
              key={r.id}
              to={`/demos/diamond-atelier/jewelry/${r.slug}`}
              className="bg-white border border-[#E7E2D8] overflow-hidden hover:border-[#0F5C5C] transition"
            >
              <img src={r.image} alt={r.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="font-serif text-lg text-[#1C1917]">{r.name}</h3>
                <p className="text-sm text-stone-600 mt-1">{formatDiamondPrice(r.basePrice)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default CaratProductDetail;
