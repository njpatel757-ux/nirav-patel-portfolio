import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { FaCalculator, FaLeaf, FaSun, FaArrowRight, FaRupeeSign, FaCheckCircle, FaInfoCircle } from 'react-icons/fa';
import { SOLAR_CITIES, calculateSubsidy, formatINR } from './sunvoltData';

const ROOF_TYPES = [
  { id: 'RCC Flat', factor: 1.0, areaPerKw: 80, note: 'Standard elevated / flush mount' },
  { id: 'Metal Sheet', factor: 0.96, areaPerKw: 75, note: 'Non-penetrating standing seam' },
  { id: 'Sloped Tile', factor: 0.92, areaPerKw: 85, note: 'Low-profile anodized rails' },
];

const SunVoltCalculator = () => {
  const [propertyType, setPropertyType] = useState('Residential');
  const [bill, setBill] = useState(propertyType === 'Residential' ? 7500 : 65000);
  const [cityName, setCityName] = useState('Ahmedabad');
  const [roofType, setRoofType] = useState('RCC Flat');

  const handleTypeChange = (type) => {
    setPropertyType(type);
    if (type === 'Residential' && bill > 30000) setBill(7500);
    if (type === 'Commercial' && bill < 20000) setBill(65000);
  };

  const result = useMemo(() => {
    const city = SOLAR_CITIES.find((c) => c.name === cityName) || SOLAR_CITIES[0];
    const roof = ROOF_TYPES.find((r) => r.id === roofType) || ROOF_TYPES[0];
    const tariff = propertyType === 'Commercial' ? city.tariffPerUnit + 1.8 : city.tariffPerUnit;

    const monthlyUnits = bill / tariff;
    const unitsPerKwMonth = city.peakSunHours * 30 * 0.78 * roof.factor;
    const rawKw = monthlyUnits / unitsPerKwMonth;
    const kw =
      propertyType === 'Residential'
        ? Math.max(1, Math.min(25, Math.ceil(rawKw)))
        : Math.max(10, Math.min(500, Math.ceil(rawKw / 5) * 5));

    const ratePerKw =
      propertyType === 'Residential'
        ? kw <= 2
          ? 68000
          : kw <= 5
            ? 61000
            : 56000
        : kw <= 50
          ? 44000
          : 41000;

    const grossCost = kw * ratePerKw;
    const subsidy = calculateSubsidy(kw, propertyType);
    const adTaxBenefit = propertyType === 'Commercial' ? Math.round(grossCost * 0.4 * 0.25) : 0;
    const netCost = Math.max(0, grossCost - subsidy);
    const monthlyGen = Math.round(kw * unitsPerKwMonth);
    const monthlySavings = Math.round(Math.min(bill, monthlyGen * tariff) * 0.94);
    const annualSavings = monthlySavings * 12;
    const effectiveCost = Math.max(0, netCost - adTaxBenefit);
    const payback = annualSavings > 0 ? (effectiveCost / annualSavings).toFixed(1) : '3.5';
    const lifetimeSavings = Math.round(annualSavings * 25 * 1.18 - effectiveCost);
    const co2Tonnes = ((monthlyGen * 12 * 0.82) / 1000).toFixed(1);
    const treesEquiv = Math.round(Number(co2Tonnes) * 45);
    const roofArea = kw * roof.areaPerKw;
    const subsidyPct = grossCost > 0 ? Math.round(((subsidy + adTaxBenefit) / grossCost) * 100) : 0;

    return {
      city,
      roof,
      kw,
      grossCost,
      subsidy,
      adTaxBenefit,
      netCost,
      monthlyGen,
      monthlySavings,
      annualSavings,
      payback,
      lifetimeSavings,
      co2Tonnes,
      treesEquiv,
      roofArea,
      subsidyPct,
    };
  }, [propertyType, bill, cityName, roofType]);

  return (
    <div className="py-12 lg:py-16 bg-[#F3F7F5] min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-[#064E3B] text-xs font-bold mb-3">
            <FaCalculator className="w-3.5 h-3.5" /> Interactive ROI &amp; Subsidy Engine
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Solar Savings &amp; PM Surya Ghar Calculator
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Model your exact rooftop system size, government subsidy or 40% Accelerated Depreciation benefit, and 25-year lifetime returns.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Controls Panel */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-emerald-900/10 shadow-sm p-6 sm:p-8 space-y-7">
            {/* Property Toggle */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                Property Type
              </label>
              <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#F3F7F5] border border-emerald-900/10">
                {['Residential', 'Commercial'].map((type) => (
                  <button
                    key={type}
                    onClick={() => handleTypeChange(type)}
                    className={`py-2.5 rounded-lg text-sm font-bold transition ${
                      propertyType === type
                        ? 'bg-[#064E3B] text-white shadow-sm'
                        : 'text-slate-600 hover:text-[#064E3B]'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Monthly Bill Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="calc-bill" className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Monthly Electricity Bill
                </label>
                <span className="text-xl font-extrabold text-[#064E3B] tabular-nums">
                  {formatINR(bill)}
                </span>
              </div>
              <input
                id="calc-bill"
                type="range"
                min={propertyType === 'Residential' ? 1500 : 15000}
                max={propertyType === 'Residential' ? 30000 : 250000}
                step={propertyType === 'Residential' ? 500 : 5000}
                value={bill}
                onChange={(e) => setBill(Number(e.target.value))}
                className="w-full h-2.5 bg-emerald-100 rounded-lg appearance-none cursor-pointer accent-[#047857]"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-medium mt-1.5 tabular-nums">
                <span>{propertyType === 'Residential' ? '₹1,500' : '₹15,000'}</span>
                <span>{propertyType === 'Residential' ? '₹15,000' : '₹1,25,000'}</span>
                <span>{propertyType === 'Residential' ? '₹30,000' : '₹2,50,000'}</span>
              </div>
            </div>

            {/* City Selector */}
            <div>
              <label htmlFor="calc-city" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                City / DISCOM Region
              </label>
              <select
                id="calc-city"
                value={cityName}
                onChange={(e) => setCityName(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                {SOLAR_CITIES.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name}, {c.state} ({c.peakSunHours} sun hrs/day)
                  </option>
                ))}
              </select>
              <div className="text-[11px] text-emerald-700 font-medium mt-1.5 flex items-center gap-1">
                <FaInfoCircle className="w-3.5 h-3.5" /> Local utility: {result.city.discom}
              </div>
            </div>

            {/* Roof Type */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Roof Structure
              </label>
              <div className="space-y-2">
                {ROOF_TYPES.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setRoofType(r.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl border transition flex items-center justify-between ${
                      roofType === r.id
                        ? 'border-[#047857] bg-emerald-50/70'
                        : 'border-slate-200 hover:border-emerald-300 bg-white'
                    }`}
                  >
                    <div>
                      <div className="text-sm font-bold text-slate-900">{r.id}</div>
                      <div className="text-[11px] text-slate-500">{r.note}</div>
                    </div>
                    {roofType === r.id && <FaCheckCircle className="w-4 h-4 text-[#047857]" />}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Dashboard */}
          <div className="lg:col-span-7 space-y-6">
            {/* Primary Output Hero Card */}
            <div className="bg-[#064E3B] text-white rounded-3xl p-6 sm:p-8 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-emerald-700/70">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-emerald-200">
                    Recommended System Size
                  </div>
                  <div className="text-5xl font-extrabold text-amber-400 tabular-nums mt-1">
                    {result.kw} kW
                  </div>
                </div>
                <div className="text-left sm:text-right">
                  <div className="text-xs font-semibold uppercase tracking-wider text-emerald-200">
                    Estimated Payback
                  </div>
                  <div className="text-4xl font-extrabold text-white tabular-nums mt-1">
                    {result.payback} <span className="text-base font-semibold text-emerald-200">yrs</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 pt-6">
                <div>
                  <div className="text-xs text-emerald-200">Roof Area Needed</div>
                  <div className="text-lg font-bold tabular-nums mt-0.5">{result.roofArea.toLocaleString('en-IN')} sq ft</div>
                </div>
                <div>
                  <div className="text-xs text-emerald-200">Monthly Generation</div>
                  <div className="text-lg font-bold tabular-nums mt-0.5">{result.monthlyGen.toLocaleString('en-IN')} kWh</div>
                </div>
                <div>
                  <div className="text-xs text-emerald-200">Monthly Savings</div>
                  <div className="text-lg font-bold text-amber-300 tabular-nums mt-0.5">{formatINR(result.monthlySavings)}</div>
                </div>
              </div>
            </div>

            {/* Cost & Subsidy Breakdown */}
            <div className="bg-white rounded-3xl border border-emerald-900/10 shadow-sm p-6 sm:p-8">
              <h2 className="text-lg font-extrabold text-slate-900 mb-5 flex items-center gap-2">
                <FaRupeeSign className="w-4 h-4 text-[#047857]" /> Investment &amp; Benefit Breakdown
              </h2>

              <div className="space-y-3 text-sm mb-6">
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-600">Gross Turnkey Plant Cost</span>
                  <span className="font-bold text-slate-900 tabular-nums">{formatINR(result.grossCost)}</span>
                </div>
                {propertyType === 'Residential' ? (
                  <div className="flex justify-between py-2 border-b border-slate-100 text-emerald-700">
                    <span className="font-semibold">PM Surya Ghar Govt Subsidy (DBT)</span>
                    <span className="font-extrabold tabular-nums">− {formatINR(result.subsidy)}</span>
                  </div>
                ) : (
                  <div className="flex justify-between py-2 border-b border-slate-100 text-emerald-700">
                    <span className="font-semibold">Est. 40% Accelerated Depreciation Tax Shield</span>
                    <span className="font-extrabold tabular-nums">− {formatINR(result.adTaxBenefit)}</span>
                  </div>
                )}
                <div className="flex justify-between py-2.5 text-base font-extrabold text-[#064E3B]">
                  <span>{propertyType === 'Residential' ? 'Net Out-of-Pocket Cost' : 'Effective Cost After Tax Shield'}</span>
                  <span className="tabular-nums">
                    {formatINR(propertyType === 'Residential' ? result.netCost : result.netCost - result.adTaxBenefit)}
                  </span>
                </div>
              </div>

              {/* Visual Bar */}
              <div className="mb-6">
                <div className="h-3.5 w-full rounded-full overflow-hidden flex bg-emerald-100">
                  <div
                    className="bg-amber-500 h-full transition-all duration-300"
                    style={{ width: `${Math.min(100, Math.max(4, result.subsidyPct))}%` }}
                  />
                  <div className="bg-[#064E3B] h-full flex-1" />
                </div>
                <div className="flex justify-between text-[11px] font-semibold mt-1.5">
                  <span className="text-amber-700">
                    {propertyType === 'Residential' ? 'Govt Subsidy' : 'Tax Benefit'} ({result.subsidyPct}%)
                  </span>
                  <span className="text-[#064E3B]">
                    Your Effective Share ({100 - result.subsidyPct}%)
                  </span>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div className="rounded-2xl bg-[#F3F7F5] border border-emerald-900/10 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 mb-1">
                    <FaSun className="w-4 h-4 text-amber-500" /> 25-Year Net Savings
                  </div>
                  <div className="text-2xl font-extrabold text-[#064E3B] tabular-nums">
                    {formatINR(result.lifetimeSavings)}
                  </div>
                </div>
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 mb-1">
                    <FaLeaf className="w-4 h-4 text-emerald-600" /> Annual CO₂ Offset
                  </div>
                  <div className="text-2xl font-extrabold text-[#064E3B] tabular-nums">
                    {result.co2Tonnes} t <span className="text-xs font-semibold text-emerald-700">({result.treesEquiv} trees)</span>
                  </div>
                </div>
              </div>

              <Link
                to="/demos/sunvolt-solar/survey"
                state={{
                  prefill: {
                    type: propertyType,
                    city: cityName,
                    systemSize: `${result.kw} kW`,
                    monthlyBill: String(bill),
                  },
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-sm transition shadow-md shadow-amber-500/20"
              >
                Lock This {result.kw} kW Proposal — Book Free Site Survey
                <FaArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SunVoltCalculator;
