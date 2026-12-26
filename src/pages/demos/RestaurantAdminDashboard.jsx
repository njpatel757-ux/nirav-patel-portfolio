import { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import toast from 'react-hot-toast';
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
  FaBell,
  FaDownload,
  FaStar,
  FaClock,
} from 'react-icons/fa';

const KEYS = {
  tickets: 'spicegarden_kds_v3',
  tables: 'spicegarden_tables_v3',
  reservations: 'spicegarden_res_v3',
  menu: 'spicegarden_menu_v3',
  staff: 'spicegarden_staff_v3',
};

const INITIAL_TICKETS = [
  { id: 'KOT-401', table: 'T2', channel: 'Dine-In', items: ['Butter Chicken ×1', 'Garlic Naan ×3', 'Mango Lassi ×2'], note: 'Medium spice', total: 1240, time: '6 min ago', urgent: false, stage: 'New' },
  { id: 'KOT-402', table: 'Takeaway', channel: 'Takeaway', items: ['Paneer Tikka ×2', 'Dal Makhani ×1', 'Jeera Rice ×2'], note: 'Extra mint chutney', total: 1180, time: '14 min ago', urgent: true, stage: 'Preparing' },
  { id: 'KOT-403', table: 'T6', channel: 'Dine-In', items: ['Hyderabadi Biryani ×2', 'Raita ×2', 'Gulab Jamun ×2'], note: 'Serve dessert later', total: 1520, time: '16 min ago', urgent: false, stage: 'Ready' },
  { id: 'KOT-404', table: 'Delivery', channel: 'Delivery', items: ['Tandoori Platter ×1', 'Butter Naan ×4'], note: 'Swiggy #99214', total: 1090, time: '4 min ago', urgent: false, stage: 'New' },
  { id: 'KOT-405', table: 'T1', channel: 'Dine-In', items: ['Masala Chai ×2', 'Samosa Chaat ×1'], note: '', total: 480, time: '22 min ago', urgent: false, stage: 'Served' },
];

const INITIAL_TABLES = [
  { id: 'T1', seats: 2, zone: 'Window', status: 'Occupied', server: 'Divya' },
  { id: 'T2', seats: 4, zone: 'Main Hall', status: 'Occupied', server: 'Divya' },
  { id: 'T3', seats: 4, zone: 'Main Hall', status: 'Available', server: '—' },
  { id: 'T4', seats: 6, zone: 'Family Booth', status: 'Reserved', server: 'Meera' },
  { id: 'T5', seats: 2, zone: 'Patio', status: 'Cleaning', server: '—' },
  { id: 'T6', seats: 4, zone: 'Main Hall', status: 'Occupied', server: 'Meera' },
  { id: 'T7', seats: 8, zone: 'Private Room', status: 'Reserved', server: 'Divya' },
  { id: 'T8', seats: 4, zone: 'Patio', status: 'Available', server: '—' },
];

const INITIAL_RES = [
  { id: 'RES-81', guest: 'Kavita Mehta', party: 4, time: '7:30 PM', table: 'T4', phone: '+91 98201 22410', status: 'Confirmed', tag: 'Anniversary' },
  { id: 'RES-82', guest: 'Arjun Malhotra', party: 8, time: '8:00 PM', table: 'T7', phone: '+91 98110 33890', status: 'Confirmed', tag: 'Corporate' },
  { id: 'RES-83', guest: 'Sneha Rao', party: 2, time: '8:30 PM', table: 'TBD', phone: '+91 99001 77420', status: 'Pending', tag: 'Regular' },
];

const INITIAL_MENU = [
  { id: 'M-1', name: 'Butter Chicken Masala', category: 'Mains', price: 460, cost: 165, prep: '18 min', ordersToday: 42, rating: 4.9, veg: false, bestseller: true, available: true, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200&q=80' },
  { id: 'M-2', name: 'Paneer Tikka Angara', category: 'Starters', price: 340, cost: 110, prep: '14 min', ordersToday: 31, rating: 4.8, veg: true, bestseller: true, available: true, image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=200&q=80' },
  { id: 'M-3', name: 'Hyderabadi Dum Biryani', category: 'Mains', price: 420, cost: 140, prep: '20 min', ordersToday: 38, rating: 4.9, veg: false, bestseller: true, available: true, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&q=80' },
  { id: 'M-4', name: 'Dal Makhani (24 hr)', category: 'Mains', price: 320, cost: 85, prep: '10 min', ordersToday: 27, rating: 4.7, veg: true, bestseller: false, available: true, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200&q=80' },
  { id: 'M-5', name: 'Truffle Garlic Naan', category: 'Breads', price: 110, cost: 28, prep: '6 min', ordersToday: 68, rating: 4.8, veg: true, bestseller: false, available: true, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200&q=80' },
  { id: 'M-6', name: 'Saffron Rasmalai', category: 'Desserts', price: 220, cost: 72, prep: '5 min', ordersToday: 14, rating: 4.6, veg: true, bestseller: false, available: false, image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=200&q=80' },
];

const INITIAL_STAFF = [
  { id: 'S-1', name: 'Chef Vikram Nair', role: 'Head Chef', dept: 'Kitchen', shift: '4:00 PM – 11:30 PM', status: 'On Shift' },
  { id: 'S-2', name: 'Meera Joshi', role: 'Floor Manager', dept: 'Front of House', shift: '2:00 PM – 10:30 PM', status: 'On Shift' },
  { id: 'S-3', name: 'Rahul Deshmukh', role: 'Tandoor Chef', dept: 'Kitchen', shift: '4:00 PM – 11:30 PM', status: 'Break' },
  { id: 'S-4', name: 'Divya Iyer', role: 'Senior Server', dept: 'Front of House', shift: '5:00 PM – 11:30 PM', status: 'On Shift' },
  { id: 'S-5', name: 'Karan Verma', role: 'Bar & Mocktails', dept: 'Beverage', shift: 'Off Today', status: 'Off' },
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

const CHANNEL_BADGE = {
  'Dine-In': 'bg-orange-50 text-orange-800 border-orange-200',
  Takeaway: 'bg-sky-50 text-sky-800 border-sky-200',
  Delivery: 'bg-violet-50 text-violet-800 border-violet-200',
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

const initials = (name) => name.replace(/^Chef\s+/, '').split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
const formatINR = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

const exportCSV = (filename, headers, rows) => {
  const csv = [headers.join(','), ...rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
  toast.success(`Exported ${filename}`);
};

const RestaurantAdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);

  const [tickets, setTickets] = useState(() => loadLS(KEYS.tickets, INITIAL_TICKETS));
  const [tables, setTables] = useState(() => loadLS(KEYS.tables, INITIAL_TABLES));
  const [reservations, setReservations] = useState(() => loadLS(KEYS.reservations, INITIAL_RES));
  const [menu, setMenu] = useState(() => loadLS(KEYS.menu, INITIAL_MENU));
  const [staff, setStaff] = useState(() => loadLS(KEYS.staff, INITIAL_STAFF));

  const [menuQuery, setMenuQuery] = useState('');
  const [menuCat, setMenuCat] = useState('All');
  const [vegOnly, setVegOnly] = useState(false);
  const [showDishModal, setShowDishModal] = useState(false);
  const [editingDish, setEditingDish] = useState(null);
  const [dishForm, setDishForm] = useState({ name: '', category: 'Mains', price: '', prep: '15 min', veg: true });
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
  const outOfStockMenu = menu.filter((m) => !m.available);
  const shiftRevenue = tickets.reduce((s, t) => s + t.total, 0);
  const maxCovers = Math.max(...HOURLY_COVERS.map((c) => c.val), 1);

  const filteredMenu = useMemo(() => {
    return menu.filter((m) => {
      if (menuCat !== 'All' && m.category !== menuCat) return false;
      if (vegOnly && !m.veg) return false;
      if (menuQuery.trim() && !m.name.toLowerCase().includes(menuQuery.toLowerCase())) return false;
      return true;
    });
  }, [menu, menuCat, vegOnly, menuQuery]);

  const advanceTicket = (id) => {
    setTickets((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const idx = KDS_STAGES.indexOf(t.stage);
        const nextStage = KDS_STAGES[Math.min(KDS_STAGES.length - 1, idx + 1)];
        toast.success(`${t.id} moved to ${nextStage}`);
        return { ...t, stage: nextStage, urgent: false };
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
      tag: 'Walk-In',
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
      setMenu((prev) => [
        {
          id: `M-${Date.now()}`,
          ...dishForm,
          price,
          cost: Math.round(price * 0.35),
          ordersToday: 0,
          rating: 4.8,
          bestseller: false,
          available: true,
          image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200&q=80',
        },
        ...prev,
      ]);
      toast.success(`Added ${dishForm.name} to menu.`);
    }
    setShowDishModal(false);
  };

  const cycleStaffStatus = (id) => {
    const order = ['On Shift', 'Break', 'Off'];
    setStaff((prev) => prev.map((s) => (s.id === id ? { ...s, status: order[(order.indexOf(s.status) + 1) % order.length] } : s)));
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-stone-900 flex font-sans antialiased">
      {sidebarOpen && <div className="fixed inset-0 bg-black/45 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Espresso Wood Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-[#1C1410] text-stone-300 flex flex-col justify-between transition-transform lg:translate-x-0 border-r border-stone-800 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="h-16 px-5 border-b border-stone-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#EA580C] to-[#B45309] text-white flex items-center justify-center shadow-md">
                <FaUtensils className="text-sm" />
              </div>
              <div>
                <p className="font-serif text-base font-bold text-amber-50 leading-tight flex items-center gap-1.5">
                  Spice Garden
                  <span className="px-1.5 py-0.5 rounded text-[8px] font-sans font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    POS
                  </span>
                </p>
                <p className="text-[10px] text-amber-300/70 uppercase tracking-widest">Kitchen &amp; Floor</p>
              </div>
            </div>
            <button type="button" onClick={() => setSidebarOpen(false)} className="lg:hidden text-stone-400"><FaTimes /></button>
          </div>

          <div className="px-3 pt-4 pb-2">
            <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-500 mb-2">Service</p>
            <nav className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition ${
                      active ? 'bg-[#EA580C] text-white shadow-sm' : 'text-stone-300 hover:bg-stone-800/80 hover:text-amber-50'
                    }`}
                  >
                    <item.icon className="text-xs shrink-0" />
                    <span>{item.label}</span>
                    {item.id === 'kitchen' && openTickets > 0 && (
                      <span className={`ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded-full ${active ? 'bg-white/20 text-white' : 'bg-orange-500/20 text-orange-300'}`}>
                        {openTickets}
                      </span>
                    )}
                    {item.id === 'menu' && outOfStockMenu.length > 0 && (
                      <span className="ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30">
                        {outOfStockMenu.length} 86’d
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        <div className="p-4 border-t border-stone-800 space-y-2.5">
          <div className="flex items-center gap-2.5 p-2.5 rounded-lg bg-stone-900/90 border border-stone-800">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-500 to-orange-700 text-white text-xs font-bold flex items-center justify-center shrink-0">
              VN
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-amber-50 truncate">Vikram Nair</p>
              <p className="text-[10px] text-stone-400 truncate">Head Chef · Shift Lead</p>
            </div>
          </div>
          <Link to="/demos/restaurant" className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-xs text-stone-200 transition">
            <FaExternalLinkAlt className="text-[10px]" /> Restaurant Site
          </Link>
          <button type="button" onClick={handleLogout} className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-stone-700 hover:text-orange-300 text-xs text-stone-400 transition">
            <FaSignOutAlt /> Sign Out
          </button>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 h-16 bg-white/95 backdrop-blur border-b border-stone-200 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button type="button" onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 text-stone-700"><FaBars /></button>
            <div>
              <h1 className="font-serif text-lg sm:text-xl font-bold text-[#1C1410] leading-tight">
                {NAV_ITEMS.find((n) => n.id === activeTab)?.label}
              </h1>
              <p className="hidden sm:block text-[11px] text-stone-500">Evening Service · {openTickets} active tickets</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[11px] font-semibold text-orange-800">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" /> Dinner Live
            </span>

            <div className="relative">
              <button
                type="button"
                aria-label="Alerts"
                onClick={() => setShowNotifs((v) => !v)}
                className="relative w-9 h-9 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 flex items-center justify-center text-stone-600"
              >
                <FaBell className="text-sm" />
                {(outOfStockMenu.length + tickets.filter((t) => t.urgent).length) > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#EA580C] text-white text-[9px] font-bold flex items-center justify-center">
                    {outOfStockMenu.length + tickets.filter((t) => t.urgent).length}
                  </span>
                )}
              </button>
              {showNotifs && (
                <div className="absolute right-0 mt-2 w-72 bg-white border border-stone-200 rounded-xl shadow-xl p-3 z-50 space-y-2">
                  <p className="text-xs font-bold text-stone-900 px-1">Kitchen Alerts</p>
                  {tickets.filter((t) => t.urgent).map((t) => (
                    <div key={t.id} className="p-2.5 rounded-lg bg-orange-50 border border-orange-200 text-xs">
                      <p className="font-bold text-orange-900">{t.id} running late ({t.time})</p>
                      <p className="text-[11px] text-orange-700">{t.channel} · {t.items[0]}</p>
                    </div>
                  ))}
                  {outOfStockMenu.map((m) => (
                    <div key={m.id} className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs">
                      <p className="font-bold text-rose-900">86’d: {m.name}</p>
                      <p className="text-[11px] text-rose-700">Paused on diner menu</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() =>
                exportCSV(
                  'spicegarden-menu.csv',
                  ['Dish', 'Category', 'Price', 'Cost', 'Orders Today', 'Type', 'Status'],
                  menu.map((m) => [m.name, m.category, m.price, m.cost || 0, m.ordersToday || 0, m.veg ? 'Veg' : 'Non-Veg', m.available ? 'In Stock' : '86d'])
                )
              }
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 text-xs font-semibold text-stone-700"
            >
              <FaDownload className="text-[10px]" /> Export
            </button>

            <button
              type="button"
              onClick={() => { setEditingDish(null); setDishForm({ name: '', category: 'Mains', price: '', prep: '15 min', veg: true }); setShowDishModal(true); }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold shadow-sm transition"
            >
              <FaPlus className="text-[10px]" /> New Dish
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-[1440px] w-full mx-auto space-y-5">
          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Active Shift Revenue', value: formatINR(shiftRevenue), badge: '+14%', accent: 'border-l-[#EA580C]' },
                  { label: 'Open KOT Tickets', value: openTickets, badge: 'Avg 12m prep', accent: 'border-l-amber-500' },
                  { label: 'Table Occupancy', value: `${Math.round((occupiedCount / tables.length) * 100)}%`, badge: `${occupiedCount}/${tables.length} seated`, accent: 'border-l-emerald-500' },
                  { label: 'Menu 86’d Items', value: outOfStockMenu.length, badge: `${menu.length} total dishes`, accent: 'border-l-rose-500' },
                ].map((k) => (
                  <div key={k.label} className={`bg-white border border-stone-200 border-l-4 ${k.accent} rounded-xl p-5 shadow-xs`}>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">{k.label}</p>
                    </div>
                    <p className="font-serif text-2xl font-bold text-[#1C1410] tabular-nums">{k.value}</p>
                    <p className="text-[11px] font-semibold text-[#C2410C] mt-1">{k.badge}</p>
                  </div>
                ))}
              </div>

              <div className="grid lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl p-6 shadow-xs">
                  <h2 className="font-serif text-lg font-bold text-[#1C1410] mb-1">Hourly Guest Covers</h2>
                  <p className="text-xs text-stone-500 mb-6">Lunch &amp; dinner peak pacing</p>
                  <div className="h-48 flex items-end gap-3">
                    {HOURLY_COVERS.map((c) => (
                      <div key={c.hr} className="flex-1 flex flex-col items-center justify-end gap-1.5 h-full">
                        <span className="text-[10px] font-semibold text-stone-500">{c.val}</span>
                        <div className="w-full rounded-t bg-gradient-to-t from-[#C2410C] to-[#F59E0B] transition" style={{ height: `${Math.round((c.val / maxCovers) * 100)}%` }} />
                        <span className="text-[11px] font-semibold text-stone-600">{c.hr}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white border border-stone-200 rounded-xl p-6 shadow-xs">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-serif text-lg font-bold text-[#1C1410]">Live Dining Floor</h2>
                    <button type="button" onClick={() => setActiveTab('floor')} className="text-xs font-bold text-[#C2410C] hover:underline">Manage →</button>
                  </div>
                  <div className="grid grid-cols-4 gap-2.5">
                    {tables.map((t) => (
                      <button key={t.id} type="button" onClick={() => cycleTable(t.id)} className={`p-3 rounded-lg border-2 text-center transition ${TABLE_COLORS[t.status]}`}>
                        <p className="text-xs font-black">{t.id}</p>
                        <p className="text-[9px] font-bold uppercase opacity-80">{t.status}</p>
                      </button>
                    ))}
                  </div>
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
                  <div key={stage} className="bg-stone-100/90 border border-stone-200 rounded-xl p-3 space-y-3 min-h-[280px]">
                    <div className="flex items-center justify-between px-1">
                      <h2 className="text-xs font-black uppercase tracking-wider text-stone-700">{stage}</h2>
                      <span className="px-2 py-0.5 rounded-full bg-white text-[10px] font-bold text-stone-700 border border-stone-200">{list.length}</span>
                    </div>
                    {list.map((t) => (
                      <div key={t.id} className={`bg-white border rounded-xl p-4 shadow-xs space-y-2.5 ${t.urgent ? 'border-orange-500 ring-1 ring-orange-200' : 'border-stone-200'}`}>
                        <div className="flex justify-between items-center gap-2">
                          <span className="font-mono text-xs font-bold text-[#C2410C]">{t.id} · {t.table}</span>
                          <span className={`text-[10px] px-2 py-0.5 rounded-full border font-bold ${CHANNEL_BADGE[t.channel]}`}>{t.channel}</span>
                        </div>
                        <ul className="text-xs text-stone-700 space-y-1 border-y border-stone-100 py-2">
                          {t.items.map((it) => <li key={it} className="font-medium">• {it}</li>)}
                        </ul>
                        {t.note && <p className="text-[11px] bg-amber-50 border border-amber-200/80 text-amber-900 rounded px-2 py-1">Note: {t.note}</p>}
                        <div className="flex items-center justify-between text-[11px] text-stone-500">
                          <span className={`inline-flex items-center gap-1 ${t.urgent ? 'text-rose-600 font-bold' : ''}`}>
                            <FaClock className="text-[10px]" /> {t.time}
                          </span>
                          <strong className="text-stone-900 tabular-nums">{formatINR(t.total)}</strong>
                        </div>
                        {stage !== 'Served' && (
                          <button type="button" onClick={() => advanceTicket(t.id)} className="w-full py-2 rounded-lg bg-[#1C1410] hover:bg-[#EA580C] text-white text-[11px] font-bold transition inline-flex items-center justify-center gap-1.5">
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

          {/* FLOOR & BOOKINGS */}
          {activeTab === 'floor' && (
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl p-6 shadow-xs">
                <h2 className="font-serif text-lg font-bold mb-1">Interactive Table Map</h2>
                <p className="text-xs text-stone-500 mb-5">Click any table to cycle seating status live.</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {tables.map((t) => (
                    <button key={t.id} type="button" onClick={() => cycleTable(t.id)} className={`p-4 rounded-xl border-2 text-left transition ${TABLE_COLORS[t.status]}`}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-base font-black">{t.id}</span>
                        <span className="text-[10px] font-semibold">{t.seats}p</span>
                      </div>
                      <p className="text-[11px] opacity-80">{t.zone}</p>
                      <p className="text-[10px] opacity-70 mt-0.5">Server: {t.server}</p>
                      <p className="text-[10px] font-bold uppercase tracking-wider mt-2">{t.status}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <form onSubmit={handleAddReservation} className="bg-white border border-stone-200 rounded-xl p-6 space-y-3 shadow-xs">
                  <h2 className="font-serif text-lg font-bold">Add Walk-In / Booking</h2>
                  <input required type="text" placeholder="Guest Name" value={resForm.guest} onChange={(e) => setResForm({ ...resForm, guest: e.target.value })} className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs text-stone-900" />
                  <div className="grid grid-cols-2 gap-2.5">
                    <input required type="number" min={1} max={12} placeholder="Party Size" value={resForm.party} onChange={(e) => setResForm({ ...resForm, party: e.target.value })} className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs text-stone-900" />
                    <input required type="text" placeholder="Time" value={resForm.time} onChange={(e) => setResForm({ ...resForm, time: e.target.value })} className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs text-stone-900" />
                  </div>
                  <input type="tel" placeholder="Phone (optional)" value={resForm.phone} onChange={(e) => setResForm({ ...resForm, phone: e.target.value })} className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs text-stone-900" />
                  <button type="submit" className="w-full py-2.5 rounded-lg bg-[#EA580C] text-white text-xs font-bold hover:bg-[#C2410C]">Confirm Reservation</button>
                </form>

                <div className="bg-white border border-stone-200 rounded-xl divide-y divide-stone-100 shadow-xs">
                  {reservations.map((r) => (
                    <div key={r.id} className="p-4 flex items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-bold text-stone-900">{r.guest}</p>
                          <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[9px] font-bold">{r.tag}</span>
                        </div>
                        <p className="text-xs text-stone-500">{r.party} guests · {r.time} · Table {r.table}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setReservations((prev) => prev.map((x) => (x.id === r.id ? { ...x, status: 'Seated' } : x)));
                          toast.success(`${r.guest} marked Seated.`);
                        }}
                        className={`px-3 py-1 rounded-full text-[10px] font-bold border ${r.status === 'Seated' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-[#EA580C] hover:text-white'}`}
                      >
                        {r.status === 'Seated' ? '✓ Seated' : 'Seat Guest'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* MENU CRUD WITH THUMBNAILS & RICH BADGES */}
          {activeTab === 'menu' && (
            <div className="space-y-5">
              <div className="bg-white border border-stone-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
                <div className="relative flex-1 max-w-sm">
                  <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-xs" />
                  <input type="text" value={menuQuery} onChange={(e) => setMenuQuery(e.target.value)} placeholder="Search dishes..." className="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-lg text-xs text-stone-900" />
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 cursor-pointer">
                    <input type="checkbox" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} className="accent-emerald-600" /> Veg Only
                  </label>
                  <select value={menuCat} onChange={(e) => setMenuCat(e.target.value)} className="px-3 py-2 border border-stone-300 rounded-lg text-xs bg-white text-stone-900">
                    {['All', 'Starters', 'Mains', 'Breads', 'Desserts', 'Beverages'].map((c) => <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredMenu.map((dish) => {
                  const margin = dish.price > 0 ? Math.round(((dish.price - (dish.cost || dish.price * 0.35)) / dish.price) * 100) : 0;
                  return (
                    <div key={dish.id} className="bg-white border border-stone-200 rounded-xl overflow-hidden shadow-xs flex flex-col justify-between">
                      <div className="p-4 flex gap-3.5">
                        <img src={dish.image} alt={dish.name} className="w-20 h-20 rounded-xl object-cover border border-stone-200 shrink-0" />
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5 mb-1">
                            <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold border ${dish.veg ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-700 border-rose-200'}`}>
                              {dish.veg ? 'VEG' : 'NON-VEG'}
                            </span>
                            {dish.bestseller && (
                              <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 text-[9px] font-bold">BESTSELLER</span>
                            )}
                          </div>
                          <h3 className="font-serif text-base font-bold text-[#1C1410] truncate">{dish.name}</h3>
                          <div className="flex items-center gap-2 text-[11px] text-stone-500 mt-0.5">
                            <span>{dish.category}</span>
                            <span>•</span>
                            <span className="inline-flex items-center gap-0.5 text-amber-600 font-semibold"><FaStar className="text-[9px]" /> {dish.rating || 4.8}</span>
                          </div>
                          <div className="flex items-baseline gap-2 mt-1.5">
                            <span className="text-sm font-black text-[#C2410C] tabular-nums">{formatINR(dish.price)}</span>
                            <span className="text-[10px] text-emerald-700 font-semibold">{margin}% margin</span>
                          </div>
                        </div>
                      </div>
                      <div className="px-4 py-3 bg-stone-50/70 border-t border-stone-100 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setMenu((prev) => prev.map((m) => (m.id === dish.id ? { ...m, available: !m.available } : m)))}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border ${dish.available ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-700 border-rose-200'}`}
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${dish.available ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                            {dish.available ? 'In Stock' : '86’d'}
                          </button>
                          <span className="text-[10px] text-stone-500">{dish.ordersToday || 0} sold</span>
                        </div>
                        <div className="flex gap-1">
                          <button type="button" onClick={() => { setEditingDish(dish); setDishForm({ name: dish.name, category: dish.category, price: String(dish.price), prep: dish.prep || '15 min', veg: dish.veg }); setShowDishModal(true); }} className="p-1.5 rounded hover:bg-orange-100 text-stone-500 hover:text-[#EA580C]"><FaEdit /></button>
                          <button type="button" onClick={() => { setMenu((prev) => prev.filter((m) => m.id !== dish.id)); toast.success('Dish removed.'); }} className="p-1.5 rounded hover:bg-rose-100 text-stone-500 hover:text-rose-600"><FaTrash /></button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STAFF ROSTER */}
          {activeTab === 'staff' && (
            <div className="bg-white border border-stone-200 rounded-xl divide-y divide-stone-100 shadow-xs">
              {staff.map((s) => (
                <div key={s.id} className="p-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="w-10 h-10 rounded-full bg-orange-100 text-orange-800 text-xs font-bold flex items-center justify-center shrink-0">
                      {initials(s.name)}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-bold text-[#1C1410]">{s.name}</p>
                        <span className="px-2 py-0.5 rounded bg-stone-100 border border-stone-200 text-[10px] font-semibold text-stone-600">{s.dept}</span>
                      </div>
                      <p className="text-xs text-stone-500">{s.role} · {s.shift}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => cycleStaffStatus(s.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition ${
                      s.status === 'On Shift' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                      s.status === 'Break' ? 'bg-amber-50 text-amber-800 border-amber-200' :
                      'bg-stone-100 text-stone-500 border-stone-300'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${s.status === 'On Shift' ? 'bg-emerald-500' : s.status === 'Break' ? 'bg-amber-500' : 'bg-stone-400'}`} />
                    {s.status}
                  </button>
                </div>
              ))}
            </div>
          )}
        </main>

        <footer className="bg-white border-t border-stone-200 px-4 sm:px-6 py-3.5 text-xs text-stone-500 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 Spice Garden POS &amp; Kitchen Console</span>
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
