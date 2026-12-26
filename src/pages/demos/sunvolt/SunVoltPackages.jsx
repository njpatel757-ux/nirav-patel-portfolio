import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaCheckCircle, FaArrowRight, FaShieldAlt, FaSun, FaIndustry } from 'react-icons/fa';
import { SOLAR_PACKAGES, formatINR } from './sunvoltData';

const SunVoltPackages = () => {
  const [segment, setSegment] = useState('Residential');
  const filtered = SOLAR_PACKAGES.filter((p) => p.type === segment);

  return (
    <div className="py-12 lg:py-16 bg-[#F3F7F5] min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-[#064E3B] text-xs font-bold mb-3">
            <FaShieldAlt className="w-3.5 h-3.5" /> Transparent Turnkey Pricing
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Solar Kits &amp; EPC Packages
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            All-inclusive pricing covering Tier-1 modules, inverter, galvanized structure, surge protection, installation, and DISCOM net metering.
          </p>

          <div className="inline-flex p-1 mt-6 rounded-xl bg-white border border-emerald-900/10 shadow-sm">
            <button
              onClick={() => setSegment('Residential')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold transition ${
                segment === 'Residential'
                  ? 'bg-[#064E3B] text-white'
                  : 'text-slate-600 hover:text-[#064E3B]'
              }`}
            >
              <FaSun className="w-4 h-4" /> Residential (3–10 kW)
            </button>
            <button
              onClick={() => setSegment('Commercial')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold transition ${
                segment === 'Commercial'
                  ? 'bg-[#064E3B] text-white'
                  : 'text-slate-600 hover:text-[#064E3B]'
              }`}
            >
              <FaIndustry className="w-4 h-4" /> Commercial (25–150 kW)
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-3 gap-7 mb-14">
          {filtered.map((pkg, idx) => {
            const featured = idx === 1;
            return (
              <div
                key={pkg.id}
                className={`rounded-3xl p-7 flex flex-col border transition ${
                  featured
                    ? 'bg-[#064E3B] text-white border-emerald-800 shadow-2xl shadow-emerald-950/20 lg:-translate-y-2'
                    : 'bg-white text-slate-900 border-emerald-900/10 shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                      featured ? 'bg-amber-400 text-slate-950' : 'bg-emerald-50 text-[#064E3B]'
                    }`}
                  >
                    {pkg.badge}
                  </span>
                  <span className={`text-sm font-extrabold ${featured ? 'text-amber-300' : 'text-[#047857]'}`}>
                    {pkg.kw} kW
                  </span>
                </div>

                <h2 className="text-2xl font-extrabold">{pkg.name}</h2>
                <p className={`text-xs mt-1 mb-5 ${featured ? 'text-emerald-200' : 'text-slate-500'}`}>
                  {pkg.idealFor}
                </p>

                <div className={`pb-5 mb-5 border-b ${featured ? 'border-emerald-700' : 'border-slate-100'}`}>
                  <div className={`text-xs font-medium ${featured ? 'text-emerald-200' : 'text-slate-500'}`}>
                    {pkg.subsidy > 0 ? 'Net Price After ₹78,000 Subsidy' : 'Turnkey EPC Price (Excl. GST)'}
                  </div>
                  <div className="text-4xl font-extrabold tabular-nums mt-1">
                    {formatINR(pkg.netCost)}
                  </div>
                  {pkg.subsidy > 0 && (
                    <div className={`text-xs mt-1 tabular-nums ${featured ? 'text-emerald-200' : 'text-slate-500'}`}>
                      Gross: <span className="line-through">{formatINR(pkg.grossCost)}</span> · Saves ~{formatINR(pkg.monthlySavings)}/mo
                    </div>
                  )}
                  {pkg.subsidy === 0 && (
                    <div className={`text-xs mt-1 tabular-nums ${featured ? 'text-amber-300' : 'text-emerald-700'} font-semibold`}>
                      Est. Savings: {formatINR(pkg.monthlySavings)}/mo
                    </div>
                  )}
                </div>

                <div className="space-y-2 text-xs mb-5">
                  <div className="flex justify-between gap-2">
                    <span className={featured ? 'text-emerald-200' : 'text-slate-500'}>Generation</span>
                    <span className="font-bold text-right">{pkg.monthlyGen}/mo</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className={featured ? 'text-emerald-200' : 'text-slate-500'}>Roof Area</span>
                    <span className="font-bold text-right">{pkg.roofArea}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className={featured ? 'text-emerald-200' : 'text-slate-500'}>Panels</span>
                    <span className="font-semibold text-right max-w-[65%]">{pkg.panels}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className={featured ? 'text-emerald-200' : 'text-slate-500'}>Inverter</span>
                    <span className="font-semibold text-right max-w-[65%]">{pkg.inverter}</span>
                  </div>
                </div>

                <ul className="space-y-2.5 text-xs mb-7 flex-1">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <FaCheckCircle
                        className={`w-4 h-4 shrink-0 mt-0.5 ${featured ? 'text-amber-400' : 'text-emerald-600'}`}
                      />
                      <span className={featured ? 'text-emerald-50' : 'text-slate-700'}>{feat}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/demos/sunvolt-solar/survey"
                  state={{
                    prefill: {
                      type: pkg.type,
                      systemSize: `${pkg.kw} kW (${pkg.name})`,
                    },
                  }}
                  className={`w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-extrabold transition ${
                    featured
                      ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                      : 'bg-[#064E3B] hover:bg-[#047857] text-white'
                  }`}
                >
                  Book This Package <FaArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Comparison Matrix */}
        <div className="bg-white rounded-3xl border border-emerald-900/10 shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-100">
            <h3 className="text-lg font-extrabold text-slate-900">Quick Specification Comparison</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#F3F7F5] text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-3.5 font-bold">Package</th>
                  <th className="px-6 py-3.5 font-bold">Monthly Gen</th>
                  <th className="px-6 py-3.5 font-bold">Roof Area</th>
                  <th className="px-6 py-3.5 font-bold">Warranty</th>
                  <th className="px-6 py-3.5 font-bold text-right">Net Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-emerald-50/40 transition">
                    <td className="px-6 py-4 font-bold text-slate-900">{p.name}</td>
                    <td className="px-6 py-4 text-slate-600 tabular-nums">{p.monthlyGen}</td>
                    <td className="px-6 py-4 text-slate-600 tabular-nums">{p.roofArea}</td>
                    <td className="px-6 py-4 text-slate-600 text-xs">{p.warranty}</td>
                    <td className="px-6 py-4 font-extrabold text-[#064E3B] text-right tabular-nums">
                      {formatINR(p.netCost)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SunVoltPackages;
