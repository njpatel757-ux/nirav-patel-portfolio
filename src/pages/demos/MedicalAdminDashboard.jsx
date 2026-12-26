import { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  FaHospital,
  FaCalendarAlt,
  FaUserInjured,
  FaUserMd,
  FaFileInvoiceDollar,
  FaChartLine,
  FaSignOutAlt,
  FaPlus,
  FaSearch,
  FaTimes,
  FaBars,
  FaExternalLinkAlt,
  FaAllergies,
  FaCheckCircle,
  FaBell,
  FaDownload,
  FaHeartbeat,
} from 'react-icons/fa';

const KEYS = {
  appointments: 'medadmin_appts_v3',
  patients: 'medadmin_patients_v3',
  doctors: 'medadmin_doctors_v3',
  invoices: 'medadmin_invoices_v3',
};

const INITIAL_APPTS = [
  { id: 'APT-301', patient: 'Rajesh Sharma', doctor: 'Dr. Anita Rao', dept: 'Cardiology', time: '09:30 AM', priority: 'Urgent', status: 'Waiting', visitType: 'Follow-Up' },
  { id: 'APT-302', patient: 'Priya Menon', doctor: 'Dr. Vikram Seth', dept: 'Orthopedics', time: '10:00 AM', priority: 'Routine', status: 'In Consult', visitType: 'Rehab Check' },
  { id: 'APT-303', patient: 'Aarav Patel', doctor: 'Dr. Neha Kapoor', dept: 'Pediatrics', time: '10:30 AM', priority: 'Routine', status: 'Scheduled', visitType: 'Vaccination' },
  { id: 'APT-304', patient: 'Sunita Deshmukh', doctor: 'Dr. Anita Rao', dept: 'Cardiology', time: '11:00 AM', priority: 'Emergency', status: 'Waiting', visitType: 'Chest Pain' },
  { id: 'APT-305', patient: 'Kunal Joshi', doctor: 'Dr. Sameer Khan', dept: 'General Med', time: '11:30 AM', priority: 'Routine', status: 'Completed', visitType: 'Annual Physical' },
];

const INITIAL_PATIENTS = [
  { id: 'PT-8801', name: 'Rajesh Sharma', age: 54, blood: 'B+', bp: '124/80', hr: '74 bpm', lastVisit: '18 Dec 2026', doctor: 'Dr. Anita Rao', allergies: 'Penicillin', notes: 'Hypertension follow-up; BP stable on Amlodipine 5mg.' },
  { id: 'PT-8802', name: 'Priya Menon', age: 32, blood: 'O+', bp: '116/74', hr: '66 bpm', lastVisit: '24 Dec 2026', doctor: 'Dr. Vikram Seth', allergies: 'None', notes: 'Post-marathon right knee ACL physiotherapy phase 2.' },
  { id: 'PT-8803', name: 'Aarav Patel', age: 8, blood: 'A+', bp: '102/66', hr: '88 bpm', lastVisit: '10 Dec 2026', doctor: 'Dr. Neha Kapoor', allergies: 'Peanuts', notes: 'Annual immunization booster scheduled.' },
  { id: 'PT-8804', name: 'Sunita Deshmukh', age: 61, blood: 'AB+', bp: '138/88', hr: '92 bpm', lastVisit: '21 Dec 2026', doctor: 'Dr. Anita Rao', allergies: 'Sulfa drugs', notes: 'ECG review requested prior to echo scan.' },
];

const INITIAL_DOCTORS = [
  { id: 'DR-1', license: 'MCI-48219', name: 'Dr. Anita Rao', specialty: 'Cardiology', room: 'Suite 201', shift: '8 AM – 4 PM', status: 'Available', image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&q=80' },
  { id: 'DR-2', license: 'MCI-39104', name: 'Dr. Vikram Seth', specialty: 'Orthopedics', room: 'Suite 104', shift: '9 AM – 5 PM', status: 'In Consult', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&q=80' },
  { id: 'DR-3', license: 'MCI-55012', name: 'Dr. Neha Kapoor', specialty: 'Pediatrics', room: 'Suite 302', shift: '10 AM – 6 PM', status: 'Available', image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&q=80' },
  { id: 'DR-4', license: 'MCI-28491', name: 'Dr. Sameer Khan', specialty: 'General Medicine', room: 'Suite 110', shift: '8 AM – 4 PM', status: 'On Break', image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=200&q=80' },
];

const INITIAL_INVOICES = [
  { id: 'INV-551', patient: 'Kunal Joshi', service: 'General Consultation + CBC', method: 'UPI', amount: 1850, status: 'Paid', date: '24 Dec 2026' },
  { id: 'INV-552', patient: 'Rajesh Sharma', service: 'Cardiology ECG + Echo', method: 'Card', amount: 4200, status: 'Pending', date: '24 Dec 2026' },
  { id: 'INV-553', patient: 'Priya Menon', service: 'Ortho MRI Review', method: 'TPA Insurance', amount: 6500, status: 'Insurance', date: '23 Dec 2026' },
  { id: 'INV-554', patient: 'Aarav Patel', service: 'Pediatric Checkup', method: 'Cash', amount: 1200, status: 'Paid', date: '22 Dec 2026' },
];

const DAILY_FLOW = [
  { slot: '8a', pts: 12 }, { slot: '9a', pts: 24 }, { slot: '10a', pts: 31 },
  { slot: '11a', pts: 28 }, { slot: '12p', pts: 16 }, { slot: '2p', pts: 22 }, { slot: '4p', pts: 19 },
];

const PRIORITY_BADGE = {
  Emergency: 'bg-rose-100 text-rose-800 border-rose-300',
  Urgent: 'bg-amber-50 text-amber-800 border-amber-300',
  Routine: 'bg-sky-50 text-sky-800 border-sky-200',
};

const NAV_ITEMS = [
  { id: 'overview', label: 'Clinical Overview', icon: FaChartLine },
  { id: 'appointments', label: 'Appointments', icon: FaCalendarAlt },
  { id: 'patients', label: 'Patient Registry', icon: FaUserInjured },
  { id: 'doctors', label: 'Doctors & Shifts', icon: FaUserMd },
  { id: 'billing', label: 'Billing', icon: FaFileInvoiceDollar },
];

const loadLS = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const initials = (name) => name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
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

const MedicalAdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);

  const [appointments, setAppointments] = useState(() => loadLS(KEYS.appointments, INITIAL_APPTS));
  const [patients, setPatients] = useState(() => loadLS(KEYS.patients, INITIAL_PATIENTS));
  const [doctors, setDoctors] = useState(() => loadLS(KEYS.doctors, INITIAL_DOCTORS));
  const [invoices, setInvoices] = useState(() => loadLS(KEYS.invoices, INITIAL_INVOICES));

  const [apptFilter, setApptFilter] = useState('All');
  const [patientQuery, setPatientQuery] = useState('');
  const [activePatient, setActivePatient] = useState(null);
  const [showApptModal, setShowApptModal] = useState(false);
  const [apptForm, setApptForm] = useState({ patient: '', doctor: INITIAL_DOCTORS[0].name, dept: 'Cardiology', time: '12:00 PM', priority: 'Routine', visitType: 'Consultation' });

  useEffect(() => {
    const isAuth = sessionStorage.getItem('medicalAdminAuth');
    if (!isAuth) navigate('/demos/medical-admin-login', { replace: true });
  }, [navigate]);

  useEffect(() => { localStorage.setItem(KEYS.appointments, JSON.stringify(appointments)); }, [appointments]);
  useEffect(() => { localStorage.setItem(KEYS.patients, JSON.stringify(patients)); }, [patients]);
  useEffect(() => { localStorage.setItem(KEYS.doctors, JSON.stringify(doctors)); }, [doctors]);
  useEffect(() => { localStorage.setItem(KEYS.invoices, JSON.stringify(invoices)); }, [invoices]);

  const handleLogout = () => {
    sessionStorage.removeItem('medicalAdminAuth');
    toast.success('Signed out of HealthCare+ EHR.');
    navigate('/demos/medical-admin-login', { replace: true });
  };

  const waitingCount = appointments.filter((a) => a.status === 'Waiting').length;
  const emergencyList = appointments.filter((a) => a.priority === 'Emergency' && a.status !== 'Completed');
  const pendingInvoices = invoices.filter((i) => i.status === 'Pending');
  const collectedRevenue = invoices.filter((i) => i.status === 'Paid').reduce((s, i) => s + i.amount, 0);
  const maxFlow = Math.max(...DAILY_FLOW.map((d) => d.pts), 1);

  const filteredAppts = apptFilter === 'All' ? appointments : appointments.filter((a) => a.status === apptFilter);
  const filteredPatients = useMemo(() => {
    if (!patientQuery.trim()) return patients;
    const q = patientQuery.toLowerCase();
    return patients.filter((p) => p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.doctor.toLowerCase().includes(q));
  }, [patients, patientQuery]);

  const updateApptStatus = (id, status) => {
    setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    toast.success(`Appointment ${id} → ${status}`);
  };

  const cycleDoctorStatus = (id) => {
    const seq = ['Available', 'In Consult', 'On Break', 'Off Duty'];
    setDoctors((prev) => prev.map((d) => (d.id === id ? { ...d, status: seq[(seq.indexOf(d.status) + 1) % seq.length] } : d)));
  };

  const handleBookAppt = (e) => {
    e.preventDefault();
    const rec = { id: `APT-${Date.now().toString().slice(-3)}`, ...apptForm, status: 'Scheduled' };
    setAppointments((prev) => [rec, ...prev]);
    setShowApptModal(false);
    setApptForm({ patient: '', doctor: doctors[0]?.name || 'Dr. Anita Rao', dept: 'Cardiology', time: '12:00 PM', priority: 'Routine', visitType: 'Consultation' });
    toast.success(`Booked appointment for ${rec.patient}.`);
  };

  const handleSaveNotes = (id, notes) => {
    setPatients((prev) => prev.map((p) => (p.id === id ? { ...p, notes } : p)));
    setActivePatient((prev) => (prev && prev.id === id ? { ...prev, notes } : prev));
    toast.success('Clinical notes saved.');
  };

  return (
    <div className="min-h-screen bg-[#F0F6FC] text-slate-900 flex font-sans antialiased">
      {sidebarOpen && <div className="fixed inset-0 bg-slate-900/40 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Clinical Left Rail */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-white border-r border-sky-100 flex flex-col justify-between transition-transform lg:translate-x-0 shadow-xs ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="h-16 px-5 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-cyan-600 text-white flex items-center justify-center shadow-sm">
                <FaHospital className="text-sm" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900 leading-tight flex items-center gap-1.5">
                  HealthCare+
                  <span className="px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider bg-sky-100 text-sky-800 border border-sky-200">
                    EHR
                  </span>
                </p>
                <p className="text-[10px] text-sky-700 font-semibold uppercase tracking-wider">Clinical Suite</p>
              </div>
            </div>
            <button type="button" onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400"><FaTimes /></button>
          </div>

          <div className="px-3 pt-4 pb-2">
            <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400 mb-2">Department</p>
            <nav className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition ${
                      active ? 'bg-sky-600 text-white shadow-sm' : 'text-slate-600 hover:bg-sky-50 hover:text-sky-800'
                    }`}
                  >
                    <item.icon className="text-xs shrink-0" />
                    <span>{item.label}</span>
                    {item.id === 'appointments' && waitingCount > 0 && (
                      <span className={`ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded-full ${active ? 'bg-white/20 text-white' : 'bg-amber-100 text-amber-800'}`}>
                        {waitingCount}
                      </span>
                    )}
                    {item.id === 'billing' && pendingInvoices.length > 0 && (
                      <span className={`ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded-full ${active ? 'bg-white/20 text-white' : 'bg-rose-100 text-rose-700'}`}>
                        {pendingInvoices.length}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        <div className="p-4 border-t border-slate-100 space-y-2.5">
          <div className="flex items-center gap-2.5 p-2.5 rounded-lg bg-[#F8FBFF] border border-sky-100">
            <img src={INITIAL_DOCTORS[0].image} alt="Dr. Anita Rao" className="w-8 h-8 rounded-full object-cover border border-sky-200 shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-900 truncate">Dr. Anita Rao</p>
              <p className="text-[10px] text-sky-700 truncate">Medical Director</p>
            </div>
          </div>
          <Link to="/demos/medical-clinic" className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-sky-50 hover:bg-sky-100 text-xs font-semibold text-sky-800 transition">
            <FaExternalLinkAlt className="text-[10px]" /> Clinic Portal
          </Link>
          <button type="button" onClick={handleLogout} className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-slate-200 hover:border-rose-300 hover:text-rose-600 text-xs font-medium text-slate-500 transition">
            <FaSignOutAlt /> Sign Out
          </button>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 h-16 bg-white/95 backdrop-blur border-b border-sky-100 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button type="button" onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 text-slate-600"><FaBars /></button>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">{NAV_ITEMS.find((n) => n.id === activeTab)?.label}</h1>
              <p className="hidden sm:block text-[11px] text-slate-500">Multi-Specialty Outpatient Clinic · Synced live</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-[11px] font-semibold text-teal-800">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500" /> HIPAA Demo
            </span>

            <div className="relative">
              <button
                type="button"
                aria-label="Clinical alerts"
                onClick={() => setShowNotifs((v) => !v)}
                className="relative w-9 h-9 rounded-lg border border-sky-200 bg-white hover:bg-sky-50 flex items-center justify-center text-slate-600"
              >
                <FaBell className="text-sm" />
                {(emergencyList.length + pendingInvoices.length) > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center">
                    {emergencyList.length + pendingInvoices.length}
                  </span>
                )}
              </button>
              {showNotifs && (
                <div className="absolute right-0 mt-2 w-72 bg-white border border-sky-100 rounded-xl shadow-xl p-3 z-50 space-y-2">
                  <p className="text-xs font-bold text-slate-900 px-1">Clinical Alerts</p>
                  {emergencyList.map((e) => (
                    <div key={e.id} className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs">
                      <p className="font-bold text-rose-800">Emergency: {e.patient}</p>
                      <p className="text-[11px] text-rose-700">{e.dept} · {e.visitType}</p>
                    </div>
                  ))}
                  {pendingInvoices.map((inv) => (
                    <div key={inv.id} className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-xs">
                      <p className="font-semibold text-amber-900">Pending invoice: {inv.id}</p>
                      <p className="text-[11px] text-amber-800">{inv.patient} · {formatINR(inv.amount)}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() =>
                exportCSV(
                  'healthcare-appointments.csv',
                  ['ID', 'Time', 'Patient', 'Doctor', 'Department', 'Priority', 'Status'],
                  appointments.map((a) => [a.id, a.time, a.patient, a.doctor, a.dept, a.priority, a.status])
                )
              }
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-sky-200 bg-white hover:bg-sky-50 text-xs font-semibold text-slate-700"
            >
              <FaDownload className="text-[10px]" /> Export
            </button>

            <button type="button" onClick={() => setShowApptModal(true)} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold shadow-sm transition">
              <FaPlus className="text-[10px]" /> Book Visit
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-[1440px] w-full mx-auto space-y-5">
          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <>
              {emergencyList.length > 0 && (
                <div className="bg-rose-50 border border-rose-200 rounded-xl px-5 py-3 flex items-center justify-between gap-3">
                  <p className="text-xs sm:text-sm font-semibold text-rose-800">
                    {emergencyList.length} Emergency triage patient currently waiting for {emergencyList[0].dept} review ({emergencyList[0].patient}).
                  </p>
                  <button type="button" onClick={() => setActiveTab('appointments')} className="text-xs font-bold text-rose-700 underline shrink-0">
                    Open Queue →
                  </button>
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {[
                  { label: "Today's Visits", value: appointments.length, accent: 'border-l-sky-600', sub: 'Scheduled & walk-in' },
                  { label: 'Waiting Room', value: waitingCount, accent: 'border-l-amber-500', sub: 'Avg wait 9 min' },
                  { label: 'Emergency', value: emergencyList.length, accent: 'border-l-rose-500', sub: 'Immediate triage' },
                  { label: 'On-Duty Doctors', value: doctors.filter((d) => d.status !== 'Off Duty').length, accent: 'border-l-emerald-500', sub: `${doctors.filter((d) => d.status === 'Available').length} available now` },
                  { label: 'Collected', value: formatINR(collectedRevenue), accent: 'border-l-teal-600', sub: 'Paid invoices' },
                ].map((k) => (
                  <div key={k.label} className={`bg-white border border-sky-100 border-l-4 ${k.accent} rounded-xl px-4 py-3.5 shadow-xs`}>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">{k.label}</p>
                    <p className="text-xl font-bold text-slate-900 tabular-nums mt-0.5">{k.value}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{k.sub}</p>
                  </div>
                ))}
              </div>

              <div className="grid lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-white border border-sky-100 rounded-xl p-6 shadow-xs">
                  <h2 className="text-sm font-bold text-slate-900 mb-1">Daily Patient Flow</h2>
                  <p className="text-xs text-slate-500 mb-6">Check-ins by hour slot</p>
                  <div className="h-48 flex items-end gap-3">
                    {DAILY_FLOW.map((d) => (
                      <div key={d.slot} className="flex-1 flex flex-col items-center justify-end gap-1.5 h-full">
                        <span className="text-[10px] font-semibold text-slate-500">{d.pts}</span>
                        <div className="w-full rounded-t-md bg-gradient-to-t from-sky-600 to-cyan-400 transition" style={{ height: `${Math.round((d.pts / maxFlow) * 100)}%` }} />
                        <span className="text-[11px] font-semibold text-slate-600">{d.slot}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white border border-sky-100 rounded-xl p-6 shadow-xs">
                  <h2 className="text-sm font-bold text-slate-900 mb-4">Doctor Availability</h2>
                  <div className="space-y-2.5">
                    {doctors.map((d) => (
                      <div key={d.id} className="p-2.5 rounded-lg bg-[#F8FBFF] border border-sky-100 flex items-center gap-3">
                        <img src={d.image} alt={d.name} className="w-10 h-10 rounded-full object-cover border border-sky-200 shrink-0" />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-slate-900 truncate">{d.name}</p>
                          <p className="text-[11px] text-slate-500">{d.specialty} · {d.room}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => cycleDoctorStatus(d.id)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                            d.status === 'Available' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                            d.status === 'In Consult' ? 'bg-sky-50 text-sky-700 border-sky-200' :
                            'bg-amber-50 text-amber-800 border-amber-200'
                          }`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${d.status === 'Available' ? 'bg-emerald-500' : d.status === 'In Consult' ? 'bg-sky-500' : 'bg-amber-500'}`} />
                          {d.status}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* APPOINTMENTS */}
          {activeTab === 'appointments' && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {['All', 'Scheduled', 'Waiting', 'In Consult', 'Completed'].map((s) => (
                  <button key={s} type="button" onClick={() => setApptFilter(s)} className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition ${apptFilter === s ? 'bg-sky-600 text-white border-sky-600' : 'bg-white text-slate-600 border-sky-100 hover:border-sky-400'}`}>
                    {s}
                  </button>
                ))}
              </div>
              <div className="bg-white border border-sky-100 rounded-xl shadow-xs overflow-x-auto">
                <table className="w-full min-w-[780px] text-left text-xs">
                  <thead className="bg-sky-50/70 text-slate-600 uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="px-5 py-3">Time</th>
                      <th className="px-5 py-3">Patient</th>
                      <th className="px-5 py-3">Reason</th>
                      <th className="px-5 py-3">Doctor &amp; Dept</th>
                      <th className="px-5 py-3">Triage</th>
                      <th className="px-5 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredAppts.map((a) => (
                      <tr key={a.id} className="hover:bg-sky-50/40">
                        <td className="px-5 py-3.5 font-mono font-semibold text-slate-900">{a.time}</td>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-2.5">
                            <span className="w-7 h-7 rounded-full bg-sky-100 text-sky-800 text-[10px] font-bold flex items-center justify-center shrink-0">
                              {initials(a.patient)}
                            </span>
                            <span className="font-bold text-slate-900">{a.patient}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-slate-600">{a.visitType}</td>
                        <td className="px-5 py-3.5 text-slate-600">{a.doctor} · <span className="text-slate-400">{a.dept}</span></td>
                        <td className="px-5 py-3.5">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${PRIORITY_BADGE[a.priority]}`}>{a.priority}</span>
                        </td>
                        <td className="px-5 py-3.5">
                          <select value={a.status} onChange={(e) => updateApptStatus(a.id, e.target.value)} className="px-2.5 py-1 rounded-lg border border-sky-200 bg-white text-[11px] font-semibold text-slate-800">
                            {['Scheduled', 'Waiting', 'In Consult', 'Completed'].map((st) => <option key={st}>{st}</option>)}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* PATIENTS EHR */}
          {activeTab === 'patients' && (
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              <div className={`${activePatient ? 'lg:col-span-7' : 'lg:col-span-12'} space-y-4`}>
                <div className="relative max-w-sm">
                  <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
                  <input type="text" value={patientQuery} onChange={(e) => setPatientQuery(e.target.value)} placeholder="Search patient name, ID, or doctor..." className="w-full pl-8 pr-3 py-2 bg-white border border-sky-200 rounded-lg text-xs text-slate-900" />
                </div>
                <div className="bg-white border border-sky-100 rounded-xl divide-y divide-slate-100 shadow-xs">
                  {filteredPatients.map((p) => (
                    <button key={p.id} type="button" onClick={() => setActivePatient(p)} className={`w-full text-left p-5 flex flex-wrap items-center justify-between gap-3 hover:bg-sky-50/50 transition ${activePatient?.id === p.id ? 'bg-sky-50' : ''}`}>
                      <div className="flex items-center gap-3.5">
                        <span className="w-10 h-10 rounded-full bg-sky-100 text-sky-800 text-xs font-bold flex items-center justify-center shrink-0">
                          {initials(p.name)}
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-bold text-slate-900">{p.name}</p>
                            <span className="px-1.5 py-0.5 rounded bg-slate-100 font-mono text-[10px] font-semibold text-slate-600">{p.id}</span>
                            <span className="px-1.5 py-0.5 rounded bg-sky-50 border border-sky-200 text-[10px] font-bold text-sky-800">{p.blood}</span>
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5">{p.age} yrs · {p.doctor} · Last visit {p.lastVisit}</p>
                        </div>
                      </div>
                      {p.allergies !== 'None' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-[10px] font-bold">
                          <FaAllergies /> {p.allergies}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {activePatient && (
                <div className="lg:col-span-5 bg-white border border-sky-200 rounded-xl p-6 space-y-4 shadow-sm">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-[10px] font-mono text-sky-700 font-bold">{activePatient.id}</p>
                      <h3 className="text-xl font-bold text-slate-900">{activePatient.name}</h3>
                      <p className="text-xs text-slate-500">{activePatient.age} yrs · Blood Group {activePatient.blood}</p>
                    </div>
                    <button type="button" onClick={() => setActivePatient(null)} className="text-slate-400"><FaTimes /></button>
                  </div>
                  <div className="grid grid-cols-2 gap-3 p-3 rounded-lg bg-[#F8FBFF] border border-sky-100 text-xs">
                    <div className="flex items-center gap-2"><FaHeartbeat className="text-rose-500" /><span>BP: <strong>{activePatient.bp}</strong></span></div>
                    <div className="flex items-center gap-2"><FaHeartbeat className="text-sky-500" /><span>HR: <strong>{activePatient.hr}</strong></span></div>
                  </div>
                  <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800">
                    <strong>Allergies:</strong> {activePatient.allergies}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Clinical Notes (Saved Locally)</label>
                    <textarea rows={4} value={activePatient.notes} onChange={(e) => setActivePatient({ ...activePatient, notes: e.target.value })} className="w-full p-3 border border-sky-200 rounded-lg text-xs text-slate-900 focus:outline-none focus:border-sky-500" />
                  </div>
                  <button type="button" onClick={() => handleSaveNotes(activePatient.id, activePatient.notes)} className="w-full py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5">
                    <FaCheckCircle /> Save Clinical Summary
                  </button>
                </div>
              )}
            </div>
          )}

          {/* DOCTORS */}
          {activeTab === 'doctors' && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {doctors.map((d) => (
                <div key={d.id} className="bg-white border border-sky-100 rounded-xl p-5 flex flex-col justify-between gap-4 shadow-xs">
                  <div className="flex flex-col items-center text-center">
                    <img src={d.image} alt={d.name} className="w-16 h-16 rounded-full object-cover border-2 border-sky-100 mb-3" />
                    <span className="px-2 py-0.5 rounded bg-slate-100 font-mono text-[10px] font-semibold text-slate-600 mb-1.5">{d.license}</span>
                    <h2 className="text-base font-bold text-slate-900">{d.name}</h2>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-sky-700 mt-0.5">{d.specialty}</p>
                    <p className="text-xs text-slate-500 mt-1">{d.room} · {d.shift}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => cycleDoctorStatus(d.id)}
                    className={`w-full py-2 rounded-lg text-xs font-bold border inline-flex items-center justify-center gap-1.5 transition ${
                      d.status === 'Available' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                      d.status === 'In Consult' ? 'bg-sky-50 text-sky-700 border-sky-200' :
                      'bg-amber-50 text-amber-800 border-amber-200'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${d.status === 'Available' ? 'bg-emerald-500' : d.status === 'In Consult' ? 'bg-sky-500' : 'bg-amber-500'}`} />
                    {d.status}
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* BILLING */}
          {activeTab === 'billing' && (
            <div className="bg-white border border-sky-100 rounded-xl shadow-xs overflow-x-auto">
              <table className="w-full min-w-[700px] text-left text-xs">
                <thead className="bg-sky-50/70 text-slate-600 uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="px-5 py-3">Invoice</th>
                    <th className="px-5 py-3">Patient</th>
                    <th className="px-5 py-3">Service</th>
                    <th className="px-5 py-3">Method</th>
                    <th className="px-5 py-3">Amount</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {invoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-sky-50/40">
                      <td className="px-5 py-3.5 font-mono font-bold text-slate-900">{inv.id}</td>
                      <td className="px-5 py-3.5 font-semibold">{inv.patient}</td>
                      <td className="px-5 py-3.5 text-slate-600">{inv.service}</td>
                      <td className="px-5 py-3.5">
                        <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px] font-semibold text-slate-700">{inv.method}</span>
                      </td>
                      <td className="px-5 py-3.5 font-bold tabular-nums">{formatINR(inv.amount)}</td>
                      <td className="px-5 py-3.5">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                          inv.status === 'Paid' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                          inv.status === 'Insurance' ? 'bg-sky-50 text-sky-700 border-sky-200' :
                          'bg-amber-50 text-amber-800 border-amber-200'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${inv.status === 'Paid' ? 'bg-emerald-500' : inv.status === 'Insurance' ? 'bg-sky-500' : 'bg-amber-500'}`} />
                          {inv.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        {inv.status !== 'Paid' && (
                          <button type="button" onClick={() => { setInvoices((prev) => prev.map((x) => (x.id === inv.id ? { ...x, status: 'Paid' } : x))); toast.success(`${inv.id} marked Paid.`); }} className="px-3 py-1 rounded bg-sky-600 text-white text-[10px] font-bold hover:bg-sky-700">
                            Mark Paid
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </main>

        <footer className="bg-white border-t border-sky-100 px-4 sm:px-6 py-3.5 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 HealthCare Plus Clinical EHR</span>
          <div className="flex items-center gap-5">
            <Link to="/demos/medical-clinic" className="hover:text-sky-700">Clinic Portal</Link>
            <button type="button" onClick={() => toast('HIPAA Privacy Notice (Demo)', { icon: '🔒' })} className="hover:text-sky-700">Privacy</button>
            <button type="button" onClick={() => toast('IT Desk: help@healthcareplus.in', { icon: '💬' })} className="hover:text-sky-700">Support</button>
          </div>
        </footer>
      </div>

      {/* Book Appointment Modal */}
      <AnimatePresence>
        {showApptModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4" onClick={() => setShowApptModal(false)}>
            <motion.form initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} onSubmit={handleBookAppt} onClick={(e) => e.stopPropagation()} className="bg-white rounded-xl p-6 max-w-md w-full space-y-4 shadow-2xl border border-sky-100">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold text-slate-900">Book Patient Appointment</h3>
                <button type="button" onClick={() => setShowApptModal(false)} className="text-slate-400"><FaTimes /></button>
              </div>
              <input required type="text" placeholder="Patient Full Name" value={apptForm.patient} onChange={(e) => setApptForm({ ...apptForm, patient: e.target.value })} className="w-full px-3.5 py-2.5 border border-sky-200 rounded-lg text-sm text-slate-900" />
              <input type="text" placeholder="Visit Reason (e.g. ECG Check)" value={apptForm.visitType} onChange={(e) => setApptForm({ ...apptForm, visitType: e.target.value })} className="w-full px-3.5 py-2.5 border border-sky-200 rounded-lg text-sm text-slate-900" />
              <div className="grid grid-cols-2 gap-3">
                <select value={apptForm.doctor} onChange={(e) => setApptForm({ ...apptForm, doctor: e.target.value })} className="w-full px-3 py-2.5 border border-sky-200 rounded-lg text-sm bg-white text-slate-900">
                  {doctors.map((d) => <option key={d.id}>{d.name}</option>)}
                </select>
                <input required type="text" placeholder="Time" value={apptForm.time} onChange={(e) => setApptForm({ ...apptForm, time: e.target.value })} className="w-full px-3.5 py-2.5 border border-sky-200 rounded-lg text-sm text-slate-900" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <select value={apptForm.dept} onChange={(e) => setApptForm({ ...apptForm, dept: e.target.value })} className="w-full px-3 py-2.5 border border-sky-200 rounded-lg text-sm bg-white text-slate-900">
                  {['Cardiology', 'Orthopedics', 'Pediatrics', 'General Med'].map((dep) => <option key={dep}>{dep}</option>)}
                </select>
                <select value={apptForm.priority} onChange={(e) => setApptForm({ ...apptForm, priority: e.target.value })} className="w-full px-3 py-2.5 border border-sky-200 rounded-lg text-sm bg-white text-slate-900">
                  {['Routine', 'Urgent', 'Emergency'].map((pr) => <option key={pr}>{pr}</option>)}
                </select>
              </div>
              <button type="submit" className="w-full py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold">
                Confirm Appointment
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MedicalAdminDashboard;
