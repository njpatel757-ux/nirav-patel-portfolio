import { useState } from 'react';
import toast from 'react-hot-toast';
import { FaMapMarkerAlt, FaCheckCircle } from 'react-icons/fa';
import { LOCATIONS } from './spiceData';

const SLOTS = ['12:30 PM', '1:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:15 PM'];

const SpiceReserve = () => {
  const [loc, setLoc] = useState(LOCATIONS[0].id);
  const [slot, setSlot] = useState('7:30 PM');
  const [form, setForm] = useState({ name: '', phone: '', guests: '4', date: '', occasion: 'Casual Dinner' });
  const [confirmed, setConfirmed] = useState(null);

  const handleReserve = (e) => {
    e.preventDefault();
    const locObj = LOCATIONS.find((l) => l.id === loc);
    setConfirmed({ ...form, slot, location: locObj.name });
    toast.success(`Table reserved at ${locObj.name} for ${slot}!`);
  };

  return (
    <div className="bg-[#FBF8F3] min-h-[75vh] py-14 px-4">
      <div className="max-w-4xl mx-auto grid md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-7 bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 space-y-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C2410C] mb-1">OpenTable Style Booking</p>
            <h1 className="font-serif text-3xl font-bold">Reserve Your Table</h1>
          </div>

          <form onSubmit={handleReserve} className="space-y-4">
            <select value={loc} onChange={(e) => setLoc(e.target.value)} className="w-full px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm bg-white text-stone-900">
              {LOCATIONS.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
            </select>
            <div className="grid sm:grid-cols-2 gap-3">
              <input required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm text-stone-900" />
              <select value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })} className="w-full px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm bg-white text-stone-900">
                {[2, 3, 4, 6, 8, 10].map((g) => <option key={g} value={g}>{g} Guests</option>)}
              </select>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">Available Time Slots</p>
              <div className="flex flex-wrap gap-2">
                {SLOTS.map((s) => (
                  <button key={s} type="button" onClick={() => setSlot(s)} className={`px-3.5 py-2 rounded-lg text-xs font-bold border transition ${slot === s ? 'bg-[#C2410C] text-white border-[#C2410C]' : 'border-stone-300 text-stone-700 hover:border-[#C2410C]'}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <input required type="text" placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm text-stone-900" />
              <input required type="tel" placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm text-stone-900" />
            </div>
            <select value={form.occasion} onChange={(e) => setForm({ ...form, occasion: e.target.value })} className="w-full px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm bg-white text-stone-900">
              {['Casual Dinner', 'Birthday', 'Anniversary', 'Business Dinner'].map((o) => <option key={o}>{o}</option>)}
            </select>
            <button type="submit" className="w-full py-3.5 bg-[#1C1410] hover:bg-[#C2410C] text-white text-xs font-bold uppercase tracking-[0.16em] rounded-lg transition">
              Confirm Reservation
            </button>
          </form>
        </div>

        <div className="md:col-span-5 space-y-4">
          {confirmed && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-sm">
              <p className="font-bold text-emerald-800 flex items-center gap-2 mb-2"><FaCheckCircle /> Booking Confirmed</p>
              <p className="text-emerald-900 text-xs leading-relaxed">
                <strong>{confirmed.name}</strong> · {confirmed.guests} guests<br />
                {confirmed.location} — <strong>{confirmed.date || 'Today'} at {confirmed.slot}</strong><br />
                Occasion: {confirmed.occasion}
              </p>
            </div>
          )}
          {LOCATIONS.map((l) => (
            <div key={l.id} className="bg-white border border-stone-200 rounded-2xl p-5 text-xs space-y-1.5">
              <p className="font-serif text-lg font-bold text-[#1C1410]">{l.name}</p>
              <p className="text-stone-600 flex items-center gap-1.5"><FaMapMarkerAlt className="text-[#C2410C]" /> {l.address}</p>
              <p className="text-stone-500">Hours: {l.hours} · {l.phone}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SpiceReserve;
