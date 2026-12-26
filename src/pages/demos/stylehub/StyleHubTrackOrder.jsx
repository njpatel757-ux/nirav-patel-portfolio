import { useState } from 'react';
import toast from 'react-hot-toast';
import { FaBoxOpen, FaCheckCircle } from 'react-icons/fa';
import { SAMPLE_TRACKING } from './stylehubData';

const STEPS = ['Order Confirmed', 'Packed & Processing', 'In Transit', 'Delivered'];

const StyleHubTrackOrder = () => {
  const [orderId, setOrderId] = useState('ORD-9040');
  const [result, setResult] = useState(SAMPLE_TRACKING['ORD-9040']);

  const handleTrack = (e) => {
    e.preventDefault();
    const id = orderId.trim().toUpperCase();
    const found = SAMPLE_TRACKING[id];
    if (!found) {
      toast.error('Order not found. Try ORD-9041, ORD-9040, or ORD-9039.');
      return;
    }
    setResult({ id, ...found });
  };

  return (
    <div className="bg-[#F7F5F2] min-h-[70vh] py-16 px-4">
      <div className="max-w-2xl mx-auto bg-white border border-stone-200 p-6 sm:p-10">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#8B1E5B] mb-2">
          <FaBoxOpen /> Live Tracking
        </div>
        <h1 className="text-3xl font-black mb-2">Track Your Order</h1>
        <p className="text-sm text-stone-500 mb-6">Enter your StyleHub Order ID (sample IDs: ORD-9041, ORD-9040, ORD-9039).</p>

        <form onSubmit={handleTrack} className="flex gap-2 mb-8">
          <input
            type="text"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="e.g. ORD-9040"
            className="flex-1 px-4 py-3 border border-stone-300 font-mono text-sm uppercase text-stone-900"
          />
          <button type="submit" className="px-6 py-3 bg-[#141414] hover:bg-[#8B1E5B] text-white text-xs font-bold uppercase tracking-wider transition">
            Track
          </button>
        </form>

        {result && (
          <div className="space-y-6 border-t border-stone-200 pt-6">
            <div className="flex flex-wrap justify-between gap-2 text-sm">
              <span>Status: <strong className="text-[#8B1E5B]">{result.status}</strong></span>
              <span>ETA: <strong>{result.eta}</strong></span>
              <span>Carrier: <strong>{result.carrier}</strong></span>
            </div>

            <div className="grid sm:grid-cols-4 gap-3">
              {STEPS.map((label, idx) => {
                const done = idx <= result.step;
                return (
                  <div key={label} className={`p-3 border text-xs ${done ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-stone-50 border-stone-200 text-stone-400'}`}>
                    <FaCheckCircle className={`mb-1.5 ${done ? 'text-emerald-600' : 'text-stone-300'}`} />
                    <p className="font-bold">{label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StyleHubTrackOrder;
