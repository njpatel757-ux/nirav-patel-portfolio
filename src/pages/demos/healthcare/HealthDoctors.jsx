import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FaStar, FaVideo, FaSearch } from 'react-icons/fa';
import { DOCTORS, formatINR } from './healthData';

const SPECIALTIES = ['All', 'Cardiology', 'Orthopedics', 'Pediatrics', 'General Medicine'];

const HealthDoctors = () => {
  const [searchParams] = useSearchParams();
  const [specialty, setSpecialty] = useState(searchParams.get('dept') || 'All');
  const [teleOnly, setTeleOnly] = useState(false);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return DOCTORS.filter((d) => {
      if (specialty !== 'All' && d.specialty !== specialty) return false;
      if (teleOnly && !d.teleconsult) return false;
      if (query.trim() && !d.name.toLowerCase().includes(query.toLowerCase()) && !d.specialty.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [specialty, teleOnly, query]);

  return (
    <div className="bg-[#F2F7FC] min-h-[75vh] pb-20">
      <div className="bg-white border-b border-sky-100 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-wider text-teal-700 mb-1">Specialist Directory</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Find a Doctor</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        <div className="bg-white border border-sky-100 rounded-xl p-4 mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {SPECIALTIES.map((s) => (
              <button key={s} type="button" onClick={() => setSpecialty(s)} className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${specialty === s ? 'bg-[#0369A1] text-white' : 'bg-sky-50 text-slate-700 hover:bg-sky-100'}`}>
                {s}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-800 cursor-pointer">
              <input type="checkbox" checked={teleOnly} onChange={(e) => setTeleOnly(e.target.checked)} className="accent-teal-600" />
              Video Consult Only
            </label>
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
              <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search doctor..." className="pl-8 pr-3 py-2 border border-sky-200 rounded-lg text-xs text-slate-900" />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {filtered.map((doc) => (
            <div key={doc.id} className="bg-white border border-sky-100 rounded-2xl p-6 flex flex-col sm:flex-row gap-5 shadow-xs">
              <img src={doc.image} alt={doc.name} className="w-24 h-24 rounded-xl object-cover border border-sky-100 shrink-0" />
              <div className="flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-[11px] font-bold uppercase text-[#0369A1]">{doc.specialty}</span>
                    {doc.teleconsult && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-[10px] font-bold">
                        <FaVideo className="text-[9px]" /> Video Consult
                      </span>
                    )}
                  </div>
                  <h2 className="text-xl font-extrabold text-slate-900">{doc.name}</h2>
                  <p className="text-xs text-slate-500">{doc.qual}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-slate-600">
                    <span className="font-semibold">{doc.exp} exp</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1 font-bold text-amber-600"><FaStar className="text-[10px]" /> {doc.rating}</span>
                    <span>•</span>
                    <span className="font-bold text-slate-900">{formatINR(doc.fee)} fee</span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
                  {doc.slots.slice(0, 3).map((slot) => (
                    <Link
                      key={slot}
                      to={`/demos/medical-clinic/book?doctor=${doc.id}&slot=${encodeURIComponent(slot)}`}
                      className="px-2.5 py-1.5 rounded-lg bg-sky-50 hover:bg-[#0369A1] hover:text-white text-[#0369A1] text-[11px] font-bold transition"
                    >
                      {slot}
                    </Link>
                  ))}
                  <Link
                    to={`/demos/medical-clinic/book?doctor=${doc.id}`}
                    className="ml-auto px-4 py-1.5 rounded-lg bg-teal-600 text-white text-xs font-bold hover:bg-teal-700"
                  >
                    Book
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HealthDoctors;
