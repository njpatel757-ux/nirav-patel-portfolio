import { motion } from 'framer-motion';

const Card = ({
  children,
  className = '',
  hover = true,
  padding = 'p-6',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      whileHover={hover ? { y: -4 } : {}}
      className={`bg-[#101627]/90 text-slate-100 border border-indigo-200/[0.11] hover:border-amber-300/35 rounded-2xl shadow-xl shadow-black/25 transition-colors duration-300 ${padding} ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default Card;
