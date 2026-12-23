import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaDatabase, FaAws, FaDocker, FaGitAlt, FaPython, FaVuejs } from 'react-icons/fa';
import { SiMongodb, SiPostgresql, SiRedis, SiKubernetes, SiTensorflow, SiGraphql } from 'react-icons/si';
import Container from '../common/Container';

const TechSphere = () => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation(prev => ({ x: prev.x + 0.3, y: prev.y + 0.5 }));
    }, 30);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
    const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
    setMousePos({ x: x * 20, y: y * 20 });
  };

  const techIcons = [
    { Icon: FaReact, color: '#61DAFB', name: 'React', angle: 0 },
    { Icon: FaNodeJs, color: '#339933', name: 'Node.js', angle: 45 },
    { Icon: SiMongodb, color: '#47A248', name: 'MongoDB', angle: 90 },
    { Icon: FaDatabase, color: '#FF6B6B', name: 'SQL', angle: 135 },
    { Icon: FaAws, color: '#FF9900', name: 'AWS', angle: 180 },
    { Icon: FaDocker, color: '#2496ED', name: 'Docker', angle: 225 },
    { Icon: SiKubernetes, color: '#326CE5', name: 'Kubernetes', angle: 270 },
    { Icon: FaPython, color: '#3776AB', name: 'Python', angle: 315 },
    { Icon: SiPostgresql, color: '#4169E1', name: 'PostgreSQL', angle: 60 },
    { Icon: SiRedis, color: '#DC382D', name: 'Redis', angle: 120 },
    { Icon: SiTensorflow, color: '#FF6F00', name: 'TensorFlow', angle: 240 },
    { Icon: SiGraphql, color: '#E10098', name: 'GraphQL', angle: 300 },
  ];

  return (
    <section className="section-padding bg-gradient-to-b from-[#0B0B0F] via-[#1a0b2e] to-[#0B0B0F] relative overflow-hidden">
      <style>{`
        @keyframes orbit { 0% { transform: rotateY(0deg) translateZ(250px) rotateY(0deg); } 100% { transform: rotateY(360deg) translateZ(250px) rotateY(-360deg); } }
        @keyframes pulse-glow { 0%, 100% { filter: drop-shadow(0 0 20px currentColor); opacity: 0.8; } 50% { filter: drop-shadow(0 0 40px currentColor); opacity: 1; } }
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-20px); } }
        .tech-icon { animation: pulse-glow 3s ease-in-out infinite; }
        .sphere-container { transform-style: preserve-3d; }
      `}</style>

      {/* Animated Background Grid */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent"
            style={{ top: `${i * 5}%`, width: '100%' }}
            animate={{ opacity: [0.1, 0.3, 0.1], scaleX: [0.8, 1, 0.8] }}
            transition={{ duration: 4, repeat: Infinity, delay: i * 0.1 }}
          />
        ))}
      </div>

      <Container className="relative z-10">
        <div className="relative" style={{ perspective: '1200px' }} onMouseMove={handleMouseMove}>
          <motion.div
            className="sphere-container relative w-full h-[600px] flex items-center justify-center"
            animate={{ rotateX: rotation.x + mousePos.y, rotateY: rotation.y + mousePos.x }}
            transition={{ type: 'spring', stiffness: 50, damping: 20 }}
          >
            {/* Central Core */}
            <motion.div
              className="absolute w-48 h-48 rounded-full bg-gradient-to-br from-purple-600/30 via-pink-600/30 to-cyan-600/30 backdrop-blur-xl border-2 border-white/20"
              style={{ boxShadow: '0 0 100px rgba(168,85,247,0.8), inset 0 0 60px rgba(168,85,247,0.4)' }}
              animate={{ scale: [1, 1.1, 1], rotate: 360 }}
              transition={{ scale: { duration: 3, repeat: Infinity }, rotate: { duration: 10, repeat: Infinity, ease: 'linear' } }}
            >
              <motion.div className="absolute inset-8 rounded-full border-4 border-dashed border-cyan-400/50" animate={{ rotate: -360 }} transition={{ duration: 8, repeat: Infinity, ease: 'linear' }} />
              <motion.div className="absolute inset-16 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500" animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 2, repeat: Infinity }} style={{ boxShadow: '0 0 60px rgba(251,191,36,0.9)' }} />
            </motion.div>

            {/* Orbiting Tech Icons */}
            {techIcons.map((tech, i) => {
              const radius = 250;
              const angleRad = ((rotation.y + tech.angle) * Math.PI) / 180;
              const x = Math.sin(angleRad) * radius;
              const z = Math.cos(angleRad) * radius;
              const scale = (z + radius) / (radius * 2);
              const opacity = scale;

              return (
                <motion.div
                  key={i}
                  className="absolute tech-icon"
                  style={{
                    transform: `translate3d(${x}px, ${Math.sin(rotation.x * 0.02 + i) * 100}px, ${z}px) scale(${scale})`,
                    opacity: opacity,
                    zIndex: Math.round(z),
                  }}
                >
                  <motion.div
                    whileHover={{ scale: 1.5, rotate: 360 }}
                    className="relative group cursor-pointer"
                  >
                    <div
                      className="w-20 h-20 rounded-2xl flex items-center justify-center backdrop-blur-xl border-2"
                      style={{
                        background: `linear-gradient(135deg, ${tech.color}40, ${tech.color}20)`,
                        borderColor: `${tech.color}80`,
                        boxShadow: `0 0 30px ${tech.color}60`,
                      }}
                    >
                      <tech.Icon className="text-4xl" style={{ color: tech.color }} />
                    </div>
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap px-3 py-1 bg-black/90 rounded-lg text-xs text-white border border-white/20">
                      {tech.name}
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}

            {/* Orbital Rings */}
            {[1, 2, 3].map((ring) => (
              <motion.div
                key={ring}
                className="absolute rounded-full border-2 border-purple-500/20"
                style={{ width: `${ring * 200}px`, height: `${ring * 200}px` }}
                animate={{ rotate: ring % 2 === 0 ? 360 : -360 }}
                transition={{ duration: 15 + ring * 5, repeat: Infinity, ease: 'linear' }}
              />
            ))}

            {/* Floating Particles */}
            {[...Array(50)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full"
                style={{
                  background: ['#a855f7', '#ec4899', '#06b6d4'][i % 3],
                  left: '50%',
                  top: '50%',
                }}
                animate={{
                  x: [0, (Math.random() - 0.5) * 400],
                  y: [0, (Math.random() - 0.5) * 400],
                  z: [0, (Math.random() - 0.5) * 400],
                  opacity: [0, 1, 0],
                }}
                transition={{ duration: 4 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 2 }}
              />
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default TechSphere;
