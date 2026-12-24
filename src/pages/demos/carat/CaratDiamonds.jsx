import { useState, useMemo, Fragment } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FaCertificate, FaShoppingBag } from 'react-icons/fa';
import { LOOSE_DIAMONDS, formatDiamondPrice } from './caratData';

const SHAPES = ['All', 'Round', 'Oval', 'Emerald', 'Cushion', 'Pear'];
const ORIGINS = ['All', 'Natural', 'Lab-Grown'];

const CaratDiamonds = ({ onAddToBag }) => {
  const [searchParams] = useSearchParams();
  const [shape, setShape] = useState('All');
  const [origin, setOrigin] = useState(searchParams.get('origin') || 'All');
  const [minCarat, setMinCarat] = useState(1.0);
  const [sortBy, setSortBy] = useState('price-asc');
  const [expandedId, setExpandedId] = useState(null);

  const filtered = useMemo(() => {
    let list = [...LOOSE_DIAMONDS].filter((d) => d.carat >= minCarat);
    if (shape !== 'All') list = list.filter((d) => d.shape === shape);
    if (origin !== 'All') list = list.filter((d) => d.origin === origin);
    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sortBy === 'carat-desc') list.sort((a, b) => b.carat - a.carat);
    return list;
  }, [shape, origin, minCarat, sortBy]);

  return (
    <div className="bg-[#FAF9F6] min-h-[75vh] pb-20">
      <div className="bg-white border-b border-[#E7E2D8] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#0F5C5C] mb-2">Certified Stone Search</p>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#1C1917] mb-3">Loose Diamonds</h1>
          <p className="text-stone-500 text-sm max-w-2xl mx-auto">
            Filter independently graded GIA natural and IGI lab-grown diamonds by shape, carat weight, and origin. Click any row to inspect depth and table percentages.
          </p>
        </div>
      </div>

      {/* Filters Panel */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        <div className="bg-white border border-[#E7E2D8] p-6 mb-8 grid md:grid-cols-12 gap-6 items-end">
          <div className="md:col-span-5">
            <label className="block text-[10px] uppercase tracking-[0.2em] text-stone-500 mb-2">Shape</label>
            <div className="flex flex-wrap gap-1.5">
              {SHAPES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setShape(s)}
                  className={`px-3 py-1.5 text-xs border transition ${
                    shape === s
                      ? 'bg-[#0F5C5C] text-white border-[#0F5C5C]'
                      : 'border-[#E7E2D8] text-stone-600 hover:border-[#0F5C5C]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <label className="block text-[10px] uppercase tracking-[0.2em] text-stone-500 mb-2">Origin</label>
            <div className="flex gap-1.5">
              {ORIGINS.map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => setOrigin(o)}
                  className={`flex-1 py-1.5 text-xs border transition ${
                    origin === o
                      ? 'bg-[#1C1917] text-white border-[#1C1917]'
                      : 'border-[#E7E2D8] text-stone-600 hover:border-[#1C1917]'
                  }`}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="flex justify-between text-[10px] uppercase tracking-[0.16em] text-stone-500 mb-2">
              <span>Min Carat</span>
              <span className="font-semibold text-[#0F5C5C]">{minCarat.toFixed(1)} ct</span>
            </div>
            <input
              type="range"
              min={1.0}
              max={2.4}
              step={0.1}
              value={minCarat}
              onChange={(e) => setMinCarat(Number(e.target.value))}
              className="w-full accent-[#0F5C5C]"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-[10px] uppercase tracking-[0.2em] text-stone-500 mb-2">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-1.5 text-xs border border-[#E7E2D8] bg-white text-[#1C1917] focus:outline-none focus:border-[#0F5C5C]"
            >
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="carat-desc">Carat: High → Low</option>
            </select>
          </div>
        </div>

        <p className="text-xs text-stone-500 mb-4">
          Showing <strong className="text-[#1C1917]">{filtered.length}</strong> certified stones
        </p>

        {/* Data Table */}
        <div className="bg-white border border-[#E7E2D8] overflow-x-auto">
          <table className="w-full min-w-[760px] text-left border-collapse">
            <thead>
              <tr className="bg-[#FAF9F6] border-b border-[#E7E2D8] text-[10px] uppercase tracking-[0.18em] text-stone-500">
                <th className="p-4">Shape</th>
                <th className="p-4">Origin</th>
                <th className="p-4">Carat</th>
                <th className="p-4">Color</th>
                <th className="p-4">Clarity</th>
                <th className="p-4">Cut</th>
                <th className="p-4">Certificate</th>
                <th className="p-4 text-right">Price</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((stone) => {
                const isExpanded = expandedId === stone.id;
                return (
                  <Fragment key={stone.id}>
                    <tr
                      onClick={() => setExpandedId(isExpanded ? null : stone.id)}
                      className="border-b border-[#EFECE6] hover:bg-[#FAF9F6] cursor-pointer text-sm transition"
                    >
                      <td className="p-4 font-serif font-semibold text-[#1C1917]">{stone.shape}</td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 text-[10px] uppercase tracking-wider ${
                          stone.origin === 'Natural' ? 'bg-amber-50 text-amber-800 border border-amber-200' : 'bg-teal-50 text-[#0F5C5C] border border-teal-200'
                        }`}>
                          {stone.origin}
                        </span>
                      </td>
                      <td className="p-4 font-semibold">{stone.carat.toFixed(2)} ct</td>
                      <td className="p-4">{stone.color}</td>
                      <td className="p-4">{stone.clarity}</td>
                      <td className="p-4">{stone.cut}</td>
                      <td className="p-4 text-xs text-[#0F5C5C] font-medium">
                        <FaCertificate className="inline mr-1" /> {stone.cert}
                      </td>
                      <td className="p-4 text-right font-semibold text-[#1C1917]">{formatDiamondPrice(stone.price)}</td>
                      <td className="p-4 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onAddToBag({
                              key: `stone-${stone.id}`,
                              name: `${stone.carat.toFixed(2)} ct ${stone.shape} Diamond`,
                              price: stone.price,
                              meta: `${stone.origin} · ${stone.color}/${stone.clarity}/${stone.cut} · ${stone.cert}`,
                            });
                          }}
                          className="px-3.5 py-2 bg-[#0F5C5C] text-white text-[10px] uppercase tracking-[0.14em] hover:bg-[#1C1917] transition inline-flex items-center gap-1.5"
                        >
                          <FaShoppingBag className="text-[9px]" /> Add
                        </button>
                      </td>
                    </tr>
                    {isExpanded && (
                      <tr key={`${stone.id}-detail`} className="bg-[#FAF9F6] border-b border-[#E7E2D8]">
                        <td colSpan={9} className="px-6 py-4 text-xs text-stone-600">
                          <div className="flex flex-wrap gap-8">
                            <span><strong>Depth:</strong> {stone.depth}</span>
                            <span><strong>Table:</strong> {stone.table}</span>
                            <span><strong>Laser Inscription:</strong> {stone.cert}</span>
                            <span><strong>Return Policy:</strong> 30-Day Complimentary Return</span>
                            <span><strong>Upgrade:</strong> 100% Lifetime Trade-Up Credit</span>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CaratDiamonds;
