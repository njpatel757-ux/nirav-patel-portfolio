import { Link } from 'react-router-dom';
import { FaUserMd, FaCalendarCheck, FaHeartbeat, FaShieldAlt, FaArrowRight, FaVideo } from 'react-icons/fa';
import { DEPARTMENTS, INSURERS } from './healthData';

const HealthHome = () => {
  return (
    <div className="bg-[#F2F7FC]">
      {/* Reassuring Clinical Hero */}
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

      {/* Quick Action Cards */}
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

      {/* Departments */}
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

      {/* Cashless Insurance Bar */}
      <section className="bg-white border-y border-sky-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-6">Cashless Insurance &amp; TPA Partners</p>
          <div className="flex flex-wrap justify-center gap-4">
            {INSURERS.map((ins) => (
              <span key={ins} className="px-5 py-2.5 rounded-lg bg-[#F2F7FC] border border-sky-100 text-xs font-bold text-slate-700">
                {ins}
              </span>
            ))}
          </div>
          <div className="mt-8">
            <Link to="/demos/medical-clinic/book" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-600 text-white text-xs font-bold hover:bg-teal-700 transition">
              <FaCalendarCheck /> Schedule a Cashless Visit
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HealthHome;
