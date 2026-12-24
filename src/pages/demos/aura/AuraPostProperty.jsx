import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaCheckCircle } from 'react-icons/fa';

const AuraPostProperty = ({ onAddProperty }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    intent: 'Buy',
    type: 'Apartment',
    city: 'Mumbai',
    locality: '',
    title: '',
    bhk: '3',
    area: '1450',
    furnishing: 'Semi-Furnished',
    price: '18500000',
    ownerName: '',
    phone: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const numericPrice = Number(form.price) || 15000000;
    const priceLabel =
      form.intent === 'Rent'
        ? `₹${numericPrice.toLocaleString('en-IN')} / mo`
        : numericPrice >= 10000000
          ? `₹${(numericPrice / 10000000).toFixed(2)} Cr`
          : `₹${(numericPrice / 100000).toFixed(2)} L`;

    const newProp = {
      id: `user-${Date.now()}`,
      slug: `owner-listing-${Date.now()}`,
      title: form.title || `${form.bhk} BHK ${form.type} in ${form.locality || form.city}`,
      intent: form.intent,
      type: form.type,
      city: form.city,
      locality: form.locality || 'Central Area',
      price: numericPrice,
      priceLabel,
      pricePerSqft: form.intent === 'Rent' ? 'Zero Brokerage' : `₹${Math.round(numericPrice / Math.max(1, Number(form.area))).toLocaleString('en-IN')} / sq ft`,
      bhk: Number(form.bhk) || 2,
      baths: Number(form.bhk) || 2,
      area: Number(form.area) || 1200,
      furnishing: form.furnishing,
      status: 'Ready to Move',
      facing: 'East',
      floor: 'Middle Floor',
      rera: 'OWNER-VERIFIED',
      ownerDirect: true,
      featured: false,
      agent: { name: form.ownerName || 'Property Owner', role: 'Direct Owner Listing', phone: form.phone || '+91 98000 00000' },
      amenities: ['Covered Parking', '24×7 Security', 'Power Backup', 'Lift'],
      landmarks: [`${form.locality || form.city} Main Hub — 0.8 km`],
      description: `Direct owner ${form.type.toLowerCase()} listing in ${form.locality || form.city} posted via Aura Estates zero-brokerage portal.`,
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1100&q=80',
      gallery: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80'],
    };

    onAddProperty(newProp);
    toast.success('Your property is now LIVE on Aura Estates!');
    navigate(`/demos/aura-estates/listings?city=${encodeURIComponent(form.city)}`);
  };

  return (
    <div className="bg-[#F4F6F9] min-h-[75vh] pb-20">
      <div className="bg-white border-b border-slate-200 py-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold mb-3">
            <FaCheckCircle className="inline mr-1" /> 100% Free for Property Owners
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2">Post Your Property Online</h1>
          <p className="text-sm text-slate-500">Your listing appears live inside the search results page immediately after submission.</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-10">
        {/* Stepper */}
        <div className="flex justify-between mb-6 text-xs font-bold">
          {['1. Intent & Type', '2. Location & Specs', '3. Pricing & Contact'].map((lbl, idx) => (
            <button
              key={lbl}
              type="button"
              onClick={() => setStep(idx + 1)}
              className={`flex-1 pb-3 border-b-2 transition ${step >= idx + 1 ? 'border-[#0052CC] text-[#0052CC]' : 'border-slate-300 text-slate-400'}`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">You are looking to...</label>
                <div className="grid grid-cols-3 gap-3">
                  {['Buy', 'Rent', 'Commercial'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setForm({ ...form, intent: opt })}
                      className={`py-3 rounded-xl border text-sm font-bold transition ${
                        form.intent === opt ? 'border-[#0052CC] bg-blue-50 text-[#0052CC]' : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      {opt === 'Buy' ? 'Sell' : opt}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">Property Type</label>
                <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm text-slate-900">
                  <option>Apartment</option>
                  <option>Villa</option>
                  <option>Penthouse</option>
                  <option>Office Space</option>
                </select>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">City</label>
                  <select value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm text-slate-900">
                    <option>Mumbai</option>
                    <option>Bengaluru</option>
                    <option>Ahmedabad</option>
                    <option>Delhi NCR</option>
                    <option>Pune</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Locality / Area</label>
                  <input required type="text" placeholder="e.g. Bandra West" value={form.locality} onChange={(e) => setForm({ ...form, locality: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-slate-900" />
                </div>
              </div>
              <input type="text" placeholder="Listing Title (optional)" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-slate-900" />
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">BHK</label>
                  <select value={form.bhk} onChange={(e) => setForm({ ...form, bhk: e.target.value })} className="w-full px-3 py-3 rounded-xl border border-slate-300 bg-white text-sm text-slate-900">
                    <option value="1">1 BHK</option>
                    <option value="2">2 BHK</option>
                    <option value="3">3 BHK</option>
                    <option value="4">4 BHK</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Carpet Area (sq ft)</label>
                  <input required type="number" value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} className="w-full px-3 py-3 rounded-xl border border-slate-300 text-sm text-slate-900" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Furnishing</label>
                  <select value={form.furnishing} onChange={(e) => setForm({ ...form, furnishing: e.target.value })} className="w-full px-3 py-3 rounded-xl border border-slate-300 bg-white text-sm text-slate-900">
                    <option>Unfurnished</option>
                    <option>Semi-Furnished</option>
                    <option>Fully Furnished</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Expected Price (₹ {form.intent === 'Rent' ? 'per month' : 'total'})
                </label>
                <input required type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-slate-900" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <input required type="text" placeholder="Your Full Name" value={form.ownerName} onChange={(e) => setForm({ ...form, ownerName: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-slate-900" />
                <input required type="tel" placeholder="Mobile Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-slate-900" />
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-slate-100 flex justify-between gap-3">
            <button type="button" disabled={step === 1} onClick={() => setStep((s) => s - 1)} className="px-5 py-2.5 rounded-lg border border-slate-300 text-xs font-bold text-slate-700 disabled:opacity-40">
              Back
            </button>
            {step < 3 ? (
              <button type="button" onClick={() => setStep((s) => s + 1)} className="px-6 py-2.5 rounded-lg bg-[#0052CC] text-white text-xs font-bold hover:bg-[#0041A8]">
                Continue →
              </button>
            ) : (
              <button type="submit" className="px-7 py-2.5 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700">
                Publish Property FREE
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default AuraPostProperty;
