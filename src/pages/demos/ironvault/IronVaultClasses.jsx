import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CLASS_SCHEDULE, CLUBS } from './ironvaultData';

const DAYS = ['All', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const CATEGORIES = ['All', 'Strength', 'HIIT', 'Boxing', 'Cycling', 'Mobility'];

const IronVaultClasses = ({ bookedIds, onToggleBook }) => {
  const [searchParams] = useSearchParams();
  const [day, setDay] = useState('All');
  const [category, setCategory] = useState('All');
  const [club, setClub] = useState(searchParams.get('club') || 'all');

  const filtered = useMemo(() => {
    return CLASS_SCHEDULE.filter((c) => {
      if (day !== 'All' && c.day !== day) return false;
      if (category !== 'All' && c.category !== category) return false;
      if (club !== 'all' && c.club !== club) return false;
      return true;
    });
  }, [day, category, club]);

  const bookedList = CLASS_SCHEDULE.filter((c) => bookedIds.includes(c.id));

  return (
    <div className="bg-[#F2F2EE] text-[#0A0A0A] min-h-[75vh] pb-20">
      <div className="bg-[#0A0A0A] text-white py-12 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-[#C8FF00] mb-2">Studio Booking</p>
          <h1 className="text-3xl sm:text-5xl font-black uppercase mb-2">Weekly Class Timetable</h1>
          <p className="text-neutral-400 text-sm max-w-2xl">
            Filter by day, training discipline, and club location. Spots are capped for coaching quality and saved locally to your schedule.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-neutral-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {DAYS.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDay(d)}
                className={`px-3.5 py-2 text-xs font-black uppercase tracking-wider border transition ${
                  day === d
                    ? 'bg-[#0A0A0A] text-[#C8FF00] border-[#0A0A0A]'
                    : 'bg-white text-neutral-700 border-neutral-300 hover:border-[#0A0A0A]'
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={`px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider border transition ${
                    category === c
                      ? 'bg-[#C8FF00] text-[#0A0A0A] border-[#0A0A0A]'
                      : 'bg-[#F2F2EE] text-neutral-700 border-neutral-300 hover:border-[#0A0A0A]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <select
              aria-label="Filter by club"
              value={club}
              onChange={(e) => setClub(e.target.value)}
              className="px-3 py-2 text-xs font-semibold border border-neutral-300 bg-white text-[#0A0A0A]"
            >
              <option value="all">All Club Locations</option>
              {CLUBS.map((cl) => (
                <option key={cl.id} value={cl.id}>{cl.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 grid lg:grid-cols-12 gap-8 items-start">
        {/* Timetable */}
        <div className="lg:col-span-8 bg-white border border-neutral-300 divide-y divide-neutral-200">
          {filtered.length === 0 ? (
            <div className="p-10 text-center">
              <p className="font-bold text-lg mb-2">No sessions match this filter</p>
              <button
                type="button"
                onClick={() => { setDay('All'); setCategory('All'); setClub('all'); }}
                className="px-5 py-2 bg-[#0A0A0A] text-white text-xs font-bold uppercase tracking-wider"
              >
                Reset Schedule
              </button>
            </div>
          ) : (
            filtered.map((cls) => {
              const booked = bookedIds.includes(cls.id);
              const clubObj = CLUBS.find((cl) => cl.id === cls.club);
              return (
                <div key={cls.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start sm:items-center gap-5">
                    <div className="w-20 shrink-0">
                      <p className="text-[11px] font-black uppercase text-neutral-500">{cls.day}</p>
                      <p className="text-sm font-bold text-[#0A0A0A]">{cls.time}</p>
                      <p className="text-[11px] text-neutral-500">{cls.duration}</p>
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 bg-[#0A0A0A] text-[#C8FF00] text-[10px] font-bold uppercase">{cls.category}</span>
                        <span className="text-[11px] text-neutral-500 font-semibold">{cls.intensity} Intensity</span>
                      </div>
                      <h2 className="text-lg font-black uppercase">{cls.name}</h2>
                      <p className="text-xs text-neutral-600">{cls.coach} · {clubObj?.city}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleBook(cls.id, cls.name)}
                    className={`px-5 py-2.5 text-xs font-black uppercase tracking-[0.14em] transition shrink-0 ${
                      booked
                        ? 'bg-[#0A0A0A] text-[#C8FF00]'
                        : 'bg-[#C8FF00] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white'
                    }`}
                  >
                    {booked ? '✓ Cancel Spot' : `Book (${cls.spotsLeft} left)`}
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* My Booked Sessions */}
        <aside className="lg:col-span-4 bg-[#0A0A0A] text-white p-6 lg:sticky lg:top-24">
          <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#C8FF00] mb-1">My Schedule</p>
          <h2 className="text-2xl font-black uppercase mb-4">Booked Classes ({bookedList.length})</h2>
          {bookedList.length === 0 ? (
            <p className="text-sm text-neutral-400">
              Reserve any session from the timetable to build your weekly training plan.
            </p>
          ) : (
            <div className="space-y-3">
              {bookedList.map((b) => (
                <div key={b.id} className="p-3.5 bg-[#141414] border border-neutral-800 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold uppercase text-white">{b.name}</p>
                    <p className="text-[11px] text-neutral-400">{b.day} · {b.time} · {b.coach}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleBook(b.id, b.name)}
                    className="text-[10px] uppercase font-bold text-[#C8FF00] hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};

export default IronVaultClasses;
