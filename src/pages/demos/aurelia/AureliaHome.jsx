import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaSlidersH, FaBalanceScale, FaMapMarkerAlt } from 'react-icons/fa';
import { AURELIA_MODELS, formatINR } from './aureliaData';

const BODY_TILES = [
  { label: 'Hypercar', image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=900&q=80', count: '1 Model' },
  { label: 'Sports', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80', count: '1 Model' },
  { label: 'Electric', image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=900&q=80', count: '2 Models' },
  { label: 'SUV', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900&q=80', count: '2 Models' },
];

const AureliaHome = ({ compareIds, onToggleCompare }) => {
  const flagship = AURELIA_MODELS[0];
  const electricHighlight = AURELIA_MODELS[1];

  return (
    <div className="bg-white text-[#111111]">
      {/* Full-Bleed Hero Banner */}
      <section className="relative h-[78vh] min-h-[520px] max-h-[780px] bg-[#111111] overflow-hidden">
        <img
          src={flagship.heroImage}
          alt={flagship.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/25" />

        <div className="relative z-10 h-full max-w-[1440px] mx-auto px-4 sm:px-8 flex flex-col justify-end pb-14 sm:pb-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-neutral-200 mb-3">
              2026 Flagship · {flagship.series}
            </p>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white max-w-3xl leading-[1.03] mb-4">
              {flagship.name}
            </h1>
            <p className="text-neutral-200 text-base sm:text-lg max-w-xl mb-8">
              {flagship.tagline} Starting at <span className="font-semibold text-white">{formatINR(flagship.basePrice)}</span> ex-showroom.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to={`/demos/luxury-showroom/configurator/${flagship.slug}`}
                className="px-7 py-3.5 bg-white text-[#111111] text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#D5001C] hover:text-white transition-colors"
              >
                Configure Yours
              </Link>
              <Link
                to={`/demos/luxury-showroom/models/${flagship.slug}`}
                className="px-7 py-3.5 border border-white/80 text-white text-xs font-bold uppercase tracking-[0.16em] hover:bg-white hover:text-[#111111] transition-colors"
              >
                Explore Model
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Body Style Gateway Grid */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#D5001C] mb-2">Model Range</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Explore by Body Style</h2>
          </div>
          <Link
            to="/demos/luxury-showroom/models"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#111111] border-b-2 border-[#111111] pb-1 hover:text-[#D5001C] hover:border-[#D5001C] transition"
          >
            View All 6 Models <FaArrowRight className="text-[10px]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BODY_TILES.map((tile) => (
            <Link
              key={tile.label}
              to={`/demos/luxury-showroom/models?body=${tile.label}`}
              className="group relative h-72 overflow-hidden bg-neutral-900"
            >
              <img
                src={tile.image}
                alt={tile.label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-300 mb-1">{tile.count}</p>
                  <h3 className="text-2xl font-bold text-white">{tile.label}</h3>
                </div>
                <span className="w-9 h-9 border border-white/60 text-white flex items-center justify-center group-hover:bg-[#D5001C] group-hover:border-[#D5001C] transition-colors">
                  <FaArrowRight className="text-xs" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Lineup Cards (Studio Warm Stone Band) */}
      <section className="bg-[#F4F4F2] py-16 sm:py-20 border-y border-neutral-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="mb-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-neutral-500 mb-2">Current Lineup</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Models Built to Order</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {AURELIA_MODELS.slice(0, 3).map((car) => {
              const inCompare = compareIds.includes(car.id);
              return (
                <article key={car.id} className="bg-white border border-neutral-200 flex flex-col justify-between">
                  <div>
                    <Link to={`/demos/luxury-showroom/models/${car.slug}`} className="block relative h-56 overflow-hidden bg-neutral-100">
                      <img
                        src={car.heroImage}
                        alt={car.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#111111] text-white text-[10px] font-bold uppercase tracking-[0.14em]">
                        {car.powertrain}
                      </span>
                    </Link>
                    <div className="p-6">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-500 mb-1">{car.series}</p>
                      <h3 className="text-xl font-bold text-[#111111] mb-2">{car.name}</h3>
                      <p className="text-sm text-neutral-600 mb-5">From {formatINR(car.basePrice)}</p>

                      <div className="grid grid-cols-3 gap-2 py-3.5 border-y border-neutral-200 text-xs">
                        <div>
                          <span className="block text-neutral-400">Power</span>
                          <span className="font-bold text-[#111111]">{car.specs.power}</span>
                        </div>
                        <div>
                          <span className="block text-neutral-400">0–100 km/h</span>
                          <span className="font-bold text-[#111111]">{car.specs.zeroToHundred}</span>
                        </div>
                        <div>
                          <span className="block text-neutral-400">Top Speed</span>
                          <span className="font-bold text-[#111111]">{car.specs.topSpeed}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 flex flex-wrap gap-2">
                    <Link
                      to={`/demos/luxury-showroom/configurator/${car.slug}`}
                      className="flex-1 py-2.5 bg-[#111111] text-white text-[11px] font-bold uppercase tracking-[0.14em] text-center hover:bg-[#D5001C] transition-colors"
                    >
                      Configure
                    </Link>
                    <Link
                      to={`/demos/luxury-showroom/models/${car.slug}`}
                      className="flex-1 py-2.5 border border-neutral-300 text-[#111111] text-[11px] font-bold uppercase tracking-[0.14em] text-center hover:border-[#111111] transition-colors"
                    >
                      Details
                    </Link>
                    <button
                      type="button"
                      onClick={() => onToggleCompare(car.id)}
                      className={`w-full py-2 text-[11px] font-semibold uppercase tracking-[0.12em] border transition-colors ${
                        inCompare
                          ? 'bg-[#D5001C]/10 border-[#D5001C] text-[#D5001C]'
                          : 'border-neutral-200 text-neutral-600 hover:border-neutral-400 hover:text-[#111111]'
                      }`}
                    >
                      {inCompare ? '✓ Added to Compare' : '+ Compare Model'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Electric Split Section */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-16 sm:py-24">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 overflow-hidden bg-neutral-900">
            <img
              src={electricHighlight.heroImage}
              alt={electricHighlight.name}
              className="w-full h-[360px] sm:h-[460px] object-cover"
            />
          </div>
          <div className="lg:col-span-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#D5001C] mb-3">E-Performance</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              {electricHighlight.name}: 800V Electric Grand Touring
            </h2>
            <p className="text-neutral-600 leading-relaxed mb-6">
              {electricHighlight.summary}
            </p>
            <div className="grid grid-cols-2 gap-4 py-5 border-y border-neutral-200 mb-8">
              <div>
                <p className="text-2xl font-bold text-[#111111]">640 km</p>
                <p className="text-xs text-neutral-500 uppercase tracking-wider">WLTP Certified Range</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#111111]">16 min</p>
                <p className="text-xs text-neutral-500 uppercase tracking-wider">10–80% DC Fast Charge</p>
              </div>
            </div>
            <Link
              to={`/demos/luxury-showroom/models/${electricHighlight.slug}`}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#111111] text-white text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#D5001C] transition-colors"
            >
              Discover Solara EV <FaArrowRight className="text-[10px]" />
            </Link>
          </div>
        </div>
      </section>

      {/* Shopping Tools Strip (Dark Contrast Band) */}
      <section className="bg-[#111111] text-white py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 grid md:grid-cols-3 gap-6">
          <Link to="/demos/luxury-showroom/configurator" className="group p-8 border border-neutral-800 hover:border-white transition-colors">
            <FaSlidersH className="text-2xl text-[#D5001C] mb-5" />
            <h3 className="text-xl font-bold mb-2">Build &amp; Price</h3>
            <p className="text-sm text-neutral-400 mb-6">Customize paint, wheels, leather, and performance packages with a shareable Aurelia Code.</p>
            <span className="text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center gap-2 group-hover:text-[#D5001C] transition">
              Launch Configurator <FaArrowRight className="text-[10px]" />
            </span>
          </Link>
          <Link to="/demos/luxury-showroom/compare" className="group p-8 border border-neutral-800 hover:border-white transition-colors">
            <FaBalanceScale className="text-2xl text-[#D5001C] mb-5" />
            <h3 className="text-xl font-bold mb-2">Compare Models</h3>
            <p className="text-sm text-neutral-400 mb-6">Place up to three Aurelia vehicles side by side across power, dimensions, and pricing.</p>
            <span className="text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center gap-2 group-hover:text-[#D5001C] transition">
              Compare Specs <FaArrowRight className="text-[10px]" />
            </span>
          </Link>
          <Link to="/demos/luxury-showroom/dealers" className="group p-8 border border-neutral-800 hover:border-white transition-colors">
            <FaMapMarkerAlt className="text-2xl text-[#D5001C] mb-5" />
            <h3 className="text-xl font-bold mb-2">Find a Centre</h3>
            <p className="text-sm text-neutral-400 mb-6">Locate an official Aurelia showroom and reserve a private accompanied test drive.</p>
            <span className="text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center gap-2 group-hover:text-[#D5001C] transition">
              Book Test Drive <FaArrowRight className="text-[10px]" />
            </span>
          </Link>
        </div>
      </section>

      {/* Performance Proof Strip */}
      <section className="bg-[#F4F4F2] border-b border-neutral-200 py-14">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {[
            ['1,080 PS', 'Peak Track Output'],
            ['2.1 s', '0–100 km/h Launch'],
            ['5 Centres', 'Official India Showrooms'],
            ['8 Years', 'HV Battery Warranty'],
          ].map(([val, lbl]) => (
            <div key={lbl}>
              <p className="text-3xl sm:text-4xl font-bold text-[#111111] tracking-tight">{val}</p>
              <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-500 mt-1">{lbl}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Discover Editorial Stories */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-16 sm:py-20">
        <div className="mb-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#D5001C] mb-2">Discover</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">The World of Aurelia</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              tag: 'Motorsport',
              title: 'Aurelia Track Experience',
              desc: 'Master apex braking and telemetry coaching at Buddh International Circuit with factory drivers.',
              img: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=900&q=80',
              to: '/demos/luxury-showroom/dealers',
            },
            {
              tag: 'Bespoke',
              title: 'Exclusive Manufaktur Studio',
              desc: 'Commission over 110 Paint-to-Sample hues, heritage leathers, and numbered carbon plaques.',
              img: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=900&q=80',
              to: '/demos/luxury-showroom/configurator',
            },
            {
              tag: 'Ownership',
              title: 'Approved Certified Guarantee',
              desc: '111-point factory inspection, transparent service history, and 24/7 roadside assistance.',
              img: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=900&q=80',
              to: '/demos/luxury-showroom/models',
            },
          ].map((s) => (
            <Link key={s.title} to={s.to} className="group border border-neutral-200 bg-white overflow-hidden flex flex-col">
              <div className="h-52 overflow-hidden bg-neutral-100">
                <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D5001C] mb-1.5">{s.tag}</p>
                  <h3 className="text-xl font-bold text-[#111111] mb-2">{s.title}</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed mb-4">{s.desc}</p>
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#111111] group-hover:text-[#D5001C] inline-flex items-center gap-2">
                  Learn More <FaArrowRight className="text-[10px]" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Final Test-Drive CTA */}
      <section className="bg-[#D5001C] text-white py-14 px-4 sm:px-8">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-red-100 mb-1">Private Accompanied Drive</p>
            <h2 className="text-3xl font-bold tracking-tight">Experience Aurelia on the Open Road</h2>
          </div>
          <Link to="/demos/luxury-showroom/dealers" className="self-start md:self-auto px-8 py-4 bg-white text-[#111111] text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#111111] hover:text-white transition-colors">
            Schedule Your Drive
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AureliaHome;
