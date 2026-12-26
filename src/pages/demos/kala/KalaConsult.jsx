import { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaCheck, FaArrowRight, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';
import { KALA_IMAGES } from './kalaData';

const STORAGE_KEY = 'kala_consultations';

const KalaConsult = () => {
  const location = useLocation();
  const prefill = location.state?.prefill || {};

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    city: prefill.city || 'Ahmedabad',
    service: prefill.service || 'Full Turnkey Execution',
    area: prefill.area || '3,200 sq ft',
    timeline: 'Within 3 Months',
    notes: prefill.style ? `Inspired by ${prefill.style}.` : '',
  });
  const [submitted, setSubmitted] = useState(null);
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  }, [history]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error('Please enter your name and phone number.');
      return;
    }
    const id = `KA-${Math.floor(100000 + Math.random() * 900000)}`;
    const record = { id, ...form, createdAt: new Date().toLocaleDateString('en-IN') };
    setHistory((prev) => [record, ...prev].slice(0, 5));
    setSubmitted(record);
    toast.success(`Consultation requested! Ref: ${id}`);
  };

  return (
    <div className="bg-[#FAF8F5] py-14 lg:py-20 min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B4533C]">
              Private Appointment
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#1E1B18] mt-2">
              Begin Your Project
            </h1>
            <p className="text-sm text-[#5A524A] mt-3 leading-relaxed">
              Meet our principal architects at our Ahmedabad, Mumbai, or Bengaluru studio—or schedule a video briefing with your floor plan.
            </p>
          </div>

          <div className="overflow-hidden border border-[#1E1B18]/10">
            <img src={KALA_IMAGES.lounge} alt="Kala Atelier studio consultation lounge" className="w-full h-56 object-cover" />
          </div>

          <div className="bg-white border border-[#1E1B18]/10 p-6 space-y-3 text-xs text-[#3F3933]">
            <div className="flex items-start gap-2.5">
              <FaMapMarkerAlt className="w-3.5 h-3.5 text-[#B4533C] mt-0.5 shrink-0" />
              <span>Monolith One, Sindhu Bhavan Road, Ahmedabad 380054</span>
            </div>
            <div className="flex items-center gap-2.5">
              <FaPhone className="w-3.5 h-3.5 text-[#B4533C] shrink-0" />
              <span>+91 79 2685 9010</span>
            </div>
          </div>

          {history.length > 0 && (
            <div className="bg-white border border-[#1E1B18]/10 p-5">
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6E655D] mb-3">
                Recent Studio Requests
              </div>
              <div className="space-y-2">
                {history.slice(0, 3).map((item) => (
                  <div key={item.id} className="bg-[#FAF8F5] px-3.5 py-2.5 text-xs flex justify-between items-center">
                    <div>
                      <div className="font-bold text-[#1E1B18]">{item.id} · {item.city}</div>
                      <div className="text-[#6E655D]">{item.service}</div>
                    </div>
                    <span className="text-[10px] font-semibold uppercase text-[#B4533C]">Received</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div className="bg-white border border-[#1E1B18]/15 p-8 sm:p-12 text-center shadow-lg">
              <div className="w-14 h-14 bg-[#1E1B18] text-[#C9735B] flex items-center justify-center mx-auto mb-5">
                <FaCheck className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B4533C]">
                Inquiry Recorded
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#1E1B18] mt-2 mb-3">
                We Look Forward to Meeting You, {submitted.name}
              </h2>
              <p className="text-sm text-[#5A524A] max-w-md mx-auto mb-6">
                Reference <strong className="text-[#1E1B18]">{submitted.id}</strong> has been assigned to our {submitted.city} studio desk. Expect a call within 24 hours.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => setSubmitted(null)}
                  className="px-6 py-3 bg-[#1E1B18] text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#B4533C] transition"
                >
                  New Inquiry
                </button>
                <Link
                  to="/demos/kala-atelier/portfolio"
                  className="px-6 py-3 border border-[#1E1B18]/25 text-[#1E1B18] text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2 hover:border-[#B4533C] transition"
                >
                  View Portfolio <FaArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white border border-[#1E1B18]/10 p-7 sm:p-10 space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#5A524A] mb-1.5">Full Name *</label>
                  <input
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. Ananya Desai"
                    className="w-full border border-[#1E1B18]/20 bg-[#FAF8F5] px-4 py-2.5 text-sm text-[#1E1B18] focus:outline-none focus:border-[#B4533C]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#5A524A] mb-1.5">Phone *</label>
                  <input
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98250 12345"
                    className="w-full border border-[#1E1B18]/20 bg-[#FAF8F5] px-4 py-2.5 text-sm text-[#1E1B18] focus:outline-none focus:border-[#B4533C]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#5A524A] mb-1.5">Email</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="ananya@example.com"
                    className="w-full border border-[#1E1B18]/20 bg-[#FAF8F5] px-4 py-2.5 text-sm text-[#1E1B18] focus:outline-none focus:border-[#B4533C]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#5A524A] mb-1.5">Project City</label>
                  <select
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    className="w-full border border-[#1E1B18]/20 bg-[#FAF8F5] px-4 py-2.5 text-sm text-[#1E1B18] focus:outline-none focus:border-[#B4533C]"
                  >
                    <option>Ahmedabad</option>
                    <option>Mumbai</option>
                    <option>Bengaluru</option>
                    <option>Udaipur</option>
                    <option>Goa</option>
                    <option>Other / International</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#5A524A] mb-1.5">Engagement Type</label>
                  <input
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full border border-[#1E1B18]/20 bg-[#FAF8F5] px-4 py-2.5 text-sm text-[#1E1B18] focus:outline-none focus:border-[#B4533C]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#5A524A] mb-1.5">Approx. Carpet Area</label>
                  <input
                    name="area"
                    value={form.area}
                    onChange={handleChange}
                    className="w-full border border-[#1E1B18]/20 bg-[#FAF8F5] px-4 py-2.5 text-sm text-[#1E1B18] focus:outline-none focus:border-[#B4533C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#5A524A] mb-1.5">Design Brief / Notes</label>
                <textarea
                  name="notes"
                  rows={4}
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Share your vision, floor plan stage, or target handover date..."
                  className="w-full border border-[#1E1B18]/20 bg-[#FAF8F5] px-4 py-2.5 text-sm text-[#1E1B18] focus:outline-none focus:border-[#B4533C]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#1E1B18] hover:bg-[#B4533C] text-white text-xs font-semibold uppercase tracking-[0.18em] transition inline-flex items-center justify-center gap-2"
              >
                Request Private Consultation <FaArrowRight className="w-3 h-3" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default KalaConsult;
