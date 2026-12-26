import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaCheck } from 'react-icons/fa';
import { FORMAT_INR } from './kalaData';

const TIERS = [
  { id: 'Contemporary', rate: 2200, desc: 'Clean veneers, engineered quartz, curated modular systems.' },
  { id: 'Luxury', rate: 3100, desc: 'Italian marble/travertine, fluted teak, designer lighting.' },
  { id: 'Bespoke Atelier', rate: 4400, desc: 'Sculptural millwork, custom art, rare natural stone & brass.' },
];

const ADDONS = [
  { id: 'kitchen', label: 'Architectural Modular Kitchen', cost: 450000 },
  { id: 'lighting', label: 'Circadian & Gallery Lighting', cost: 280000 },
  { id: 'furniture', label: 'Custom Studio Furniture Set', cost: 620000 },
  { id: 'smart', label: 'KNX / Smart Home Automation', cost: 340000 },
];

const KalaEstimator = () => {
  const [propertyType, setPropertyType] = useState('Residence');
  const [sqft, setSqft] = useState(3200);
  const [tierId, setTierId] = useState('Luxury');
  const [selectedAddons, setSelectedAddons] = useState(['kitchen', 'lighting']);

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(() => {
    const tier = TIERS.find((t) => t.id === tierId) || TIERS[1];
    const typeMult = propertyType === 'Penthouse' ? 1.12 : propertyType === 'Hospitality' ? 1.18 : 1.0;
    const base = Math.round(sqft * tier.rate * typeMult);
    const addonsCost = ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce((s, a) => s + a.cost, 0);
    const total = base + addonsCost;
    const low = Math.round(total * 0.92);
    const high = Math.round(total * 1.12);
    const weeks = Math.max(16, Math.round(12 + sqft / 280 + (tierId === 'Bespoke Atelier' ? 6 : 0)));
    return { base, addonsCost, low, high, weeks, tier };
  }, [propertyType, sqft, tierId, selectedAddons]);

  return (
    <div className="bg-[#FAF8F5] py-14 lg:py-20 min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B4533C]">
            Interactive Planning Tool
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#1E1B18] mt-2">
            Interior Budget Estimator
          </h1>
          <p className="text-sm text-[#5A524A] mt-3">
            Configure your carpet area, material finish tier, and specialized scopes for an indicative turnkey investment and execution timeline.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Controls */}
          <div className="lg:col-span-7 bg-white border border-[#1E1B18]/10 p-6 sm:p-8 space-y-7">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#6E655D] mb-2.5">
                Typology
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['Residence', 'Penthouse', 'Hospitality'].map((t) => (
                  <button
                    key={t}
                    onClick={() => setPropertyType(t)}
                    className={`py-2.5 text-xs font-semibold uppercase tracking-[0.14em] border transition ${
                      propertyType === t
                        ? 'bg-[#1E1B18] text-white border-[#1E1B18]'
                        : 'bg-[#FAF8F5] text-[#5A524A] border-[#1E1B18]/15 hover:border-[#B4533C]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between items-baseline mb-2">
                <label htmlFor="est-sqft" className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#6E655D]">
                  Carpet Area
                </label>
                <span className="font-serif text-2xl font-bold text-[#1E1B18] tabular-nums">
                  {sqft.toLocaleString('en-IN')} sq ft
                </span>
              </div>
              <input
                id="est-sqft"
                type="range"
                min={1000}
                max={12000}
                step={200}
                value={sqft}
                onChange={(e) => setSqft(Number(e.target.value))}
                className="w-full h-2 bg-[#E3DDD3] rounded-lg appearance-none cursor-pointer accent-[#B4533C]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#6E655D] mb-2.5">
                Material &amp; Finish Tier
              </label>
              <div className="space-y-2.5">
                {TIERS.map((tier) => (
                  <button
                    key={tier.id}
                    onClick={() => setTierId(tier.id)}
                    className={`w-full text-left px-5 py-4 border transition flex items-center justify-between gap-4 ${
                      tierId === tier.id
                        ? 'border-[#B4533C] bg-[#FAF8F5]'
                        : 'border-[#1E1B18]/10 hover:border-[#1E1B18]/30 bg-white'
                    }`}
                  >
                    <div>
                      <div className="font-serif text-lg font-bold text-[#1E1B18]">{tier.id}</div>
                      <div className="text-xs text-[#6E655D]">{tier.desc}</div>
                    </div>
                    <div className="text-xs font-bold text-[#B4533C] tabular-nums shrink-0">
                      ₹{tier.rate.toLocaleString('en-IN')}/sq ft
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#6E655D] mb-2.5">
                Optional Specialized Scopes
              </label>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {ADDONS.map((addon) => {
                  const active = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      onClick={() => toggleAddon(addon.id)}
                      className={`text-left px-4 py-3 border transition flex items-start justify-between gap-2 ${
                        active
                          ? 'border-[#1E1B18] bg-[#1E1B18] text-white'
                          : 'border-[#1E1B18]/15 bg-[#FAF8F5] text-[#3F3933] hover:border-[#B4533C]'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-semibold">{addon.label}</div>
                        <div className={`text-[11px] tabular-nums mt-0.5 ${active ? 'text-[#C9735B]' : 'text-[#6E655D]'}`}>
                          +{FORMAT_INR(addon.cost)}
                        </div>
                      </div>
                      {active && <FaCheck className="w-3 h-3 text-[#C9735B] mt-0.5 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Summary Panel */}
          <div className="lg:col-span-5 bg-[#1E1B18] text-[#FAF8F5] p-7 sm:p-9 sticky top-28 shadow-xl">
            <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C9735B] mb-2">
              Indicative Turnkey Investment
            </div>
            <div className="font-serif text-3xl sm:text-4xl font-bold text-white tabular-nums mb-1">
              {FORMAT_INR(estimate.low)}
            </div>
            <div className="text-xs text-[#C8BFB6] mb-6 tabular-nums">
              to {FORMAT_INR(estimate.high)} (incl. design &amp; supervision)
            </div>

            <div className="space-y-3 text-xs border-y border-white/10 py-5 mb-6">
              <div className="flex justify-between">
                <span className="text-[#C8BFB6]">Typology</span>
                <span className="font-semibold">{propertyType} · {sqft.toLocaleString('en-IN')} sq ft</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#C8BFB6]">Finish Tier</span>
                <span className="font-semibold">{tierId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#C8BFB6]">Base Build Cost</span>
                <span className="font-semibold tabular-nums">{FORMAT_INR(estimate.base)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#C8BFB6]">Selected Add-ons</span>
                <span className="font-semibold tabular-nums">{FORMAT_INR(estimate.addonsCost)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-white/10">
                <span className="text-[#C9735B] font-semibold">Estimated Timeline</span>
                <span className="font-bold text-white tabular-nums">{estimate.weeks} Weeks</span>
              </div>
            </div>

            <Link
              to="/demos/kala-atelier/consult"
              state={{
                prefill: {
                  service: `${tierId} Turnkey (${propertyType})`,
                  area: `${sqft} sq ft`,
                },
              }}
              className="w-full py-4 bg-[#B4533C] hover:bg-[#C9735B] text-white text-xs font-semibold uppercase tracking-[0.18em] transition inline-flex items-center justify-center gap-2"
            >
              Book Consultation With This Scope <FaArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KalaEstimator;
