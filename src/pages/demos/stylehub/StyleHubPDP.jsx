import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaArrowLeft, FaHeart, FaRegHeart, FaStar, FaTruck, FaCheckCircle } from 'react-icons/fa';
import { STYLEHUB_PRODUCTS, formatPrice } from './stylehubData';

const StyleHubPDP = ({ wishlistIds, onToggleWishlist, onAddToBag }) => {
  const { slug } = useParams();
  const product = STYLEHUB_PRODUCTS.find((p) => p.slug === slug) || STYLEHUB_PRODUCTS[0];
  const [size, setSize] = useState(product.sizes[1] || product.sizes[0]);
  const [colorIdx, setColorIdx] = useState(0);
  const [activeImg, setActiveImg] = useState(0);
  const [pincode, setPincode] = useState('');
  const [etaResult, setEtaResult] = useState(null);

  useEffect(() => {
    setSize(product.sizes[1] || product.sizes[0]);
    setColorIdx(0);
    setActiveImg(0);
    setEtaResult(null);
  }, [slug]); // eslint-disable-line react-hooks/exhaustive-deps

  const color = product.colors[colorIdx] || product.colors[0];
  const off = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  const saved = wishlistIds.includes(product.id);

  const checkPincode = (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pincode.trim())) {
      toast.error('Enter a valid 6-digit Indian pincode.');
      return;
    }
    setEtaResult(`Express delivery to ${pincode} by 28 Dec · Cash on Delivery available`);
  };

  return (
    <div className="bg-white pb-20">
      <div className="bg-[#F7F5F2] border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between text-xs text-stone-600">
          <Link to="/demos/ecommerce/shop" className="inline-flex items-center gap-1.5 font-semibold hover:text-[#141414]">
            <FaArrowLeft className="text-[10px]" /> Back to Shop
          </Link>
          <span>{product.category} / {product.brand}</span>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-6 space-y-3">
          <div className="aspect-[4/5] bg-stone-100 overflow-hidden border border-stone-200">
            <img src={(product.gallery || [product.image])[activeImg] || product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>
          {product.gallery.length > 1 && (
            <div className="flex gap-2">
              {product.gallery.map((g, i) => (
                <button key={g} type="button" onClick={() => setActiveImg(i)} className={`w-20 h-24 border-2 overflow-hidden ${i === activeImg ? 'border-[#8B1E5B]' : 'border-stone-200 opacity-70'}`}>
                  <img src={g} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8B1E5B] mb-1">{product.brand}</p>
            <h1 className="text-3xl font-black text-[#141414] mb-2">{product.name}</h1>
            <div className="inline-flex items-center gap-2 text-xs font-semibold">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded">
                <FaStar className="text-amber-500 text-[10px]" /> {product.rating}
              </span>
              <span className="text-stone-500">{product.reviewsCount} verified ratings</span>
            </div>
          </div>

          <div className="flex items-baseline gap-3 py-4 border-y border-stone-200">
            <span className="text-3xl font-black">{formatPrice(product.price)}</span>
            <span className="text-base text-stone-400 line-through">{formatPrice(product.mrp)}</span>
            <span className="text-sm font-bold text-emerald-700">({off}% OFF)</span>
          </div>

          {/* Colors */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">
              Color: <span className="text-[#141414]">{color.name}</span>
            </p>
            <div className="flex gap-2.5">
              {product.colors.map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setColorIdx(idx)}
                  aria-label={c.name}
                  className={`w-8 h-8 rounded-full border-2 p-0.5 ${idx === colorIdx ? 'border-[#8B1E5B]' : 'border-stone-300'}`}
                >
                  <span className="block w-full h-full rounded-full border border-black/10" style={{ backgroundColor: c.hex }} />
                </button>
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">Select Size</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={`min-w-[52px] px-3 py-2.5 border text-xs font-bold transition ${
                    size === s ? 'bg-[#141414] text-white border-[#141414]' : 'border-stone-300 text-stone-800 hover:border-[#141414]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() =>
                onAddToBag({
                  key: `${product.id}-${size}-${color.name}`,
                  name: product.name,
                  price: product.price,
                  image: product.image,
                  size,
                  color: color.name,
                })
              }
              className="flex-1 py-3.5 bg-[#8B1E5B] hover:bg-[#141414] text-white text-xs font-bold uppercase tracking-[0.16em] transition"
            >
              Add to Bag
            </button>
            <button
              type="button"
              aria-label="Toggle wishlist"
              onClick={() => onToggleWishlist(product.id)}
              className="w-12 border border-stone-300 flex items-center justify-center hover:border-[#8B1E5B]"
            >
              {saved ? <FaHeart className="text-[#8B1E5B]" /> : <FaRegHeart className="text-stone-600" />}
            </button>
          </div>

          {/* Pincode Checker */}
          <div className="p-4 bg-[#F7F5F2] border border-stone-200 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
              <FaTruck className="text-[#8B1E5B]" /> Check Delivery &amp; COD
            </p>
            <form onSubmit={checkPincode} className="flex gap-2">
              <input type="text" maxLength={6} placeholder="Enter 6-digit pincode" value={pincode} onChange={(e) => setPincode(e.target.value)} className="flex-1 px-3 py-2 border border-stone-300 bg-white text-xs text-stone-900" />
              <button type="submit" className="px-4 py-2 bg-[#141414] text-white text-xs font-bold uppercase">Check</button>
            </form>
            {etaResult && <p className="text-xs text-emerald-700 font-semibold flex items-center gap-1.5"><FaCheckCircle /> {etaResult}</p>}
          </div>

          {/* Fabric & Fit */}
          <div className="text-xs text-stone-600 space-y-1.5 border-t border-stone-200 pt-5">
            <p><strong className="text-[#141414]">Fabric &amp; Care:</strong> {product.fabric}</p>
            <p><strong className="text-[#141414]">Fit Note:</strong> {product.fit}</p>
          </div>

          {/* Reviews */}
          <div className="border-t border-stone-200 pt-5 space-y-3">
            <h2 className="text-sm font-black uppercase tracking-wider">Verified Reviews</h2>
            {product.reviews.map((rev) => (
              <div key={rev.author} className="p-4 bg-[#F7F5F2] border border-stone-200 text-xs">
                <div className="flex justify-between mb-1">
                  <strong className="text-[#141414]">{rev.author}</strong>
                  <span className="text-stone-500">{rev.date}</span>
                </div>
                <p className="text-amber-500 mb-1">{'★'.repeat(rev.rating)}</p>
                <p className="text-stone-700 leading-relaxed">{rev.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default StyleHubPDP;
