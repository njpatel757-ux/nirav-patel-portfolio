import { motion } from 'framer-motion';

export const FloatingScreenshot = ({ src, alt, rotation = 0, delay = 0, className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateZ: rotation }}
      whileInView={{ opacity: 1, y: 0, rotateZ: rotation }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay }}
      whileHover={{ y: -10, rotateZ: rotation + 2, scale: 1.02 }}
      className={`relative ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="relative bg-white dark:bg-gray-800 rounded-xl shadow-2xl overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-8 bg-gray-100 dark:bg-gray-700 flex items-center px-3 gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <div className="pt-8">
          <img src={src} alt={alt} className="w-full" loading="lazy" />
        </div>
      </div>
      <div className="absolute -inset-4 bg-gradient-to-r from-primary-500/20 to-accent-500/20 blur-2xl -z-10 opacity-50"></div>
    </motion.div>
  );
};
