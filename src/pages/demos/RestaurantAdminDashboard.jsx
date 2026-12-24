import { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import {
  FaUtensils,
  FaChartBar,
  FaFire,
  FaChair,
  FaBookOpen,
  FaUserTie,
  FaSignOutAlt,
  FaPlus,
  FaEdit,
  FaTrash,
  FaTimes,
  FaBars,
  FaExternalLinkAlt,
  FaSearch,
  FaArrowRight,
  FaCheckCircle,
} from 'react-icons/fa';

const KEYS = {
  tickets: 'spicegarden_kds_v2',
  tables: 'spicegarden_tables_v2',
  reservations: 'spicegarden_res_v2',
  menu: 'spicegarden_menu_v2',
  staff: 'spicegarden_staff_v2',
};

const INITIAL_TICKETS = [
  { id: 'KOT-401', table: 'T2', channel: 'Dine-In', items: ['Butter Chicken ×1', 'Garlic Naan ×3', 'Mango Lassi ×2'], total: 1240, time: '6 min ago', stage: 'New' },
  { id: 'KOT-402', table: 'Takeaway', channel: 'Takeaway', items: ['Paneer Tikka ×2', 'Dal Makhani ×1', 'Jeera Rice ×2'], total: 1180, time: '11 min ago', stage: 'Preparing' },
  { id: 'KOT-403', table: 'T6', channel: 'Dine-In', items: ['Hyderabadi Biryani ×2', 'Raita ×2', 'Gulab Jamun ×2'], total: 1520, time: '16 min ago', stage: 'Ready' },
  { id: 'KOT-404', table: 'Delivery', channel: 'Delivery', items: ['Tandoori Platter ×1', 'Butter Naan ×4'], total: 1090, time: '4 min ago', stage: 'New' },
  { id: 'KOT-405', table: 'T1', channel: 'Dine-In', items: ['Masala Chai ×2', 'Samosa Chaat ×1'], total: 480, time: '22 min ago', stage: 'Served' },
];

const INITIAL_TABLES = [
  { id: 'T1', seats: 2, zone: 'Window', status: 'Occupied' },
  { id: 'T2', seats: 4, zone: 'Main Hall', status: 'Occupied' },
  { id: 'T3', seats: 4, zone: 'Main Hall', status: 'Available' },
  { id: 'T4', seats: 6, zone: 'Family Booth', status: 'Reserved' },
  { id: 'T5', seats: 2, zone: 'Patio', status: 'Cleaning' },
  { id: 'T6', seats: 4, zone: 'Main Hall', status: 'Occupied' },
  { id: 'T7', seats: 8, zone: 'Private Room', status: 'Reserved' },
  { id: 'T8', seats: 4, zone: 'Patio', status: 'Available' },
];

const INITIAL_RES = [
  { id: 'RES-81', guest: 'Kavita Mehta', party: 4, time: '7:30 PM', table: 'T4', phone: '+91 98201 22410', status: 'Confirmed' },
  { id: 'RES-82', guest: 'Arjun Malhotra', party: 8, time: '8:00 PM', table: 'T7', phone: '+91 98110 33890', status: 'Confirmed' },
  { id: 'RES-83', guest: 'Sneha Rao', party: 2, time: '8:30 PM', table: 'TBD', phone: '+91 99001 77420', status: 'Pending' },
];

const INITIAL_MENU = [
  { id: 'M-1', name: 'Butter Chicken Masala', category: 'Mains', price: 460, veg: false, available: true },
  { id: 'M-2', name: 'Paneer Tikka Angara', category: 'Starters', price: 340, veg: true, available: true },
  { id: 'M-3', name: 'Hyderabadi Dum Biryani', category: 'Mains', price: 420, veg: false, available: true },
  { id: 'M-4', name: 'Dal Makhani (24 hr)', category: 'Mains', price: 320, veg: true, available: true },
  { id: 'M-5', name: 'Truffle Garlic Naan', category: 'Breads', price: 110, veg: true, available: true },
  { id: 'M-6', name: 'Saffron Rasmalai', category: 'Desserts', price: 220, veg: true, available: false },
];

const INITIAL_STAFF = [
  { id: 'S-1', name: 'Chef Vikram Nair', role: 'Head Chef', shift: '4:00 PM – 11:30 PM', status: 'On Shift' },
  { id: 'S-2', name: 'Meera Joshi', role: 'Floor Manager', shift: '2:00 PM – 10:30 PM', status: 'On Shift' },
  { id: 'S-3', name: 'Rahul Deshmukh', role: 'Tandoor Chef', shift: '4:00 PM – 11:30 PM', status: 'Break' },
  { id: 'S-4', name: 'Divya Iyer', role: 'Senior Server', shift: '5:00 PM – 11:30 PM', status: 'On Shift' },
  { id: 'S-5', name: 'Karan Verma', role: 'Bar & Mocktails', shift: 'Off Today', status: 'Off' },
];

const HOURLY_COVERS = [
  { hr: '12p', val: 28 }, { hr: '1p', val: 46 }, { hr: '2p', val: 31 },
  { hr: '6p', val: 22 }, { hr: '7p', val: 49 }, { hr: '8p', val: 64 }, { hr: '9p', val: 54 },
];

const TABLE_COLORS = {
  Available: 'bg-emerald-50 border-emerald-400 text-emerald-900',
  Occupied: 'bg-orange-50 border-orange-500 text-orange-950',
  Reserved: 'bg-amber-50 border-amber-400 text-amber-900',
  Cleaning: 'bg-stone-100 border-stone-400 text-stone-700',
};

const NEXT_TABLE_STATUS = { Available: 'Occupied', Occupied: 'Cleaning', Cleaning: 'Available', Reserved: 'Occupied' };
const KDS_STAGES = ['New', 'Preparing', 'Ready', 'Served'];

const NAV_ITEMS = [
  { id: 'overview', label: 'Shift Overview', icon: FaChartBar },
  { id: 'kitchen', label: 'Kitchen KDS', icon: FaFire },
  { id: 'floor', label: 'Floor & Bookings', icon: FaChair },
  { id: 'menu', label: 'Menu Items', icon: FaBookOpen },
  { id: 'staff', label: 'Staff Roster', icon: FaUserTie },
];

const loadLS = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const formatINR = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

const RestaurantAdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [tickets, setTickets] = useState(() => loadLS(KEYS.tickets, INITIAL_TICKETS));
  const [tables, setTables] = useState(() => loadLS(KEYS.tables, INITIAL_TABLES));
  const [reservations, setReservations] = useState(() => loadLS(KEYS.reservations, INITIAL_RES));
  const [menu, setMenu] = useState(() => loadLS(KEYS.menu, INITIAL_MENU));
  const [staff, setStaff] = useState(() => loadLS(KEYS.staff, INITIAL_STAFF));

  const [menuQuery, setMenuQuery] = useState('');
  const [menuCat, setMenuCat] = useState('All');
  const [showDishModal, setShowDishModal] = useState(false);
  const [editingDish, setEditingDish] = useState(null);
  const [dishForm, setDishForm] = useState({ name: '', category: 'Mains', price: '', veg: true });
  const [resForm, setResForm] = useState({ guest: '', party: '4', time: '8:30 PM', phone: '' });

  useEffect(() => {
    const isAuth = sessionStorage.getItem('restaurantAdminAuth');
    if (!isAuth) navigate('/demos/restaurant-admin-login', { replace: true });
  }, [navigate]);

  useEffect(() => { localStorage.setItem(KEYS.tickets, JSON.stringify(tickets)); }, [tickets]);
  useEffect(() => { localStorage.setItem(KEYS.tables, JSON.stringify(tables)); }, [tables]);
  useEffect(() => { localStorage.setItem(KEYS.reservations, JSON.stringify(reservations)); }, [reservations]);
  useEffect(() => { localStorage.setItem(KEYS.menu, JSON.stringify(menu)); }, [menu]);
  useEffect(() => { localStorage.setItem(KEYS.staff, JSON.stringify(staff)); }, [staff]);

  const handleLogout = () => {
    sessionStorage.removeItem('restaurantAdminAuth');
    toast.success('Signed out of Spice Garden POS.');
    navigate('/demos/restaurant-admin-login', { replace: true });
  };

  const occupiedCount = tables.filter((t) => t.status === 'Occupied').length;
  const openTickets = tickets.filter((t) => t.stage !== 'Served').length;
  const shiftRevenue = tickets.reduce((s, t) => s + t.total, 0);
  const maxCovers = Math.max(...HOURLY_COVERS.map((c) => c.val), 1);

  const filteredMenu = useMemo(() => {
    return menu.filter((m) => {
      if (menuCat !== 'All' && m.category !== menuCat) return false;
      if (menuQuery.trim() && !m.name.toLowerCase().includes(menuQuery.toLowerCase())) return false;
      return true;
    });
  }, [menu, menuCat, menuQuery]);

  const advanceTicket = (id) => {
    setTickets((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const idx = KDS_STAGES.indexOf(t.stage);
        const nextStage = KDS_STAGES[Math.min(KDS_STAGES.length - 1, idx + 1)];
        toast.success(`${t.id} moved to ${nextStage}`);
        return { ...t, stage: nextStage };
      })
    );
  };

  const cycleTable = (id) => {
    setTables((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const next = NEXT_TABLE_STATUS[t.status] || 'Available';
        toast(`Table ${t.id} → ${next}`);
        return { ...t, status: next };
      })
    );
  };

  const handleAddReservation = (e) => {
    e.preventDefault();
    const rec = {
      id: `RES-${Date.now().toString().slice(-3)}`,
      guest: resForm.guest,
      party: Number(resForm.party) || 2,
      time: resForm.time,
      table: 'TBD',
      phone: resForm.phone || 'Walk-in',
      status: 'Confirmed',
    };
    setReservations((prev) => [rec, ...prev]);
    setResForm({ guest: '', party: '4', time: '8:30 PM', phone: '' });
    toast.success(`Reservation added for ${rec.guest}.`);
  };

  const handleSaveDish = (e) => {
    e.preventDefault();
    const price = Math.max(0, Number(dishForm.price) || 0);
    if (editingDish) {
      setMenu((prev) => prev.map((m) => (m.id === editingDish.id ? { ...m, ...dishForm, price } : m)));
      toast.success(`Updated ${dishForm.name}.`);
    } else {
      setMenu((prev) => [{ id: `M-${Date.now()}`, ...dishForm, price, available: true }, ...prev]);
      toast.success(`Added ${dishForm.name} to menu.`);
    }
    setShowDishModal(false);
  };

  const cycleStaffStatus = (id) => {
    const order = ['On Shift', 'Break', 'Off'];
    setStaff((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: order[(order.indexOf(s.status) + 1) % order.length] } : s))
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-stone-900 flex font-sans antialiased">
      <Toaster position="top-right" />
      {sidebarOpen && <div className="fixed inset-0 bg-black/45 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Espresso Wood Sidebar (Toast POS Hospitality Aesthetic) */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-[#1C1410] text-stone-300 flex flex-col justify-between transition-transform lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="h-16 px-5 border-b border-stone-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#EA580C] text-white flex items-center justify-center">
                <FaUtensils className="text-sm" />
              </div>
              <div>
                <p className="font-serif text-base font-bold text-amber-50 leading-tight">Spice Garden</p>
                <p className="text-[10px] text-amber-300/70 uppercase tracking-widest">POS &amp; Kitchen</p>
              </div>
            </div>
            <button type="button" onClick={() => setSidebarOpen(false)} className="lg:hidden text-stone-400">
              <FaTimes />
            </button>
          </div>

          <nav className="p-3 space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition ${
                    active ? 'bg-[#EA580C] text-white' : 'text-stone-300 hover:bg-stone-800/80 hover:text-amber-50'
                  }`}
                >
                  <item.icon className="text-xs shrink-0" />
                  <span>{item.label}</span>
                  {item.id === 'kitchen' && (
                    <span className="ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded bg-stone-800 text-amber-300">
                      {openTickets}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-stone-800 space-y-2">
          <Link to="/demos/restaurant" className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-xs text-stone-200 transition">
            <FaExternalLinkAlt className="text-[10px]" /> Restaurant Site
          </Link>
          <button type="button" onClick={handleLogout} className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-stone-700 hover:text-orange-300 text-xs text-stone-400 transition">
            <FaSignOutAlt /> Sign Out
          </button>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 h-16 bg-white/95 backdrop-blur border-b border-stone-200 px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 text-stone-700"><FaBars /></button>
            <h1 className="font-serif text-xl font-bold text-[#1C1410]">
              {NAV_ITEMS.find((n) => n.id === activeTab)?.label}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-xs font-semibold text-orange-800">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" /> Dinner Service Live
            </span>
            <button
              type="button"
              onClick={() => { setEditingDish(null); setDishForm({ name: '', category: 'Mains', price: '', veg: true }); setShowDishModal(true); }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold transition"
            >
              <FaPlus className="text-[10px]" /> New Dish
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto space-y-6">
          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Active Shift Revenue', value: formatINR(shiftRevenue), note: '+14% vs yesterday' },
                  { label: 'Open KOT Tickets', value: openTickets, note: 'Avg prep 12 min' },
                  { label: 'Table Occupancy', value: `${Math.round((occupiedCount / tables.length) * 100)}%`, note: `${occupiedCount}/${tables.length} seated` },
                  { label: 'Pending Bookings', value: reservations.filter((r) => r.status !== 'Cancelled').length, note: 'Tonight dinner' },
                ].map((k) => (
                  <div key={k.label} className="bg-white border border-stone-200 rounded-xl p-5">
                    <p className="text-xs font-medium text-stone-500 mb-1">{k.label}</p>
                    <p className="font-serif text-2xl font-bold text-[#1C1410]">{k.value}</p>
                    <p className="text-[11px] font-semibold text-[#C2410C] mt-1">{k.note}</p>
                  </div>
                ))}
              </div>

              <div className="grid lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl p-6">
                  <h2 className="font-serif text-lg font-bold text-[#1C1410] mb-1">Hourly Guest Covers</h2>
                  <p className="text-xs text-stone-500 mb-6">Lunch &amp; dinner peak pacing</p>
                  <div className="h-48 flex items-end gap-3">
                    {HOURLY_COVERS.map((c) => (
                      <div key={c.hr} className="flex-1 flex flex-col items-center justify-end gap-1.5 h-full">
                        <span className="text-[10px] font-semibold text-stone-500">{c.val}</span>
                        <div className="w-full rounded-t bg-[#EA580C]/90 hover:bg-[#C2410C] transition" style={{ height: `${Math.round((c.val / maxCovers) * 100)}%` }} />
                        <span className="text-[11px] font-semibold text-stone-600">{c.hr}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white border border-stone-200 rounded-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-serif text-lg font-bold text-[#1C1410]">Live Dining Floor</h2>
                    <button type="button" onClick={() => setActiveTab('floor')} className="text-xs font-bold text-[#C2410C] hover:underline">Manage →</button>
                  </div>
                  <div className="grid grid-cols-4 gap-2.5">
                    {tables.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => cycleTable(t.id)}
                        className={`p-3 rounded-lg border-2 text-center transition ${TABLE_COLORS[t.status]}`}
                      >
                        <p className="text-xs font-black">{t.id}</p>
                        <p className="text-[10px] opacity-80">{t.status}</p>
                      </button>
                    ))}
                  </div>
                  <p className="text-[11px] text-stone-400 mt-3">Click any table to cycle status (Available → Occupied → Cleaning).</p>
                </div>
              </div>
            </>
          )}

          {/* KITCHEN KDS */}
          {activeTab === 'kitchen' && (
            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4 items-start">
              {KDS_STAGES.map((stage) => {
                const list = tickets.filter((t) => t.stage === stage);
                return (
                  <div key={stage} className="bg-stone-100/90 border border-stone-200 rounded-xl p-3 space-y-3 min-h-[260px]">
                    <div className="flex items-center justify-between px-1">
                      <h2 className="text-xs font-black uppercase tracking-wider text-stone-700">{stage}</h2>
                      <span className="px-2 py-0.5 rounded-full bg-white text-[10px] font-bold text-stone-700 border border-stone-200">{list.length}</span>
                    </div>
                    {list.map((t) => (
                      <div key={t.id} className="bg-white border border-stone-200 rounded-lg p-4 shadow-xs space-y-2.5">
                        <div className="flex justify-between items-center">
                          <span className="font-mono text-xs font-bold text-[#C2410C]">{t.id} · {t.table}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-stone-100 text-stone-600 font-semibold">{t.channel}</span>
                        </div>
                        <ul className="text-xs text-stone-700 space-y-1 border-y border-stone-100 py-2">
                          {t.items.map((it) => <li key={it}>• {it}</li>)}
                        </ul>
                        <div className="flex items-center justify-between text-[11px] text-stone-500">
                          <span>{t.time}</span>
                          <strong className="text-stone-900">{formatINR(t.total)}</strong>
                        </div>
                        {stage !== 'Served' && (
                          <button
                            type="button"
                            onClick={() => advanceTicket(t.id)}
                            className="w-full py-2 rounded-lg bg-[#1C1410] hover:bg-[#EA580C] text-white text-[11px] font-bold transition inline-flex items-center justify-center gap-1.5"
                          >
                            Move to {KDS_STAGES[KDS_STAGES.indexOf(stage) + 1]} <FaArrowRight className="text-[9px]" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          )}

          {/* FLOOR & RESERVATIONS */}
          {activeTab === 'floor' && (
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl p-6">
                <h2 className="font-serif text-lg font-bold mb-1">Interactive Table Map</h2>
                <p className="text-xs text-stone-500 mb-5">Tap a table tile to update seating status live.</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {tables.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => cycleTable(t.id)}
                      className={`p-4 rounded-xl border-2 text-left transition ${TABLE_COLORS[t.status]}`}
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-base font-black">{t.id}</span>
                        <span className="text-[10px] font-semibold">{t.seats} seats</span>
                      </div>
                      <p className="text-[11px] opacity-75">{t.zone}</p>
                      <p className="text-[10px] font-bold uppercase tracking-wider mt-2">{t.status}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <form onSubmit={handleAddReservation} className="bg-white border border-stone-200 rounded-xl p-6 space-y-3">
                  <h2 className="font-serif text-lg font-bold">Add Walk-In / Booking</h2>
                  <input required type="text" placeholder="Guest Name" value={resForm.guest} onChange={(e) => setResForm({ ...resForm, guest: e.target.value })} className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs text-stone-900" />
                  <div className="grid grid-cols-2 gap-2.5">
                    <input required type="number" min={1} max={12} placeholder="Party Size" value={resForm.party} onChange={(e) => setResForm({ ...resForm, party: e.target.value })} className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs text-stone-900" />
                    <input required type="text" placeholder="Time (e.g. 8:30 PM)" value={resForm.time} onChange={(e) => setResForm({ ...resForm, time: e.target.value })} className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs text-stone-900" />
                  </div>
                  <input type="tel" placeholder="Phone (optional)" value={resForm.phone} onChange={(e) => setResForm({ ...resForm, phone: e.target.value })} className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs text-stone-900" />
                  <button type="submit" className="w-full py-2.5 rounded-lg bg-[#EA580C] text-white text-xs font-bold hover:bg-[#C2410C]">Confirm Reservation</button>
                </form>

                <div className="bg-white border border-stone-200 rounded-xl divide-y divide-stone-100">
                  {reservations.map((r) => (
                    <div key={r.id} className="p-4 flex items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-stone-900">{r.guest} <span className="text-xs font-normal text-stone-500">({r.party} guests)</span></p>
                        <p className="text-xs text-stone-500">{r.time} · Table {r.table}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setReservations((prev) => prev.map((x) => (x.id === r.id ? { ...x, status: 'Seated' } : x)));
                          toast.success(`${r.guest} marked Seated.`);
                        }}
                        className={`px-3 py-1 rounded-full text-[10px] font-bold border ${
                          r.status === 'Seated' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-[#EA580C] hover:text-white'
                        }`}
                      >
                        {r.status === 'Seated' ? '✓ Seated' : 'Seat Guest'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* MENU CRUD */}
          {activeTab === 'menu' && (
            <div className="space-y-4">
              <div className="bg-white border border-stone-200 rounded-xl p-4 flex flex-col sm:flex-row gap-3 justify-between">
                <div className="relative flex-1 max-w-sm">
                  <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-xs" />
                  <input type="text" value={menuQuery} onChange={(e) => setMenuQuery(e.target.value)} placeholder="Search dishes..." className="w-full pl-8 pr-3 py-2 border border-stone-300 rounded-lg text-xs text-stone-900" />
                </div>
                <select value={menuCat} onChange={(e) => setMenuCat(e.target.value)} className="px-3 py-2 border border-stone-300 rounded-lg text-xs bg-white text-stone-900">
                  {['All', 'Starters', 'Mains', 'Breads', 'Desserts', 'Beverages'].map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredMenu.map((dish) => (
                  <div key={dish.id} className="bg-white border border-stone-200 rounded-xl p-5 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${dish.veg ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-700 border-rose-200'}`}>
                          {dish.veg ? 'VEG' : 'NON-VEG'}
                        </span>
                        <span className="text-xs text-stone-500">{dish.category}</span>
                      </div>
                      <h3 className="font-serif text-lg font-bold text-[#1C1410]">{dish.name}</h3>
                      <p className="text-sm font-bold text-[#C2410C] mt-1">{formatINR(dish.price)}</p>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-stone-100">
                      <button
                        type="button"
                        onClick={() => setMenu((prev) => prev.map((m) => (m.id === dish.id ? { ...m, available: !m.available } : m)))}
                        className={`px-3 py-1 rounded-full text-[11px] font-bold border ${dish.available ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-stone-100 text-stone-500 border-stone-300'}`}
                      >
                        {dish.available ? 'In Stock' : '86’d (Paused)'}
                      </button>
                      <div className="flex gap-2">
                        <button type="button" onClick={() => { setEditingDish(dish); setDishForm({ name: dish.name, category: dish.category, price: String(dish.price), veg: dish.veg }); setShowDishModal(true); }} className="text-stone-500 hover:text-[#EA580C] p-1"><FaEdit /></button>
                        <button type="button" onClick={() => { setMenu((prev) => prev.filter((m) => m.id !== dish.id)); toast.success('Dish removed.'); }} className="text-stone-500 hover:text-rose-600 p-1"><FaTrash /></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STAFF ROSTER */}
          {activeTab === 'staff' && (
            <div className="bg-white border border-stone-200 rounded-xl divide-y divide-stone-100">
              {staff.map((s) => (
                <div key={s.id} className="p-5 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold text-[#1C1410]">{s.name}</p>
                    <p className="text-xs text-stone-500">{s.role} · {s.shift}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => cycleStaffStatus(s.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition ${
                      s.status === 'On Shift' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                      s.status === 'Break' ? 'bg-amber-50 text-amber-800 border-amber-200' :
                      'bg-stone-100 text-stone-500 border-stone-300'
                    }`}
                  >
                    {s.status}
                  </button>
                </div>
              ))}
            </div>
          )}
        </main>

        <footer className="bg-white border-t border-stone-200 px-4 sm:px-6 py-4 text-xs text-stone-500 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 Spice Garden Hospitality Console</span>
          <div className="flex items-center gap-5">
            <Link to="/demos/restaurant" className="hover:text-[#EA580C]">Restaurant Site</Link>
            <button type="button" onClick={() => toast('Spice Garden Privacy Policy (Demo)', { icon: '🔒' })} className="hover:text-[#EA580C]">Privacy</button>
            <button type="button" onClick={() => toast('POS Support: desk@spicegarden.in', { icon: '💬' })} className="hover:text-[#EA580C]">Support</button>
          </div>
        </footer>
      </div>

      {/* Add/Edit Dish Modal */}
      <AnimatePresence>
        {showDishModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setShowDishModal(false)}>
            <motion.form initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} onSubmit={handleSaveDish} onClick={(e) => e.stopPropagation()} className="bg-white rounded-xl p-6 max-w-md w-full space-y-4 shadow-2xl border border-stone-200">
              <div className="flex justify-between items-center">
                <h3 className="font-serif text-xl font-bold text-[#1C1410]">{editingDish ? 'Edit Dish' : 'Add Menu Dish'}</h3>
                <button type="button" onClick={() => setShowDishModal(false)} className="text-stone-400"><FaTimes /></button>
              </div>
              <input required type="text" placeholder="Dish Name" value={dishForm.name} onChange={(e) => setDishForm({ ...dishForm, name: e.target.value })} className="w-full px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm text-stone-900" />
              <div className="grid grid-cols-2 gap-3">
                <select value={dishForm.category} onChange={(e) => setDishForm({ ...dishForm, category: e.target.value })} className="w-full px-3 py-2.5 border border-stone-300 rounded-lg text-sm bg-white text-stone-900">
                  {['Starters', 'Mains', 'Breads', 'Desserts', 'Beverages'].map((c) => <option key={c}>{c}</option>)}
                </select>
                <input required type="number" min={0} placeholder="Price (₹)" value={dishForm.price} onChange={(e) => setDishForm({ ...dishForm, price: e.target.value })} className="w-full px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm text-stone-900" />
              </div>
              <label className="flex items-center gap-2 text-sm text-stone-700">
                <input type="checkbox" checked={dishForm.veg} onChange={(e) => setDishForm({ ...dishForm, veg: e.target.checked })} className="accent-emerald-600" />
                Vegetarian Dish
              </label>
              <button type="submit" className="w-full py-2.5 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-bold inline-flex items-center justify-center gap-2">
                <FaCheckCircle /> {editingDish ? 'Save Changes' : 'Add to Menu'}
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RestaurantAdminDashboard;
