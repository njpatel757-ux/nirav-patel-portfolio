import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCode, FaServer, FaRocket, FaBrain, FaShieldAlt, FaNetworkWired } from 'react-icons/fa';
import Container from '../common/Container';

const HolographicTech = () => {
  const [scanLine, setScanLine] = useState(0);
  const [activeNode, setActiveNode] = useState(0);
  const [dataStream, setDataStream] = useState([]);

  useEffect(() => {
    const scanInterval = setInterval(() => setScanLine(prev => (prev + 1) % 100), 30);
    const nodeInterval = setInterval(() => setActiveNode(prev => (prev + 1) % 6), 2000);
    const streamInterval = setInterval(() => {
      setDataStream(prev => [...prev.slice(-20), { id: Date.now(), x: Math.random() * 100, speed: 2 + Math.random() * 3 }]);
    }, 100);
    return () => {
      clearInterval(scanInterval);
      clearInterval(nodeInterval);
      clearInterval(streamInterval);
    };
  }, []);

  const techNodes = [
    { icon: FaCode, label: 'Frontend', color: '#00f0ff', x: 20, y: 30 },
    { icon: FaServer, label: 'Backend', color: '#ff00ff', x: 80, y: 30 },
    { icon: FaRocket, label: 'DevOps', color: '#ffff00', x: 50, y: 15 },
    { icon: FaBrain, label: 'AI/ML', color: '#00ff00', x: 20, y: 70 },
    { icon: FaShieldAlt, label: 'Security', color: '#ff6600', x: 80, y: 70 },
    { icon: FaNetworkWired, label: 'Cloud', color: '#ff0099', x: 50, y: 85 },
  ];

  const hexagons = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    x: (i % 8) * 12.5,
    y: Math.floor(i / 8) * 20,
    delay: i * 0.05,
  }));

  return (
    <section className="section-padding bg-[#000000] relative overflow-hidden">
      <style>{`
        @keyframes scan-line { 0% { transform: translateY(-100%); } 100% { transform: translateY(100%); } }
        @keyframes data-flow { 0% { transform: translateY(-100px); opacity: 0; } 50% { opacity: 1; } 100% { transform: translateY(600px); opacity: 0; } }
        @keyframes glitch { 0%, 100% { transform: translate(0); } 25% { transform: translate(-2px, 2px); } 50% { transform: translate(2px, -2px); } 75% { transform: translate(-2px, -2px); } }
        @keyframes hologram-flicker { 0%, 100% { opacity: 1; } 50% { opacity: 0.8; } }
        .scan-effect { animation: scan-line 3s linear infinite; }
        .hologram { animation: hologram-flicker 0.1s infinite; }
        .hexagon { clip-path: polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%); }
      `}</style>

      {/* Matrix Background */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-green-400 font-mono text-xs"
            style={{ left: `${(i * 2) % 100}%`, top: '-20px' }}
            animate={{ y: ['0vh', '120vh'] }}
            transition={{ duration: 5 + Math.random() * 5, repeat: Infinity, delay: Math.random() * 5 }}
          >
            {Math.random().toString(36).substring(7)}
          </motion.div>
        ))}
      </div>

      {/* Scanning Grid */}
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(0, 240, 255, 0.1) 25%, rgba(0, 240, 255, 0.1) 26%, transparent 27%, transparent 74%, rgba(0, 240, 255, 0.1) 75%, rgba(0, 240, 255, 0.1) 76%, transparent 77%), linear-gradient(90deg, transparent 24%, rgba(0, 240, 255, 0.1) 25%, rgba(0, 240, 255, 0.1) 26%, transparent 27%, transparent 74%, rgba(0, 240, 255, 0.1) 75%, rgba(0, 240, 255, 0.1) 76%, transparent 77%)', backgroundSize: '50px 50px' }} />

      <Container className="relative z-10">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-16">
          <motion.div animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }} transition={{ duration: 4, repeat: Infinity }} className="inline-block mb-6">
            <div className="w-20 h-20 hexagon bg-gradient-to-br from-cyan-500 to-blue-600" style={{ boxShadow: '0 0 60px rgba(0, 240, 255, 0.8)' }} />
          </motion.div>
          <motion.h2 animate={{ textShadow: ['0 0 10px #00f0ff', '0 0 30px #00f0ff', '0 0 10px #00f0ff'] }} transition={{ duration: 2, repeat: Infinity }} className="text-5xl md:text-7xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 hologram">
            NEURAL NETWORK
          </motion.h2>
          <p className="text-cyan-300 text-lg font-mono">[ SYSTEM ONLINE • SCANNING ARCHITECTURE • AI ENABLED ]</p>
        </motion.div>

        <div className="relative max-w-6xl mx-auto h-[700px]">
          {/* Holographic Display Frame */}
          <div className="absolute inset-0 border-2 border-cyan-500/30 rounded-lg" style={{ boxShadow: '0 0 40px rgba(0, 240, 255, 0.3), inset 0 0 40px rgba(0, 240, 255, 0.1)' }}>
            {/* Corner Brackets */}
            {['top-0 left-0', 'top-0 right-0', 'bottom-0 left-0', 'bottom-0 right-0'].map((pos, i) => (
              <div key={i} className={`absolute ${pos} w-8 h-8 border-cyan-400`} style={{ borderWidth: pos.includes('top') ? '3px 0 0 3px' : pos.includes('left') ? '0 0 3px 3px' : pos.includes('right') ? '3px 3px 0 0' : '0 3px 3px 0', transform: pos.includes('right') ? 'rotate(90deg)' : pos.includes('bottom') ? 'rotate(180deg)' : '0', boxShadow: '0 0 10px rgba(0, 240, 255, 0.8)' }} />
            ))}
          </div>

          {/* Hexagonal Grid Background */}
          <div className="absolute inset-0 p-8">
            {hexagons.map(hex => (
              <motion.div
                key={hex.id}
                className="absolute hexagon border border-cyan-500/20"
                style={{ left: `${hex.x}%`, top: `${hex.y}%`, width: '60px', height: '60px' }}
                animate={{ opacity: [0.1, 0.3, 0.1], borderColor: ['rgba(0, 240, 255, 0.2)', 'rgba(0, 240, 255, 0.5)', 'rgba(0, 240, 255, 0.2)'] }}
                transition={{ duration: 3, repeat: Infinity, delay: hex.delay }}
              />
            ))}
          </div>

          {/* Scanning Beam */}
          <motion.div
            className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
            style={{ top: `${scanLine}%`, boxShadow: '0 0 20px rgba(0, 240, 255, 0.8)' }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1, repeat: Infinity }}
          />

          {/* Data Streams */}
          <AnimatePresence>
            {dataStream.map(stream => (
              <motion.div
                key={stream.id}
                className="absolute w-0.5 h-20 bg-gradient-to-b from-cyan-400 to-transparent"
                style={{ left: `${stream.x}%`, top: 0 }}
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 700, opacity: [0, 1, 0] }}
                exit={{ opacity: 0 }}
                transition={{ duration: stream.speed, ease: 'linear' }}
              />
            ))}
          </AnimatePresence>

          {/* Tech Nodes */}
          {techNodes.map((node, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{ left: `${node.x}%`, top: `${node.y}%`, transform: 'translate(-50%, -50%)' }}
              animate={{ scale: activeNode === i ? [1, 1.3, 1] : 1 }}
              transition={{ duration: 0.5 }}
            >
              {/* Connection Lines */}
              {i < techNodes.length - 1 && (
                <svg className="absolute top-0 left-0 w-full h-full pointer-events-none" style={{ overflow: 'visible' }}>
                  <motion.line
                    x1="0"
                    y1="0"
                    x2={(techNodes[i + 1].x - node.x) * 10}
                    y2={(techNodes[i + 1].y - node.y) * 10}
                    stroke={node.color}
                    strokeWidth="2"
                    strokeDasharray="5,5"
                    animate={{ strokeDashoffset: [0, -10] }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    style={{ filter: `drop-shadow(0 0 5px ${node.color})` }}
                  />
                </svg>
              )}

              {/* Node */}
              <motion.div
                whileHover={{ scale: 1.5, rotate: 360 }}
                className="relative group cursor-pointer"
              >
                <motion.div
                  className="w-24 h-24 hexagon flex items-center justify-center backdrop-blur-xl border-2"
                  style={{
                    background: `linear-gradient(135deg, ${node.color}40, ${node.color}10)`,
                    borderColor: node.color,
                    boxShadow: `0 0 40px ${node.color}80, inset 0 0 20px ${node.color}40`,
                  }}
                  animate={{
                    boxShadow: activeNode === i
                      ? [`0 0 40px ${node.color}80`, `0 0 80px ${node.color}`, `0 0 40px ${node.color}80`]
                      : `0 0 40px ${node.color}80`,
                  }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <node.icon className="text-4xl" style={{ color: node.color, filter: `drop-shadow(0 0 10px ${node.color})` }} />
                </motion.div>

                {/* Pulse Ring */}
                {activeNode === i && (
                  <motion.div
                    className="absolute inset-0 hexagon border-2"
                    style={{ borderColor: node.color }}
                    initial={{ scale: 1, opacity: 1 }}
                    animate={{ scale: 2, opacity: 0 }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                )}

                {/* Label */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  className="absolute top-full mt-4 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-2 bg-black/90 backdrop-blur-xl rounded-lg border-2 font-mono text-sm"
                  style={{ borderColor: node.color, color: node.color, boxShadow: `0 0 20px ${node.color}60` }}
                >
                  {node.label}
                </motion.div>
              </motion.div>

              {/* Orbiting Particles */}
              {activeNode === i && [...Array(3)].map((_, j) => (
                <motion.div
                  key={j}
                  className="absolute w-2 h-2 rounded-full"
                  style={{ background: node.color, left: '50%', top: '50%' }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear', delay: j * 0.3 }}
                >
                  <div className="w-2 h-2 rounded-full" style={{ background: node.color, transform: 'translateX(60px)', boxShadow: `0 0 10px ${node.color}` }} />
                </motion.div>
              ))}
            </motion.div>
          ))}

          {/* Central Hologram */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            animate={{ rotateY: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="w-32 h-32 hexagon bg-gradient-to-br from-cyan-500/20 to-purple-500/20 backdrop-blur-xl border-2 border-cyan-400" style={{ boxShadow: '0 0 80px rgba(0, 240, 255, 0.6), inset 0 0 40px rgba(0, 240, 255, 0.3)' }}>
              <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }} className="absolute inset-0 hexagon bg-cyan-400/30" />
            </div>
          </motion.div>

          {/* Status Display */}
          <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center font-mono text-xs text-cyan-400">
            <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1, repeat: Infinity }}>
              ▶ SYSTEM STATUS: OPERATIONAL
            </motion.div>
            <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}>
              NODES: {techNodes.length} | ACTIVE: {activeNode + 1}
            </motion.div>
            <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1, repeat: Infinity, delay: 1 }}>
              SCAN: {scanLine}%
            </motion.div>
          </div>
        </div>

        {/* Tech Stats */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Processing Power', value: '99.9%' },
            { label: 'Neural Links', value: '6/6' },
            { label: 'Data Streams', value: 'ACTIVE' },
            { label: 'Security Level', value: 'MAX' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-4 bg-cyan-500/5 border border-cyan-500/30 rounded-lg backdrop-blur-sm"
              style={{ boxShadow: '0 0 20px rgba(0, 240, 255, 0.2)' }}
            >
              <div className="text-cyan-400 text-sm font-mono mb-1">{stat.label}</div>
              <div className="text-white text-2xl font-bold font-mono">{stat.value}</div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};

export default HolographicTech;
