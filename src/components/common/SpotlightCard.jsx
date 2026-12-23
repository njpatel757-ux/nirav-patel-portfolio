import { useRef, useState } from 'react';

const SpotlightCard = ({
  children,
  className = '',
  spotlightColor = 'rgba(212, 175, 55, 0.16)',
  secondaryColor = 'rgba(99, 102, 241, 0.14)',
}) => {
  const cardRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden bg-[#101627]/90 border border-indigo-200/[0.11] hover:border-amber-300/35 rounded-2xl transition-all duration-300 ${className}`}
    >
      {/* Interactive dual Indigo + Champagne Gold cursor spotlight */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(380px circle at ${position.x}px ${position.y}px, ${spotlightColor}, ${secondaryColor} 40%, transparent 70%)`,
        }}
      />
      {/* Top specular hairline */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-300/20 to-transparent" />
      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </div>
  );
};

export default SpotlightCard;
