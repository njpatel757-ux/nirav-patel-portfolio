import { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaCheckCircle, FaArrowRight, FaPhone } from 'react-icons/fa';
import { DESTINATIONS, GP_IMAGES } from './globalpathData';

const STORAGE_KEY = 'globalpath_inquiries';

const GlobalPathConsult = () => {
  const location = useLocation();
  const prefill = location.state?.prefill || {};

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    destination: prefill.destination || 'Canada',
    program: prefill.program || 'Masters / PG',
    ielts: prefill.ielts || '6.5',
    intake: 'Sep 2027',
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

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error('Please enter your name and phone number.');
      return;
    }
    const id = `GP-${Math.floor(100000 + Math.random() * 900000)}`;
    const record = { id, ...form, createdAt: new Date().toLocaleDateString('en-IN') };
    setHistory((prev) => [record, ...prev].slice(0, 5));
    setSubmitted(record);
    toast.success(`Profile audit booked! Ref: ${id}`);
  };

  return (
    <div className="py-12 lg:py-16 bg-[#F4F7FB] min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#1D4ED8]">Free Counseling Session</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F294A] mt-2">
              Book Your Free Profile Assessment
            </h1>
            <p className="text-sm text-slate-600 mt-2">
              Speak directly with a country-specialist counselor for shortlisting, scholarship options, and loan planning.
            </p>
          </div>
          <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-sm">
            <img src={GP_IMAGES.counseling} alt="Students in overseas counseling session" className="w-full h-56 object-cover" />
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-5 text-sm font-bold text-[#0F294A] flex items-center gap-2.5">
            <FaPhone className="text-[#1D4ED8]" /> Admissions Desk: +91 79 4800 5678
          </div>
          {history.length > 0 && (
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Recent Requests</div>
              {history.slice(0, 3).map((item) => (
                <div key={item.id} className="bg-[#F4F7FB] rounded-xl px-3.5 py-2.5 text-xs flex justify-between items-center">
                  <div>
                    <div className="font-bold text-[#0F294A]">{item.id} · {item.destination}</div>
                    <div className="text-slate-500">{item.name} · {item.intake}</div>
                  </div>
                  <span className="text-emerald-700 font-bold text-[10px]">Booked</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div className="bg-white rounded-3xl border border-emerald-200 p-9 text-center shadow-xl">
              <FaCheckCircle className="w-14 h-14 text-emerald-600 mx-auto mb-4" />
              <h2 className="text-3xl font-extrabold text-[#0F294A] mb-2">Assessment Booked, {submitted.name}!</h2>
              <p className="text-sm text-slate-600 mb-6">
                Ref <strong>{submitted.id}</strong> assigned to our <strong>{submitted.destination}</strong> desk. We&apos;ll call <strong>{submitted.phone}</strong> shortly.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => setSubmitted(null)}
                  className="px-6 py-3 rounded-xl bg-[#0F294A] text-white font-bold text-sm"
                >
                  Book Another Session
                </button>
                <Link
                  to="/demos/globalpath-overseas/destinations"
                  className="px-6 py-3 rounded-xl border border-slate-300 text-[#0F294A] font-bold text-sm inline-flex items-center gap-1.5"
                >
                  Explore Countries <FaArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-9 space-y-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Full Name *</label>
                  <input name="name" required value={form.name} onChange={handleChange} placeholder="e.g. Priya Patel" className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Phone / WhatsApp *</label>
                  <input name="phone" type="tel" required value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Email</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="priya@example.com" className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Preferred Country</label>
                  <select name="destination" value={form.destination} onChange={handleChange} className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm bg-white">
                    {DESTINATIONS.map((d) => <option key={d.id} value={d.country}>{d.country}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Program / Batch</label>
                  <input name="program" value={form.program} onChange={handleChange} className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Target Intake</label>
                  <select name="intake" value={form.intake} onChange={handleChange} className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm bg-white">
                    <option>May 2027</option>
                    <option>Sep 2027</option>
                    <option>Jan 2028</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">IELTS Score</label>
                  <input name="ielts" value={form.ielts} onChange={handleChange} placeholder="6.5" className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm" />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-[#1D4ED8] hover:bg-[#0F294A] text-white font-extrabold text-sm transition inline-flex items-center justify-center gap-2"
              >
                Confirm Free Profile Assessment <FaArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default GlobalPathConsult;
