import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaTimes, FaPlus } from 'react-icons/fa';
import { AURELIA_MODELS, formatINR } from './aureliaData';

const SPEC_ROWS = [
  { label: 'Body Style', get: (m) => m.bodyStyle },
  { label: 'Powertrain', get: (m) => m.powertrain },
  { label: 'Base Price', get: (m) => formatINR(m.basePrice) },
  { label: 'Engine / Motor', get: (m) => m.specs.engine },
  { label: 'Max Power', get: (m) => m.specs.power },
  { label: 'Peak Torque', get: (m) => m.specs.torque },
  { label: '0–100 km/h', get: (m) => m.specs.zeroToHundred },
  { label: 'Top Speed', get: (m) => m.specs.topSpeed },
  { label: 'Transmission', get: (m) => m.specs.transmission },
  { label: 'Drivetrain', get: (m) => m.specs.drivetrain },
  { label: 'DIN Weight', get: (m) => m.specs.weight },
  { label: 'Range / Economy', get: (m) => m.specs.rangeOrEconomy },
  { label: 'Length', get: (m) => m.specs.length },
  { label: 'Width', get: (m) => m.specs.width },
];

const AureliaCompare = ({ compareIds, onToggleCompare, onClearCompare }) => {
  const [highlightDiff, setHighlightDiff] = useState(true);
  const selected = compareIds
    .map((id) => AURELIA_MODELS.find((m) => m.id === id))
    .filter(Boolean);

  const availableToAdd = AURELIA_MODELS.filter((m) => !compareIds.includes(m.id));

  return (
    <div className="bg-[#F4F4F2] min-h-[75vh] pb-20">
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#D5001C] mb-2">Side-by-Side Specs</p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111111]">Compare Aurelia Models</h1>
          </div>
          <div className="flex items-center gap-4">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-700 cursor-pointer">
              <input
                type="checkbox"
                checked={highlightDiff}
                onChange={(e) => setHighlightDiff(e.target.checked)}
                className="accent-[#D5001C]"
              />
              Highlight differences
            </label>
            {selected.length > 0 && (
              <button
                type="button"
                onClick={onClearCompare}
                className="text-xs font-bold uppercase tracking-wider text-neutral-500 hover:text-[#D5001C]"
              >
                Clear All
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-10">
        {/* Add Model Picker */}
        {selected.length < 3 && (
          <div className="bg-white border border-neutral-200 p-5 mb-8 flex flex-wrap items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-neutral-500 mr-2">
              <FaPlus className="inline mr-1.5 text-[10px]" /> Add model ({selected.length}/3):
            </span>
            {availableToAdd.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => onToggleCompare(m.id)}
                className="px-3.5 py-2 border border-neutral-300 text-xs font-semibold text-[#111111] hover:bg-[#111111] hover:text-white hover:border-[#111111] transition"
              >
                {m.name.replace('Aurelia ', '')}
              </button>
            ))}
          </div>
        )}

        {selected.length === 0 ? (
          <div className="bg-white border border-neutral-200 p-12 text-center">
            <p className="text-xl font-bold text-[#111111] mb-2">No models selected yet</p>
            <p className="text-sm text-neutral-500 mb-6">Select up to 3 Aurelia vehicles above to compare performance, dimensions, and pricing.</p>
            <Link
              to="/demos/luxury-showroom/models"
              className="inline-block px-6 py-3 bg-[#111111] text-white text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#D5001C] transition"
            >
              Browse Models
            </Link>
          </div>
        ) : (
          <div className="bg-white border border-neutral-200 overflow-x-auto">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="border-b border-neutral-200">
                  <th className="p-5 w-48 text-xs font-bold uppercase tracking-[0.16em] text-neutral-400 align-bottom">
                    Specification
                  </th>
                  {selected.map((m) => (
                    <th key={m.id} className="p-5 align-top border-l border-neutral-200">
                      <div className="relative mb-3 bg-neutral-100 aspect-[16/10] overflow-hidden">
                        <img src={m.heroImage} alt={m.name} className="w-full h-full object-cover" />
                        <button
                          type="button"
                          aria-label={`Remove ${m.name}`}
                          onClick={() => onToggleCompare(m.id)}
                          className="absolute top-2 right-2 w-7 h-7 bg-white/95 text-[#111111] flex items-center justify-center hover:bg-[#D5001C] hover:text-white transition"
                        >
                          <FaTimes className="text-xs" />
                        </button>
                      </div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-neutral-500">{m.series}</p>
                      <h2 className="text-lg font-bold text-[#111111] mb-3">{m.name}</h2>
                      <div className="flex gap-2">
                        <Link
                          to={`/demos/luxury-showroom/configurator/${m.slug}`}
                          className="flex-1 py-2 bg-[#111111] text-white text-[10px] font-bold uppercase tracking-[0.14em] text-center hover:bg-[#D5001C] transition"
                        >
                          Configure
                        </Link>
                        <Link
                          to={`/demos/luxury-showroom/models/${m.slug}`}
                          className="flex-1 py-2 border border-neutral-300 text-[#111111] text-[10px] font-bold uppercase tracking-[0.14em] text-center hover:border-[#111111] transition"
                        >
                          Details
                        </Link>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SPEC_ROWS.map((row) => {
                  const vals = selected.map((m) => row.get(m));
                  const isDifferent = selected.length > 1 && new Set(vals).size > 1;
                  return (
                    <tr
                      key={row.label}
                      className={`border-b border-neutral-200 ${highlightDiff && isDifferent ? 'bg-[#D5001C]/[0.04]' : ''}`}
                    >
                      <td className="p-4 text-xs font-bold uppercase tracking-[0.12em] text-neutral-500">
                        {row.label}
                      </td>
                      {vals.map((v, i) => (
                        <td
                          key={`${row.label}-${selected[i].id}`}
                          className="p-4 text-sm font-semibold text-[#111111] border-l border-neutral-200"
                        >
                          {v}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AureliaCompare;
