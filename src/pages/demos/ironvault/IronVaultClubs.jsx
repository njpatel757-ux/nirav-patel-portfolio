import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaClock, FaPhoneAlt, FaArrowRight } from 'react-icons/fa';
import { CLUBS } from './ironvaultData';

const IronVaultClubs = () => {
  return (
    <div className="bg-[#0A0A0A] text-white min-h-[75vh] pb-20">
      <div className="border-b border-neutral-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-[#C8FF00] mb-2">Club Directory</p>
          <h1 className="text-3xl sm:text-5xl font-black uppercase mb-2">Flagship Locations</h1>
          <p className="text-neutral-400 text-sm max-w-2xl">
            Architecturally designed training clubs equipped with competition-grade strength gear and dedicated thermal recovery suites.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 grid md:grid-cols-2 gap-8">
        {CLUBS.map((club) => (
          <article key={club.id} className="bg-[#141414] border border-neutral-800 overflow-hidden flex flex-col">
            <div className="h-60 overflow-hidden">
              <img src={club.image} alt={club.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#C8FF00]">{club.city}</span>
                  <span className="text-xs text-neutral-400 font-mono">{club.area}</span>
                </div>
                <h2 className="text-2xl font-black uppercase mb-3">{club.name}</h2>
                <p className="text-sm text-neutral-300 flex items-start gap-2 mb-2">
                  <FaMapMarkerAlt className="mt-1 text-[#C8FF00] shrink-0 text-xs" /> {club.address}
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-neutral-400 mb-5">
                  <span className="inline-flex items-center gap-1.5"><FaClock /> {club.hours}</span>
                  <span className="inline-flex items-center gap-1.5"><FaPhoneAlt /> {club.phone}</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {club.amenities.map((a) => (
                    <span key={a} className="px-2.5 py-1 bg-[#0A0A0A] border border-neutral-700 text-[11px] text-neutral-200">
                      {a}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <Link
                  to={`/demos/ironvault-gym/classes?club=${club.id}`}
                  className="flex-1 py-3 bg-[#C8FF00] text-[#0A0A0A] text-xs font-black uppercase tracking-[0.14em] text-center hover:bg-white transition inline-flex items-center justify-center gap-2"
                >
                  View Club Classes <FaArrowRight className="text-[10px]" />
                </Link>
                <Link
                  to="/demos/ironvault-gym/membership"
                  className="px-5 py-3 border border-neutral-600 text-white text-xs font-bold uppercase tracking-[0.14em] hover:border-white transition"
                >
                  Book Tour
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default IronVaultClubs;
