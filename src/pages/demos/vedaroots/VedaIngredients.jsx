import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import { INGREDIENTS, VEDA_IMAGES } from './vedaData';

const VedaIngredients = () => {
  return (
    <div className="py-12 lg:py-16 bg-[#FBF8F3] min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-center mb-14">
          <div className="lg:col-span-6">
            <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#B88A44]">Traceable Sourcing</span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#2F4234] mt-2 mb-4">
              Botanical Glossary
            </h1>
            <p className="text-sm text-[#5C675E] leading-relaxed">
              Every herb is harvested in peak season from regenerative partner farms across Kashmir, Kannauj, Kerala, Madhya Pradesh, and Kutch — slow-infused without synthetic shortcuts.
            </p>
          </div>
          <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-[#2F4234]/10 shadow-lg">
            <img src={VEDA_IMAGES.spa} alt="Traceable Ayurvedic raw botanicals" className="w-full h-64 object-cover" />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {INGREDIENTS.map((ing) => (
            <div key={ing.name} className="bg-white rounded-2xl border border-[#2F4234]/10 p-7">
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A46450]">{ing.origin}</div>
              <h2 className="font-serif text-2xl font-bold text-[#2F4234] mt-1">{ing.name}</h2>
              <div className="text-xs italic text-[#667268] mb-3">{ing.sanskrit}</div>
              <p className="text-xs text-[#5C675E] leading-relaxed">{ing.benefit}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/demos/vedaroots/shop"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#2F4234] hover:bg-[#3F5745] text-white text-xs font-bold uppercase tracking-widest transition"
          >
            Explore Formulations <FaArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default VedaIngredients;
