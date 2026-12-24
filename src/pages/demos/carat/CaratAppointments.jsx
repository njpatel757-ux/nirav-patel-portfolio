import { useState } from 'react';
import toast from 'react-hot-toast';
import { FaMapMarkerAlt, FaClock, FaPhoneAlt, FaCheckCircle } from 'react-icons/fa';
import { BOUTIQUES } from './caratData';

const APPTS_KEY = 'carat_appointments';

const CaratAppointments = () => {
  const [selectedBoutique, setSelectedBoutique] = useState(BOUTIQUES[0].id);
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', interest: 'Engagement Ring' });
  const [savedAppts, setSavedAppts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(APPTS_KEY) || '[]');
    } catch {
      return [];
    }
  });

  const activeBoutique = BOUTIQUES.find((b) => b.id === selectedBoutique) || BOUTIQUES[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    const record = { id: Date.now(), boutique: activeBoutique.city, date: form.date, interest: form.interest };
    const next = [record, ...savedAppts].slice(0, 4);
    setSavedAppts(next);
    localStorage.setItem(APPTS_KEY, JSON.stringify(next));
    toast.success(`Private viewing confirmed for ${activeBoutique.city} on ${form.date}.`);
    setForm({ name: '', email: '', phone: '', date: '', interest: 'Engagement Ring' });
  };

  return (
    <div className="bg-[#FAF9F6] min-h-[75vh] pb-20">
      <div className="bg-white border-b border-[#E7E2D8] py-12 text-center px-4">
        <p className="text-[11px] uppercase tracking-[0.26em] text-[#0F5C5C] mb-2">Private Salons</p>
        <h1 className="font-serif text-3xl sm:text-5xl text-[#1C1917] mb-3">Book a Consultation</h1>
        <p className="text-stone-500 text-sm max-w-xl mx-auto">
          Meet one-on-one with a GIA-trained gemologist in our private salons or over a live HD video loupe session.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-4">
          {BOUTIQUES.map((b) => {
            const active = b.id === selectedBoutique;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => setSelectedBoutique(b.id)}
                className={`w-full text-left p-6 bg-white border transition ${
                  active ? 'border-[#0F5C5C] shadow-sm' : 'border-[#E7E2D8] hover:border-stone-400'
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#0F5C5C] font-semibold">{b.city}</span>
                  {active && <span className="text-[10px] uppercase tracking-wider bg-[#0F5C5C] text-white px-2.5 py-0.5">Selected</span>}
                </div>
                <h2 className="font-serif text-xl text-[#1C1917] mb-2">{b.name}</h2>
                <p className="text-xs text-stone-600 flex items-center gap-2 mb-1"><FaMapMarkerAlt className="text-stone-400" /> {b.address}</p>
                <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-stone-500">
                  <span className="inline-flex items-center gap-1.5"><FaClock className="text-[10px]" /> {b.hours}</span>
                  <span className="inline-flex items-center gap-1.5"><FaPhoneAlt className="text-[10px]" /> {b.phone}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-5 bg-white border border-[#E7E2D8] p-6 sm:p-8">
          <h2 className="font-serif text-2xl text-[#1C1917] mb-1">Reserve Your Viewing</h2>
          <p className="text-xs text-stone-500 mb-6">Location: <strong>{activeBoutique.name}</strong></p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <select
              value={form.interest}
              onChange={(e) => setForm({ ...form, interest: e.target.value })}
              className="w-full px-3.5 py-3 border border-[#E7E2D8] bg-white text-sm text-[#1C1917] focus:outline-none focus:border-[#0F5C5C]"
            >
              <option>Engagement Ring</option>
              <option>Loose Diamond Inspection</option>
              <option>High Jewelry Couture</option>
              <option>Bespoke Redesign</option>
            </select>
            <input required type="text" placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3.5 py-3 border border-[#E7E2D8] text-sm text-[#1C1917] focus:outline-none focus:border-[#0F5C5C]" />
            <input required type="email" placeholder="Email Address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3.5 py-3 border border-[#E7E2D8] text-sm text-[#1C1917] focus:outline-none focus:border-[#0F5C5C]" />
            <input required type="tel" placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-3.5 py-3 border border-[#E7E2D8] text-sm text-[#1C1917] focus:outline-none focus:border-[#0F5C5C]" />
            <input required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full px-3.5 py-3 border border-[#E7E2D8] text-sm text-[#1C1917] focus:outline-none focus:border-[#0F5C5C]" />
            <button type="submit" className="w-full py-3.5 bg-[#0F5C5C] text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#1C1917] transition">
              Confirm Private Appointment
            </button>
          </form>

          {savedAppts.length > 0 && (
            <div className="mt-6 pt-5 border-t border-[#EFECE6] space-y-2">
              <p className="text-[10px] uppercase tracking-[0.18em] text-stone-500">Your Scheduled Viewings</p>
              {savedAppts.map((a) => (
                <div key={a.id} className="p-3 bg-[#FAF9F6] border border-[#E7E2D8] text-xs flex items-center gap-2">
                  <FaCheckCircle className="text-[#0F5C5C] shrink-0" />
                  <span><strong>{a.interest}</strong> · {a.boutique} ({a.date})</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CaratAppointments;
