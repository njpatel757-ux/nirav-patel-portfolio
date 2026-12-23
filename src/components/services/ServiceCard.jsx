import { motion } from 'framer-motion';
import { FaCode, FaReact, FaShoppingCart, FaRocket, FaPaintBrush, FaChartLine, FaCheck } from 'react-icons/fa';

const iconMap = {
  FaCode,
  FaReact,
  FaShoppingCart,
  FaRocket,
  FaPaintBrush,
  FaChartLine,
};

const ServiceCard = ({ service, index }) => {
  const Icon = iconMap[service.icon] || FaCode;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ delay: index * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -5 }}
      className="h-full"
    >
      <div className="h-full flex flex-col bg-[#101627]/90 border border-indigo-200/[0.11] hover:border-amber-300/35 rounded-2xl p-7 transition-all duration-300 shadow-xl shadow-black/30">
        <div className="w-12 h-12 bg-gradient-to-br from-indigo-500/20 to-amber-400/15 border border-indigo-300/25 rounded-xl flex items-center justify-center mb-6">
          <Icon className="w-5 h-5 text-amber-200" />
        </div>

        <h3 className="text-lg font-semibold text-white mb-2.5">{service.title}</h3>

        <p className="text-zinc-400 text-sm leading-relaxed mb-6">
          {service.description}
        </p>

        <ul className="space-y-2.5 mb-6 flex-grow">
          {service.features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-300">
              <FaCheck className="text-amber-300 text-xs mt-1 flex-shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="pt-5 border-t border-indigo-200/[0.1]">
          <p className="text-lg font-semibold bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent tracking-tight">
            {service.pricing}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
