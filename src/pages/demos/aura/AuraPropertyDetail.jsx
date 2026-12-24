import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaArrowLeft, FaHeart, FaRegHeart, FaCheckCircle, FaMapMarkerAlt, FaPhoneAlt, FaCalculator } from 'react-icons/fa';

const AuraPropertyDetail = ({ properties, shortlistIds, onToggleShortlist }) => {
  const { slug } = useParams();
  const property = properties.find((p) => p.slug === slug) || properties[0];
  const [activeImg, setActiveImg] = useState(0);
  const [contactForm, setContactForm] = useState({ name: '', phone: '', email: '' });

  useEffect(() => {
    setActiveImg(0);
  }, [slug]);

  const saved = shortlistIds.includes(property.id);

  const handleContact = (e) => {
    e.preventDefault();
    toast.success(`Callback requested from ${property.agent.name}. Expect a call shortly!`);
    setContactForm({ name: '', phone: '', email: '' });
  };

  return (
    <div className="bg-[#F4F6F9] pb-20">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between text-xs text-slate-600">
          <Link to="/demos/aura-estates/listings" className="inline-flex items-center gap-1.5 font-semibold hover:text-[#0052CC]">
            <FaArrowLeft className="text-[10px]" /> Back to Listings
          </Link>
          <span className="font-mono text-[11px] text-emerald-700 font-semibold">RERA: {property.rera}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Main Content */}
        <div className="lg:col-span-8 space-y-6">
          {/* Gallery */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="relative h-72 sm:h-[420px] bg-slate-100">
              <img src={(property.gallery || [property.image])[activeImg] || property.image} alt={property.title} className="w-full h-full object-cover" />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-1.5">
                <FaCheckCircle /> RERA Verified
              </span>
              <button
                type="button"
                onClick={() => onToggleShortlist(property.id)}
                className="absolute top-4 right-4 px-3.5 py-2 rounded-full bg-white text-xs font-bold shadow flex items-center gap-1.5"
              >
                {saved ? <FaHeart className="text-rose-500" /> : <FaRegHeart className="text-slate-500" />}
                {saved ? 'Shortlisted' : 'Save'}
              </button>
            </div>
            {property.gallery && property.gallery.length > 1 && (
              <div className="p-3 flex gap-2 overflow-x-auto border-t border-slate-100">
                {property.gallery.map((g, i) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setActiveImg(i)}
                    className={`w-24 h-16 rounded-lg overflow-hidden border-2 shrink-0 ${i === activeImg ? 'border-[#0052CC]' : 'border-transparent opacity-70'}`}
                  >
                    <img src={g} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Title & Key Overview */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-1">{property.title}</h1>
                <p className="text-sm text-slate-500 flex items-center gap-1.5">
                  <FaMapMarkerAlt className="text-[#0052CC]" /> {property.locality}, {property.city}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-2xl sm:text-3xl font-extrabold text-[#0052CC]">{property.priceLabel}</p>
                <p className="text-xs text-slate-500">{property.pricePerSqft}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-4 px-4 rounded-xl bg-[#F4F6F9] text-xs mb-6">
              <div><span className="block text-slate-500">Configuration</span><strong className="text-slate-900">{property.bhk > 0 ? `${property.bhk} BHK · ${property.baths} Bath` : property.type}</strong></div>
              <div><span className="block text-slate-500">Carpet Area</span><strong className="text-slate-900">{property.area} sq ft</strong></div>
              <div><span className="block text-slate-500">Furnishing</span><strong className="text-slate-900">{property.furnishing}</strong></div>
              <div><span className="block text-slate-500">Possession</span><strong className="text-slate-900">{property.status}</strong></div>
              <div><span className="block text-slate-500">Facing</span><strong className="text-slate-900">{property.facing}</strong></div>
              <div><span className="block text-slate-500">Floor</span><strong className="text-slate-900">{property.floor}</strong></div>
            </div>

            <h2 className="text-lg font-extrabold text-slate-900 mb-2">About This Property</h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-5">{property.description}</p>

            {property.intent !== 'Rent' && property.intent !== 'Commercial' && (
              <Link
                to={`/demos/aura-estates/emi?amount=${property.price}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-50 text-[#0052CC] text-xs font-bold hover:bg-blue-100 transition"
              >
                <FaCalculator /> Estimate Monthly EMI for {property.priceLabel}
              </Link>
            )}
          </div>

          {/* Amenities & Landmarks */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-extrabold text-slate-900 mb-4">Project Amenities</h2>
              <div className="grid grid-cols-2 gap-2.5 text-sm text-slate-700">
                {property.amenities.map((a) => (
                  <div key={a} className="flex items-center gap-2">
                    <FaCheckCircle className="text-emerald-600 text-xs shrink-0" /> {a}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-extrabold text-slate-900 mb-4">Nearby Landmarks</h2>
              <ul className="space-y-3 text-sm text-slate-700">
                {property.landmarks.map((l) => (
                  <li key={l} className="flex items-start gap-2">
                    <FaMapMarkerAlt className="text-[#0052CC] mt-1 text-xs shrink-0" /> {l}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Sticky Contact Card */}
        <aside id="contact-agent" className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm lg:sticky lg:top-20">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1">
            {property.ownerDirect ? 'Direct Owner Contact' : 'Verified Advisor'}
          </p>
          <h2 className="text-xl font-extrabold text-slate-900">{property.agent.name}</h2>
          <p className="text-xs text-slate-500 mb-4">{property.agent.role}</p>
          <p className="text-xs font-semibold text-slate-700 flex items-center gap-2 p-3 rounded-lg bg-[#F4F6F9] mb-5">
            <FaPhoneAlt className="text-[#0052CC]" /> {property.agent.phone}
          </p>

          <form onSubmit={handleContact} className="space-y-3">
            <input required type="text" placeholder="Your Full Name" value={contactForm.name} onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })} className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900" />
            <input required type="tel" placeholder="Mobile Number" value={contactForm.phone} onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })} className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900" />
            <input required type="email" placeholder="Email Address" value={contactForm.email} onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })} className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900" />
            <button type="submit" className="w-full py-3 rounded-lg bg-[#0052CC] hover:bg-[#0041A8] text-white text-sm font-bold transition">
              Request Callback &amp; Site Visit
            </button>
          </form>
        </aside>
      </div>
    </div>
  );
};

export default AuraPropertyDetail;
