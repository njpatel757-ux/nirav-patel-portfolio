import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaDumbbell, FaFire, FaClock, FaCheck, FaTimes, FaHeartbeat, FaBolt } from 'react-icons/fa';
import toast from 'react-hot-toast';
import SEO from '../../components/common/SEO';
import Tilt3DCard from '../../components/common/Tilt3DCard';

const classes = [
  { id: 1, name: 'Iron Forge Strength', category: 'Strength', time: '06:30 AM', duration: '60 min', intensity: 'High', coach: 'Rohan Mehta', spots: 4 },
  { id: 2, name: 'Volt HIIT Conditioning', category: 'HIIT', time: '08:00 AM', duration: '45 min', intensity: 'Extreme', coach: 'Ananya Rao', spots: 6 },
  { id: 3, name: 'Apex Boxing Lab', category: 'Boxing', time: '05:30 PM', duration: '50 min', intensity: 'High', coach: 'Kabir Malhotra', spots: 3 },
  { id: 4, name: 'Kinetic Mobility Flow', category: 'Mobility', time: '07:00 PM', duration: '45 min', intensity: 'Low', coach: 'Meera Iyer', spots: 9 },
  { id: 5, name: 'Hypertrophy Lab', category: 'Strength', time: '07:30 PM', duration: '60 min', intensity: 'High', coach: 'Rohan Mehta', spots: 5 },
  { id: 6, name: 'Metabolic Burn', category: 'HIIT', time: '08:30 PM', duration: '40 min', intensity: 'Extreme', coach: 'Ananya Rao', spots: 7 },
];

const trainers = [
  {
    id: 1,
    name: 'Rohan Mehta',
    role: 'Head of Strength & Conditioning',
    exp: '11 Years Exp',
    spec: 'Powerlifting & Hypertrophy',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=700&q=80',
  },
  {
    id: 2,
    name: 'Ananya Rao',
    role: 'HIIT & Metabolic Specialist',
    exp: '8 Years Exp',
    spec: 'Athletic Performance',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=700&q=80',
  },
  {
    id: 3,
    name: 'Kabir Malhotra',
    role: 'Combat & Boxing Coach',
    exp: '9 Years Exp',
    spec: 'Boxing & Agility',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700&q=80',
  },
];

const IronVaultDemo = () => {
  const [classFilter, setClassFilter] = useState('All');
  const [annual, setAnnual] = useState(true);
  const [trialModal, setTrialModal] = useState(null);

  // Interactive BMI & Calorie Calculator
  const [heightCm, setHeightCm] = useState(175);
  const [weightKg, setWeightKg] = useState(72);
  const [goal, setGoal] = useState('build');

  const heightM = heightCm / 100;
  const bmi = (weightKg / (heightM * heightM)).toFixed(1);
  const bmiLabel =
    bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Optimal Athletic' : bmi < 30 ? 'Above Target' : 'High';
  const baseCalories = Math.round(weightKg * 31);
  const targetCalories = goal === 'cut' ? baseCalories - 400 : goal === 'build' ? baseCalories + 350 : baseCalories;

  const categories = ['All', 'Strength', 'HIIT', 'Boxing', 'Mobility'];
  const filteredClasses =
    classFilter === 'All' ? classes : classes.filter((c) => c.category === classFilter);

  const plans = [
    {
      name: 'Core Access',
      monthly: 4500,
      features: ['24/7 Strength & Cardio Floor', 'Locker & Sauna Access', 'Body Composition Scan'],
      popular: false,
    },
    {
      name: 'Vault Pro',
      monthly: 7900,
      features: ['Everything in Core Access', 'Unlimited Group Classes', '2 PT Sessions / Month', 'Recovery Cryo Lounge'],
      popular: true,
    },
    {
      name: 'Black Card Elite',
      monthly: 14500,
      features: ['Dedicated Performance Coach', 'Custom Nutrition Programming', 'Unlimited Guest Passes', 'Priority Private Suite'],
      popular: false,
    },
  ];

  const getPrice = (monthly) =>
    `₹${(annual ? Math.round(monthly * 0.8) : monthly).toLocaleString('en-IN')}`;

  return (
    <div className="min-h-screen bg-[#08080A] text-white flex flex-col">
      <SEO
        title="IRONVAULT - Luxury Fitness Club & Performance Studio Demo"
        description="Bold luxury gym and fitness club web app featuring kinetic trainer hover cards, filterable class schedule, live BMI & calorie goal calculator, and animated membership billing toggle."
        keywords="luxury gym website demo, fitness club app, bmi calculator, class schedule, react"
      />

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#08080A]/85 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              to="/projects/ironvault-gym"
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/10 transition"
            >
              <FaArrowLeft /> Back
            </Link>
            <div className="flex items-center gap-2">
              <FaDumbbell className="text-lime-400 text-base" />
              <span className="text-base font-extrabold tracking-[0.16em] uppercase">
                Iron<span className="text-lime-400">Vault</span>
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setTrialModal('7-Day All-Access Pass')}
            className="px-4 py-2 bg-lime-400 text-[#08080A] rounded-lg text-xs sm:text-sm font-extrabold uppercase tracking-wider hover:bg-lime-300 transition"
          >
            Free 7-Day Pass
          </button>
        </div>
      </header>

      {/* Bold Athletic Hero */}
      <section className="relative overflow-hidden py-16 sm:py-24 border-b border-white/10">
        <div className="pointer-events-none absolute -top-28 right-0 w-[560px] h-[400px] rounded-full bg-lime-400/15 blur-[130px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-lime-400/30 bg-lime-400/10 text-lime-300 text-xs font-bold uppercase tracking-[0.2em] mb-6">
            <FaBolt className="text-[11px]" /> Peak Performance Club
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-[-0.03em] leading-[0.98] mb-6">
            Built for the <span className="text-lime-400">Relentless</span>
          </h1>
          <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto mb-9">
            Train with championship coaches, recovery labs, and high-output classes engineered to transform your strength, conditioning, and focus.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => setTrialModal('7-Day All-Access Pass')}
              className="px-8 py-4 bg-lime-400 text-[#08080A] font-extrabold text-sm uppercase tracking-wider rounded-xl hover:bg-lime-300 transition shadow-lg shadow-lime-400/20"
            >
              Claim Free Trial
            </button>
            <a
              href="#schedule"
              className="px-8 py-4 bg-white/5 border border-white/15 text-white font-semibold text-sm uppercase tracking-wider rounded-xl hover:bg-white/10 transition"
            >
              View Schedule
            </a>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-24 flex-grow w-full">
        {/* Kinetic Trainer Cards */}
        <section>
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-lime-400">Elite Coaching</span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase mt-2">Meet the Coaches</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {trainers.map((t) => (
              <Tilt3DCard key={t.id} maxTilt={9} glareColor="rgba(163, 230, 53, 0.22)" className="rounded-2xl">
                <div className="group relative bg-[#111216] border border-white/10 hover:border-lime-400/45 rounded-2xl overflow-hidden shadow-2xl">
                  <div className="relative h-80 overflow-hidden">
                    <img src={t.image} alt={t.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111216] via-[#111216]/20 to-transparent" />
                    {/* Slide-up Kinetic Action Bar */}
                    <div className="absolute inset-x-0 bottom-0 z-30 p-5 flex items-center justify-between translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-black/85 backdrop-blur-md">
                      <span className="text-xs font-bold text-lime-300 uppercase tracking-wider">{t.spec}</span>
                      <button
                        type="button"
                        onClick={() => setTrialModal(`1-on-1 Session with ${t.name}`)}
                        className="px-4 py-2 rounded-lg bg-lime-400 text-[#08080A] text-xs font-extrabold uppercase tracking-wider hover:bg-lime-300 transition"
                      >
                        Book 1:1
                      </button>
                    </div>
                  </div>
                  <div className="p-6 relative z-30">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-xl font-bold text-white">{t.name}</h3>
                      <span className="text-[11px] font-mono text-lime-400">{t.exp}</span>
                    </div>
                    <p className="text-sm text-zinc-400">{t.role}</p>
                  </div>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        </section>

        {/* Interactive Class Schedule */}
        <section id="schedule" className="scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-lime-400">Daily Lineup</span>
              <h2 className="text-3xl sm:text-4xl font-black uppercase mt-2">Class Schedule</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setClassFilter(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition ${
                    classFilter === cat
                      ? 'bg-lime-400 text-[#08080A]'
                      : 'bg-white/5 border border-white/10 text-zinc-300 hover:bg-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredClasses.map((cls) => (
              <div
                key={cls.id}
                className="bg-[#111216] border border-white/10 hover:border-lime-400/40 rounded-2xl p-6 flex flex-col justify-between transition"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-1 rounded-md bg-lime-400/15 text-lime-300 text-[10px] font-bold uppercase tracking-widest">
                      {cls.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
                      <FaFire className="text-lime-400" /> {cls.intensity}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{cls.name}</h3>
                  <p className="text-xs text-zinc-400 mb-4 flex items-center gap-3">
                    <span className="inline-flex items-center gap-1"><FaClock /> {cls.time}</span>
                    <span>&bull; {cls.duration}</span>
                    <span>&bull; {cls.coach}</span>
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <span className="text-xs text-zinc-400">{cls.spots} spots left</span>
                  <button
                    type="button"
                    onClick={() => toast.success(`Spot reserved for ${cls.name} at ${cls.time}!`)}
                    className="px-4 py-2 rounded-lg bg-white/10 hover:bg-lime-400 hover:text-[#08080A] text-white text-xs font-bold uppercase tracking-wider transition"
                  >
                    Reserve
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Live BMI & Calorie Calculator */}
        <section className="bg-[#111216] border border-lime-400/25 rounded-3xl p-7 sm:p-10 md:p-12">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-lime-400">Performance Tool</span>
                <h2 className="text-2xl sm:text-3xl font-black uppercase text-white mt-2">
                  BMI &amp; Daily Calorie Target
                </h2>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-zinc-300">Height</span>
                  <span className="font-mono text-lime-400 font-bold">{heightCm} cm</span>
                </div>
                <input type="range" min="145" max="210" value={heightCm} onChange={(e) => setHeightCm(Number(e.target.value))} className="w-full accent-lime-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-zinc-300">Weight</span>
                  <span className="font-mono text-lime-400 font-bold">{weightKg} kg</span>
                </div>
                <input type="range" min="40" max="140" value={weightKg} onChange={(e) => setWeightKg(Number(e.target.value))} className="w-full accent-lime-400 cursor-pointer" />
              </div>
              <div className="flex flex-wrap gap-2.5">
                {[
                  { id: 'cut', label: 'Fat Loss' },
                  { id: 'maintain', label: 'Athletic Maintain' },
                  { id: 'build', label: 'Lean Muscle' },
                ].map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGoal(g.id)}
                    className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider border transition ${
                      goal === g.id ? 'bg-lime-400 text-[#08080A] border-lime-400' : 'bg-white/5 border-white/10 text-zinc-300 hover:bg-white/10'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5 bg-black/50 border border-white/10 rounded-2xl p-8 text-center">
              <FaHeartbeat className="text-3xl text-lime-400 mx-auto mb-3" />
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-xl bg-white/[0.04]">
                  <p className="text-[11px] uppercase tracking-wider text-zinc-400 mb-1">BMI</p>
                  <p className="text-3xl font-black text-white">{bmi}</p>
                  <p className="text-[11px] text-lime-400 font-semibold mt-0.5">{bmiLabel}</p>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.04]">
                  <p className="text-[11px] uppercase tracking-wider text-zinc-400 mb-1">Target kcal</p>
                  <p className="text-3xl font-black text-lime-400">{targetCalories}</p>
                  <p className="text-[11px] text-zinc-400 mt-0.5">per day</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setTrialModal(`Custom Plan (${targetCalories} kcal/day)`)}
                className="w-full py-3.5 rounded-xl bg-lime-400 text-[#08080A] font-extrabold text-xs uppercase tracking-wider hover:bg-lime-300 transition"
              >
                Get Custom Training Plan
              </button>
            </div>
          </div>
        </section>

        {/* Membership Pricing with Monthly/Annual Toggle */}
        <section>
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-lime-400">Memberships</span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase mt-2 mb-6">Choose Your Tier</h2>
            <div className="inline-flex items-center gap-2 p-1.5 bg-white/5 border border-white/10 rounded-full">
              <button
                type="button"
                onClick={() => setAnnual(false)}
                className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition ${
                  !annual ? 'bg-lime-400 text-[#08080A]' : 'text-zinc-300'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setAnnual(true)}
                className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition ${
                  annual ? 'bg-lime-400 text-[#08080A]' : 'text-zinc-300'
                }`}
              >
                Annual (Save 20%)
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((p) => (
              <div
                key={p.name}
                className={`rounded-2xl p-8 flex flex-col border ${
                  p.popular
                    ? 'bg-[#141711] border-lime-400 shadow-2xl shadow-lime-400/10'
                    : 'bg-[#111216] border-white/10'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-white">{p.name}</h3>
                  {p.popular && (
                    <span className="px-2.5 py-0.5 rounded-full bg-lime-400 text-[#08080A] text-[10px] font-extrabold uppercase tracking-wider">
                      Popular
                    </span>
                  )}
                </div>
                <p className="text-4xl font-black text-white mb-1">
                  {getPrice(p.monthly)}
                  <span className="text-sm font-normal text-zinc-400"> / mo</span>
                </p>
                <p className="text-xs text-zinc-500 mb-6">{annual ? 'Billed annually' : 'Cancel anytime'}</p>
                <ul className="space-y-3 mb-8 flex-grow">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <FaCheck className="text-lime-400 text-xs mt-1 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => setTrialModal(`${p.name} Membership`)}
                  className={`w-full py-3 rounded-xl text-xs font-extrabold uppercase tracking-wider transition ${
                    p.popular
                      ? 'bg-lime-400 text-[#08080A] hover:bg-lime-300'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  Join Now
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Trial Modal */}
      <AnimatePresence>
        {trialModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setTrialModal(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.form
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={(e) => {
                e.preventDefault();
                toast.success(`Request received for ${trialModal}! Our team will activate it today.`);
                setTrialModal(null);
              }}
              className="bg-[#111216] border border-lime-400/35 rounded-2xl max-w-md w-full p-7 shadow-2xl"
            >
              <div className="flex items-start justify-between mb-5">
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-lime-400 font-bold">IRONVAULT Concierge</p>
                  <h3 className="text-lg font-bold text-white mt-0.5">{trialModal}</h3>
                </div>
                <button type="button" onClick={() => setTrialModal(null)} className="text-zinc-400 hover:text-white"><FaTimes /></button>
              </div>
              <div className="space-y-4 mb-6">
                <input type="text" required placeholder="Full Name" className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-white placeholder-zinc-500 outline-none focus:border-lime-400" />
                <input type="email" required placeholder="Email Address" className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-white placeholder-zinc-500 outline-none focus:border-lime-400" />
                <input type="tel" required placeholder="Phone Number" className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-white placeholder-zinc-500 outline-none focus:border-lime-400" />
              </div>
              <button type="submit" className="w-full py-3.5 rounded-xl bg-lime-400 text-[#08080A] font-extrabold text-xs uppercase tracking-wider hover:bg-lime-300 transition">
                Activate Now
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Single-Row Footer */}
      <footer className="bg-[#050507] border-t border-white/10 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <span className="inline-flex items-center gap-2 font-extrabold tracking-[0.16em] uppercase text-white">
            <FaDumbbell className="text-lime-400" /> IronVault
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            {categories.map((cat) => (
              <button key={cat} type="button" onClick={() => { setClassFilter(cat); document.getElementById('schedule')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-lime-300 transition whitespace-nowrap">
                {cat}
              </button>
            ))}
          </div>
          <p>&copy; 2026 IronVault Club</p>
        </div>
      </footer>
    </div>
  );
};

export default IronVaultDemo;
