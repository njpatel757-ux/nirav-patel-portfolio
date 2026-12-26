import { useState } from 'react';
import toast from 'react-hot-toast';

const PACKAGES = [
  { name: 'Intimate Table', guests: '8 – 14 Guests', price: '₹2,600 / guest', desc: 'Semi-private alcove, custom 3-course menu & welcome mocktails.' },
  { name: 'Private Salon', guests: '15 – 40 Guests', price: '₹3,100 / guest', desc: 'Dedicated dining room, chef-led tasting menu & AV presentation support.' },
  { name: 'Grand Catering', guests: '50 – 300 Guests', price: 'Custom Quote', desc: 'Live tandoor & chaat stations with uniformed service team at your venue.' },
];

const SpiceEvents = () => {
  const [form, setForm] = useState({ name: '', email: '', guests: '25', details: '' });
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Private events manager will send a tailored proposal within 4 hours.');
    setForm({ name: '', email: '', guests: '25', details: '' });
  };

  return (
    <div className="bg-[#FBF8F3] min-h-[75vh] py-14 px-4">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#C2410C] mb-2">Celebrations &amp; Corporate</p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold mb-3">Private Dining &amp; Catering</h1>
          <p className="text-sm text-stone-600">Host anniversaries, executive dinners, and weddings with our signature hospitality and live coal kitchens.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {PACKAGES.map((p) => (
            <div key={p.name} className="bg-white border border-stone-200 rounded-2xl p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#C2410C] mb-1">{p.guests}</p>
              <h2 className="font-serif text-2xl font-bold mb-2">{p.name}</h2>
              <p className="text-lg font-bold text-[#1C1410] mb-3">{p.price}</p>
              <p className="text-xs text-stone-600 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 space-y-4">
          <h2 className="font-serif text-2xl font-bold">Request a Catering Proposal</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            <input required type="text" placeholder="Your Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm text-stone-900" />
            <input required type="email" placeholder="Email Address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm text-stone-900" />
          </div>
          <input required type="number" placeholder="Expected Guests" value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })} className="w-full px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm text-stone-900" />
          <textarea rows={3} placeholder="Preferred date, venue, and dietary notes" value={form.details} onChange={(e) => setForm({ ...form, details: e.target.value })} className="w-full px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm text-stone-900" />
          <button type="submit" className="w-full py-3 bg-[#C2410C] hover:bg-[#1C1410] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition">
            Submit Event Inquiry
          </button>
        </form>
      </div>
    </div>
  );
};

export default SpiceEvents;
