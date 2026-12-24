import { useState } from 'react';
import toast from 'react-hot-toast';
import { FaCopy } from 'react-icons/fa';
import { DOC_SECTIONS } from './veloceData';

const LANGS = [
  { key: 'curl', label: 'cURL' },
  { key: 'ts', label: 'TypeScript' },
  { key: 'python', label: 'Python' },
];

const VeloceDocs = () => {
  const [sectionKey, setSectionKey] = useState('quickstart');
  const [lang, setLang] = useState('ts');

  const section = DOC_SECTIONS[sectionKey];
  const code = section.snippets[lang];

  const handleCopy = () => {
    navigator.clipboard?.writeText(code);
    toast.success('Snippet copied to clipboard.');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 grid md:grid-cols-12 gap-10">
      {/* Sidebar Nav */}
      <aside className="md:col-span-3 space-y-1">
        <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 px-3 mb-3">API Reference</p>
        {Object.entries(DOC_SECTIONS).map(([key, sec]) => (
          <button
            key={key}
            type="button"
            onClick={() => setSectionKey(key)}
            className={`w-full text-left px-3 py-2 rounded-md text-xs transition ${
              sectionKey === key
                ? 'bg-zinc-900 text-white font-medium border border-zinc-800'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            {sec.title}
          </button>
        ))}
      </aside>

      {/* Main Content */}
      <div className="md:col-span-9">
        <p className="text-xs font-mono text-zinc-500 mb-2">v1 · REST &amp; SDK</p>
        <h1 className="text-3xl font-semibold text-white mb-3">{section.title}</h1>
        <p className="text-sm text-zinc-400 leading-relaxed mb-8 max-w-2xl">{section.desc}</p>

        <div className="rounded-xl border border-zinc-800 bg-[#0E0E11] overflow-hidden">
          <div className="px-4 py-2 border-b border-zinc-800 flex items-center justify-between">
            <div className="flex gap-1">
              {LANGS.map((l) => (
                <button
                  key={l.key}
                  type="button"
                  onClick={() => setLang(l.key)}
                  className={`px-3 py-1.5 rounded text-xs font-mono transition ${
                    lang === l.key ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white"
            >
              <FaCopy className="text-[10px]" /> Copy
            </button>
          </div>
          <pre className="p-5 text-xs sm:text-sm font-mono text-zinc-200 overflow-x-auto leading-relaxed">
            {code}
          </pre>
        </div>

        <div className="mt-8 p-5 rounded-xl border border-zinc-800 bg-[#0E0E11] text-xs text-zinc-400 space-y-2">
          <p className="text-zinc-200 font-semibold">Security &amp; Authentication</p>
          <p>All requests require HTTPS and a scoped bearer token (`VELOCE_API_KEY`). Webhook payloads are signed using HMAC-SHA256 via the `x-veloce-signature` header.</p>
        </div>
      </div>
    </div>
  );
};

export default VeloceDocs;
