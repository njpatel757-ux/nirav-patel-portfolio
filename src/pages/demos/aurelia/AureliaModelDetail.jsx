import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FaArrowLeft, FaChevronDown, FaChevronUp, FaSlidersH, FaBalanceScale, FaMapMarkerAlt } from 'react-icons/fa';
import { AURELIA_MODELS, formatINR } from './aureliaData';

const AureliaModelDetail = ({ compareIds, onToggleCompare }) => {
  const { slug } = useParams();
  const model = AURELIA_MODELS.find((m) => m.slug === slug) || AURELIA_MODELS[0];
  const [activeImage, setActiveImage] = useState(0);
  const [selectedTrimIdx, setSelectedTrimIdx] = useState(0);
  const [openSection, setOpenSection] = useState('powertrain');

  useEffect(() => {
    setActiveImage(0);
    setSelectedTrimIdx(0);
  }, [slug]);

  const trim = model.trims[selectedTrimIdx] || model.trims[0];
  const livePrice = model.basePrice + trim.priceDelta;
  const inCompare = compareIds.includes(model.id);

  const techSections = [
    {
      id: 'powertrain',
      title: 'Powertrain & Performance',
      rows: [
        ['Engine / Motor', model.specs.engine],
        ['Max Output', trim.power],
        ['Peak Torque', model.specs.torque],
        ['0–100 km/h', trim.zeroToHundred],
        ['Top Track Speed', trim.topSpeed],
        ['Transmission', model.specs.transmission],
        ['Drivetrain', model.specs.drivetrain],
      ],
    },
    {
      id: 'dimensions',
      title: 'Dimensions, Weight & Efficiency',
      rows: [
        ['Length', model.specs.length],
        ['Width', model.specs.width],
        ['Height', model.specs.height],
        ['DIN Kerb Weight', model.specs.weight],
        ['Range / Consumption', model.specs.rangeOrEconomy],
      ],
    },
  ];

  return (
    <div className="bg-white text-[#111111] pb-24">
      {/* Breadcrumb Bar */}
      <div className="border-b border-neutral-200 bg-[#F4F4F2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-3 flex items-center justify-between text-xs text-neutral-600">
          <Link to="/demos/luxury-showroom/models" className="inline-flex items-center gap-2 hover:text-[#111111] font-semibold">
            <FaArrowLeft className="text-[10px]" /> All Models
          </Link>
          <span className="uppercase tracking-[0.16em]">{model.series} · {model.year}</span>
        </div>
      </div>

      {/* Hero Split Gallery + Trim Switcher */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-10 sm:py-14 grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7">
          <div className="bg-neutral-100 overflow-hidden aspect-[16/10] mb-3">
            <img
              src={model.gallery[activeImage] || model.heroImage}
              alt={`${model.name} view ${activeImage + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {model.gallery.map((img, idx) => (
              <button
                key={img}
                type="button"
                onClick={() => setActiveImage(idx)}
                className={`overflow-hidden aspect-[16/10] border-2 transition ${
                  idx === activeImage ? 'border-[#D5001C]' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img} alt={`${model.name} thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <span className="inline-block px-2.5 py-1 bg-[#111111] text-white text-[10px] font-bold uppercase tracking-[0.16em] mb-4">
            {model.badge}
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-2">{model.name}</h1>
          <p className="text-neutral-600 mb-6">{model.summary}</p>

          <div className="py-5 border-y border-neutral-200 mb-6">
            <p className="text-xs uppercase tracking-[0.16em] text-neutral-500 mb-1">Selected Variant Price (ex-showroom)</p>
            <p className="text-3xl sm:text-4xl font-bold text-[#111111]">{formatINR(livePrice)}</p>
          </div>

          {/* Trim Selector */}
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-neutral-500 mb-3">Select Trim Variant</p>
            <div className="space-y-2">
              {model.trims.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedTrimIdx(idx)}
                  className={`w-full px-4 py-3.5 border text-left flex items-center justify-between transition ${
                    idx === selectedTrimIdx
                      ? 'border-[#111111] bg-[#111111] text-white'
                      : 'border-neutral-300 bg-white text-[#111111] hover:border-[#111111]'
                  }`}
                >
                  <div>
                    <p className="text-sm font-bold">{t.name}</p>
                    <p className={`text-xs ${idx === selectedTrimIdx ? 'text-neutral-300' : 'text-neutral-500'}`}>
                      {t.power} · {t.zeroToHundred} · {t.topSpeed}
                    </p>
                  </div>
                  <span className="text-xs font-semibold">
                    {t.priceDelta === 0 ? 'Base' : `+ ${formatINR(t.priceDelta)}`}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Live Spec Strip */}
          <div className="grid grid-cols-3 gap-3 bg-[#F4F4F2] p-4 mb-6 text-center border border-neutral-200">
            <div>
              <p className="text-lg font-bold text-[#111111]">{trim.power}</p>
              <p className="text-[10px] uppercase tracking-wider text-neutral-500">Power</p>
            </div>
            <div>
              <p className="text-lg font-bold text-[#111111]">{trim.zeroToHundred}</p>
              <p className="text-[10px] uppercase tracking-wider text-neutral-500">0–100 km/h</p>
            </div>
            <div>
              <p className="text-lg font-bold text-[#111111]">{trim.topSpeed}</p>
              <p className="text-[10px] uppercase tracking-wider text-neutral-500">Top Speed</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to={`/demos/luxury-showroom/configurator/${model.slug}`}
              className="flex-1 py-3.5 bg-[#D5001C] text-white text-xs font-bold uppercase tracking-[0.16em] text-center hover:bg-[#111111] transition-colors inline-flex items-center justify-center gap-2"
            >
              <FaSlidersH /> Configure Model
            </Link>
            <button
              type="button"
              onClick={() => onToggleCompare(model.id)}
              className={`px-5 py-3.5 border text-xs font-bold uppercase tracking-[0.14em] transition-colors inline-flex items-center justify-center gap-2 ${
                inCompare
                  ? 'border-[#D5001C] text-[#D5001C] bg-[#D5001C]/5'
                  : 'border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white'
              }`}
            >
              <FaBalanceScale /> {inCompare ? 'In Compare' : 'Compare'}
            </button>
          </div>
        </div>
      </section>

      {/* Engineering Highlights */}
      <section className="bg-[#111111] text-white py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#D5001C] mb-2">Engineering</p>
          <h2 className="text-3xl font-bold mb-10">Key Highlights</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {model.highlights.map((h, i) => (
              <div key={h.title} className="border-t border-neutral-700 pt-6">
                <p className="text-xs text-neutral-500 font-mono mb-2">0{i + 1}</p>
                <h3 className="text-xl font-bold mb-2">{h.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">{h.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Data Accordion */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-16">
        <h2 className="text-3xl font-bold mb-8">Technical Data</h2>
        <div className="border-t border-neutral-300">
          {techSections.map((sec) => {
            const isOpen = openSection === sec.id;
            return (
              <div key={sec.id} className="border-b border-neutral-300">
                <button
                  type="button"
                  onClick={() => setOpenSection(isOpen ? '' : sec.id)}
                  className="w-full py-5 flex items-center justify-between text-left"
                >
                  <span className="text-lg font-bold text-[#111111]">{sec.title}</span>
                  {isOpen ? <FaChevronUp className="text-sm text-neutral-500" /> : <FaChevronDown className="text-sm text-neutral-500" />}
                </button>
                {isOpen && (
                  <div className="pb-6 grid sm:grid-cols-2 gap-x-12 gap-y-3">
                    {sec.rows.map(([label, val]) => (
                      <div key={label} className="flex justify-between py-2 border-b border-neutral-200 text-sm">
                        <span className="text-neutral-500">{label}</span>
                        <span className="font-semibold text-[#111111] text-right">{val}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Sticky Bottom Action Bar */}
      <div className="fixed bottom-0 inset-x-0 z-30 bg-white border-t border-neutral-200 shadow-lg">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-bold text-[#111111] truncate">{model.name} · {trim.name}</p>
            <p className="text-xs text-neutral-500">{formatINR(livePrice)} ex-showroom</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to={`/demos/luxury-showroom/dealers?model=${model.slug}`}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 border border-neutral-300 text-[#111111] text-[11px] font-bold uppercase tracking-[0.14em] hover:border-[#111111] transition"
            >
              <FaMapMarkerAlt className="text-[10px]" /> Test Drive
            </Link>
            <Link
              to={`/demos/luxury-showroom/configurator/${model.slug}`}
              className="px-5 py-2.5 bg-[#D5001C] text-white text-[11px] font-bold uppercase tracking-[0.14em] hover:bg-[#111111] transition"
            >
              Configure
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AureliaModelDetail;
