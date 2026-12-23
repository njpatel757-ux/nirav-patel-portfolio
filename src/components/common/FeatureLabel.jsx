import { motion } from 'framer-motion';

export const FeatureLabel = ({ text, position = 'top-right', color = 'primary' }) => {
  const positions = {
    'top-right': 'top-4 right-4',
    'top-left': 'top-4 left-4',
    'bottom-right': 'bottom-4 right-4',
    'bottom-left': 'bottom-4 left-4'
  };

  const colors = {
    primary: 'bg-primary-600',
    accent: 'bg-accent-600',
    orange: 'bg-orange-600',
    blue: 'bg-blue-600',
    green: 'bg-green-600'
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.3 }}
      className={`absolute ${positions[position]} ${colors[color]} text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-lg z-10`}
    >
      {text}
    </motion.div>
  );
};
