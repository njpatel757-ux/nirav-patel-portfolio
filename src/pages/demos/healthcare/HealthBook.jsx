import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaCheckCircle, FaVideo, FaHospital } from 'react-icons/fa';
import { DOCTORS, INSURERS, formatINR } from './healthData';

const HealthBook = () => {
  const [searchParams] = useSearchParams();
  const initialDoc = searchParams.get('doctor') || DOCTORS[0].id;
  const docObj = DOCTORS.find((d) => d.id === initialDoc) || DOCTORS[0];

  const [doctorId, setDoctorId] = useState(docObj.id);
  const [mode, setMode] = useState('in-person');
  const [slot, setSlot] = useState(searchParams.get('slot') || docObj.slots[0]);
  const [form, setForm] = useState({ name: '', phone: '', email: '', date: '', insurer: 'Self-Pay' });
  const [receipt, setReceipt] = useState(null);

  const activeDoc = DOCTORS.find((d) => d.id === doctorId) || DOCTORS[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    const id = `HCP-${Math.floor(10000 + Math.random() * 89999)}`;
    setReceipt({ id, doctor: activeDoc.name, mode, slot, fee: activeDoc.fee, ...form });
    toast.success(`Appointment ${id} confirmed with ${activeDoc.name}!`);
  };

  return (
    <div className="bg-[#F2F7FC] min-h-[75vh] py-14 px-4">
      <div className="max-w-4xl mx-auto grid md:grid-cols-12 gap-8 items-start">
        <form onSubmit={handleSubmit} className="md:col-span-7 bg-white border border-sky-100 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xs">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-teal-700 mb-1">Online Scheduling</p>
            <h1 className="text-3xl font-extrabold text-slate-900">Book an Appointment</h1>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button type="button" onClick={() => setMode('in-person')} className={`py-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 ${mode === 'in-person' ? 'bg-[#0369A1] text-white border-[#0369A1]' : 'border-slate-200 text-slate-700'}`}>
              <FaHospital /> In-Person Visit
            </button>
            <button type="button" onClick={() => setMode('video')} className={`py-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 ${mode === 'video' ? 'bg-teal-600 text-white border-teal-600' : 'border-slate-200 text-slate-700'}`}>
              <FaVideo /> Video Teleconsult
            </button>
          </div>

          <select value={doctorId} onChange={(e) => { setDoctorId(e.target.value); const d = DOCTORS.find((x) => x.id === e.target.value); if (d) setSlot(d.slots[0]); }} className="w-full px-3.5 py-2.5 border border-sky-200 rounded-lg text-sm bg-white text-slate-900">
            {DOCTORS.map((d) => <option key={d.id} value={d.id}>{d.name} — {d.specialty} ({formatINR(d.fee)})</option>)}
          </select>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">Available Slots</p>
            <div className="flex flex-wrap gap-2">
              {activeDoc.slots.map((s) => (
                <button key={s} type="button" onClick={() => setSlot(s)} className={`px-3.5 py-2 rounded-lg text-xs font-bold border ${slot === s ? 'bg-[#0369A1] text-white border-[#0369A1]' : 'border-sky-200 text-slate-700 hover:border-[#0369A1]'}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <input required type="text" placeholder="Patient Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3.5 py-2.5 border border-sky-200 rounded-lg text-sm text-slate-900" />
            <input required type="tel" placeholder="Mobile Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-3.5 py-2.5 border border-sky-200 rounded-lg text-sm text-slate-900" />
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <input required type="email" placeholder="Email Address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3.5 py-2.5 border border-sky-200 rounded-lg text-sm text-slate-900" />
            <input required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full px-3.5 py-2.5 border border-sky-200 rounded-lg text-sm text-slate-900" />
          </div>

          <select value={form.insurer} onChange={(e) => setForm({ ...form, insurer: e.target.value })} className="w-full px-3.5 py-2.5 border border-sky-200 rounded-lg text-sm bg-white text-slate-900">
            <option>Self-Pay</option>
            {INSURERS.map((i) => <option key={i}>Cashless TPA: {i}</option>)}
          </select>

          <button type="submit" className="w-full py-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold uppercase tracking-wider transition">
            Confirm Appointment ({formatINR(activeDoc.fee)})
          </button>
        </form>

        <div className="md:col-span-5 space-y-4">
          {receipt && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-xs text-emerald-900 space-y-1.5">
              <p className="text-sm font-bold text-emerald-800 flex items-center gap-1.5 mb-2"><FaCheckCircle /> Booking Confirmed</p>
              <p><strong>ID:</strong> {receipt.id}</p>
              <p><strong>Patient:</strong> {receipt.name}</p>
              <p><strong>Doctor:</strong> {receipt.doctor}</p>
              <p><strong>Schedule:</strong> {receipt.date || 'Today'} · {receipt.slot} ({receipt.mode})</p>
              <p><strong>Billing:</strong> {receipt.insurer}</p>
            </div>
          )}
          <div className="bg-white border border-sky-100 rounded-2xl p-6 text-xs text-slate-600 space-y-2">
            <h2 className="text-sm font-bold text-slate-900">Need Urgent Assistance?</h2>
            <p>Our triage nurse desk answers 24/7 for emergency symptoms, ambulance dispatch, and lab report help.</p>
            <p className="text-sm font-bold text-[#0369A1]">+91 98765 43210</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthBook;
