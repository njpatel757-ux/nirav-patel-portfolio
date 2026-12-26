import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaUserMd,
  FaCalendarCheck,
  FaHeartbeat,
  FaShieldAlt,
  FaArrowRight,
  FaVideo,
  FaStar,
  FaCheckCircle,
  FaPhoneAlt,
  FaChevronDown,
  FaChevronUp,
} from 'react-icons/fa';
import { DEPARTMENTS, DOCTORS, HEALTH_PACKAGES, INSURERS, formatINR } from './healthData';

const STATS = [
  { val: '48K+', label: 'Patients Treated' },
  { val: '23', label: 'Board Specialists' },
  { val: '98%', label: 'Patient Satisfaction' },
  { val: '24×7', label: 'Emergency Ready' },
];

const STORIES = [
  { name: 'Rajesh Sharma', dept: 'Cardiology', text: 'Dr. Anita Rao caught a subtle rhythm issue during my Executive Checkup. Same-day echo and reassuring care.' },
  { name: 'Priya Menon', dept: 'Orthopedics', text: 'Dr. Vikram Seth’s sports rehab roadmap got me back running within 10 weeks with zero pain.' },
  { name: 'Meera & Aarav Patel', dept: 'Pediatrics', text: 'Warm, unhurried visits and seamless video follow-ups whenever our son has a late-night fever.' },
];

const FAQS = [
  { q: 'How do cashless TPA insurance claims work?', a: 'Bring your health card or policy ID. Our insurance desk handles pre-authorization directly with all 6 partner TPAs.' },
  { q: 'Can I switch an in-person visit to a video consult?', a: 'Yes — select Video Teleconsult when booking or call our front desk up to 2 hours before your slot.' },
  { q: 'Are home blood-sample collections available?', a: 'Complimentary morning home collection is included across all Health Checkup Packages.' },
];

const HealthHome = () => {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="bg-[#F2F7FC]">
      {/* 1. Clinical Hero */}
      <section className="bg-white border-b border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold mb-4">
              <FaShieldAlt /> NABH Accredited Multi-Specialty Centre
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-[1.08] mb-4">
              Trusted Care, <span className="text-[#0369A1]">Close to Home.</span>
            </h1>
            <p className="text-slate-600 text-base leading-relaxed mb-8 max-w-xl">
              Book same-day in-person visits or HD video consultations with board-certified cardiologists, pediatricians, and orthopedic surgeons.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/demos/medical-clinic/book" className="px-6 py-3.5 rounded-xl bg-[#0369A1] hover:bg-sky-800 text-white text-xs font-bold uppercase tracking-wider transition">
                Book Appointment
              </Link>
              <Link to="/demos/medical-clinic/doctors" className="px-6 py-3.5 rounded-xl border border-slate-300 text-slate-800 text-xs font-bold uppercase tracking-wider hover:border-[#0369A1] hover:text-[#0369A1] transition">
                Find a Doctor
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-sky-100 shadow-lg aspect-[4/3]">
              <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&q=80" alt="Modern medical clinic interior" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick Actions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-6 relative z-10 grid sm:grid-cols-3 gap-4">
        {[
          { to: '/demos/medical-clinic/doctors', icon: FaUserMd, title: 'Find Specialists', desc: '23 board-certified doctors across 4 hubs' },
          { to: '/demos/medical-clinic/book', icon: FaVideo, title: 'Video Teleconsult', desc: 'Connect online in under 15 minutes' },
          { to: '/demos/medical-clinic/packages', icon: FaHeartbeat, title: 'Health Checkups', desc: 'Preventive panels starting ₹1,999' },
        ].map((item) => (
          <Link key={item.title} to={item.to} className="bg-white border border-sky-100 rounded-xl p-5 shadow-sm hover:shadow-md hover:border-sky-300 transition flex items-start gap-4">
            <div className="w-11 h-11 rounded-lg bg-sky-50 text-[#0369A1] flex items-center justify-center text-lg shrink-0">
              <item.icon />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-slate-900">{item.title}</h2>
              <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
            </div>
          </Link>
        ))}
      </section>

      {/* 3. Clinical Outcomes Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
        {STATS.map((s) => (
          <div key={s.label} className="bg-white border border-sky-100 rounded-xl py-5 px-4">
            <p className="text-2xl sm:text-3xl font-extrabold text-[#0369A1]">{s.val}</p>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mt-1">{s.label}</p>
          </div>
        ))}
      </section>

      {/* 4. Departments */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-teal-700 mb-1">Centres of Excellence</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Medical Departments</h2>
          </div>
          <Link to="/demos/medical-clinic/doctors" className="text-xs font-bold text-[#0369A1] inline-flex items-center gap-1.5">
            View All Doctors <FaArrowRight className="text-[10px]" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DEPARTMENTS.map((dept) => (
            <Link key={dept.id} to={`/demos/medical-clinic/doctors?dept=${encodeURIComponent(dept.name)}`} className="bg-white border border-sky-100 rounded-xl p-6 hover:border-[#0369A1] transition">
              <p className="text-[11px] font-bold text-teal-700 mb-2">{dept.specialists} Specialists</p>
              <h3 className="text-lg font-extrabold text-slate-900 mb-2">{dept.name}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{dept.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Featured Specialists */}
      <section className="bg-white border-y border-sky-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-teal-700 mb-1">Senior Faculty</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Meet Our Specialists</h2>
            </div>
            <Link to="/demos/medical-clinic/doctors" className="text-xs font-bold text-[#0369A1]">Full Directory →</Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DOCTORS.map((d) => (
              <div key={d.id} className="bg-[#F2F7FC] border border-sky-100 rounded-2xl p-5 flex flex-col justify-between gap-4">
                <div className="text-center">
                  <img src={d.image} alt={d.name} className="w-20 h-20 rounded-full object-cover mx-auto border-2 border-white shadow-sm mb-3" />
                  <p className="text-[10px] font-bold uppercase text-[#0369A1]">{d.specialty}</p>
                  <h3 className="text-base font-extrabold text-slate-900">{d.name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{d.exp} · <FaStar className="inline text-amber-500 text-[10px]" /> {d.rating}</p>
                </div>
                <Link to={`/demos/medical-clinic/book?doctor=${d.id}`} className="w-full py-2 rounded-lg bg-[#0369A1] hover:bg-sky-800 text-white text-center text-xs font-bold transition">
                  Book Slot ({formatINR(d.fee)})
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Health Checkup Packages Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-teal-700 mb-1">Preventive Screening</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Popular Health Checkups</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {HEALTH_PACKAGES.map((pkg) => (
            <div key={pkg.id} className={`bg-white rounded-2xl p-6 border flex flex-col justify-between ${pkg.featured ? 'border-[#0369A1] ring-1 ring-sky-200' : 'border-sky-100'}`}>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-[#0369A1] text-[10px] font-bold">{pkg.tests}</span>
                  {pkg.featured && <span className="px-2.5 py-0.5 rounded-full bg-teal-600 text-white text-[10px] font-bold">Popular</span>}
                </div>
                <h3 className="text-xl font-extrabold text-slate-900">{pkg.name}</h3>
                <p className="text-2xl font-extrabold text-[#0369A1] my-2">{formatINR(pkg.price)}</p>
                <ul className="space-y-1.5 text-xs text-slate-600 mb-5">
                  {pkg.items.slice(0, 3).map((it) => (
                    <li key={it} className="flex items-center gap-1.5"><FaCheckCircle className="text-teal-600 shrink-0" /> {it}</li>
                  ))}
                </ul>
              </div>
              <Link to="/demos/medical-clinic/packages" className="text-xs font-bold text-[#0369A1] hover:underline">View All Tests →</Link>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Patient Stories */}
      <section className="bg-white border-y border-sky-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 text-center mb-10">Patient Stories</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {STORIES.map((s) => (
              <div key={s.name} className="bg-[#F2F7FC] border border-sky-100 rounded-xl p-6">
                <p className="text-amber-500 text-xs mb-3">★★★★★</p>
                <p className="text-sm text-slate-700 leading-relaxed mb-4">“{s.text}”</p>
                <p className="text-xs font-bold text-slate-900">{s.name}</p>
                <p className="text-[11px] text-teal-700 font-semibold">{s.dept} Patient</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Cashless Insurance */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-5">Cashless Insurance &amp; TPA Partners</p>
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {INSURERS.map((ins) => (
            <span key={ins} className="px-5 py-2.5 rounded-lg bg-white border border-sky-100 text-xs font-bold text-slate-700 shadow-2xs">
              {ins}
            </span>
          ))}
        </div>
        <div className="inline-flex flex-wrap justify-center gap-3">
          <Link to="/demos/medical-clinic/book" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-600 text-white text-xs font-bold hover:bg-teal-700 transition">
            <FaCalendarCheck /> Schedule a Cashless Visit
          </Link>
          <a href="tel:+919876543210" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition">
            <FaPhoneAlt /> 24×7 Emergency
          </a>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="bg-white border-t border-sky-100 py-14 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 text-center mb-8">Patient FAQs</h2>
          <div className="border-t border-sky-100">
            {FAQS.map((f, idx) => (
              <div key={f.q} className="border-b border-sky-100">
                <button type="button" onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)} className="w-full py-4 flex items-center justify-between text-left gap-3">
                  <span className="text-sm font-bold text-slate-900">{f.q}</span>
                  {openFaq === idx ? <FaChevronUp className="text-xs text-slate-400" /> : <FaChevronDown className="text-xs text-slate-400" />}
                </button>
                {openFaq === idx && <p className="pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HealthHome;
