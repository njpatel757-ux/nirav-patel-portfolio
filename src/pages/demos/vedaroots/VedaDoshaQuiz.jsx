import { useState } from 'react';
import { FaLeaf, FaRedo, FaShoppingBag } from 'react-icons/fa';
import { DOSHA_QUESTIONS, DOSHA_PROFILES, VEDA_PRODUCTS, FORMAT_INR } from './vedaData';

const VedaDoshaQuiz = ({ onAddToCart }) => {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState({ Vata: 0, Pitta: 0, Kapha: 0 });
  const [done, setDone] = useState(false);

  const handleAnswer = (dosha) => {
    const next = { ...scores, [dosha]: scores[dosha] + 1 };
    setScores(next);
    if (step + 1 < DOSHA_QUESTIONS.length) {
      setStep(step + 1);
    } else {
      setDone(true);
    }
  };

  const reset = () => {
    setStep(0);
    setScores({ Vata: 0, Pitta: 0, Kapha: 0 });
    setDone(false);
  };

  const dominant = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  const profile = DOSHA_PROFILES[dominant];
  const recommended = VEDA_PRODUCTS.filter((p) => profile.recommendedIds.includes(p.id));

  return (
    <div className="py-14 lg:py-20 bg-[#FBF8F3] min-h-[80vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.24em] text-[#B88A44]">
            <FaLeaf /> Personalized Diagnosis
          </span>
          <h1 className="font-serif text-4xl font-bold text-[#2F4234] mt-2">
            Discover Your Ayurvedic Dosha
          </h1>
        </div>

        {!done ? (
          <div className="bg-white rounded-3xl border border-[#2F4234]/10 p-8 sm:p-10 shadow-sm">
            <div className="flex justify-between text-xs font-bold text-[#667268] mb-3">
              <span>Question {step + 1} of {DOSHA_QUESTIONS.length}</span>
              <span className="text-[#B88A44]">{Math.round(((step + 1) / DOSHA_QUESTIONS.length) * 100)}%</span>
            </div>
            <div className="h-2 bg-[#EEF2EA] rounded-full mb-8 overflow-hidden">
              <div
                className="h-full bg-[#2F4234] transition-all duration-300"
                style={{ width: `${((step + 1) / DOSHA_QUESTIONS.length) * 100}%` }}
              />
            </div>

            <h2 className="font-serif text-2xl font-bold text-[#2F4234] mb-6">
              {DOSHA_QUESTIONS[step].q}
            </h2>
            <div className="space-y-3">
              {DOSHA_QUESTIONS[step].options.map((opt) => (
                <button
                  key={opt.label}
                  onClick={() => handleAnswer(opt.dosha)}
                  className="w-full text-left px-5 py-4 rounded-2xl border border-[#2F4234]/15 bg-[#FBF8F3] hover:bg-[#2F4234] hover:text-white text-sm font-semibold transition"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-[#2F4234]/10 p-8 sm:p-10 shadow-xl text-center">
            <span className="inline-block px-4 py-1 rounded-full bg-[#EEF2EA] text-[#2F4234] text-xs font-bold uppercase tracking-widest mb-3">
              Your Primary Profile
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2F4234] mb-3">{profile.title}</h2>
            <p className="text-sm text-[#5C675E] max-w-lg mx-auto mb-8 leading-relaxed">{profile.summary}</p>

            <div className="grid sm:grid-cols-2 gap-5 text-left mb-8">
              {recommended.map((p) => (
                <div key={p.id} className="bg-[#FBF8F3] rounded-2xl border border-[#2F4234]/10 p-4 flex gap-4 items-center">
                  <img src={p.image} alt={p.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="font-serif font-bold text-sm text-[#2F4234] truncate">{p.name}</div>
                    <div className="text-xs font-bold text-[#B88A44] tabular-nums">{FORMAT_INR(p.price)}</div>
                    <button
                      onClick={() => onAddToCart(p)}
                      className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-[#2F4234] underline hover:text-[#B88A44]"
                    >
                      <FaShoppingBag className="w-3 h-3" /> Add to Bag
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={() => recommended.forEach((p) => onAddToCart(p))}
                className="px-7 py-3.5 rounded-full bg-[#2F4234] hover:bg-[#3F5745] text-white text-xs font-bold uppercase tracking-widest inline-flex items-center gap-2 transition"
              >
                <FaShoppingBag /> Add Full Ritual to Bag
              </button>
              <button
                onClick={reset}
                className="px-6 py-3.5 rounded-full border border-[#2F4234]/25 text-[#2F4234] text-xs font-bold uppercase tracking-widest inline-flex items-center gap-2"
              >
                <FaRedo className="w-3 h-3" /> Retake Quiz
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VedaDoshaQuiz;
