import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  FaArrowLeft,
  FaChartLine,
  FaUsers,
  FaUserShield,
  FaKey,
  FaCreditCard,
  FaDownload,
  FaPlus,
  FaCopy,
  FaEye,
  FaEyeSlash,
  FaTrash,
  FaBars,
  FaTimes,
  FaBell,
  FaSearch,
} from 'react-icons/fa';
import SEO from '../../components/common/SEO';

const MRR_6M = [
  { label: 'Jul', value: 48200 }, { label: 'Aug', value: 53400 }, { label: 'Sep', value: 59100 },
  { label: 'Oct', value: 64800 }, { label: 'Nov', value: 71200 }, { label: 'Dec', value: 84600 },
];

const MRR_12M = [
  { label: 'Q1', value: 112000 }, { label: 'Q2', value: 139000 },
  { label: 'Q3', value: 160700 }, { label: 'Q4', value: 220600 },
];

const FUNNEL = [
  { stage: 'Website Visitors', count: 48200, pct: 100 },
  { stage: 'Free Signups', count: 6480, pct: 68 },
  { stage: 'Activated Workspaces', count: 2940, pct: 44 },
  { stage: 'Paid Subscriptions', count: 812, pct: 26 },
];

const COHORT_ROWS = [
  { month: 'Jul 2026', size: 142, vals: [100, 86, 79, 74, 71, 69] },
  { month: 'Aug 2026', size: 168, vals: [100, 88, 82, 77, 75, null] },
  { month: 'Sep 2026', size: 194, vals: [100, 90, 84, 80, null, null] },
  { month: 'Oct 2026', size: 221, vals: [100, 91, 86, null, null, null] },
];

const INITIAL_ACCOUNTS = [
  { id: 'ACC-1', name: 'Acme Logistics', plan: 'Enterprise', mrr: 4800, seats: 84, health: 'Healthy', owner: 'R. Sharma' },
  { id: 'ACC-2', name: 'NovaPay Systems', plan: 'Enterprise', mrr: 6200, seats: 112, health: 'Healthy', owner: 'M. Patel' },
  { id: 'ACC-3', name: 'Kestrel Cloud', plan: 'Growth', mrr: 1450, seats: 28, health: 'At Risk', owner: 'A. Rao' },
  { id: 'ACC-4', name: 'Linearis Labs', plan: 'Growth', mrr: 1890, seats: 35, health: 'Healthy', owner: 'N. Kapoor' },
  { id: 'ACC-5', name: 'Vertex Retail', plan: 'Starter', mrr: 490, seats: 9, health: 'Trial', owner: 'K. Nair' },
];

const INITIAL_TEAM = [
  { id: 'T1', name: 'Nirav Patel', email: 'nirav@metricpulse.io', role: 'Owner', status: 'Active' },
  { id: 'T2', name: 'Riya Malhotra', email: 'riya@metricpulse.io', role: 'Admin', status: 'Active' },
  { id: 'T3', name: 'Dev Joshi', email: 'dev@metricpulse.io', role: 'Analyst', status: 'Active' },
  { id: 'T4', name: 'Sneha Verma', email: 'sneha@metricpulse.io', role: 'Viewer', status: 'Invited' },
];

const INITIAL_KEYS = [
  { id: 'K1', label: 'Production Web SDK', prefix: 'pk_live_98f2...a41c', created: '12 Oct 2026', lastUsed: '2 mins ago' },
  { id: 'K2', label: 'Billing Webhook Secret', prefix: 'whsec_44d1...e08b', created: '04 Nov 2026', lastUsed: '18 mins ago' },
];

const INVOICES = [
  { id: 'INV-2026-12', date: '01 Dec 2026', plan: 'Scale Workspace', amount: '$499', status: 'Paid' },
  { id: 'INV-2026-11', date: '01 Nov 2026', plan: 'Scale Workspace', amount: '$499', status: 'Paid' },
  { id: 'INV-2026-10', date: '01 Oct 2026', plan: 'Growth Workspace', amount: '$299', status: 'Paid' },
];

const NAV = [
  { id: 'overview', label: 'Overview', icon: FaChartLine },
  { id: 'customers', label: 'Customers & Cohorts', icon: FaUsers },
  { id: 'team', label: 'Team & RBAC', icon: FaUserShield },
  { id: 'developers', label: 'API & Webhooks', icon: FaKey },
  { id: 'billing', label: 'Billing & Usage', icon: FaCreditCard },
];

const formatUSD = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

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

const AdminDashboardDemo = () => {
  const [tab, setTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [range, setRange] = useState('6m');
  const [search, setSearch] = useState('');
  const [revealedKey, setRevealedKey] = useState(null);

  const [team, setTeam] = useState(() => {
    try { return JSON.parse(localStorage.getItem('mp_team_v1')) || INITIAL_TEAM; } catch { return INITIAL_TEAM; }
  });
  const [keys, setKeys] = useState(() => {
    try { return JSON.parse(localStorage.getItem('mp_keys_v1')) || INITIAL_KEYS; } catch { return INITIAL_KEYS; }
  });
  const [inviteForm, setInviteForm] = useState({ name: '', email: '', role: 'Analyst' });

  useEffect(() => { localStorage.setItem('mp_team_v1', JSON.stringify(team)); }, [team]);
  useEffect(() => { localStorage.setItem('mp_keys_v1', JSON.stringify(keys)); }, [keys]);

  const chart = range === '6m' ? MRR_6M : MRR_12M;
  const maxVal = Math.max(...chart.map((c) => c.value), 1);

  const filteredAccounts = useMemo(() => {
    if (!search.trim()) return INITIAL_ACCOUNTS;
    const q = search.toLowerCase();
    return INITIAL_ACCOUNTS.filter((a) => a.name.toLowerCase().includes(q) || a.plan.toLowerCase().includes(q));
  }, [search]);

  const handleInvite = (e) => {
    e.preventDefault();
    setTeam((prev) => [{ id: `T-${Date.now()}`, ...inviteForm, status: 'Invited' }, ...prev]);
    setInviteForm({ name: '', email: '', role: 'Analyst' });
    toast.success('Workspace invite dispatched.');
  };

  const handleGenerateKey = () => {
    const rand = Math.random().toString(36).slice(2, 6);
    const tail = Math.random().toString(36).slice(2, 6);
    setKeys((prev) => [{ id: `K-${Date.now()}`, label: 'Server Key', prefix: `pk_live_${rand}...${tail}`, created: 'Today', lastUsed: 'Never' }, ...prev]);
    toast.success('New live API key generated.');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex font-sans antialiased">
      <SEO
        title="MetricPulse | Enterprise SaaS Analytics & Admin Console"
        description="Stripe & Datadog-inspired SaaS analytics dashboard with MRR charts, conversion funnel, cohort retention heatmap, Team RBAC permissions, API keys & webhooks, and billing usage."
        keywords="saas analytics dashboard, admin dashboard ui, cohort retention, rbac permissions, stripe inspired ui"
      />
      {sidebarOpen && <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <aside className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-white border-r border-slate-200 flex flex-col justify-between transition-transform lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div>
          <div className="h-16 px-5 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-black text-sm flex items-center justify-center">M</div>
              <div>
                <p className="text-sm font-bold text-slate-900 leading-tight">MetricPulse <span className="ml-1 px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 text-[9px] font-bold">PRO</span></p>
                <p className="text-[10px] text-slate-500">SaaS Analytics OS</p>
              </div>
            </div>
            <button type="button" onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400"><FaTimes /></button>
          </div>
          <nav className="p-3 space-y-1">
            {NAV.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => { setTab(n.id); setSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition ${
                  tab === n.id ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <n.icon className="text-xs shrink-0" /> {n.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-200">
          <Link to="/projects/admin-dashboard" className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:border-indigo-400 hover:text-indigo-700 transition">
            <FaArrowLeft className="text-[10px]" /> Back to Portfolio
          </Link>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 h-16 bg-white/95 backdrop-blur border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 text-slate-600"><FaBars /></button>
            <h1 className="text-base sm:text-lg font-bold text-slate-900">{NAV.find((n) => n.id === tab)?.label}</h1>
          </div>
          <div className="flex items-center gap-2.5">
            <button type="button" onClick={() => toast('All webhook endpoints healthy (99.98% uptime).', { icon: '✅' })} className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50" aria-label="Notifications">
              <FaBell className="text-xs" />
            </button>
            <button
              type="button"
              onClick={() => exportCSV('metricpulse-accounts.csv', ['Account', 'Plan', 'MRR', 'Seats', 'Health'], INITIAL_ACCOUNTS.map((a) => [a.name, a.plan, a.mrr, a.seats, a.health]))}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-indigo-600 transition"
            >
              <FaDownload className="text-[10px]" /> Export CSV
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto space-y-6">
          {/* OVERVIEW */}
          {tab === 'overview' && (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Monthly Recurring Revenue', val: '$84,600', pill: '+18.8%', tone: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
                  { label: 'Active Paid Workspaces', val: '812', pill: '+42 MoM', tone: 'text-indigo-700 bg-indigo-50 border-indigo-200' },
                  { label: 'Net Revenue Retention', val: '118.4%', pill: 'Top Decile', tone: 'text-sky-700 bg-sky-50 border-sky-200' },
                  { label: 'Logo Churn Rate', val: '1.4%', pill: '-0.3%', tone: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
                ].map((k) => (
                  <div key={k.label} className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-[11px] font-semibold text-slate-500">{k.label}</p>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${k.tone}`}>{k.pill}</span>
                    </div>
                    <p className="text-2xl font-bold text-slate-900 tabular-nums">{k.val}</p>
                  </div>
                ))}
              </div>

              <div className="grid lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-sm font-bold text-slate-900">MRR Growth Trend</h2>
                      <p className="text-xs text-slate-500">Recurring revenue in USD</p>
                    </div>
                    <div className="inline-flex border border-slate-200 rounded-lg p-0.5 bg-slate-50 text-xs">
                      {['6m', '12m'].map((r) => (
                        <button key={r} type="button" onClick={() => setRange(r)} className={`px-3 py-1 rounded font-semibold ${range === r ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'}`}>
                          {r.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="h-52 flex items-end gap-3 sm:gap-5">
                    {chart.map((c) => (
                      <div key={c.label} className="flex-1 flex flex-col items-center justify-end gap-1.5 h-full">
                        <span className="text-[10px] font-mono text-slate-500">${Math.round(c.value / 1000)}k</span>
                        <div className="w-full max-w-[56px] rounded-t-md bg-gradient-to-t from-indigo-600 to-sky-400" style={{ height: `${Math.round((c.value / maxVal) * 100)}%` }} />
                        <span className="text-[11px] font-semibold text-slate-600">{c.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
                  <h2 className="text-sm font-bold text-slate-900">Activation &amp; Revenue Funnel</h2>
                  {FUNNEL.map((f) => (
                    <div key={f.stage}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-semibold text-slate-700">{f.stage}</span>
                        <span className="font-mono font-bold text-slate-900">{f.count.toLocaleString()}</span>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                        <div className="h-full rounded-full bg-indigo-600" style={{ width: `${f.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* CUSTOMERS & COHORT RETENTION */}
          {tab === 'customers' && (
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs overflow-x-auto">
                <h2 className="text-sm font-bold text-slate-900 mb-1">Monthly Cohort Retention Heatmap</h2>
                <p className="text-xs text-slate-500 mb-4">Percentage of accounts retained N months after signup</p>
                <table className="w-full min-w-[580px] text-xs text-center border-collapse">
                  <thead>
                    <tr className="text-[10px] uppercase tracking-wider text-slate-500">
                      <th className="text-left py-2">Cohort</th>
                      <th className="py-2">Users</th>
                      {['M0', 'M1', 'M2', 'M3', 'M4', 'M5'].map((m) => <th key={m} className="py-2">{m}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {COHORT_ROWS.map((r) => (
                      <tr key={r.month} className="border-t border-slate-100">
                        <td className="text-left py-2.5 font-semibold text-slate-900">{r.month}</td>
                        <td className="py-2.5 font-mono text-slate-500">{r.size}</td>
                        {r.vals.map((v, i) => (
                          <td key={i} className="p-1">
                            {v === null ? (
                              <span className="block py-1.5 rounded bg-slate-50 text-slate-300">—</span>
                            ) : (
                              <span className={`block py-1.5 rounded font-mono font-bold ${v >= 90 ? 'bg-indigo-600 text-white' : v >= 80 ? 'bg-indigo-400 text-white' : 'bg-indigo-100 text-indigo-900'}`}>
                                {v}%
                              </span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-sm font-bold text-slate-900">Key Accounts</h2>
                  <div className="relative">
                    <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
                    <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search account..." className="pl-8 pr-3 py-1.5 border border-slate-300 rounded-lg text-xs text-slate-900" />
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider text-[10px]">
                      <tr>
                        <th className="px-5 py-3">Account</th>
                        <th className="px-5 py-3">Plan</th>
                        <th className="px-5 py-3">Seats</th>
                        <th className="px-5 py-3">MRR</th>
                        <th className="px-5 py-3">Health</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredAccounts.map((a) => (
                        <tr key={a.id} className="hover:bg-slate-50">
                          <td className="px-5 py-3.5 font-bold text-slate-900">{a.name}</td>
                          <td className="px-5 py-3.5"><span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200 text-[10px] font-bold">{a.plan}</span></td>
                          <td className="px-5 py-3.5 font-mono">{a.seats}</td>
                          <td className="px-5 py-3.5 font-bold tabular-nums">{formatUSD(a.mrr)}</td>
                          <td className="px-5 py-3.5">
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${a.health === 'Healthy' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : a.health === 'At Risk' ? 'bg-rose-50 text-rose-700 border-rose-200' : 'bg-amber-50 text-amber-800 border-amber-200'}`}>
                              <span className={`w-1.5 h-1.5 rounded-full ${a.health === 'Healthy' ? 'bg-emerald-500' : a.health === 'At Risk' ? 'bg-rose-500' : 'bg-amber-500'}`} />
                              {a.health}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TEAM & RBAC */}
          {tab === 'team' && (
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              <form onSubmit={handleInvite} className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs">
                <h2 className="text-sm font-bold text-slate-900">Invite Team Member</h2>
                <input required type="text" placeholder="Full Name" value={inviteForm.name} onChange={(e) => setInviteForm({ ...inviteForm, name: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-900" />
                <input required type="email" placeholder="Work Email" value={inviteForm.email} onChange={(e) => setInviteForm({ ...inviteForm, email: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-900" />
                <select value={inviteForm.role} onChange={(e) => setInviteForm({ ...inviteForm, role: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white text-slate-900">
                  {['Admin', 'Analyst', 'Viewer'].map((r) => <option key={r}>{r}</option>)}
                </select>
                <button type="submit" className="w-full py-2.5 rounded-lg bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 inline-flex items-center justify-center gap-1.5">
                  <FaPlus className="text-[10px]" /> Send Invite
                </button>
              </form>

              <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl divide-y divide-slate-100 shadow-xs">
                {team.map((m) => (
                  <div key={m.id} className="p-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-slate-900">{m.name}</p>
                      <p className="text-xs text-slate-500">{m.email}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${m.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-800 border-amber-200'}`}>{m.status}</span>
                      <select
                        value={m.role}
                        onChange={(e) => setTeam((prev) => prev.map((x) => (x.id === m.id ? { ...x, role: e.target.value } : x)))}
                        className="px-2.5 py-1 border border-slate-200 rounded-lg text-xs font-semibold bg-white text-slate-800"
                      >
                        {['Owner', 'Admin', 'Analyst', 'Viewer'].map((r) => <option key={r}>{r}</option>)}
                      </select>
                      {m.role !== 'Owner' && (
                        <button type="button" onClick={() => setTeam((prev) => prev.filter((x) => x.id !== m.id))} className="text-slate-400 hover:text-rose-600 p-1.5"><FaTrash className="text-xs" /></button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* API KEYS & WEBHOOKS */}
          {tab === 'developers' && (
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">API Keys</h2>
                    <p className="text-xs text-slate-500">Scoped keys for SDK ingestion and webhook verification</p>
                  </div>
                  <button type="button" onClick={handleGenerateKey} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700">
                    <FaPlus className="text-[10px]" /> Create API Key
                  </button>
                </div>
                <div className="space-y-3">
                  {keys.map((k) => (
                    <div key={k.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-bold text-slate-900">{k.label}</p>
                        <p className="font-mono text-xs text-slate-600 mt-0.5">{revealedKey === k.id ? k.prefix.replace('...', 'x7K9mP') : k.prefix}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">Created {k.created} · Last used {k.lastUsed}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => setRevealedKey(revealedKey === k.id ? null : k.id)} className="p-2 rounded border border-slate-300 bg-white text-slate-600 hover:text-indigo-700">
                          {revealedKey === k.id ? <FaEyeSlash className="text-xs" /> : <FaEye className="text-xs" />}
                        </button>
                        <button type="button" onClick={() => { navigator.clipboard?.writeText(k.prefix); toast.success('API key copied.'); }} className="p-2 rounded border border-slate-300 bg-white text-slate-600 hover:text-indigo-700">
                          <FaCopy className="text-xs" />
                        </button>
                        <button type="button" onClick={() => { setKeys((prev) => prev.filter((x) => x.id !== k.id)); toast.success('API key revoked.'); }} className="p-2 rounded border border-rose-200 bg-white text-rose-600 hover:bg-rose-50">
                          <FaTrash className="text-xs" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* BILLING & USAGE */}
          {tab === 'billing' && (
            <div className="grid lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-5">
                <div>
                  <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200 text-[10px] font-bold">CURRENT PLAN</span>
                  <h2 className="text-2xl font-bold text-slate-900 mt-2">Scale Workspace — $499/mo</h2>
                  <p className="text-xs text-slate-500">Renews automatically on 01 Jan 2027</p>
                </div>
                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between mb-1"><span>API Events</span><strong>412k / 500k (82%)</strong></div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden"><div className="h-full w-[82%] bg-indigo-600" /></div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1"><span>Team Seats</span><strong>{team.length} / 25</strong></div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden"><div className="h-full bg-emerald-500" style={{ width: `${Math.min(100, (team.length / 25) * 100)}%` }} /></div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-100"><h2 className="text-sm font-bold text-slate-900">Invoice History</h2></div>
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 uppercase text-[10px]">
                    <tr><th className="px-5 py-3">Invoice</th><th className="px-5 py-3">Date</th><th className="px-5 py-3">Amount</th><th className="px-5 py-3">Status</th></tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {INVOICES.map((i) => (
                      <tr key={i.id}>
                        <td className="px-5 py-3.5 font-mono font-bold">{i.id}</td>
                        <td className="px-5 py-3.5 text-slate-500">{i.date}</td>
                        <td className="px-5 py-3.5 font-bold">{i.amount}</td>
                        <td className="px-5 py-3.5"><span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">{i.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboardDemo;
