import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  FaArrowLeft,
  FaRobot,
  FaBolt,
  FaDatabase,
  FaHeadset,
  FaChartLine,
  FaCogs,
  FaPlay,
  FaCheckCircle,
  FaTimes,
  FaCalculator,
} from 'react-icons/fa';
import SEO from '../../components/common/SEO';
import Tilt3DCard from '../../components/common/Tilt3DCard';

const BENTO_ITEMS = [
  {
    id: 'voice',
    icon: FaHeadset,
    title: 'Autonomous Voice Agents',
    metric: '1.2s Latency',
    span: 'md:col-span-2',
    accent: 'from-cyan-500/20 to-violet-500/10',
    desc: 'Human-like inbound & outbound AI callers that qualify leads, book calendar slots, and sync transcripts directly into your CRM.',
  },
  {
    id: 'workflow',
    icon: FaBolt,
    title: 'Workflow Orchestration',
    metric: '14× Faster',
    span: '',
    accent: 'from-violet-500/20 to-cyan-500/5',
    desc: 'Event-driven automations linking Slack, HubSpot, Stripe, and Notion with zero brittle scripts.',
  },
  {
    id: 'rag',
    icon: FaDatabase,
    title: 'Enterprise RAG Core',
    metric: '99.2% Citation',
    span: '',
    accent: 'from-cyan-500/15 to-emerald-500/10',
    desc: 'Private vector knowledge bases grounded in your internal SOPs, contracts, and product docs.',
  },
  {
    id: 'support',
    icon: FaRobot,
    title: '24/7 Support Resolution',
    metric: '78% Deflected',
    span: 'md:col-span-2',
    accent: 'from-violet-500/15 to-cyan-500/15',
    desc: 'Multi-channel support agents resolving billing, shipping, and account queries end-to-end with seamless human handoff.',
  },
  {
    id: 'revops',
    icon: FaChartLine,
    title: 'Revenue Intelligence',
    metric: '+34% Pipeline',
    span: '',
    accent: 'from-cyan-500/15 to-blue-500/10',
    desc: 'Automated deal-risk alerts, enrichment scoring, and executive forecast summaries.',
  },
  {
    id: 'finetune',
    icon: FaCogs,
    title: 'Custom Model Ops',
    metric: 'SOC 2 Ready',
    span: 'md:col-span-2',
    accent: 'from-indigo-500/20 to-violet-500/10',
    desc: 'Prompt evaluation harnesses, guardrail policies, and cost-optimized routing across frontier LLMs.',
  },
];

const WORKFLOWS = {
  lead: {
    label: 'Lead Qualification',
    steps: [
      { stage: 'Trigger', detail: 'New inbound form received from Acme Corp (VP Operations).' },
      { stage: 'Enrich', detail: 'Pulled headcount (240), tech stack (HubSpot + Stripe), and Series B funding.' },
      { stage: 'Score', detail: 'Intent score: 94/100 · High-priority enterprise fit detected.' },
      { stage: 'Action', detail: 'Personalized email sent + calendar link proposed + Slack alert posted.' },
    ],
  },
  support: {
    label: 'Support Triage',
    steps: [
      { stage: 'Trigger', detail: 'Ticket #4821: "Duplicate invoice charge on annual renewal".' },
      { stage: 'Retrieve', detail: 'Matched Stripe charge history & refund policy from RAG knowledge base.' },
      { stage: 'Verify', detail: 'Confirmed duplicate capture of $1,200 within 14-minute window.' },
      { stage: 'Action', detail: 'Refund drafted for approval + customer notified with receipt ETA.' },
    ],
  },
  invoice: {
    label: 'Invoice Parsing',
    steps: [
      { stage: 'Trigger', detail: 'PDF vendor invoice uploaded to finance inbox (14 line items).' },
      { stage: 'Extract', detail: 'Parsed vendor tax ID, PO #8814, subtotal, and due date at 99.6% confidence.' },
      { stage: 'Reconcile', detail: 'Cross-checked amounts against approved purchase order in ERP.' },
      { stage: 'Action', detail: 'Booked to QuickBooks ledger & queued for Net-30 payment batch.' },
    ],
  },
};

const PLANS = [
  {
    name: 'Launch Sprint',
    monthly: 2900,
    annual: 2350,
    desc: 'Ideal for growing teams automating their first core workflow.',
    features: ['1 Production AI Agent', 'CRM / Slack Integrations', 'Weekly Prompt Tuning', 'Email & Slack Support'],
    featured: false,
  },
  {
    name: 'Scale Studio',
    monthly: 6400,
    annual: 5100,
    desc: 'Dedicated AI engineering pod shipping multi-agent systems.',
    features: ['Up to 5 AI Agents', 'Private RAG Knowledge Base', 'Evaluation & Guardrail Suite', 'Dedicated Solutions Architect'],
    featured: true,
  },
  {
    name: 'Enterprise',
    monthly: 12000,
    annual: 9600,
    desc: 'Full-stack transformation with custom model routing & SLAs.',
    features: ['Unlimited Workflows', 'VPC / On-Prem Deployment', '99.95% Uptime SLA', '24/7 Incident Response'],
    featured: false,
  },
];

const formatUSD = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

const VeloceAIDemo = () => {
  const [selectedWorkflow, setSelectedWorkflow] = useState('lead');
  const [activeStep, setActiveStep] = useState(0);
  const [billing, setBilling] = useState('annual');
  const [showModal, setShowModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('Scale Studio');
  const [callForm, setCallForm] = useState({ name: '', email: '', company: '', goal: '' });

  // ROI Calculator state
  const [teamSize, setTeamSize] = useState(12);
  const [hourlyRate, setHourlyRate] = useState(55);
  const [hoursPerWeek, setHoursPerWeek] = useState(8);
  const [automationPct, setAutomationPct] = useState(70);

  const roi = useMemo(() => {
    const annualHours = teamSize * hoursPerWeek * 50;
    const reclaimedHours = Math.round(annualHours * (automationPct / 100));
    const annualSavings = reclaimedHours * hourlyRate;
    const annualProgramCost = 5100 * 12;
    const paybackMonths = Math.max(1, Math.round((annualProgramCost / Math.max(1, annualSavings)) * 12 * 10) / 10);
    return { reclaimedHours, annualSavings, paybackMonths };
  }, [teamSize, hourlyRate, hoursPerWeek, automationPct]);

  const workflow = WORKFLOWS[selectedWorkflow];

  const handleRunSimulation = () => {
    setActiveStep((prev) => (prev + 1) % workflow.steps.length);
  };

  const handleCallSubmit = (e) => {
    e.preventDefault();
    toast.success(`Discovery call requested for ${selectedPlan}. Check ${callForm.email} for your invite.`);
    setCallForm({ name: '', email: '', company: '', goal: '' });
    setShowModal(false);
  };

  return (
    <div className="min-h-screen bg-[#06070D] text-slate-100 selection:bg-cyan-400 selection:text-[#06070D]">
      <SEO
        title="VELOCE AI | Autonomous AI SaaS & Automation Studio"
        description="Explore an interactive bento hover grid, live AI agent workflow simulator, real-time ROI calculator, and transparent automation pricing."
        keywords="ai automation agency demo, ai saas bento grid, workflow simulator, roi calculator"
      />

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#06070D]/90 backdrop-blur-md border-b border-cyan-400/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/projects/veloce-ai" className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-cyan-300 transition">
              <FaArrowLeft /> Case Study
            </Link>
            <span className="h-4 w-px bg-white/15" />
            <a href="#top" className="font-bold text-lg tracking-tight text-white">
              VELOCE<span className="text-cyan-400">.AI</span>
            </a>
          </div>
          <nav className="hidden md:flex items-center gap-7 text-xs uppercase tracking-widest text-slate-300">
            <a href="#capabilities" className="hover:text-cyan-300 transition">Capabilities</a>
            <a href="#simulator" className="hover:text-cyan-300 transition">Simulator</a>
            <a href="#roi" className="hover:text-cyan-300 transition">ROI</a>
            <a href="#pricing" className="hover:text-cyan-300 transition">Pricing</a>
          </nav>
          <button
            type="button"
            onClick={() => {
              setSelectedPlan('Scale Studio');
              setShowModal(true);
            }}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 text-[#06070D] text-xs font-bold uppercase tracking-wider hover:opacity-90 transition"
          >
            Book Audit
          </button>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative pt-16 pb-20 overflow-x-clip">
        <div className="pointer-events-none absolute -top-28 left-1/4 w-[600px] h-[360px] rounded-full bg-cyan-500/12 blur-[140px]" />
        <div className="pointer-events-none absolute top-10 right-1/4 w-[500px] h-[320px] rounded-full bg-violet-500/12 blur-[140px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-semibold uppercase tracking-widest mb-6">
            Production AI Systems · Shipped in 14 Days
          </span>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white max-w-4xl mx-auto leading-[1.08] mb-6">
            Replace Manual Ops With{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-violet-400">
              Autonomous AI Agents
            </span>
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed mb-10">
            We design, integrate, and monitor enterprise-grade AI workflows that qualify leads, resolve support tickets, and automate back-office ops around the clock.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => document.getElementById('simulator')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 text-[#06070D] font-bold text-sm uppercase tracking-wider hover:opacity-90 transition inline-flex items-center gap-2"
            >
              <FaPlay className="text-xs" /> Try Live Simulator
            </button>
            <button
              type="button"
              onClick={() => document.getElementById('roi')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-7 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white font-semibold text-sm hover:bg-white/10 transition"
            >
              Calculate Your ROI
            </button>
          </div>
        </div>
      </section>

      {/* Bento Hover Grid */}
      <section id="capabilities" className="py-20 border-t border-white/10 bg-[#080A12]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-cyan-400 mb-2">Core Stack</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">Interactive Capability Grid</h2>
            </div>
            <p className="text-sm text-slate-400 max-w-md">
              Hover any module for 3D depth and cyan-violet specular glare — engineered natively with React &amp; Framer Motion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {BENTO_ITEMS.map((item) => (
              <div key={item.id} className={item.span}>
                <Tilt3DCard
                  maxTilt={7}
                  glareColor="rgba(34, 211, 238, 0.18)"
                  className={`h-full rounded-2xl border border-white/10 bg-gradient-to-br ${item.accent} p-7 hover:border-cyan-400/40 transition-colors`}
                >
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-[#06070D]/80 border border-cyan-400/30 flex items-center justify-center">
                      <item.icon className="text-cyan-300 text-lg" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-semibold text-violet-300">
                      {item.metric}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
                </Tilt3DCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Workflow Simulator */}
      <section id="simulator" className="py-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.25em] text-violet-400 mb-2">Live Agent Preview</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Workflow Simulator</h2>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {Object.entries(WORKFLOWS).map(([key, wf]) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setSelectedWorkflow(key);
                  setActiveStep(0);
                }}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider border transition ${
                  selectedWorkflow === key
                    ? 'bg-cyan-400 text-[#06070D] border-cyan-400'
                    : 'bg-[#0D101B] text-slate-300 border-white/15 hover:border-cyan-400/50'
                }`}
              >
                {wf.label}
              </button>
            ))}
          </div>

          <div className="max-w-4xl mx-auto rounded-2xl border border-cyan-400/25 bg-[#0C0F1A] p-6 sm:p-8 shadow-2xl">
            <div className="grid sm:grid-cols-4 gap-4 mb-6">
              {workflow.steps.map((s, idx) => (
                <button
                  key={s.stage}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`text-left p-4 rounded-xl border transition ${
                    idx <= activeStep
                      ? 'bg-cyan-400/10 border-cyan-400/45 text-white'
                      : 'bg-[#06070D]/60 border-white/10 text-slate-500'
                  }`}
                >
                  <p className="text-[10px] uppercase tracking-widest text-cyan-300 font-bold mb-1">
                    0{idx + 1} · {s.stage}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-200">{s.detail}</p>
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
              <p className="text-xs text-slate-400 font-mono">
                STATUS: <span className="text-emerald-400">STEP {activeStep + 1}/{workflow.steps.length} ACTIVE</span> — {workflow.label}
              </p>
              <button
                type="button"
                onClick={handleRunSimulation}
                className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 text-[#06070D] text-xs font-bold uppercase tracking-wider hover:opacity-90 transition inline-flex items-center gap-2"
              >
                <FaPlay className="text-[10px]" /> Advance Step
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ROI Calculator */}
      <section id="roi" className="py-20 border-t border-white/10 bg-[#080A12]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-[#0D101B] border border-white/10 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-2">
              <FaCalculator className="text-cyan-400 text-xl" />
              <h2 className="text-2xl sm:text-3xl font-bold text-white">Automation ROI Calculator</h2>
            </div>
            <p className="text-sm text-slate-400 mb-8">
              Estimate annual savings and reclaimed team capacity from deploying autonomous AI workflows.
            </p>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-300">Operations Team Size</span>
                  <span className="font-semibold text-cyan-300">{teamSize} members</span>
                </div>
                <input type="range" min={2} max={100} value={teamSize} onChange={(e) => setTeamSize(Number(e.target.value))} className="w-full accent-cyan-400" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-300">Avg. Fully-Loaded Hourly Cost</span>
                  <span className="font-semibold text-cyan-300">${hourlyRate}/hr</span>
                </div>
                <input type="range" min={20} max={150} step={5} value={hourlyRate} onChange={(e) => setHourlyRate(Number(e.target.value))} className="w-full accent-cyan-400" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-300">Repetitive Hours / Person / Week</span>
                  <span className="font-semibold text-cyan-300">{hoursPerWeek} hrs</span>
                </div>
                <input type="range" min={2} max={25} value={hoursPerWeek} onChange={(e) => setHoursPerWeek(Number(e.target.value))} className="w-full accent-cyan-400" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-300">Automation Coverage</span>
                  <span className="font-semibold text-violet-300">{automationPct}%</span>
                </div>
                <input type="range" min={30} max={90} step={5} value={automationPct} onChange={(e) => setAutomationPct(Number(e.target.value))} className="w-full accent-violet-400" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-cyan-400/35 bg-gradient-to-br from-[#0F172A] to-[#110D24] p-6 sm:p-8 shadow-xl">
            <p className="text-xs uppercase tracking-[0.22em] text-cyan-300 mb-2">Projected Annual Impact</p>
            <p className="text-4xl sm:text-5xl font-bold text-white mb-6">{formatUSD(roi.annualSavings)}</p>
            <div className="grid grid-cols-2 gap-4 py-5 border-y border-white/10 mb-6">
              <div>
                <p className="text-xs text-slate-400 mb-1">Hours Reclaimed / Yr</p>
                <p className="text-2xl font-bold text-cyan-300">{roi.reclaimedHours.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-1">Est. Payback</p>
                <p className="text-2xl font-bold text-violet-300">{roi.paybackMonths} mo</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedPlan('Scale Studio');
                setShowModal(true);
              }}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 text-[#06070D] font-bold text-xs uppercase tracking-widest hover:opacity-90 transition"
            >
              Get Custom Automation Blueprint
            </button>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.25em] text-cyan-400 mb-2">Transparent Retainers</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5">Build Plans</h2>
            <div className="inline-flex items-center p-1 rounded-full bg-[#0D101B] border border-white/10">
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                className={`px-5 py-2 rounded-full text-xs font-bold transition ${billing === 'monthly' ? 'bg-cyan-400 text-[#06070D]' : 'text-slate-300'}`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBilling('annual')}
                className={`px-5 py-2 rounded-full text-xs font-bold transition ${billing === 'annual' ? 'bg-cyan-400 text-[#06070D]' : 'text-slate-300'}`}
              >
                Annual (Save 20%)
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {PLANS.map((plan) => (
              <Tilt3DCard
                key={plan.name}
                maxTilt={6}
                glareColor="rgba(34, 211, 238, 0.16)"
                className={`rounded-2xl p-7 border flex flex-col justify-between ${
                  plan.featured
                    ? 'bg-gradient-to-b from-cyan-500/15 to-[#0D101B] border-cyan-400/50 shadow-xl shadow-cyan-500/10'
                    : 'bg-[#0D101B] border-white/10'
                }`}
              >
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                  <p className="text-sm text-slate-400 mb-5">{plan.desc}</p>
                  <p className="text-4xl font-bold text-white mb-6">
                    {formatUSD(billing === 'annual' ? plan.annual : plan.monthly)}
                    <span className="text-sm font-normal text-slate-400"> /mo</span>
                  </p>
                  <ul className="space-y-3 text-sm text-slate-300 mb-8">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5">
                        <FaCheckCircle className="text-cyan-400 shrink-0" /> {feat}
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPlan(plan.name);
                    setShowModal(true);
                  }}
                  className={`w-full py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition ${
                    plan.featured
                      ? 'bg-gradient-to-r from-cyan-400 to-violet-500 text-[#06070D] hover:opacity-90'
                      : 'bg-white/5 border border-white/15 text-white hover:bg-white/10'
                  }`}
                >
                  Select {plan.name}
                </button>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      {/* Compact Single-Row Footer */}
      <footer className="border-t border-white/10 bg-[#04050A] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="font-bold tracking-tight text-white">
            VELOCE<span className="text-cyan-400">.AI</span>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-5">
            <a href="#capabilities" className="hover:text-cyan-300 transition">Capabilities</a>
            <a href="#simulator" className="hover:text-cyan-300 transition">Simulator</a>
            <a href="#roi" className="hover:text-cyan-300 transition">ROI</a>
            <a href="#pricing" className="hover:text-cyan-300 transition">Pricing</a>
            <Link to="/projects" className="hover:text-cyan-300 transition">All Projects</Link>
          </nav>
          <span>© 2026 Veloce AI Studio</span>
        </div>
      </footer>

      {/* Discovery Call Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0D101B] border border-cyan-400/35 rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-cyan-300 font-semibold">Discovery Audit</p>
                  <h3 className="text-2xl font-bold text-white mt-1">{selectedPlan}</h3>
                </div>
                <button type="button" aria-label="Close modal" onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white">
                  <FaTimes />
                </button>
              </div>
              <form onSubmit={handleCallSubmit} className="space-y-4">
                <input required type="text" placeholder="Full Name" value={callForm.name} onChange={(e) => setCallForm({ ...callForm, name: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[#06070D] border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400" />
                <input required type="email" placeholder="Work Email" value={callForm.email} onChange={(e) => setCallForm({ ...callForm, email: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[#06070D] border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400" />
                <input required type="text" placeholder="Company" value={callForm.company} onChange={(e) => setCallForm({ ...callForm, company: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[#06070D] border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400" />
                <textarea rows={2} placeholder="Top workflow you want to automate first" value={callForm.goal} onChange={(e) => setCallForm({ ...callForm, goal: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[#06070D] border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400" />
                <button type="submit" className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 text-[#06070D] font-bold text-xs uppercase tracking-widest hover:opacity-90 transition">
                  Confirm Discovery Call
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default VeloceAIDemo;
