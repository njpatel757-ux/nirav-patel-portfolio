import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { FaRocket, FaCode, FaCoffee, FaMagic, FaBolt, FaHeart } from 'react-icons/fa';

const messages = [
  { icon: FaRocket, text: "Launching awesomeness...", color: "from-purple-500 to-pink-500" },
  { icon: FaCode, text: "Compiling magic...", color: "from-blue-500 to-cyan-500" },
  { icon: FaCoffee, text: "Brewing perfection...", color: "from-orange-500 to-red-500" },
  { icon: FaMagic, text: "Sprinkling pixels...", color: "from-green-500 to-emerald-500" },
  { icon: FaBolt, text: "Charging up...", color: "from-yellow-500 to-orange-500" },
  { icon: FaHeart, text: "Loading with love...", color: "from-pink-500 to-rose-500" }
];

const LazyLoader = () => {
  const [show, setShow] = useState(true);
  const randomMessage = messages[Math.floor(Math.random() * messages.length)];
  const Icon = randomMessage.icon;

  useEffect(() => {
    // Minimum display time of 1.5 seconds
    const timer = setTimeout(() => {
      setShow(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center z-50">
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }} 
        animate={{ opacity: 1, scale: 1 }} 
        className="text-center"
      >
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            rotate: { duration: 2, repeat: Infinity, ease: "linear" },
            scale: { duration: 1, repeat: Infinity }
          }}
          className={`w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-6 bg-gradient-to-br ${randomMessage.color} rounded-2xl flex items-center justify-center shadow-2xl`}
        >
          <Icon className="text-4xl sm:text-5xl text-white" />
        </motion.div>
        
        <motion.h2 
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3"
        >
          {randomMessage.text}
        </motion.h2>
        
        <div className="flex gap-2 justify-center">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
              className={`w-3 h-3 rounded-full bg-gradient-to-br ${randomMessage.color}`}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default LazyLoader;
