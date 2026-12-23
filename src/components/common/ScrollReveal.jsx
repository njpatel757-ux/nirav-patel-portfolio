import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ScrollReveal = ({ children, className = '' }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Smooth continuous scroll-driven vertical glide and subtle scale
  const y = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [48, 0, 0, -24]);
  const opacity = useTransform(scrollYProgress, [0, 0.18, 0.85, 1], [0.15, 1, 1, 0.45]);
  const scale = useTransform(scrollYProgress, [0, 0.22, 0.82, 1], [0.97, 1, 1, 0.99]);

  return (
    <motion.div
      ref={ref}
      style={{ y, opacity, scale }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;
