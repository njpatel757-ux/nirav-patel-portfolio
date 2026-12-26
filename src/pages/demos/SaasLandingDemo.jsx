import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  FaArrowLeft,
  FaCheck,
  FaTimes,
  FaShieldAlt,
  FaLock,
  FaGlobe,
  FaBolt,
  FaChevronDown,
  FaChevronUp,
  FaArrowRight,
} from 'react-icons/fa';
import SEO from '../../components/common/SEO';

const TOUR_TABS = {
  docs: {
    label: 'Docs & Wiki',
    title: 'One living source of truth for every team.',
    desc: 'Write specs, embed live metrics, mention teammates, and publish polished handbooks without leaving your workspace.',
    previewTitle: 'Q1 Product Launch Spec',
    bullets: ['Real-time multiplayer cursors & inline comments', 'Version history with one-click rollback', 'Instant AI summary for executive reviews'],
  },
  boards: {
    label: 'Sprint Boards',
    title: 'Plan cycles and ship without status meetings.',
    desc: 'Connect engineering tasks directly to customer feedback, roadmaps, and release notes in one unified board.',
    previewTitle: 'Sprint 42 — Core Checkout',
    bullets: ['Automatic GitHub PR status syncing', 'Custom SLA & blocker warning badges', 'Kanban, timeline, and calendar views'],
  },
  okrs: {
    label: 'Goals & OKRs',
    title: 'Align every project to measurable company outcomes.',
    desc: 'Roll up weekly task completions directly into quarterly key results so leadership always sees real progress.',
    previewTitle: 'Q1 Revenue & Activation OKRs',
    bullets: ['Live progress rings tied to real deliverables', 'Automated Friday confidence check-ins', 'Cross-team dependency alerts'],
  },
};

const COMPARE_ROWS = [
  ['Multiplayer docs & wikis', true, true, false],
  ['Built-in sprint boards & timelines', true, false, false],
  ['Live OKR progress rollups', true, false, true],
  ['SSO / SAML & SOC 2 Type II', true, true, false],
  ['Unlimited guest collaborators', true, false, true],
];

const FAQS = [
  { q: 'Can we migrate from Notion, Jira, or Confluence?', a: 'Yes — our one-click importer preserves nested docs, tables, attachments, and sprint history with zero downtime.' },
  { q: 'Is there a free plan for small teams?', a: 'FlowDeck is free forever for up to 5 seats with unlimited docs and 3 active project boards.' },
  { q: 'How does annual billing work?', a: 'Switching to annual billing saves 20% automatically, and you can adjust seat counts prorated at any time.' },
];

const BRANDS = ['Northstar', 'Kestrel', 'NovaPay', 'Meridian', 'Cobalt', 'Vanguard'];

const SaasLandingDemo = () => {
  const [activeTour, setActiveTour] = useState('docs');
  const [billing, setBilling] = useState('annual');
  const [seats, setSeats] = useState(12);
  const [openFaq, setOpenFaq] = useState(0);
  const [email, setEmail] = useState('');

  const tour = TOUR_TABS[activeTour];
  const pricePerSeat = billing === 'annual' ? 12 : 15;
  const monthlyEstimate = seats * pricePerSeat;

  const handleTrial = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success(`Workspace invite sent to ${email}!`);
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-white text-[#111827] flex flex-col font-sans antialiased">
      <SEO
        title="FlowDeck | Modern Product Workspace SaaS"
        description="Notion & Figma-inspired SaaS product landing page with interactive Product Tour tabs, Logo Wall, Comparison Matrix, Pricing & Seat Estimator, Security Trust Bar, and FAQ."
        keywords="saas landing page, notion inspired ui, pricing calculator, product tour tabs"
      />

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link to="/projects/saas-landing" className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 pr-3 border-r border-slate-200">
              <FaArrowLeft className="text-[10px]" /> Portfolio
            </Link>
            <a href="#top" className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-[#111827]">
              <span className="w-7 h-7 rounded-lg bg-blue-600 text-white text-xs font-black flex items-center justify-center">F</span>
              FlowDeck
            </a>
          </div>
          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold text-slate-600">
            <a href="#tour" className="hover:text-blue-600">Product</a>
            <a href="#compare" className="hover:text-blue-600">Compare</a>
            <a href="#pricing" className="hover:text-blue-600">Pricing</a>
            <a href="#faq" className="hover:text-blue-600">FAQ</a>
          </nav>
          <a href="#top" className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition">
            Start Free
          </a>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero */}
        <section id="top" className="bg-white pt-16 pb-20 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-6">
              <FaBolt className="text-[10px]" /> New: Automated OKR Rollups 2.0
            </span>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.06] text-[#111827] mb-5">
              Plan, document, and ship — <span className="text-blue-600">in one calm workspace.</span>
            </h1>
            <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto mb-8">
              Replace scattered wikis, trackers, and spreadsheets with a fast workspace built for high-output product teams.
            </p>
            <form onSubmit={handleTrial} className="max-w-md mx-auto flex flex-col sm:flex-row gap-2.5">
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your work email"
                className="flex-1 px-4 py-3 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-blue-600"
              />
              <button type="submit" className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition">
                Get Started <FaArrowRight className="text-xs" />
              </button>
            </form>
            <p className="text-[11px] text-slate-400 mt-3">Free for up to 5 seats · No credit card required</p>
          </div>
        </section>

        {/* Logo Wall */}
        <section className="bg-[#F7F7F5] border-y border-slate-200 py-8 px-4">
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-5">Trusted by 12,000+ modern product teams</p>
            <div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
              {BRANDS.map((b) => (
                <span key={b} className="text-base font-extrabold tracking-tight text-slate-400">{b}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Product Tour */}
        <section id="tour" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">Built for every stage of execution</h2>
            <div className="inline-flex flex-wrap justify-center gap-2 mt-4">
              {Object.entries(TOUR_TABS).map(([k, v]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setActiveTour(k)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold border transition ${
                    activeTour === k ? 'bg-[#111827] text-white border-[#111827]' : 'bg-white text-slate-600 border-slate-300 hover:border-slate-500'
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-center bg-[#F7F7F5] border border-slate-200 rounded-2xl p-6 sm:p-10">
            <div className="lg:col-span-5 space-y-4">
              <h3 className="text-2xl font-extrabold text-[#111827]">{tour.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{tour.desc}</p>
              <ul className="space-y-2.5 text-sm text-slate-700 pt-2">
                {tour.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5"><FaCheck className="text-blue-600 mt-1 text-xs shrink-0" /> {b}</li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl shadow-md overflow-hidden">
              <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold text-slate-800">{tour.previewTitle}</span>
                <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-bold">Live Sync</span>
              </div>
              <div className="p-6 space-y-3 text-xs">
                <div className="p-3 rounded-lg bg-blue-50/70 border border-blue-100 flex justify-between">
                  <span className="font-semibold text-slate-800">Draft architecture spec &amp; API contracts</span>
                  <span className="text-blue-700 font-bold">In Progress</span>
                </div>
                <div className="p-3 rounded-lg bg-emerald-50/70 border border-emerald-100 flex justify-between">
                  <span className="font-semibold text-slate-800">Security &amp; SOC 2 checklist review</span>
                  <span className="text-emerald-700 font-bold">Approved</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex justify-between">
                  <span className="font-semibold text-slate-800">Customer beta rollout (500 teams)</span>
                  <span className="text-slate-600 font-bold">Scheduled</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Comparison Matrix */}
        <section id="compare" className="bg-[#F7F7F5] border-y border-slate-200 py-16 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-extrabold text-center mb-10">Why teams switch to FlowDeck</h2>
            <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto shadow-xs">
              <table className="w-full min-w-[520px] text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="p-4 text-left">Capability</th>
                    <th className="p-4 text-center text-blue-700 font-extrabold">FlowDeck</th>
                    <th className="p-4 text-center">Legacy Docs</th>
                    <th className="p-4 text-center">Spreadsheets</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {COMPARE_ROWS.map(([label, a, b, c]) => (
                    <tr key={label}>
                      <td className="p-4 font-semibold text-slate-800">{label}</td>
                      <td className="p-4 text-center">{a ? <FaCheck className="mx-auto text-blue-600" /> : <FaTimes className="mx-auto text-slate-300" />}</td>
                      <td className="p-4 text-center">{b ? <FaCheck className="mx-auto text-slate-500" /> : <FaTimes className="mx-auto text-slate-300" />}</td>
                      <td className="p-4 text-center">{c ? <FaCheck className="mx-auto text-slate-500" /> : <FaTimes className="mx-auto text-slate-300" />}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Pricing & Seat Estimator */}
        <section id="pricing" className="max-w-5xl mx-auto px-4 sm:px-6 py-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Simple, transparent pricing</h2>
            <div className="inline-flex p-1 rounded-full bg-slate-100 border border-slate-200">
              <button type="button" onClick={() => setBilling('monthly')} className={`px-4 py-1.5 rounded-full text-xs font-bold ${billing === 'monthly' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'}`}>Monthly</button>
              <button type="button" onClick={() => setBilling('annual')} className={`px-4 py-1.5 rounded-full text-xs font-bold ${billing === 'annual' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'}`}>Annual (-20%)</button>
            </div>
          </div>

          <div className="bg-[#F7F7F5] border border-slate-200 rounded-2xl p-8 grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 space-y-5">
              <h3 className="text-2xl font-extrabold">Business Plan Estimator</h3>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-semibold text-slate-700">Team Seats</span>
                  <span className="font-extrabold text-blue-600">{seats} seats</span>
                </div>
                <input type="range" min={5} max={100} value={seats} onChange={(e) => setSeats(Number(e.target.value))} className="w-full accent-blue-600" />
              </div>
              <ul className="grid sm:grid-cols-2 gap-2.5 text-xs text-slate-700">
                <li className="flex items-center gap-2"><FaCheck className="text-blue-600" /> Unlimited Docs &amp; Boards</li>
                <li className="flex items-center gap-2"><FaCheck className="text-blue-600" /> SSO / SAML &amp; Audit Logs</li>
                <li className="flex items-center gap-2"><FaCheck className="text-blue-600" /> Priority Support SLA</li>
                <li className="flex items-center gap-2"><FaCheck className="text-blue-600" /> Free Migration Concierge</li>
              </ul>
            </div>
            <div className="md:col-span-5 bg-white border border-slate-200 rounded-xl p-6 text-center shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">${pricePerSeat} / seat / mo</p>
              <p className="text-4xl font-extrabold text-[#111827] mb-1">${monthlyEstimate.toLocaleString()}</p>
              <p className="text-xs text-slate-500 mb-5">estimated monthly total ({billing})</p>
              <button type="button" onClick={() => toast.success(`14-day Business trial activated for ${seats} seats!`)} className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider transition">
                Start 14-Day Free Trial
              </button>
            </div>
          </div>
        </section>

        {/* Security Trust Bar */}
        <section className="bg-[#111827] text-white py-10 px-4">
          <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-8 text-xs font-bold uppercase tracking-wider text-slate-300">
            <span className="inline-flex items-center gap-2"><FaShieldAlt className="text-blue-400" /> SOC 2 Type II</span>
            <span className="inline-flex items-center gap-2"><FaLock className="text-blue-400" /> ISO 27001 Certified</span>
            <span className="inline-flex items-center gap-2"><FaGlobe className="text-blue-400" /> GDPR Compliant</span>
            <span className="inline-flex items-center gap-2"><FaCheck className="text-emerald-400" /> 99.99% Uptime SLA</span>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
          <h2 className="text-3xl font-extrabold text-center mb-8">Frequently asked questions</h2>
          <div className="border-t border-slate-200">
            {FAQS.map((item, idx) => {
              const open = openFaq === idx;
              return (
                <div key={item.q} className="border-b border-slate-200">
                  <button type="button" onClick={() => setOpenFaq(open ? -1 : idx)} className="w-full py-4 flex items-center justify-between text-left gap-3">
                    <span className="text-sm font-bold text-slate-900">{item.q}</span>
                    {open ? <FaChevronUp className="text-xs text-slate-400" /> : <FaChevronDown className="text-xs text-slate-400" />}
                  </button>
                  {open && <p className="pb-4 text-sm text-slate-600 leading-relaxed">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="bg-[#F7F7F5] border-t border-slate-200 py-8 px-4 sm:px-6 text-xs text-slate-500">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-extrabold text-[#111827] text-sm">FlowDeck</span>
          <div className="flex flex-wrap gap-5">
            <a href="#tour" className="hover:text-blue-600">Product</a>
            <a href="#compare" className="hover:text-blue-600">Compare</a>
            <a href="#pricing" className="hover:text-blue-600">Pricing</a>
            <Link to="/projects/saas-landing" className="hover:text-blue-600">Case Study</Link>
            <Link to="/projects" className="hover:text-blue-600">All Projects</Link>
          </div>
          <span>© 2026 FlowDeck Inc.</span>
        </div>
      </footer>
    </div>
  );
};

export default SaasLandingDemo;
