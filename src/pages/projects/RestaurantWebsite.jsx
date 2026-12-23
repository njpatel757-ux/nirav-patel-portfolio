import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowLeft, FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import SEO from '../../components/common/SEO';
import Container from '../../components/common/Container';
import Button from '../../components/common/Button';
import ReservationForm from '../../components/common/ReservationForm';
import { DeviceMockup } from '../../components/common/DeviceMockup';
import { FloatingScreenshot } from '../../components/common/FloatingScreenshot';
import { BackgroundShapes } from '../../components/common/BackgroundShapes';
import { FeatureLabel } from '../../components/common/FeatureLabel';
import { siteConfig } from '../../config/siteConfig';

const RestaurantWebsite = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const menuCategories = ['All', 'Starters', 'Main Course', 'Desserts', 'Beverages'];
  
  const menuItems = [
    { id: 1, name: 'Paneer Tikka', category: 'Starters', price: '₹280', image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80', desc: 'Cottage cheese marinated in spices' },
    { id: 2, name: 'Chicken Biryani', category: 'Main Course', price: '₹350', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80', desc: 'Aromatic rice with tender chicken' },
    { id: 3, name: 'Butter Chicken', category: 'Main Course', price: '₹380', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=80', desc: 'Creamy tomato-based curry' },
    { id: 4, name: 'Gulab Jamun', category: 'Desserts', price: '₹120', image: 'https://images.unsplash.com/photo-1589301773859-34e5a4f4b1fd?w=400&q=80', desc: 'Sweet milk dumplings in syrup' },
    { id: 5, name: 'Mango Lassi', category: 'Beverages', price: '₹100', image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400&q=80', desc: 'Refreshing yogurt drink' },
    { id: 6, name: 'Samosa', category: 'Starters', price: '₹80', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80', desc: 'Crispy pastry with potato filling' }
  ];

  const filteredMenu = activeCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  const gallery = [
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80',
    'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
    'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&q=80',
    'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80'
  ];

  const openLightbox = (index) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % gallery.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightboxOpen) return;
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, currentImageIndex]);

  return (
    <>
      <SEO 
        title="Spice Garden Restaurant - Case Study | Nirav Patel"
        description="Complete restaurant website with online menu, table reservations, and gallery. Built with React and Tailwind CSS."
      />

      {/* UNIQUE LAYOUT 1: Split Hero with Overlay Navigation */}
      <section className="relative min-h-screen flex items-center pt-20 pb-16">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80" alt="Restaurant" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        </div>
        
        <Container className="relative h-full flex items-center">
          <div className="max-w-2xl">
            <Link to="/projects" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-all">
              <FaArrowLeft /> Back to Projects
            </Link>
            
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
              <span className="inline-block px-4 py-2 bg-orange-600/90 text-white rounded-full text-sm font-semibold mb-4">Restaurant Website</span>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">Spice Garden</h1>
              <p className="text-lg sm:text-2xl text-white/90 mb-8 leading-relaxed">
                A modern restaurant website featuring interactive menu, real-time reservations, and stunning gallery showcase.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-8">
                <Link to="/demos/restaurant">
                  <button type="button" className="px-6 sm:px-8 py-3.5 sm:py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-bold text-base sm:text-lg shadow-2xl transition-all flex items-center gap-2">
                    <FaExternalLinkAlt /> Live Demo
                  </button>
                </Link>
                <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer">
                  <button type="button" className="px-6 sm:px-8 py-3.5 sm:py-4 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border-2 border-white/30 rounded-xl font-bold text-base sm:text-lg transition-all flex items-center gap-2">
                    <FaGithub /> View Code
                  </button>
                </a>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {['React', 'Tailwind CSS', 'Framer Motion', 'EmailJS'].map(tag => (
                  <span key={tag} className="px-4 py-2 bg-white/10 backdrop-blur-md text-white rounded-lg text-sm font-medium border border-white/20">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </Container>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/50 rounded-full" />
          </div>
        </div>
      </section>

      <section className="section-padding">
        <Container>
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-bold mb-4">The Challenge</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Spice Garden, a fine-dining restaurant in Mumbai, was losing customers to competitors with online presence. They received 50+ daily phone calls for menu inquiries and reservations, overwhelming staff during peak hours.
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                They needed a modern website to showcase their menu, enable online table bookings, and reduce phone call volume by 60%.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <h2 className="text-3xl font-bold mb-4">The Solution</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Built a responsive restaurant website with interactive menu filtering, real-time table reservation system, and stunning photo gallery to showcase ambiance and dishes.
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                Implemented mobile-first design ensuring seamless experience across all devices, with fast loading times and intuitive navigation.
              </p>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Key Features</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: 'Interactive Menu', desc: 'Category filters, search, and detailed dish descriptions' },
                { title: 'Online Reservations', desc: 'Real-time table booking with date/time selection' },
                { title: 'Photo Gallery', desc: 'Lightbox gallery showcasing ambiance and dishes' },
                { title: 'Mobile Responsive', desc: 'Perfect experience on all screen sizes' },
                { title: 'Fast Loading', desc: 'Optimized images and code for speed' },
                { title: 'Contact Integration', desc: 'Google Maps, phone, and email links' }
              ].map((feature, i) => (
                <div key={i} className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
                  <h3 className="font-bold mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{feature.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <h2 className="text-3xl font-bold mb-12 text-center">Project Showcase</h2>
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className="relative">
              <FloatingScreenshot 
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80"
                alt="Menu Interface"
                rotation={-2}
                delay={0}
              />
              <FeatureLabel text="Interactive Menu" position="top-right" color="orange" />
            </div>
            <div className="relative">
              <FloatingScreenshot 
                src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&q=80"
                alt="Reservation System"
                rotation={2}
                delay={0.2}
              />
              <FeatureLabel text="Online Booking" position="top-left" color="orange" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-bold mb-4">Mobile Experience</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Fully responsive design ensures perfect experience on all devices. Customers can browse menu and make reservations from their phones.
              </p>
            </motion.div>
            <DeviceMockup 
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&q=80"
              alt="Mobile View"
              device="phone"
            />
          </div>
        </Container>
      </section>

      <section className="section-padding bg-gray-50 dark:bg-gray-800/50">
        <Container>
          <h2 className="text-3xl font-bold mb-8 text-center">Interactive Menu</h2>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {menuCategories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-orange-600 text-white shadow-lg'
                    : 'bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMenu.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all"
              >
                <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg">{item.name}</h3>
                    <span className="text-orange-600 dark:text-orange-400 font-bold">{item.price}</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <h2 className="text-3xl font-bold mb-8 text-center">Gallery</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {gallery.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                onClick={() => openLightbox(i)}
                className="relative overflow-hidden rounded-xl group cursor-pointer"
              >
                <img src={img} alt={`Gallery ${i + 1}`} className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white text-lg font-semibold">View Full Size</span>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          >
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-4 right-4 text-white text-4xl hover:text-orange-500 transition-colors z-10"
            >
              ×
            </button>
            
            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-4 text-white text-6xl hover:text-orange-500 transition-colors z-10"
            >
              ‹
            </button>
            
            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-4 text-white text-6xl hover:text-orange-500 transition-colors z-10"
            >
              ›
            </button>
            
            <motion.img
              key={currentImageIndex}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              src={gallery[currentImageIndex]}
              alt={`Gallery ${currentImageIndex + 1}`}
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
            
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm bg-black/50 px-4 py-2 rounded-full">
              {currentImageIndex + 1} / {gallery.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="section-padding bg-orange-50 dark:bg-gray-800/50">
        <Container>
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Make a Reservation</h2>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
              <ReservationForm />
            </div>
          </div>
        </Container>
      </section>

      <section className="section-padding bg-orange-600 text-white">
        <Container>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-4xl font-bold mb-2">70%</h3>
              <p>Increase in Online Reservations</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-2">60%</h3>
              <p>Reduction in Phone Calls</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-2">95+</h3>
              <p>Lighthouse Performance Score</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to Build Your Restaurant Website?</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Let's create a stunning online presence for your restaurant that attracts customers and drives reservations.
            </p>
            <Link to="/contact">
              <Button variant="primary" size="lg">Start Your Project</Button>
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
};

export default RestaurantWebsite;
