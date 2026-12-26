import { useState } from 'react';
import { FaShoppingBag, FaStar } from 'react-icons/fa';
import { VEDA_PRODUCTS, FORMAT_INR } from './vedaData';

const CATS = ['All', 'Serums', 'Face Care', 'Hair & Scalp', 'Body & Mist'];

const VedaShop = ({ onAddToCart }) => {
  const [cat, setCat] = useState('All');
  const [sort, setSort] = useState('featured');

  const items = VEDA_PRODUCTS.filter((p) => cat === 'All' || p.category === cat).sort((a, b) => {
    if (sort === 'low') return a.price - b.price;
    if (sort === 'high') return b.price - a.price;
    if (sort === 'rating') return b.rating - a.rating;
    return 0;
  });

  return (
    <div className="py-12 lg:py-16 bg-[#FBF8F3] min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#B88A44]">Apothecary Collection</span>
            <h1 className="font-serif text-4xl font-bold text-[#2F4234] mt-1">All Formulations</h1>
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-full border border-[#2F4234]/20 bg-white px-4 py-2 text-xs font-bold text-[#2F4234]"
          >
            <option value="featured">Sort: Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>

        <div className="flex flex-wrap gap-2 mb-9">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                cat === c
                  ? 'bg-[#2F4234] text-white'
                  : 'bg-white text-[#5C675E] border border-[#2F4234]/15 hover:border-[#B88A44]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((p) => (
            <article key={p.id} className="bg-white rounded-2xl overflow-hidden border border-[#2F4234]/10 flex flex-col hover:shadow-xl transition">
              <div className="relative h-56 bg-[#EEF2EA] overflow-hidden">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover hover:scale-105 transition duration-500" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#2F4234] text-white text-[10px] font-bold">{p.tag}</span>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex justify-between items-center text-[10px] font-bold text-[#B88A44] uppercase mb-1">
                  <span>{p.dosha} · {p.size}</span>
                  <span className="inline-flex items-center gap-1 text-[#2F4234]"><FaStar className="text-[#B88A44]" /> {p.rating}</span>
                </div>
                <h2 className="font-serif text-lg font-bold text-[#2F4234] mb-1">{p.name}</h2>
                <p className="text-[11px] text-[#667268] leading-relaxed mb-3 flex-1">{p.desc}</p>
                <div className="text-[10px] text-[#A46450] font-semibold mb-3">{p.keyActives}</div>
                <div className="flex items-center justify-between pt-3 border-t border-[#2F4234]/10">
                  <span className="font-extrabold text-[#2F4234] tabular-nums">{FORMAT_INR(p.price)}</span>
                  <button
                    onClick={() => onAddToCart(p)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#2F4234] hover:bg-[#B88A44] text-white text-[11px] font-bold transition"
                  >
                    <FaShoppingBag className="w-3 h-3" /> Add to Bag
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VedaShop;
