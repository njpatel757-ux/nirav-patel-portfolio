import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { FaTimes } from 'react-icons/fa';
import { COACHES, CLUBS } from './ironvaultData';

const SPECIALTIES = ['All', 'Strength', 'HIIT', 'Boxing', 'Mobility', 'Cycling'];

const IronVaultCoaches = () => {
  const [filter, setFilter] = useState('All');
  const [activeCoach, setActiveCoach] = useState(null);
  const [ptForm, setPtForm] = useState({ name: '', email: '', goal: 'Strength & Hypertrophy' });

  const filtered = filter === 'All' ? COACHES : COACHES.filter((c) => c.specialty === filter);

  const handleBookPT = (e) => {
    e.preventDefault();
    toast.success(`1:1 session request sent to ${activeCoach.name}.`);
    setPtForm({ name: '', email: '', goal: 'Strength & Hypertrophy' });
    setActiveCoach(null);
  };

  return (
    <div className="bg-[#F2F2EE] text-[#0A0A0A] min-h-[75vh] pb-20">
      <div className="bg-[#0A0A0A] text-white py-12 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-[#C8FF00] mb-2">Coaching Roster</p>
          <h1 className="text-3xl sm:text-5xl font-black uppercase mb-2">Meet the Coaches</h1>
          <p className="text-neutral-400 text-sm max-w-2xl">
            Nationally certified strength, conditioning, combat, and mobility specialists committed to measurable progression.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        <div className="flex flex-wrap gap-2 mb-8">
          {SPECIALTIES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={`px-4 py-2 text-xs font-black uppercase tracking-wider border transition ${
                filter === s
                  ? 'bg-[#0A0A0A] text-[#C8FF00] border-[#0A0A0A]'
                  : 'bg-white text-neutral-700 border-neutral-300 hover:border-[#0A0A0A]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((coach) => {
            const clubObj = CLUBS.find((cl) => cl.id === coach.club);
            return (
              <article key={coach.id} className="bg-white border border-neutral-300 flex flex-col">
                <div className="h-72 overflow-hidden bg-neutral-200">
                  <img src={coach.image} alt={coach.name} className="w-full h-full object-cover object-top" />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.18em] text-neutral-500 mb-1">
                      {coach.specialty} · {clubObj?.city}
                    </p>
                    <h2 className="text-2xl font-black uppercase">{coach.name}</h2>
                    <p className="text-xs font-semibold text-neutral-600 mb-3">{coach.role} · {coach.creds}</p>
                    <p className="text-sm text-neutral-600 leading-relaxed mb-5">{coach.bio}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveCoach(coach)}
                    className="w-full py-3 bg-[#0A0A0A] text-[#C8FF00] text-xs font-black uppercase tracking-[0.14em] hover:bg-[#C8FF00] hover:text-[#0A0A0A] transition"
                  >
                    Book 1:1 Session
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Coach 1:1 Modal */}
      <AnimatePresence>
        {activeCoach && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
            onClick={() => setActiveCoach(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0A0A0A] text-white border border-neutral-700 p-6 sm:p-8 max-w-md w-full"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#C8FF00]">1:1 Coaching</p>
                  <h3 className="text-2xl font-black uppercase">{activeCoach.name}</h3>
                  <p className="text-xs text-neutral-400">Signature: {activeCoach.signature}</p>
                </div>
                <button type="button" onClick={() => setActiveCoach(null)} className="text-neutral-400 hover:text-white">
                  <FaTimes />
                </button>
              </div>
              <form onSubmit={handleBookPT} className="space-y-4">
                <input required type="text" placeholder="Full Name" value={ptForm.name} onChange={(e) => setPtForm({ ...ptForm, name: e.target.value })} className="w-full px-4 py-3 bg-[#141414] border border-neutral-700 text-white text-sm focus:outline-none focus:border-[#C8FF00]" />
                <input required type="email" placeholder="Email Address" value={ptForm.email} onChange={(e) => setPtForm({ ...ptForm, email: e.target.value })} className="w-full px-4 py-3 bg-[#141414] border border-neutral-700 text-white text-sm focus:outline-none focus:border-[#C8FF00]" />
                <select value={ptForm.goal} onChange={(e) => setPtForm({ ...ptForm, goal: e.target.value })} className="w-full px-4 py-3 bg-[#141414] border border-neutral-700 text-white text-sm focus:outline-none focus:border-[#C8FF00]">
                  <option>Strength &amp; Hypertrophy</option>
                  <option>Fat Loss &amp; Conditioning</option>
                  <option>HYROX / Race Prep</option>
                  <option>Mobility &amp; Rehab</option>
                </select>
                <button type="submit" className="w-full py-3.5 bg-[#C8FF00] text-[#0A0A0A] text-xs font-black uppercase tracking-[0.16em] hover:bg-white transition">
                  Request Assessment
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default IronVaultCoaches;
