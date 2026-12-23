import { motion } from 'framer-motion';

export const DeviceMockup = ({ src, alt, device = 'laptop', className = '' }) => {
  const devices = {
    laptop: {
      wrapper: 'relative w-full max-w-4xl mx-auto',
      screen: 'relative bg-gray-900 rounded-t-xl p-2',
      image: 'w-full rounded-lg',
      base: 'h-6 bg-gray-800 rounded-b-xl relative',
      notch: 'absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-2 bg-gray-700 rounded-t-lg'
    },
    tablet: {
      wrapper: 'relative w-full max-w-md mx-auto',
      screen: 'bg-gray-900 rounded-2xl p-3 shadow-2xl',
      image: 'w-full rounded-xl',
      base: null,
      notch: null
    },
    phone: {
      wrapper: 'relative w-full max-w-xs mx-auto',
      screen: 'bg-gray-900 rounded-3xl p-2 shadow-2xl',
      image: 'w-full rounded-2xl',
      base: null,
      notch: 'absolute top-2 left-1/2 transform -translate-x-1/2 w-20 h-5 bg-black rounded-full'
    }
  };

  const config = devices[device];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`${config.wrapper} ${className}`}
    >
      <div className={config.screen}>
        {config.notch && <div className={config.notch}></div>}
        <img src={src} alt={alt} className={config.image} loading="lazy" />
      </div>
      {config.base && (
        <div className={config.base}>
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-2 bg-gray-700 rounded-t-lg"></div>
        </div>
      )}
    </motion.div>
  );
};
