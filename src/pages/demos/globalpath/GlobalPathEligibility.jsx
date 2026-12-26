import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaCheckCircle, FaGlobeAmericas } from 'react-icons/fa';
import { DESTINATIONS, FORMAT_INR } from './globalpathData';

const GlobalPathEligibility = () => {
  const [country, setCountry] = useState('Canada');
  const [level, setLevel] = useState('Masters / PG');
  const [ielts, setIelts] = useState(6.5);
  const [gpa, setGpa] = useState(72);

  const result = useMemo(() => {
    const dest = DESTINATIONS.find((d) => d.country === country) || DESTINATIONS[0];
    let score = 50;
    if (ielts >= dest.minIelts + 1) score += 25;
    else if (ielts >= dest.minIelts) score += 18;
    else if (ielts >= dest.minIelts - 0.5) score += 8;

    if (gpa >= 80) score += 23;
    else if (gpa >= 70) score += 17;
    else if (gpa >= 60) score += 10;
    else score += 4;

    const match = Math.min(98, Math.max(42, score));
    const scholarship = match >= 85 ? 'High (₹4L–₹12L likely)' : match >= 70 ? 'Moderate (₹1.5L–₹5L)' : 'Selective / Need-Based';
    const tier = match >= 85 ? 'Top-100 Global / Research Tier' : match >= 70 ? 'Strong Tier-1 & Public Universities' : 'Pathway & Applied Colleges';
    return { dest, match, scholarship, tier };
  }, [country, ielts, gpa]);

  return (
    <div className="py-12 lg:py-16 bg-[#F4F7FB] min-h-[80vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-[#1D4ED8] text-xs font-bold mb-3">
            <FaGlobeAmericas /> Instant Assessment
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F294A]">
            Study Abroad Eligibility &amp; Match Checker
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            Enter your academic profile to calculate admission probability, scholarship odds, and estimated first-year budget.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-sm">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Target Destination</label>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm font-bold text-[#0F294A] bg-white"
              >
                {DESTINATIONS.map((d) => (
                  <option key={d.id} value={d.country}>{d.country} ({d.tag})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Program Level</label>
              <div className="grid grid-cols-3 gap-2">
                {['Bachelors', 'Masters / PG', 'Diploma / Co-op'].map((l) => (
                  <button
                    key={l}
                    onClick={() => setLevel(l)}
                    className={`py-2.5 rounded-xl text-xs font-bold border transition ${
                      level === l ? 'bg-[#0F294A] text-white border-[#0F294A]' : 'bg-[#F4F7FB] text-slate-600 border-slate-200'
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">IELTS Overall Band</label>
                <span className="text-lg font-extrabold text-[#1D4ED8] tabular-nums">{ielts.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={5.0}
                max={8.5}
                step={0.5}
                value={ielts}
                onChange={(e) => setIelts(Number(e.target.value))}
                className="w-full h-2.5 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-[#1D4ED8]"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Academic Score (% / Equivalent)</label>
                <span className="text-lg font-extrabold text-[#0F294A] tabular-nums">{gpa}%</span>
              </div>
              <input
                type="range"
                min={50}
                max={95}
                step={1}
                value={gpa}
                onChange={(e) => setGpa(Number(e.target.value))}
                className="w-full h-2.5 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-[#0F294A]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#0F294A] text-white rounded-3xl p-7 sm:p-9 shadow-xl">
            <div className="flex items-center justify-between pb-6 border-b border-white/15">
              <div>
                <div className="text-xs uppercase tracking-wider text-blue-200 font-semibold">Admission Match Score</div>
                <div className="text-5xl font-extrabold text-amber-400 tabular-nums mt-1">{result.match}%</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-blue-200">Min IELTS</div>
                <div className="text-2xl font-extrabold">{result.dest.minIelts}+</div>
              </div>
            </div>

            <div className="space-y-4 py-6 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-blue-200">Recommended Tier</span>
                <span className="font-bold text-right">{result.tier}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-blue-200">Scholarship Odds</span>
                <span className="font-bold text-emerald-300 text-right">{result.scholarship}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-blue-200">Est. Annual Cost</span>
                <span className="font-bold tabular-nums">{FORMAT_INR(result.dest.avgCostInr)}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-blue-200">Post-Study Work</span>
                <span className="font-bold text-amber-300">{result.dest.pswVisa}</span>
              </div>
            </div>

            <div className="bg-white/10 rounded-xl p-4 mb-6 text-xs text-blue-100 flex items-start gap-2.5">
              <FaCheckCircle className="text-emerald-400 mt-0.5 shrink-0" />
              <span>Next intakes for <strong>{country}</strong>: {result.dest.intakes}. Top picks: {result.dest.universities.slice(0, 3).join(', ')}.</span>
            </div>

            <Link
              to="/demos/globalpath-overseas/consult"
              state={{ prefill: { destination: country, ielts: String(ielts), program: level } }}
              className="w-full py-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0F294A] font-extrabold text-sm transition inline-flex items-center justify-center gap-2"
            >
              Get My Shortlist for {country} <FaArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlobalPathEligibility;
