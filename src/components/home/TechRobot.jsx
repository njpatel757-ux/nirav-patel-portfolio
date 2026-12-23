import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaMicrochip, FaCog, FaBolt, FaDatabase, FaNetworkWired, FaRobot, FaCircle } from 'react-icons/fa';
import Container from '../common/Container';

const TechRobot = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [autoRotate, setAutoRotate] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setAutoRotate(prev => (prev + 1) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="section-padding bg-[#0B0B0F] relative overflow-hidden">
      <style>{`
        @keyframes glow-pulse {
          0%, 100% { filter: drop-shadow(0 0 8px currentColor) drop-shadow(0 0 16px currentColor); }
          50% { filter: drop-shadow(0 0 16px currentColor) drop-shadow(0 0 32px currentColor); }
        }
        .robot-layer { transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1); }
        .robot-container:hover .shell { transform: translateX(-120px) translateZ(100px) rotateY(-25deg); }
        .robot-container:hover .circuits { transform: translateX(-40px) translateZ(50px) rotateY(-10deg); }
        .robot-container:hover .core { transform: translateZ(0px); }
      `}</style>

      <Container className="relative z-10">
        <div className="max-w-5xl mx-auto" style={{ perspective: '1500px' }}>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }} 
            whileInView={{ opacity: 1, scale: 1 }} 
            viewport={{ once: true }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="robot-container relative h-[600px] flex items-center justify-center"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <motion.div 
              animate={{ rotateY: autoRotate }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative w-[400px] h-[500px]"
            >
              {/* LAYER 1: OUTER SHELL */}
              <div className="robot-layer shell absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
                {/* Head Shell */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-gradient-to-br from-slate-700 to-slate-900 rounded-3xl border-4 border-slate-600" style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.5), inset 0 2px 10px rgba(255,255,255,0.1)' }}>
                  <div className="absolute top-8 left-8 w-12 h-12 bg-cyan-400/20 rounded-full border-2 border-cyan-400" style={{ animation: 'glow-pulse 2s infinite' }} />
                  <div className="absolute top-8 right-8 w-12 h-12 bg-cyan-400/20 rounded-full border-2 border-cyan-400" style={{ animation: 'glow-pulse 2s infinite 0.5s' }} />
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-20 h-3 bg-slate-800 rounded-full" />
                </div>
                {/* Body Shell */}
                <div className="absolute top-52 left-1/2 -translate-x-1/2 w-56 h-64 bg-gradient-to-br from-slate-700 to-slate-900 rounded-3xl border-4 border-slate-600" style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.5), inset 0 2px 10px rgba(255,255,255,0.1)' }}>
                  <div className="absolute top-4 left-4 right-4 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent" />
                </div>
              </div>

              {/* LAYER 2: CIRCUITS */}
              <div className="robot-layer circuits absolute inset-0" style={{ transformStyle: 'preserve-3d', transform: 'translateZ(20px)' }}>
                {/* Head Circuits */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-44 h-44 bg-gradient-to-br from-indigo-900/80 to-purple-900/80 rounded-3xl border-2 border-indigo-500 backdrop-blur-sm" style={{ boxShadow: '0 0 40px rgba(99,102,241,0.4), inset 0 0 20px rgba(99,102,241,0.2)' }}>
                  {[...Array(8)].map((_, i) => (
                    <motion.div key={i} className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" style={{ top: `${20 + i * 12}%` }} animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }} />
                  ))}
                  <FaMicrochip className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-4xl text-cyan-400" style={{ animation: 'glow-pulse 2s infinite' }} />
                </div>
                {/* Body Circuits */}
                <div className="absolute top-56 left-1/2 -translate-x-1/2 w-52 h-60 bg-gradient-to-br from-indigo-900/80 to-purple-900/80 rounded-3xl border-2 border-purple-500 backdrop-blur-sm" style={{ boxShadow: '0 0 40px rgba(168,85,247,0.4), inset 0 0 20px rgba(168,85,247,0.2)' }}>
                  <div className="absolute top-8 left-8 w-16 h-16 border-2 border-yellow-400 rounded-lg" style={{ animation: 'glow-pulse 2s infinite' }}>
                    <FaBolt className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl text-yellow-400" />
                  </div>
                  <div className="absolute top-8 right-8 w-16 h-16 border-2 border-green-400 rounded-lg" style={{ animation: 'glow-pulse 2s infinite 0.5s' }}>
                    <FaDatabase className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl text-green-400" />
                  </div>
                  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-32 h-16 border-2 border-pink-400 rounded-lg" style={{ animation: 'glow-pulse 2s infinite 1s' }}>
                    <FaNetworkWired className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl text-pink-400" />
                  </div>
                </div>
              </div>

              {/* LAYER 3: INNER CORE */}
              <div className="robot-layer core absolute inset-0" style={{ transformStyle: 'preserve-3d', transform: 'translateZ(40px)' }}>
                {/* Head Core */}
                <motion.div className="absolute top-8 left-1/2 -translate-x-1/2 w-40 h-40 bg-gradient-to-br from-cyan-500/40 to-blue-500/40 rounded-3xl border-2 border-cyan-300 backdrop-blur-sm" style={{ boxShadow: '0 0 60px rgba(34,211,238,0.6), inset 0 0 30px rgba(34,211,238,0.3)' }} animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity }}>
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: 'linear' }} className="absolute inset-4 border-2 border-dashed border-cyan-300 rounded-full" />
                  <FaRobot className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-6xl text-cyan-300" style={{ animation: 'glow-pulse 2s infinite' }} />
                </motion.div>
                {/* Body Core */}
                <motion.div className="absolute top-60 left-1/2 -translate-x-1/2 w-48 h-56 bg-gradient-to-br from-purple-500/40 to-pink-500/40 rounded-3xl border-2 border-purple-300 backdrop-blur-sm" style={{ boxShadow: '0 0 60px rgba(168,85,247,0.6), inset 0 0 30px rgba(168,85,247,0.3)' }} animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}>
                  <motion.div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full" animate={{ scale: [1, 1.2, 1], rotate: 360 }} transition={{ duration: 3, repeat: Infinity }} style={{ boxShadow: '0 0 40px rgba(251,191,36,0.8)' }}>
                    <FaCog className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-4xl text-white" />
                  </motion.div>
                  {[0, 120, 240].map((angle, i) => (
                    <motion.div key={i} className="absolute top-1/2 left-1/2 w-3 h-3 bg-pink-400 rounded-full" style={{ transformOrigin: '0 0' }} animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}>
                      <div className="w-3 h-3 bg-pink-400 rounded-full" style={{ transform: `rotate(${angle}deg) translateX(60px)`, boxShadow: '0 0 10px rgba(244,114,182,0.8)' }} />
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              {/* Floating Energy Particles */}
              {[...Array(20)].map((_, i) => (
                <motion.div key={i} className="absolute w-1 h-1 bg-cyan-400 rounded-full" style={{ left: '50%', top: '50%' }} animate={{ x: [0, (Math.random() - 0.5) * 300], y: [0, (Math.random() - 0.5) * 400], opacity: [0, 1, 0] }} transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 2 }} />
              ))}
            </motion.div>
          </motion.div>

          <motion.p animate={{ opacity: isHovered ? 1 : 0.5 }} className="text-center text-gray-400 text-sm mt-8">
            {isHovered ? '🔍 Layers separated • Circuits exposed • Core revealed' : '🎯 Hover to slice away layers • Auto-rotating 360°'}
          </motion.p>
        </div>
      </Container>
    </section>
  );
};

export default TechRobot;
