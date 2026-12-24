import { useState } from 'react';
import { FaPlay, FaRedo, FaCheckCircle } from 'react-icons/fa';
import { WORKFLOW_TRACES } from './veloceData';

const VelocePlayground = () => {
  const [selectedKey, setSelectedKey] = useState('lead');
  const [stepIndex, setStepIndex] = useState(0);

  const trace = WORKFLOW_TRACES[selectedKey];
  const isComplete = stepIndex >= trace.steps.length - 1;

  const handleSelect = (key) => {
    setSelectedKey(key);
    setStepIndex(0);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-zinc-800">
        <div>
          <p className="text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2">Interactive Sandbox</p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">Workflow Playground</h1>
          <p className="text-sm text-zinc-400 mt-2">
            Step through deterministic agent traces, tool invocations, and structured JSON output payloads.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {Object.entries(WORKFLOW_TRACES).map(([key, wf]) => (
            <button
              key={key}
              type="button"
              onClick={() => handleSelect(key)}
              className={`px-3.5 py-2 rounded-md text-xs font-medium border transition ${
                selectedKey === key
                  ? 'bg-white text-[#09090B] border-white'
                  : 'bg-[#0E0E11] text-zinc-400 border-zinc-800 hover:text-white'
              }`}
            >
              {wf.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Execution Split Pane */}
      <div className="grid lg:grid-cols-12 gap-6 mt-8">
        {/* Left: Input + Step Controls */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-xl border border-zinc-800 bg-[#0E0E11] p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono text-zinc-400">input.json</span>
              <span className="text-[11px] font-mono text-zinc-500">{trace.model}</span>
            </div>
            <pre className="text-xs font-mono text-zinc-300 bg-[#09090B] p-4 rounded-lg border border-zinc-800/80 overflow-x-auto">
              {JSON.stringify(trace.input, null, 2)}
            </pre>
            <div className="flex gap-2 mt-4">
              <button
                type="button"
                onClick={() => setStepIndex((i) => Math.min(trace.steps.length - 1, i + 1))}
                className="flex-1 py-2.5 rounded-md bg-white text-[#09090B] text-xs font-semibold hover:bg-zinc-200 transition inline-flex items-center justify-center gap-2"
              >
                <FaPlay className="text-[10px]" /> {isComplete ? 'Completed' : 'Run Next Step'}
              </button>
              <button
                type="button"
                onClick={() => setStepIndex(0)}
                className="px-3.5 py-2.5 rounded-md border border-zinc-700 text-zinc-300 text-xs hover:text-white hover:border-zinc-500 inline-flex items-center gap-1.5"
              >
                <FaRedo className="text-[10px]" /> Reset
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-[#0E0E11] p-5">
            <div className="flex justify-between text-xs font-mono mb-3">
              <span className="text-zinc-400">output.json</span>
              <span className={isComplete ? 'text-emerald-400' : 'text-zinc-500'}>
                {isComplete ? `${trace.latency} · ${trace.cost}` : 'awaiting final step...'}
              </span>
            </div>
            <pre className={`text-xs font-mono p-4 rounded-lg border border-zinc-800/80 overflow-x-auto bg-[#09090B] ${isComplete ? 'text-emerald-300' : 'text-zinc-600'}`}>
              {isComplete ? JSON.stringify(trace.output, null, 2) : '// Step through the trace to inspect output'}
            </pre>
          </div>
        </div>

        {/* Right: Execution Span Log */}
        <div className="lg:col-span-7 rounded-xl border border-zinc-800 bg-[#0E0E11] p-5">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-zinc-800 text-xs font-mono">
            <span className="text-white font-semibold">{trace.name}</span>
            <span className="text-zinc-500">Step {stepIndex + 1} / {trace.steps.length}</span>
          </div>
          <div className="space-y-3">
            {trace.steps.map((step, idx) => {
              const reached = idx <= stepIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setStepIndex(idx)}
                  className={`w-full text-left p-4 rounded-lg border transition font-mono ${
                    reached
                      ? 'bg-[#09090B] border-zinc-700 text-zinc-100'
                      : 'bg-[#09090B]/40 border-zinc-800/70 text-zinc-600'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="inline-flex items-center gap-2 font-semibold">
                      <FaCheckCircle className={reached ? 'text-emerald-400' : 'text-zinc-700'} />
                      {step.name}
                    </span>
                    <span className="text-[11px]">
                      {reached ? `${step.status} · ${step.ms}` : 'pending'}
                    </span>
                  </div>
                  <p className={`text-xs font-sans ${reached ? 'text-zinc-400' : 'text-zinc-600'}`}>{step.detail}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VelocePlayground;
