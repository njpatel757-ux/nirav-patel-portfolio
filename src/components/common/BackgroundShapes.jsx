import { motion } from 'framer-motion';

export const BackgroundShapes = ({ color = 'primary' }) => {
  const colors = {
    primary: 'bg-primary-500/10',
    accent: 'bg-accent-500/10',
    orange: 'bg-orange-500/10',
    blue: 'bg-blue-500/10',
    purple: 'bg-purple-500/10',
    green: 'bg-green-500/10'
  };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        className={`absolute top-20 -right-20 w-96 h-96 ${colors[color]} rounded-full blur-3xl`}
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, -90, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
        className={`absolute -bottom-20 -left-20 w-96 h-96 ${colors[color]} rounded-full blur-3xl`}
      />
      <motion.div
        animate={{
          y: [0, 50, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 ${colors[color]} rounded-full blur-3xl opacity-50`}
      />
    </div>
  );
};
