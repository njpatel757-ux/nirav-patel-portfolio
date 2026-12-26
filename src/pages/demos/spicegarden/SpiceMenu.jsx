import { useState, useMemo } from 'react';
import { FaFire, FaSearch } from 'react-icons/fa';
import { SPICE_MENU, formatINR } from './spiceData';

const CATS = ['All', 'Starters', 'Mains', 'Breads', 'Desserts'];
const DIETS = ['All', 'Veg', 'Gluten-Free', 'Jain'];

const SpiceMenu = ({ onAddToCart }) => {
  const [cat, setCat] = useState('All');
  const [diet, setDiet] = useState('All');
  const [q, setQ] = useState('');

  const filtered = useMemo(() => {
    return SPICE_MENU.filter((m) => {
      if (cat !== 'All' && m.category !== cat) return false;
      if (diet === 'Veg' && !m.veg) return false;
      if (diet === 'Gluten-Free' && !m.gf) return false;
      if (diet === 'Jain' && !m.jain) return false;
      if (q.trim() && !m.name.toLowerCase().includes(q.toLowerCase()) && !m.desc.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [cat, diet, q]);

  return (
    <div className="bg-[#FBF8F3] min-h-[75vh] pb-20">
      <div className="bg-white border-b border-stone-200 py-10 text-center px-4">
        <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#C2410C] mb-1">Order Online</p>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold mb-2">Our Complete Menu</h1>
        <p className="text-xs text-stone-500">Filter by dietary preference, spice level, or course.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        <div className="bg-white border border-stone-200 rounded-xl p-4 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {CATS.map((c) => (
              <button key={c} type="button" onClick={() => setCat(c)} className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${cat === c ? 'bg-[#1C1410] text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'}`}>
                {c}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {DIETS.map((d) => (
              <button key={d} type="button" onClick={() => setDiet(d)} className={`px-3 py-1.5 rounded-full text-[11px] font-bold border transition ${diet === d ? 'bg-emerald-600 text-white border-emerald-600' : 'border-stone-300 text-stone-600'}`}>
                {d}
              </button>
            ))}
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-xs" />
              <input type="text" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search dish..." className="pl-8 pr-3 py-1.5 border border-stone-300 rounded-lg text-xs text-stone-900" />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {filtered.map((dish) => (
            <div key={dish.id} className="bg-white border border-stone-200 rounded-xl p-4 flex gap-4">
              <img src={dish.image} alt={dish.name} className="w-28 h-28 rounded-xl object-cover shrink-0" />
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold mb-1">
                    <span className={dish.veg ? 'text-emerald-700' : 'text-rose-700'}>{dish.veg ? '● VEG' : '● NON-VEG'}</span>
                    {dish.gf && <span className="px-1.5 py-0.5 bg-amber-50 border border-amber-200 text-amber-800 rounded">GF</span>}
                    {dish.jain && <span className="px-1.5 py-0.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded">Jain</span>}
                    {dish.spice > 0 && <span className="inline-flex items-center text-orange-600">{Array.from({ length: dish.spice }).map((_, i) => <FaFire key={i} />)}</span>}
                  </div>
                  <h2 className="font-serif text-lg font-bold">{dish.name}</h2>
                  <p className="text-xs text-stone-600 mt-1 line-clamp-2">{dish.desc}</p>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-sm font-black text-[#C2410C]">{formatINR(dish.price)}</span>
                  <button type="button" onClick={() => onAddToCart(dish)} className="px-3.5 py-1.5 rounded-lg bg-[#C2410C] hover:bg-[#1C1410] text-white text-xs font-bold transition">
                    + Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SpiceMenu;
