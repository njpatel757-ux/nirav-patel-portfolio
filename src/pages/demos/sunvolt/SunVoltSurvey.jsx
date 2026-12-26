import { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaCheckCircle, FaCalendarAlt, FaPhone, FaShieldAlt, FaArrowRight, FaSun } from 'react-icons/fa';
import { SOLAR_CITIES, SOLAR_IMAGES } from './sunvoltData';

const STORAGE_KEY = 'sunvolt_surveys';

const SunVoltSurvey = () => {
  const location = useLocation();
  const prefill = location.state?.prefill || {};

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    type: prefill.type || 'Residential',
    city: prefill.city || 'Ahmedabad',
    systemSize: prefill.systemSize || '5 kW',
    monthlyBill: prefill.monthlyBill || '6500',
    preferredDate: '',
    address: '',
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
    const id = `SV-${Math.floor(100000 + Math.random() * 900000)}`;
    const record = {
      id,
      ...form,
      createdAt: new Date().toLocaleString('en-IN'),
    };
    setHistory((prev) => [record, ...prev].slice(0, 5));
    setSubmitted(record);
    toast.success(`Site survey booked! Reference: ${id}`);
  };

  return (
    <div className="py-12 lg:py-16 bg-[#F3F7F5] min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
        {/* Left Info Column */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold mb-3">
              <FaSun className="w-3.5 h-3.5" /> Zero Obligation · Free Visit
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Book Your Free Rooftop Site Survey
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
              Our MNRE-certified engineer will inspect your roof, check DISCOM sanctioned load, and deliver a 3D shadow-free generation &amp; subsidy proposal.
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden border border-emerald-900/10 shadow-md">
            <img
              src={SOLAR_IMAGES.survey}
              alt="Solar engineer conducting rooftop feasibility assessment"
              className="w-full h-56 object-cover"
            />
          </div>

          <div className="bg-white rounded-2xl border border-emerald-900/10 p-6 space-y-3 text-sm text-slate-700">
            <div className="flex items-start gap-2.5">
              <FaCheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Includes 3D solar layout &amp; shade analysis report</span>
            </div>
            <div className="flex items-start gap-2.5">
              <FaCheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>PM Surya Ghar ₹78,000 eligibility verification</span>
            </div>
            <div className="flex items-start gap-2.5">
              <FaShieldAlt className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Exact turnkey quote valid for 30 days</span>
            </div>
            <div className="flex items-center gap-2.5 pt-2 border-t border-slate-100 font-bold text-[#064E3B]">
              <FaPhone className="w-4 h-4 text-amber-500" /> Helpline: +91 79 4001 2345
            </div>
          </div>

          {history.length > 0 && (
            <div className="bg-white rounded-2xl border border-emerald-900/10 p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Recent Requests (Saved Locally)
              </h3>
              <div className="space-y-2.5">
                {history.slice(0, 3).map((item) => (
                  <div key={item.id} className="text-xs flex items-center justify-between gap-2 bg-[#F3F7F5] rounded-xl px-3.5 py-2.5">
                    <div>
                      <div className="font-bold text-[#064E3B]">{item.id} · {item.systemSize}</div>
                      <div className="text-slate-500">{item.name} · {item.city}</div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                      Scheduled
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Form / Confirmation Column */}
        <div className="lg:col-span-7">
          {submitted ? (
            <div className="bg-white rounded-3xl border border-emerald-200 shadow-xl p-8 sm:p-10 text-center">
              <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-5">
                <FaCheckCircle className="w-9 h-9" />
              </div>
              <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold mb-3">
                Survey Confirmed
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 mb-2">
                Thank You, {submitted.name}!
              </h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto mb-6">
                Our solar engineering desk in <strong>{submitted.city}</strong> will call <strong>{submitted.phone}</strong> within 2 business hours to confirm your rooftop visit.
              </p>

              <div className="bg-[#F3F7F5] rounded-2xl border border-emerald-900/10 p-6 max-w-md mx-auto text-left text-sm space-y-2.5 mb-8">
                <div className="flex justify-between">
                  <span className="text-slate-500">Reference ID</span>
                  <span className="font-extrabold text-[#064E3B] tabular-nums">{submitted.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Property Type</span>
                  <span className="font-bold text-slate-900">{submitted.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Target System</span>
                  <span className="font-bold text-slate-900">{submitted.systemSize}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Booked On</span>
                  <span className="font-medium text-slate-700">{submitted.createdAt}</span>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => setSubmitted(null)}
                  className="px-6 py-3 rounded-xl bg-[#064E3B] text-white font-bold text-sm hover:bg-[#047857] transition"
                >
                  Book Another Survey
                </button>
                <Link
                  to="/demos/sunvolt-solar/projects"
                  className="px-6 py-3 rounded-xl border border-emerald-900/20 text-[#064E3B] font-bold text-sm hover:bg-emerald-50 transition inline-flex items-center gap-1.5"
                >
                  Browse Installations <FaArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-3xl border border-emerald-900/10 shadow-sm p-6 sm:p-9 space-y-5"
            >
              <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
                <FaCalendarAlt className="w-5 h-5 text-[#047857]" />
                <h2 className="text-lg font-extrabold text-slate-900">Site Assessment Details</h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Full Name *</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Rajesh Patel"
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Phone / WhatsApp *</label>
                  <input
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Email Address</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="rajesh@example.com"
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Property Type</label>
                  <select
                    name="type"
                    value={form.type}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    <option value="Residential">Residential Home / Villa</option>
                    <option value="Commercial">Commercial / Office / School</option>
                    <option value="Industrial">Industrial Factory / Warehouse</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">City</label>
                  <select
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    {SOLAR_CITIES.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Monthly Bill (₹)</label>
                  <input
                    name="monthlyBill"
                    type="number"
                    value={form.monthlyBill}
                    onChange={handleChange}
                    placeholder="6500"
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Est. Capacity</label>
                  <input
                    name="systemSize"
                    value={form.systemSize}
                    onChange={handleChange}
                    placeholder="5 kW"
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Preferred Visit Date</label>
                  <input
                    name="preferredDate"
                    type="date"
                    value={form.preferredDate}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Area / Locality</label>
                  <input
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="e.g. Bopal, Ahmedabad"
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-sm transition shadow-lg shadow-amber-500/20 inline-flex items-center justify-center gap-2"
              >
                Confirm Free Site Survey <FaArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default SunVoltSurvey;
