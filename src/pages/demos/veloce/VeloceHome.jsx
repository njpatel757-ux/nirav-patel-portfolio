import { Link } from 'react-router-dom';
import { FaArrowRight, FaTerminal, FaShieldAlt, FaCheckCircle, FaCodeBranch } from 'react-icons/fa';
import { CASE_STUDIES } from './veloceData';

const VeloceHome = () => {
  return (
    <div className="bg-[#09090B] text-zinc-100">
      {/* Crisp Architectural Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-16 border-b border-zinc-800/80">
        <div className="max-w-3xl">
          <Link
            to="/demos/veloce-ai/playground"
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-zinc-300 hover:border-zinc-600 transition mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            v3.2 Engine — Deterministic Eval Gates
            <FaArrowRight className="text-[9px] text-zinc-500" />
          </Link>
          <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-0.03em] leading-[1.05] text-white mb-6">
            The operating system for production AI agents.
          </h1>
          <p className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-2xl mb-8">
            Build, trace, evaluate, and govern multi-step autonomous workflows with human-in-the-loop approvals, private RAG grounding, and strict latency SLAs.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/demos/veloce-ai/playground"
              className="px-5 py-2.5 rounded-md bg-white text-[#09090B] text-xs font-semibold hover:bg-zinc-200 transition inline-flex items-center gap-2"
            >
              Open Playground <FaArrowRight className="text-[10px]" />
            </Link>
            <Link
              to="/demos/veloce-ai/docs"
              className="px-5 py-2.5 rounded-md border border-zinc-800 text-zinc-200 text-xs font-medium hover:border-zinc-600 hover:bg-zinc-900 transition"
            >
              Read API Docs
            </Link>
          </div>
        </div>

        {/* Product Trace Window Mockup */}
        <div className="mt-14 rounded-xl border border-zinc-800 bg-[#0E0E11] overflow-hidden shadow-2xl">
          <div className="px-4 py-2.5 border-b border-zinc-800 flex items-center justify-between text-[11px] font-mono text-zinc-500">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
              <span className="ml-2 text-zinc-400">trace_id: run_9f4c2a1b</span>
            </div>
            <span className="text-emerald-400">200 OK · 1.18s</span>
          </div>
          <div className="p-5 sm:p-6 grid sm:grid-cols-4 gap-3 font-mono text-xs">
            {[
              ['01', 'enrich.company', '240ms', 'Series B · 240 seats'],
              ['02', 'score.intent', '310ms', 'score: 94 / 100'],
              ['03', 'draft.response', '420ms', 'cited 2 case studies'],
              ['04', 'crm.sync', '210ms', 'HubSpot Deal #8841'],
            ].map(([idx, name, ms, note]) => (
              <div key={idx} className="p-3.5 rounded-lg bg-[#09090B] border border-zinc-800/90">
                <div className="flex justify-between text-[10px] text-zinc-500 mb-1.5">
                  <span>{idx}</span>
                  <span className="text-emerald-400">{ms}</span>
                </div>
                <p className="text-zinc-100 font-semibold mb-1">{name}</p>
                <p className="text-[11px] text-zinc-400">{note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architectural 3-Column Capabilities */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20 border-b border-zinc-800/80 grid md:grid-cols-3 gap-10">
        <div>
          <FaTerminal className="text-zinc-300 text-lg mb-4" />
          <h2 className="text-base font-semibold text-white mb-2">Traceable Execution</h2>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Every tool call, token cost, retrieval citation, and latency span is logged deterministically for instant debugging.
          </p>
        </div>
        <div>
          <FaShieldAlt className="text-zinc-300 text-lg mb-4" />
          <h2 className="text-base font-semibold text-white mb-2">Human-in-the-Loop Gates</h2>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Pause irreversible actions — refunds, ledger writes, outbound messages — until an operator approves inside Slack.
          </p>
        </div>
        <div>
          <FaCodeBranch className="text-zinc-300 text-lg mb-4" />
          <h2 className="text-base font-semibold text-white mb-2">CI Regression Evals</h2>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Gate prompt and model upgrades against golden datasets so accuracy never silently drifts in production.
          </p>
        </div>
      </section>

      {/* Customers Strip */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2">Customer Outcomes</p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-white">Deployed where reliability matters</h2>
          </div>
          <Link to="/demos/veloce-ai/solutions" className="text-xs text-zinc-300 hover:text-white inline-flex items-center gap-1.5">
            All case studies <FaArrowRight className="text-[10px]" />
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {CASE_STUDIES.slice(0, 2).map((cs) => (
            <Link
              key={cs.id}
              to="/demos/veloce-ai/solutions"
              className="p-6 rounded-xl border border-zinc-800 bg-[#0E0E11] hover:border-zinc-600 transition flex flex-col justify-between"
            >
              <div>
                <p className="text-[11px] font-mono text-zinc-500 mb-2">{cs.company} · {cs.industry}</p>
                <h3 className="text-lg font-medium text-white mb-3">{cs.headline}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{cs.after}</p>
              </div>
              <p className="mt-5 pt-4 border-t border-zinc-800/80 text-xs font-mono text-emerald-400 inline-flex items-center gap-1.5">
                <FaCheckCircle /> {cs.metric}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Metrics & Integrations */}
      <section className="border-t border-zinc-800/80 bg-[#0E0E11] py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-zinc-800 text-center">
            {[
              ['99.95%', 'Trailing API Uptime'],
              ['< 1.2s', 'Median Trace Latency'],
              ['14M+', 'Agent Runs / Month'],
              ['SOC 2 II', 'Certified Isolation'],
            ].map(([val, lbl]) => (
              <div key={lbl}>
                <p className="text-2xl sm:text-3xl font-semibold text-white font-mono">{val}</p>
                <p className="text-[11px] text-zinc-500 mt-1">{lbl}</p>
              </div>
            ))}
          </div>

          <div className="pt-12 text-center">
            <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-5">Works with your existing stack</p>
            <div className="flex flex-wrap justify-center gap-3">
              {['Slack', 'HubSpot', 'Stripe', 'Linear', 'PostgreSQL', 'Notion', 'GitHub'].map((tool) => (
                <span key={tool} className="px-4 py-2 rounded-md border border-zinc-800 bg-[#09090B] text-xs font-mono text-zinc-300">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-4">Ship your first traced agent this week.</h2>
        <p className="text-sm text-zinc-400 max-w-xl mx-auto mb-8">
          Explore the interactive sandbox or book a technical architecture review with our engineering team.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/demos/veloce-ai/playground" className="px-6 py-3 rounded-md bg-white text-[#09090B] text-xs font-semibold hover:bg-zinc-200 transition">
            Open Playground
          </Link>
          <Link to="/demos/veloce-ai/pricing#book-audit" className="px-6 py-3 rounded-md border border-zinc-700 text-zinc-200 text-xs font-medium hover:border-zinc-500 transition">
            Book Architecture Audit
          </Link>
        </div>
      </section>
    </div>
  );
};

export default VeloceHome;
