import { Link } from 'react-router-dom';
import { FaCheckCircle } from 'react-icons/fa';
import { HEALTH_PACKAGES, formatINR } from './healthData';

const HealthPackages = () => {
  return (
    <div className="bg-[#F2F7FC] min-h-[75vh] py-14 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-teal-700 mb-2">Preventive Care</p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 mb-3">Health Checkup Packages</h1>
          <p className="text-sm text-slate-600">Same-day lab reports reviewed by senior internal medicine physicians. Home sample collection available.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {HEALTH_PACKAGES.map((pkg) => (
            <div key={pkg.id} className={`bg-white rounded-2xl p-7 border flex flex-col justify-between ${pkg.featured ? 'border-[#0369A1] ring-1 ring-sky-200 shadow-lg' : 'border-sky-100'}`}>
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-1 rounded-full bg-sky-50 text-[#0369A1] text-[10px] font-bold">{pkg.tests}</span>
                  {pkg.featured && <span className="px-2.5 py-1 rounded-full bg-teal-600 text-white text-[10px] font-bold">Most Popular</span>}
                </div>
                <h2 className="text-2xl font-extrabold text-slate-900 mb-1">{pkg.name}</h2>
                <p className="text-xs text-slate-500 mb-5">{pkg.desc}</p>
                <p className="text-3xl font-extrabold text-[#0369A1] mb-6">{formatINR(pkg.price)}</p>
                <ul className="space-y-2.5 text-xs text-slate-700 border-t border-slate-100 pt-5 mb-8">
                  {pkg.items.map((it) => (
                    <li key={it} className="flex items-center gap-2"><FaCheckCircle className="text-teal-600 shrink-0" /> {it}</li>
                  ))}
                </ul>
              </div>
              <Link to="/demos/medical-clinic/book" className="block w-full py-3 rounded-xl bg-[#0369A1] hover:bg-sky-800 text-white text-center text-xs font-bold uppercase tracking-wider transition">
                Book Package
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HealthPackages;
