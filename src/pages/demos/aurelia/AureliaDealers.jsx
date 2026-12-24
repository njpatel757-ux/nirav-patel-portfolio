import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaMapMarkerAlt, FaPhoneAlt, FaClock, FaSearch, FaCheckCircle } from 'react-icons/fa';
import { AURELIA_MODELS, SHOWROOMS } from './aureliaData';

const BOOKINGS_KEY = 'aurelia_test_drive_bookings';

const AureliaDealers = () => {
  const [searchParams] = useSearchParams();
  const [cityQuery, setCityQuery] = useState('');
  const [selectedDealer, setSelectedDealer] = useState(SHOWROOMS[0].id);
  const [form, setForm] = useState({
    model: searchParams.get('model') || AURELIA_MODELS[0].slug,
    buildCode: searchParams.get('code') || '',
    name: '',
    email: '',
    phone: '',
    date: '',
  });
  const [bookings, setBookings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(BOOKINGS_KEY) || '[]');
    } catch {
      return [];
    }
  });

  const filteredDealers = useMemo(() => {
    if (!cityQuery.trim()) return SHOWROOMS;
    const q = cityQuery.toLowerCase();
    return SHOWROOMS.filter((s) => s.city.toLowerCase().includes(q) || s.name.toLowerCase().includes(q) || s.address.toLowerCase().includes(q));
  }, [cityQuery]);

  const activeDealerObj = SHOWROOMS.find((s) => s.id === selectedDealer) || SHOWROOMS[0];
  const activeModelObj = AURELIA_MODELS.find((m) => m.slug === form.model) || AURELIA_MODELS[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    const record = {
      id: Date.now(),
      modelName: activeModelObj.name,
      dealerName: activeDealerObj.name,
      city: activeDealerObj.city,
      date: form.date,
      buildCode: form.buildCode.trim() || null,
      name: form.name,
    };
    const next = [record, ...bookings].slice(0, 4);
    setBookings(next);
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(next));
    toast.success(`Test drive requested for ${activeModelObj.name} at ${activeDealerObj.city}.`);
    setForm({ ...form, name: '', email: '', phone: '', date: '' });
  };

  return (
    <div className="bg-[#F4F4F2] min-h-[75vh] pb-20">
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12">
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#D5001C] mb-2">Dealer Network</p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111111] mb-3">
            Find an Aurelia Centre
          </h1>
          <p className="text-neutral-600 max-w-2xl">
            Visit an official showroom for Paint-to-Sample consultations, track delivery briefings, or book a private accompanied test drive.
          </p>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-10 grid lg:grid-cols-12 gap-8 items-start">
        {/* Left: Showroom Locator List */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 text-xs" />
            <input
              type="text"
              value={cityQuery}
              onChange={(e) => setCityQuery(e.target.value)}
              placeholder="Search city, showroom name, or area..."
              className="w-full pl-10 pr-4 py-3.5 bg-white border border-neutral-300 text-sm text-[#111111] placeholder-neutral-400 focus:outline-none focus:border-[#111111]"
            />
          </div>

          <div className="space-y-3">
            {filteredDealers.map((dealer) => {
              const active = dealer.id === selectedDealer;
              return (
                <button
                  key={dealer.id}
                  type="button"
                  onClick={() => setSelectedDealer(dealer.id)}
                  className={`w-full text-left p-6 bg-white border transition ${
                    active ? 'border-[#D5001C] shadow-md' : 'border-neutral-200 hover:border-neutral-400'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D5001C]">{dealer.city}</span>
                      <h2 className="text-lg font-bold text-[#111111]">{dealer.name}</h2>
                    </div>
                    {active && (
                      <span className="px-2.5 py-1 bg-[#D5001C] text-white text-[10px] font-bold uppercase tracking-wider shrink-0">
                        Selected
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-neutral-600 flex items-start gap-2 mb-2">
                    <FaMapMarkerAlt className="mt-1 text-neutral-400 shrink-0 text-xs" /> {dealer.address}
                  </p>
                  <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-neutral-500 mb-3">
                    <span className="inline-flex items-center gap-1.5"><FaPhoneAlt className="text-[10px]" /> {dealer.phone}</span>
                    <span className="inline-flex items-center gap-1.5"><FaClock className="text-[10px]" /> {dealer.hours}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {dealer.services.map((s) => (
                      <span key={s} className="px-2.5 py-1 bg-[#F4F4F2] text-neutral-700 text-[10px] font-semibold uppercase tracking-wider">
                        {s}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Test Drive Booking Form */}
        <div className="lg:col-span-5 bg-white border border-neutral-200 p-6 sm:p-8 lg:sticky lg:top-24">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D5001C] mb-1">Private Appointment</p>
          <h2 className="text-2xl font-bold text-[#111111] mb-1">Book a Test Drive</h2>
          <p className="text-xs text-neutral-500 mb-6">Selected Centre: <strong className="text-[#111111]">{activeDealerObj.name}</strong></p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">Model</label>
              <select
                value={form.model}
                onChange={(e) => setForm({ ...form, model: e.target.value })}
                className="w-full px-3.5 py-3 border border-neutral-300 bg-white text-sm text-[#111111] focus:outline-none focus:border-[#111111]"
              >
                {AURELIA_MODELS.map((m) => (
                  <option key={m.slug} value={m.slug}>{m.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                Aurelia Build Code <span className="font-normal text-neutral-400">(optional)</span>
              </label>
              <input
                type="text"
                placeholder="e.g. AU8K4X2"
                value={form.buildCode}
                onChange={(e) => setForm({ ...form, buildCode: e.target.value })}
                className="w-full px-3.5 py-3 border border-neutral-300 bg-white text-sm font-mono text-[#111111] placeholder-neutral-400 focus:outline-none focus:border-[#111111]"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <input
                required
                type="text"
                placeholder="Full Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3.5 py-3 border border-neutral-300 bg-white text-sm text-[#111111] placeholder-neutral-400 focus:outline-none focus:border-[#111111]"
              />
              <input
                required
                type="tel"
                placeholder="Phone Number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-3.5 py-3 border border-neutral-300 bg-white text-sm text-[#111111] placeholder-neutral-400 focus:outline-none focus:border-[#111111]"
              />
            </div>

            <input
              required
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3.5 py-3 border border-neutral-300 bg-white text-sm text-[#111111] placeholder-neutral-400 focus:outline-none focus:border-[#111111]"
            />

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">Preferred Date</label>
              <input
                required
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full px-3.5 py-3 border border-neutral-300 bg-white text-sm text-[#111111] focus:outline-none focus:border-[#111111]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#D5001C] text-white text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#111111] transition-colors"
            >
              Confirm Test Drive Request
            </button>
          </form>

          {bookings.length > 0 && (
            <div className="mt-8 pt-6 border-t border-neutral-200">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-500 mb-3">Recent Requests</p>
              <div className="space-y-2">
                {bookings.map((b) => (
                  <div key={b.id} className="p-3 bg-[#F4F4F2] border border-neutral-200 text-xs flex items-start gap-2">
                    <FaCheckCircle className="text-emerald-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-bold text-[#111111]">{b.modelName} · {b.city}</p>
                      <p className="text-neutral-500">
                        {b.date}{b.buildCode ? ` · Code ${b.buildCode}` : ''}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AureliaDealers;
