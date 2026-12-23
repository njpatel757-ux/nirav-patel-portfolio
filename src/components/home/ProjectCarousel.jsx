import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { FloatingCube, FloatingSphere, FloatingTorus, FloatingPill } from '../3d/FloatingObjects';
import { FaChevronLeft, FaChevronRight, FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

const projects = [
  {
    id: 1,
    title: 'Spice Garden Restaurant',
    category: 'Restaurant',
    description: 'A premium dining experience platform with online reservations, menu management, and real-time table booking. Features include dietary filters, chef specials, and integrated payment gateway.',
    tech: ['React', 'Tailwind', 'Framer Motion', 'Node.js'],
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    color: '#f97316',
    shape: 'torus',
    link: '/demos/restaurant'
  },
  {
    id: 2,
    title: 'HealthCare Plus Clinic',
    category: 'Healthcare',
    description: 'Complete medical clinic management system with doctor scheduling, patient records, appointment booking, and telemedicine integration. HIPAA compliant with secure data handling.',
    tech: ['React', 'TypeScript', 'Redux', 'Express'],
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80',
    color: '#3b82f6',
    shape: 'pill',
    link: '/demos/medical-clinic'
  },
  {
    id: 3,
    title: 'StyleHub E-commerce',
    category: 'E-commerce',
    description: 'Modern fashion marketplace with advanced filtering, wishlist, cart management, and secure checkout. Includes inventory tracking, order management, and customer analytics.',
    tech: ['React', 'Redux Toolkit', 'Stripe', 'MongoDB'],
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
    color: '#a855f7',
    shape: 'sphere',
    link: '/demos/ecommerce'
  },
  {
    id: 4,
    title: 'CloudMetrics Dashboard',
    category: 'SaaS',
    description: 'Enterprise-grade admin dashboard with real-time analytics, user management, and rich text editor. Features include role-based access, data visualization, and export capabilities.',
    tech: ['React', 'Chart.js', 'TailwindCSS', 'PostgreSQL'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    color: '#6366f1',
    shape: 'cube',
    link: '/demos/admin-dashboard'
  },
  {
    id: 5,
    title: 'TaskFlow SaaS Platform',
    category: 'SaaS',
    description: 'Project management and team collaboration tool with task tracking, time management, and team analytics. Includes integrations with Slack, Google Drive, and more.',
    tech: ['React', 'Next.js', 'Prisma', 'tRPC'],
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80',
    color: '#06b6d4',
    shape: 'torus',
    link: '/demos/saas-landing'
  }
];

const ProjectCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset, velocity) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (newDirection) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) nextIndex = projects.length - 1;
      if (nextIndex >= projects.length) nextIndex = 0;
      return nextIndex;
    });
  };

  const currentProject = projects[currentIndex];

  const get3DShape = (shape, color) => {
    switch(shape) {
      case 'cube': return <FloatingCube color={color} />;
      case 'sphere': return <FloatingSphere color={color} />;
      case 'torus': return <FloatingTorus color={color} />;
      case 'pill': return <FloatingPill color={color} />;
      default: return <FloatingCube color={color} />;
    }
  };

  return (
    <section className="py-32 px-4 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 dark:from-gray-900 dark:via-indigo-950 dark:to-purple-950 opacity-50"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Crafted with precision, designed for impact. Each project tells a unique story of innovation and excellence.
          </p>
        </motion.div>

        <div className="relative">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={(e, { offset, velocity }) => {
                const swipe = swipePower(offset.x, velocity.x);
                if (swipe < -swipeConfidenceThreshold) {
                  paginate(1);
                } else if (swipe > swipeConfidenceThreshold) {
                  paginate(-1);
                }
              }}
              className="grid md:grid-cols-2 gap-12 items-center"
            >
              {/* Left: Project Info */}
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-4">
                  <span className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-full text-sm font-semibold">
                    {currentProject.category}
                  </span>
                  <span className="text-gray-500 dark:text-gray-400">
                    {currentIndex + 1} / {projects.length}
                  </span>
                </div>

                <h3 className="text-5xl md:text-6xl font-bold leading-tight" style={{ color: currentProject.color }}>
                  {currentProject.title}
                </h3>

                <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                  {currentProject.description}
                </p>

                <div className="flex flex-wrap gap-3">
                  {currentProject.tech.map((tech, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      className="px-4 py-2 bg-white dark:bg-gray-800 rounded-lg shadow-md text-sm font-medium"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                <div className="flex gap-4 pt-4">
                  <motion.a
                    href={currentProject.link}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition flex items-center gap-2"
                  >
                    View Project <FaExternalLinkAlt />
                  </motion.a>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 border-2 border-gray-300 dark:border-gray-700 rounded-xl font-bold hover:bg-gray-100 dark:hover:bg-gray-800 transition flex items-center gap-2"
                  >
                    <FaGithub /> Code
                  </motion.button>
                </div>
              </motion.div>

              {/* Right: Image + 3D Object */}
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="relative"
              >
                {/* 3D Object */}
                <div className="absolute -top-20 -right-20 w-64 h-64 hidden lg:block">
                  <Canvas>
                    <PerspectiveCamera makeDefault position={[0, 0, 5]} />
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} />
                    {get3DShape(currentProject.shape, currentProject.color)}
                  </Canvas>
                </div>

                {/* Project Screenshot */}
                <motion.div
                  whileHover={{ scale: 1.02, rotateY: 5 }}
                  className="relative rounded-2xl overflow-hidden shadow-2xl"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <img 
                    src={currentProject.image} 
                    alt={currentProject.title}
                    className="w-full h-auto"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </motion.div>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <button
            onClick={() => paginate(-1)}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-16 w-14 h-14 bg-white dark:bg-gray-800 rounded-full shadow-xl flex items-center justify-center hover:scale-110 transition z-20"
          >
            <FaChevronLeft className="text-2xl" />
          </button>
          <button
            onClick={() => paginate(1)}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-16 w-14 h-14 bg-white dark:bg-gray-800 rounded-full shadow-xl flex items-center justify-center hover:scale-110 transition z-20"
          >
            <FaChevronRight className="text-2xl" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-3 mt-12">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex 
                    ? 'w-12 bg-gradient-to-r from-indigo-600 to-purple-600' 
                    : 'w-2 bg-gray-300 dark:bg-gray-700'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectCarousel;
