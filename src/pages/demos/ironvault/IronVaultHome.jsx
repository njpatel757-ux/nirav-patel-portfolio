import { Link } from 'react-router-dom';
import { FaArrowRight, FaDumbbell, FaFire, FaSnowflake } from 'react-icons/fa';
import { CLUBS, CLASS_SCHEDULE } from './ironvaultData';

const IronVaultHome = ({ bookedIds, onToggleBook }) => {
  const previewClasses = CLASS_SCHEDULE.slice(0, 4);

  return (
    <div className="bg-[#0A0A0A] text-white">
      {/* Full-Bleed Athletic Hero */}
      <section className="relative h-[78vh] min-h-[520px] max-h-[760px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&q=85"
          alt="IRONVAULT flagship strength floor"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/45 to-black/30" />

        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col justify-end pb-14 sm:pb-20">
          <p className="text-xs font-black uppercase tracking-[0.28em] text-[#C8FF00] mb-3">
            4 Flagship Performance Clubs
          </p>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase leading-[0.98] max-w-3xl mb-5">
            It’s Not Fitness. <br />It’s Performance.
          </h1>
          <p className="text-neutral-300 text-base sm:text-lg max-w-xl mb-8">
            Olympic lifting floors, metabolic conditioning bays, dark-room cycling, and clinical recovery under one roof.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/demos/ironvault-gym/membership"
              className="px-7 py-3.5 bg-[#C8FF00] text-[#0A0A0A] text-xs font-black uppercase tracking-[0.16em] hover:bg-white transition"
            >
              Claim 3-Day Guest Pass
            </Link>
            <Link
              to="/demos/ironvault-gym/classes"
              className="px-7 py-3.5 border border-white/70 text-white text-xs font-bold uppercase tracking-[0.16em] hover:bg-white hover:text-[#0A0A0A] transition"
            >
              View Class Timetable
            </Link>
          </div>
        </div>
      </section>

      {/* 3 Pillars Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid md:grid-cols-3 gap-6 border-b border-neutral-800">
        <div className="p-7 bg-[#141414] border border-neutral-800">
          <FaDumbbell className="text-2xl text-[#C8FF00] mb-4" />
          <h2 className="text-xl font-black uppercase mb-2">Strength Floor</h2>
          <p className="text-sm text-neutral-400 leading-relaxed">
            Calibrated Eleiko plates, 14 competition racks, custom dumbbells up to 60 kg, and turf sled tracks.
          </p>
        </div>
        <div className="p-7 bg-[#141414] border border-neutral-800">
          <FaFire className="text-2xl text-[#C8FF00] mb-4" />
          <h2 className="text-xl font-black uppercase mb-2">Signature Classes</h2>
          <p className="text-sm text-neutral-400 leading-relaxed">
            40+ coach-led weekly sessions across Strength, HIIT, Boxing, Cycling, and Mobility capped for personal focus.
          </p>
        </div>
        <div className="p-7 bg-[#141414] border border-neutral-800">
          <FaSnowflake className="text-2xl text-[#C8FF00] mb-4" />
          <h2 className="text-xl font-black uppercase mb-2">Recovery Suite</h2>
          <p className="text-sm text-neutral-400 leading-relaxed">
            4°C cold plunge pools, infrared saunas, cryotherapy pods, and licensed sports physiotherapists on-site.
          </p>
        </div>
      </section>

      {/* Chalk Contrast Band: Live Class Preview */}
      <section className="bg-[#F2F2EE] text-[#0A0A0A] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-neutral-500 mb-2">Live Schedule</p>
              <h2 className="text-3xl sm:text-4xl font-black uppercase">Upcoming Signature Classes</h2>
            </div>
            <Link
              to="/demos/ironvault-gym/classes"
              className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em] border-b-2 border-[#0A0A0A] pb-1 hover:text-neutral-600"
            >
              Full Weekly Timetable <FaArrowRight className="text-[10px]" />
            </Link>
          </div>

          <div className="bg-white border border-neutral-300 divide-y divide-neutral-200">
            {previewClasses.map((cls) => {
              const booked = bookedIds.includes(cls.id);
              return (
                <div key={cls.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-5">
                    <div className="w-20 shrink-0">
                      <p className="text-xs font-black uppercase text-neutral-500">{cls.day}</p>
                      <p className="text-sm font-bold">{cls.time}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-500">
                        {cls.category} · {cls.duration} · {cls.intensity}
                      </p>
                      <h3 className="text-lg font-black uppercase">{cls.name}</h3>
                      <p className="text-xs text-neutral-600">Coach {cls.coach}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleBook(cls.id, cls.name)}
                    className={`px-5 py-2.5 text-xs font-black uppercase tracking-[0.14em] transition shrink-0 ${
                      booked
                        ? 'bg-[#0A0A0A] text-[#C8FF00]'
                        : 'bg-[#C8FF00] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white'
                    }`}
                  >
                    {booked ? '✓ Spot Reserved' : `Reserve (${cls.spotsLeft} left)`}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Flagship Clubs Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#C8FF00] mb-2">Locations</p>
            <h2 className="text-3xl sm:text-4xl font-black uppercase">Our Flagship Clubs</h2>
          </div>
          <Link to="/demos/ironvault-gym/clubs" className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8FF00] hover:underline">
            Explore All 4 Clubs →
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CLUBS.map((club) => (
            <Link key={club.id} to={`/demos/ironvault-gym/classes?club=${club.id}`} className="group block bg-[#141414] border border-neutral-800 hover:border-[#C8FF00] transition overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img src={club.image} alt={club.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#C8FF00] mb-1">{club.city} · {club.area}</p>
                <h3 className="text-lg font-bold text-white mb-1">{club.name.replace('IRONVAULT ', '')}</h3>
                <p className="text-xs text-neutral-400">{club.hours}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Member Results / Transformations */}
      <section className="bg-[#F2F2EE] text-[#0A0A0A] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-neutral-500 mb-2">Proven Results</p>
          <h2 className="text-3xl sm:text-4xl font-black uppercase mb-10">Member Transformations</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Siddharth M.', metric: '-11 kg in 14 wks', quote: 'Barbell Brutality and weekly coach check-ins took my deadlift from 120 kg to 185 kg.' },
              { name: 'Nandini K.', metric: 'Sub-62 min HYROX', quote: 'Training under Maya’s Threshold 45 blocks gave me an engine I never knew I had.' },
              { name: 'Karan B.', metric: '+4.5 kg Lean Mass', quote: 'Cold plunge recovery + structured hypertrophy programming kept me completely injury-free.' },
            ].map((t) => (
              <div key={t.name} className="bg-white border border-neutral-300 p-6">
                <span className="inline-block px-2.5 py-1 bg-[#0A0A0A] text-[#C8FF00] text-[10px] font-black uppercase tracking-wider mb-3">
                  {t.metric}
                </span>
                <p className="text-sm text-neutral-700 leading-relaxed mb-4">“{t.quote}”</p>
                <p className="text-xs font-black uppercase text-[#0A0A0A]">{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recovery & Cryo Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 overflow-hidden border border-neutral-800 h-80">
          <img src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=1100&q=80" alt="IRONVAULT recovery and performance suite" className="w-full h-full object-cover" />
        </div>
        <div className="lg:col-span-6 space-y-4">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-[#C8FF00]">Train Hard. Recover Smarter.</p>
          <h2 className="text-3xl sm:text-4xl font-black uppercase">Clinical Recovery Lab</h2>
          <p className="text-sm text-neutral-400 leading-relaxed">
            Every flagship club pairs 4°C cold plunges, infrared saunas, and cryotherapy chambers with on-site sports physiotherapy so you perform at peak output day after day.
          </p>
          <Link to="/demos/ironvault-gym/clubs" className="inline-flex items-center gap-2 px-6 py-3 border border-[#C8FF00] text-[#C8FF00] text-xs font-black uppercase tracking-[0.14em] hover:bg-[#C8FF00] hover:text-[#0A0A0A] transition">
            Inspect Amenities <FaArrowRight className="text-[10px]" />
          </Link>
        </div>
      </section>

      {/* Final Volt CTA */}
      <section className="bg-[#C8FF00] text-[#0A0A0A] py-14 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] mb-1">Zero Commitment</p>
            <h2 className="text-3xl sm:text-4xl font-black uppercase">Claim Your Free 3-Day All-Access Pass</h2>
          </div>
          <Link to="/demos/ironvault-gym/membership" className="self-start md:self-auto px-8 py-4 bg-[#0A0A0A] text-[#C8FF00] text-xs font-black uppercase tracking-[0.16em] hover:bg-neutral-800 transition">
            Activate Pass Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default IronVaultHome;
