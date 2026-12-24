import { useState, useMemo } from 'react';
import toast from 'react-hot-toast';
import { FaCheck, FaTimes } from 'react-icons/fa';
import { MEMBERSHIP_TIERS, CLUBS, formatGymINR } from './ironvaultData';

const IronVaultMembership = () => {
  const [billing, setBilling] = useState('annual');
  const [selectedTier, setSelectedTier] = useState('all-club');
  const [passForm, setPassForm] = useState({ name: '', email: '', phone: '', club: CLUBS[0].id });

  // Utility BMI / Calorie Calculator
  const [weight, setWeight] = useState(74);
  const [height, setHeight] = useState(176);
  const [goal, setGoal] = useState('maintain');

  const fitness = useMemo(() => {
    const hM = height / 100;
    const bmi = (weight / (hM * hM)).toFixed(1);
    const bmr = 10 * weight + 6.25 * height - 5 * 28 + 5;
    const tdee = bmr * 1.55;
    const calories = Math.round(goal === 'cut' ? tdee - 400 : goal === 'bulk' ? tdee + 350 : tdee);
    return { bmi, calories };
  }, [weight, height, goal]);

  const handlePassSubmit = (e) => {
    e.preventDefault();
    toast.success('Your 3-Day Guest Pass is activated! Check your inbox for QR access.');
    setPassForm({ name: '', email: '', phone: '', club: CLUBS[0].id });
  };

  return (
    <div className="bg-[#0A0A0A] text-white min-h-[75vh] pb-20">
      <div className="border-b border-neutral-800 py-12 text-center px-4">
        <p className="text-xs font-black uppercase tracking-[0.24em] text-[#C8FF00] mb-2">Membership</p>
        <h1 className="text-3xl sm:text-5xl font-black uppercase mb-5">Choose Your Access</h1>
        <div className="inline-flex p-1 bg-[#141414] border border-neutral-700">
          <button
            type="button"
            onClick={() => setBilling('monthly')}
            className={`px-5 py-2 text-xs font-black uppercase tracking-wider transition ${billing === 'monthly' ? 'bg-[#C8FF00] text-[#0A0A0A]' : 'text-neutral-300'}`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBilling('annual')}
            className={`px-5 py-2 text-xs font-black uppercase tracking-wider transition ${billing === 'annual' ? 'bg-[#C8FF00] text-[#0A0A0A]' : 'text-neutral-300'}`}
          >
            Annual (Save 20%)
          </button>
        </div>
      </div>

      {/* Pricing Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid md:grid-cols-3 gap-6">
        {MEMBERSHIP_TIERS.map((tier) => (
          <div
            key={tier.id}
            className={`p-7 border flex flex-col justify-between ${
              tier.featured ? 'bg-[#141414] border-[#C8FF00]' : 'bg-[#111111] border-neutral-800'
            }`}
          >
            <div>
              {tier.featured && (
                <span className="inline-block px-2.5 py-1 bg-[#C8FF00] text-[#0A0A0A] text-[10px] font-black uppercase tracking-wider mb-3">
                  Most Popular
                </span>
              )}
              <h2 className="text-2xl font-black uppercase mb-1">{tier.name}</h2>
              <p className="text-sm text-neutral-400 mb-6">{tier.desc}</p>
              <p className="text-4xl font-black text-white mb-6">
                {formatGymINR(billing === 'annual' ? tier.annual : tier.monthly)}
                <span className="text-xs font-normal text-neutral-400"> /mo</span>
              </p>
              <ul className="space-y-3 text-sm text-neutral-300 border-t border-neutral-800 pt-5 mb-8">
                <li className="flex items-center justify-between">
                  <span>All-Club Access</span>
                  {tier.perks.allClubs ? <FaCheck className="text-[#C8FF00]" /> : <FaTimes className="text-neutral-600" />}
                </li>
                <li className="flex items-center justify-between">
                  <span>Sauna &amp; Cold Plunge</span>
                  <FaCheck className="text-[#C8FF00]" />
                </li>
                <li className="flex items-center justify-between">
                  <span>Cryotherapy Credits</span>
                  <span className="font-bold text-white">{tier.perks.cryoCredits}</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Personal Training</span>
                  <span className="font-bold text-white">{tier.perks.ptSessions}</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Guest Passes</span>
                  <span className="font-bold text-white">{tier.perks.guestPasses}</span>
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedTier(tier.id);
                document.getElementById('trial-form')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`w-full py-3.5 text-xs font-black uppercase tracking-[0.16em] transition ${
                tier.featured
                  ? 'bg-[#C8FF00] text-[#0A0A0A] hover:bg-white'
                  : 'border border-neutral-600 text-white hover:border-[#C8FF00] hover:text-[#C8FF00]'
              }`}
            >
              Select {tier.name}
            </button>
          </div>
        ))}
      </section>

      {/* Guest Pass Form + Member BMI/Calorie Tool */}
      <section id="trial-form" className="bg-[#F2F2EE] text-[#0A0A0A] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white border border-neutral-300 p-6 sm:p-8">
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-neutral-500 mb-1">Start Training</p>
            <h2 className="text-2xl sm:text-3xl font-black uppercase mb-6">Claim a 3-Day Guest Pass</h2>
            <form onSubmit={handlePassSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input required type="text" placeholder="Full Name" value={passForm.name} onChange={(e) => setPassForm({ ...passForm, name: e.target.value })} className="w-full px-4 py-3 border border-neutral-300 text-sm text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]" />
                <input required type="tel" placeholder="Phone Number" value={passForm.phone} onChange={(e) => setPassForm({ ...passForm, phone: e.target.value })} className="w-full px-4 py-3 border border-neutral-300 text-sm text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]" />
              </div>
              <input required type="email" placeholder="Email Address" value={passForm.email} onChange={(e) => setPassForm({ ...passForm, email: e.target.value })} className="w-full px-4 py-3 border border-neutral-300 text-sm text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]" />
              <div className="grid sm:grid-cols-2 gap-4">
                <select value={passForm.club} onChange={(e) => setPassForm({ ...passForm, club: e.target.value })} className="w-full px-4 py-3 border border-neutral-300 bg-white text-sm text-[#0A0A0A]">
                  {CLUBS.map((cl) => <option key={cl.id} value={cl.id}>{cl.name}</option>)}
                </select>
                <select value={selectedTier} onChange={(e) => setSelectedTier(e.target.value)} className="w-full px-4 py-3 border border-neutral-300 bg-white text-sm text-[#0A0A0A]">
                  {MEMBERSHIP_TIERS.map((t) => <option key={t.id} value={t.id}>Interested in: {t.name}</option>)}
                </select>
              </div>
              <button type="submit" className="w-full py-3.5 bg-[#0A0A0A] text-[#C8FF00] text-xs font-black uppercase tracking-[0.16em] hover:bg-[#C8FF00] hover:text-[#0A0A0A] transition">
                Activate Free 3-Day Pass
              </button>
            </form>
          </div>

          <div className="lg:col-span-5 bg-[#0A0A0A] text-white p-6 sm:p-8">
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#C8FF00] mb-1">Member Utility</p>
            <h2 className="text-2xl font-black uppercase mb-6">BMI &amp; Calorie Target</h2>
            <div className="space-y-4 mb-6">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-neutral-400">Weight</span>
                  <span className="font-bold text-[#C8FF00]">{weight} kg</span>
                </div>
                <input type="range" min={45} max={130} value={weight} onChange={(e) => setWeight(Number(e.target.value))} className="w-full accent-[#C8FF00]" />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-neutral-400">Height</span>
                  <span className="font-bold text-[#C8FF00]">{height} cm</span>
                </div>
                <input type="range" min={145} max={205} value={height} onChange={(e) => setHeight(Number(e.target.value))} className="w-full accent-[#C8FF00]" />
              </div>
              <div className="grid grid-cols-3 gap-2 pt-2">
                {[['cut', 'Lean Cut'], ['maintain', 'Maintain'], ['bulk', 'Build']].map(([k, lbl]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setGoal(k)}
                    className={`py-2 text-[11px] font-bold uppercase border transition ${
                      goal === k ? 'bg-[#C8FF00] text-[#0A0A0A] border-[#C8FF00]' : 'border-neutral-700 text-neutral-300'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-5 border-t border-neutral-800">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-neutral-400">BMI Score</p>
                <p className="text-3xl font-black text-white">{fitness.bmi}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-neutral-400">Daily Target</p>
                <p className="text-3xl font-black text-[#C8FF00]">{fitness.calories} kcal</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default IronVaultMembership;
