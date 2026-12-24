import { useState, useMemo, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaCheck, FaCopy, FaBookmark, FaTrash, FaMapMarkerAlt } from 'react-icons/fa';
import {
  AURELIA_MODELS,
  PAINT_OPTIONS,
  WHEEL_OPTIONS,
  INTERIOR_OPTIONS,
  PACKAGE_OPTIONS,
  formatINR,
  generateBuildCode,
} from './aureliaData';

const STORAGE_KEY = 'aurelia_saved_builds';
const STEPS = ['Model & Trim', 'Exterior Paint', 'Wheels', 'Interior', 'Packages', 'Summary'];

const AureliaConfigurator = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const model = AURELIA_MODELS.find((m) => m.slug === slug) || AURELIA_MODELS[0];

  const [step, setStep] = useState(0);
  const [trimIdx, setTrimIdx] = useState(0);
  const [paintId, setPaintId] = useState(PAINT_OPTIONS[2].id);
  const [wheelId, setWheelId] = useState(WHEEL_OPTIONS[0].id);
  const [interiorId, setInteriorId] = useState(INTERIOR_OPTIONS[0].id);
  const [selectedPackages, setSelectedPackages] = useState([]);
  const [buildCode, setBuildCode] = useState(() => generateBuildCode());
  const [savedBuilds, setSavedBuilds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    setTrimIdx(0);
    setBuildCode(generateBuildCode());
  }, [model.id]);

  const trim = model.trims[trimIdx] || model.trims[0];
  const paint = PAINT_OPTIONS.find((p) => p.id === paintId) || PAINT_OPTIONS[0];
  const wheel = WHEEL_OPTIONS.find((w) => w.id === wheelId) || WHEEL_OPTIONS[0];
  const interior = INTERIOR_OPTIONS.find((i) => i.id === interiorId) || INTERIOR_OPTIONS[0];

  const packagesTotal = useMemo(
    () =>
      selectedPackages.reduce((sum, id) => {
        const pkg = PACKAGE_OPTIONS.find((p) => p.id === id);
        return sum + (pkg ? pkg.price : 0);
      }, 0),
    [selectedPackages]
  );

  const optionsTotal = trim.priceDelta + paint.price + wheel.price + interior.price + packagesTotal;
  const grandTotal = model.basePrice + optionsTotal;

  const togglePackage = (id) => {
    setSelectedPackages((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleSaveBuild = () => {
    const entry = {
      code: buildCode,
      modelName: model.name,
      trimName: trim.name,
      paintName: paint.name,
      wheelName: wheel.name,
      interiorName: interior.name,
      total: grandTotal,
      date: new Date().toLocaleDateString('en-IN'),
    };
    const next = [entry, ...savedBuilds.filter((b) => b.code !== entry.code)].slice(0, 5);
    setSavedBuilds(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    toast.success(`Build ${entry.code} saved to your garage.`);
  };

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(buildCode);
    toast.success(`Aurelia Code ${buildCode} copied.`);
  };

  const handleDeleteBuild = (code) => {
    const next = savedBuilds.filter((b) => b.code !== code);
    setSavedBuilds(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  return (
    <div className="bg-[#F4F4F2] min-h-screen pb-16">
      {/* Top Configurator Bar */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D5001C]">Aurelia Car Configurator</p>
            <h1 className="text-xl sm:text-2xl font-bold text-[#111111]">{model.name}</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-[10px] uppercase tracking-wider text-neutral-500">Total Price</p>
              <p className="text-lg sm:text-xl font-bold text-[#111111]">{formatINR(grandTotal)}</p>
            </div>
            <button
              type="button"
              onClick={handleCopyCode}
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 border border-neutral-300 bg-[#F4F4F2] text-xs font-mono font-bold text-[#111111] hover:border-[#111111]"
            >
              {buildCode} <FaCopy className="text-[10px]" />
            </button>
          </div>
        </div>

        {/* Step Navigation */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 overflow-x-auto">
          <div className="flex gap-1 min-w-max">
            {STEPS.map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => setStep(idx)}
                className={`px-4 py-3 text-[11px] font-bold uppercase tracking-[0.14em] border-b-2 transition ${
                  step === idx
                    ? 'border-[#D5001C] text-[#111111]'
                    : 'border-transparent text-neutral-500 hover:text-[#111111]'
                }`}
              >
                {idx + 1}. {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Split Configurator */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-8 grid lg:grid-cols-12 gap-8 items-start">
        {/* Left: Live Vehicle Preview */}
        <div className="lg:col-span-7 space-y-4 lg:sticky lg:top-24">
          <div className="relative bg-[#111111] overflow-hidden aspect-[16/10] border border-neutral-200">
            <img src={model.heroImage} alt={model.name} className="w-full h-full object-cover" />
            <div
              className="pointer-events-none absolute inset-0 mix-blend-color opacity-25 transition-colors duration-500"
              style={{ backgroundColor: paint.hex }}
            />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 bg-black/70 backdrop-blur-sm text-white px-4 py-2.5 text-xs">
              <div className="flex items-center gap-2.5">
                <span className="w-4 h-4 border border-white/50 inline-block" style={{ backgroundColor: paint.hex }} />
                <span>{paint.name}</span>
              </div>
              <span className="text-neutral-300">{trim.name} · {trim.power}</span>
            </div>
          </div>

          <div className="bg-white border border-neutral-200 p-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="block text-neutral-400">Trim</span>
              <span className="font-bold text-[#111111]">{trim.name}</span>
            </div>
            <div>
              <span className="block text-neutral-400">Exterior</span>
              <span className="font-bold text-[#111111]">{paint.name}</span>
            </div>
            <div>
              <span className="block text-neutral-400">Wheels</span>
              <span className="font-bold text-[#111111]">{wheel.name.split(' ')[0]}</span>
            </div>
            <div>
              <span className="block text-neutral-400">Interior</span>
              <span className="font-bold text-[#111111]">{interior.name.split(' ')[0]}</span>
            </div>
          </div>
        </div>

        {/* Right: Step Option Selector */}
        <div className="lg:col-span-5 bg-white border border-neutral-200 p-6">
          {step === 0 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-bold mb-3">Choose Model</h2>
                <div className="grid grid-cols-2 gap-2">
                  {AURELIA_MODELS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => navigate(`/demos/luxury-showroom/configurator/${m.slug}`)}
                      className={`p-3 text-left border text-xs transition ${
                        m.id === model.id ? 'border-[#111111] bg-[#111111] text-white' : 'border-neutral-300 hover:border-[#111111]'
                      }`}
                    >
                      <span className="block font-bold">{m.name.replace('Aurelia ', '')}</span>
                      <span className={m.id === model.id ? 'text-neutral-300' : 'text-neutral-500'}>{formatINR(m.basePrice)}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-lg font-bold mb-3">Choose Trim</h2>
                <div className="space-y-2">
                  {model.trims.map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTrimIdx(idx)}
                      className={`w-full p-3.5 border text-left flex items-center justify-between transition ${
                        trimIdx === idx ? 'border-[#D5001C] bg-[#D5001C]/5' : 'border-neutral-300 hover:border-[#111111]'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-bold text-[#111111]">{t.name}</p>
                        <p className="text-xs text-neutral-500">{t.power} · {t.zeroToHundred}</p>
                      </div>
                      <span className="text-xs font-semibold text-[#111111]">
                        {t.priceDelta === 0 ? 'Included' : `+ ${formatINR(t.priceDelta)}`}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div>
              <h2 className="text-lg font-bold mb-4">Exterior Paint Finish</h2>
              <div className="space-y-2.5">
                {PAINT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaintId(opt.id)}
                    className={`w-full p-3.5 border flex items-center justify-between transition ${
                      paintId === opt.id ? 'border-[#111111] bg-neutral-50' : 'border-neutral-200 hover:border-neutral-400'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="w-8 h-8 border border-neutral-300 inline-block shrink-0" style={{ backgroundColor: opt.hex }} />
                      <div className="text-left">
                        <p className="text-sm font-bold text-[#111111]">{opt.name}</p>
                        <p className="text-[11px] text-neutral-500 uppercase tracking-wider">{opt.group}</p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-[#111111]">
                      {opt.price === 0 ? 'Standard' : `+ ${formatINR(opt.price)}`}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-lg font-bold mb-4">Wheel Design</h2>
              <div className="space-y-2.5">
                {WHEEL_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setWheelId(opt.id)}
                    className={`w-full p-4 border text-left flex items-center justify-between transition ${
                      wheelId === opt.id ? 'border-[#111111] bg-neutral-50' : 'border-neutral-200 hover:border-neutral-400'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-bold text-[#111111]">{opt.name}</p>
                      <p className="text-xs text-neutral-500">{opt.size}</p>
                    </div>
                    <span className="text-xs font-semibold text-[#111111]">
                      {opt.price === 0 ? 'Standard' : `+ ${formatINR(opt.price)}`}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-lg font-bold mb-4">Interior Upholstery</h2>
              <div className="space-y-2.5">
                {INTERIOR_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setInteriorId(opt.id)}
                    className={`w-full p-3.5 border flex items-center justify-between transition ${
                      interiorId === opt.id ? 'border-[#111111] bg-neutral-50' : 'border-neutral-200 hover:border-neutral-400'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="w-8 h-8 border border-neutral-300 inline-block shrink-0" style={{ backgroundColor: opt.swatch }} />
                      <p className="text-sm font-bold text-[#111111]">{opt.name}</p>
                    </div>
                    <span className="text-xs font-semibold text-[#111111]">
                      {opt.price === 0 ? 'Standard' : `+ ${formatINR(opt.price)}`}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <h2 className="text-lg font-bold mb-4">Performance &amp; Comfort Packages</h2>
              <div className="space-y-2.5">
                {PACKAGE_OPTIONS.map((pkg) => {
                  const active = selectedPackages.includes(pkg.id);
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => togglePackage(pkg.id)}
                      className={`w-full p-4 border text-left flex items-start justify-between gap-3 transition ${
                        active ? 'border-[#D5001C] bg-[#D5001C]/5' : 'border-neutral-200 hover:border-neutral-400'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 w-4 h-4 border flex items-center justify-center shrink-0 ${
                            active ? 'bg-[#D5001C] border-[#D5001C] text-white' : 'border-neutral-400'
                          }`}
                        >
                          {active && <FaCheck className="text-[9px]" />}
                        </span>
                        <div>
                          <p className="text-sm font-bold text-[#111111]">{pkg.name}</p>
                          <p className="text-xs text-neutral-500 mt-0.5">{pkg.desc}</p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-[#111111] shrink-0">+ {formatINR(pkg.price)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 5 && (
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D5001C] mb-1">Build Summary</p>
              <h2 className="text-2xl font-bold text-[#111111] mb-4">{model.name} — {trim.name}</h2>
              <div className="p-4 bg-[#F4F4F2] border border-neutral-200 flex items-center justify-between mb-5">
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-neutral-500">Your Aurelia Code</span>
                  <span className="text-xl font-mono font-bold text-[#111111]">{buildCode}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="px-3 py-2 bg-white border border-neutral-300 text-xs font-bold text-[#111111] hover:border-[#111111] inline-flex items-center gap-1.5"
                >
                  <FaCopy /> Copy
                </button>
              </div>

              <div className="space-y-2.5 text-sm border-b border-neutral-200 pb-4 mb-4">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Base Price ({model.name})</span>
                  <span className="font-semibold">{formatINR(model.basePrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Trim ({trim.name})</span>
                  <span className="font-semibold">{trim.priceDelta ? formatINR(trim.priceDelta) : '₹0'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Paint ({paint.name})</span>
                  <span className="font-semibold">{paint.price ? formatINR(paint.price) : '₹0'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Wheels ({wheel.name.split(' ')[0]})</span>
                  <span className="font-semibold">{wheel.price ? formatINR(wheel.price) : '₹0'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Interior ({interior.name})</span>
                  <span className="font-semibold">{interior.price ? formatINR(interior.price) : '₹0'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Packages ({selectedPackages.length})</span>
                  <span className="font-semibold">{packagesTotal ? formatINR(packagesTotal) : '₹0'}</span>
                </div>
              </div>

              <div className="flex justify-between items-baseline mb-6">
                <span className="text-sm font-bold uppercase tracking-wider">Total Ex-Showroom</span>
                <span className="text-2xl font-bold text-[#111111]">{formatINR(grandTotal)}</span>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={handleSaveBuild}
                  className="w-full py-3 bg-[#111111] text-white text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#D5001C] transition inline-flex items-center justify-center gap-2"
                >
                  <FaBookmark /> Save Build to Garage
                </button>
                <Link
                  to={`/demos/luxury-showroom/dealers?model=${model.slug}&code=${buildCode}`}
                  className="w-full py-3 border border-[#111111] text-[#111111] text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#111111] hover:text-white transition inline-flex items-center justify-center gap-2"
                >
                  <FaMapMarkerAlt /> Send to Aurelia Centre
                </Link>
              </div>
            </div>
          )}

          {/* Step Footer Controls */}
          <div className="mt-6 pt-5 border-t border-neutral-200 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="px-4 py-2.5 border border-neutral-300 text-xs font-bold uppercase tracking-[0.14em] disabled:opacity-40 hover:border-[#111111]"
            >
              Previous
            </button>
            {step < STEPS.length - 1 && (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
                className="px-6 py-2.5 bg-[#D5001C] text-white text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#111111] transition"
              >
                Next: {STEPS[step + 1]}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Saved Builds Section */}
      {savedBuilds.length > 0 && (
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 mt-12">
          <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-neutral-600 mb-4">Your Saved Garage Builds</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedBuilds.map((b) => (
              <div key={b.code} className="bg-white border border-neutral-200 p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-xs font-bold text-[#D5001C]">{b.code}</p>
                  <p className="text-sm font-bold text-[#111111]">{b.modelName}</p>
                  <p className="text-xs text-neutral-500">{b.paintName} · {formatINR(b.total)}</p>
                </div>
                <button
                  type="button"
                  aria-label={`Delete build ${b.code}`}
                  onClick={() => handleDeleteBuild(b.code)}
                  className="text-neutral-400 hover:text-[#D5001C] p-2"
                >
                  <FaTrash className="text-xs" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AureliaConfigurator;
