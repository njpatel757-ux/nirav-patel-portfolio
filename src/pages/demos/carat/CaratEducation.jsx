import { useState } from 'react';
import { Link } from 'react-router-dom';

const GUIDE_TABS = {
  cut: {
    title: 'Cut — The Source of Brilliance',
    summary: 'Cut is the single most important factor affecting sparkle. It measures how well a diamond’s facets interact with light.',
    grades: [
      { grade: 'Ideal', desc: 'Maximum fire and light return across the top 3% of global production.' },
      { grade: 'Excellent', desc: 'Virtually indistinguishable brilliance with balanced symmetry and polish.' },
      { grade: 'Very Good', desc: 'Reflects most incoming light while offering strong value per carat.' },
    ],
  },
  color: {
    title: 'Color — Measured by Absence of Hue',
    summary: 'GIA grades white diamonds on a scale from D (completely colorless) to Z (light yellow tint).',
    grades: [
      { grade: 'D – F', desc: 'Colorless. Rare icy-white brilliance preferred for Platinum & White Gold.' },
      { grade: 'G – H', desc: 'Near-colorless. Appears pure white face-up with significant value savings.' },
      { grade: 'I – J', desc: 'Warm subtle glow that pairs beautifully with 18k Yellow & Rose Gold.' },
    ],
  },
  clarity: {
    title: 'Clarity — Natural Fingerprints',
    summary: 'Evaluates microscopic inclusions and surface blemishes under 10× gemologist magnification.',
    grades: [
      { grade: 'FL / IF', desc: 'Flawless or Internally Flawless — museum-grade purity.' },
      { grade: 'VVS1 – VVS2', desc: 'Minute inclusions invisible even to skilled observers under 10× loupe.' },
      { grade: 'VS1 – VS2', desc: 'Eye-clean brilliance offering the smartest balance of beauty and budget.' },
    ],
  },
  carat: {
    title: 'Carat — Weight & Presence',
    summary: 'Carat measures a diamond’s physical weight (1 carat = 0.2 grams), not just millimeter diameter.',
    grades: [
      { grade: '0.75 – 1.25 ct', desc: 'Timeless everyday proportion; iconic for solitaire engagement rings.' },
      { grade: '1.50 – 2.25 ct', desc: 'Statement presence with strong face-up light performance.' },
      { grade: '2.50 ct+', desc: 'High-jewelry centerpiece ideal for bespoke couture settings.' },
    ],
  },
};

const SIZE_CHART = [
  ['US 5', '15.7 mm', '49.3 mm', 'IND 10'],
  ['US 6', '16.5 mm', '51.9 mm', 'IND 12'],
  ['US 7', '17.3 mm', '54.4 mm', 'IND 14'],
  ['US 8', '18.1 mm', '57.0 mm', 'IND 17'],
  ['US 9', '18.9 mm', '59.5 mm', 'IND 19'],
];

const CaratEducation = () => {
  const [tab, setTab] = useState('cut');
  const current = GUIDE_TABS[tab];

  return (
    <div className="bg-[#FAF9F6] pb-20">
      <div className="bg-white border-b border-[#E7E2D8] py-12 text-center px-4">
        <p className="text-[11px] uppercase tracking-[0.26em] text-[#0F5C5C] mb-2">Gemology Education</p>
        <h1 className="font-serif text-3xl sm:text-5xl text-[#1C1917] mb-3">The Guide to Diamonds</h1>
        <p className="text-stone-500 text-sm max-w-2xl mx-auto">
          An independent buyer’s reference covering the 4Cs, natural vs. lab-grown diamonds, and exact ring sizing conversions.
        </p>
      </div>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-12">
        {/* 4Cs Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {Object.keys(GUIDE_TABS).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`px-6 py-2.5 text-xs uppercase tracking-[0.18em] border transition ${
                tab === key
                  ? 'bg-[#0F5C5C] text-white border-[#0F5C5C]'
                  : 'bg-white text-stone-600 border-[#E7E2D8] hover:border-[#0F5C5C]'
              }`}
            >
              {key}
            </button>
          ))}
        </div>

        <div className="bg-white border border-[#E7E2D8] p-8 sm:p-10 mb-14">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1917] mb-3">{current.title}</h2>
          <p className="text-stone-600 mb-8">{current.summary}</p>
          <div className="grid md:grid-cols-3 gap-6">
            {current.grades.map((g) => (
              <div key={g.grade} className="p-5 bg-[#FAF9F6] border border-[#EFECE6]">
                <p className="font-serif text-xl text-[#0F5C5C] mb-2">{g.grade}</p>
                <p className="text-sm text-stone-600 leading-relaxed">{g.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Ring Size Guide */}
        <div className="bg-white border border-[#E7E2D8] p-8 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-serif text-2xl text-[#1C1917]">Ring Size Conversion Chart</h2>
              <p className="text-xs text-stone-500 mt-1">Measure the inside diameter of a ring that fits comfortably.</p>
            </div>
            <Link to="/demos/diamond-atelier/diamonds" className="text-xs uppercase tracking-[0.16em] text-[#0F5C5C] border-b border-[#0F5C5C] pb-0.5">
              Search Certified Diamonds →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-[#E7E2D8] text-[10px] uppercase tracking-[0.18em] text-stone-500">
                  <th className="py-3 pr-4">US Size</th>
                  <th className="py-3 pr-4">Inside Diameter</th>
                  <th className="py-3 pr-4">Circumference</th>
                  <th className="py-3">Indian Size</th>
                </tr>
              </thead>
              <tbody>
                {SIZE_CHART.map((row) => (
                  <tr key={row[0]} className="border-b border-[#EFECE6]">
                    <td className="py-3 pr-4 font-semibold">{row[0]}</td>
                    <td className="py-3 pr-4">{row[1]}</td>
                    <td className="py-3 pr-4">{row[2]}</td>
                    <td className="py-3">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaratEducation;
