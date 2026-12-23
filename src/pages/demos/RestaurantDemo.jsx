import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPhone, FaMapMarkerAlt, FaClock, FaStar, FaUser, FaCalendar, FaUsers, FaUtensils, FaWifi, FaParking, FaMusic, FaTimes, FaChevronLeft, FaChevronRight, FaFacebook, FaInstagram, FaTwitter, FaEnvelope, FaCheckCircle, FaShieldAlt, FaAward, FaLeaf, FaFilter, FaSearch, FaArrowLeft } from 'react-icons/fa';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const RestaurantDemo = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [reservation, setReservation] = useState({ name: '', email: '', phone: '', date: '', time: '', guests: '2', occasion: '', specialRequests: '' });
  const [slideIndex, setSlideIndex] = useState(0);

  const restaurantSlides = [
    { image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600', title: 'Authentic Indian Cuisine', subtitle: 'Experience the finest flavors', badge: '⭐ 4.9/5 Rating' },
    { image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600', title: 'Fresh Ingredients Daily', subtitle: 'From farm to your table', badge: '🌿 100% Organic' },
    { image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600', title: 'Chef Special Menu', subtitle: '25+ years of culinary excellence', badge: '👨‍🍳 Master Chefs' }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % restaurantSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentPage]);

  const menuItems = [
    { id: 1, name: 'Paneer Tikka', category: 'Starters', price: 280, image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80', rating: 4.8, desc: 'Cottage cheese marinated in spices, grilled to perfection', spicy: 'Medium', veg: true },
    { id: 2, name: 'Chicken Biryani', category: 'Main Course', price: 350, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80', rating: 4.9, desc: 'Aromatic basmati rice with tender chicken', spicy: 'Medium', veg: false },
    { id: 3, name: 'Butter Chicken', category: 'Main Course', price: 380, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=80', rating: 4.7, desc: 'Creamy tomato-based curry with tender chicken', spicy: 'Mild', veg: false },
    { id: 4, name: 'Dal Makhani', category: 'Main Course', price: 250, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80', rating: 4.6, desc: 'Black lentils cooked overnight with butter and cream', spicy: 'Mild', veg: true },
    { id: 5, name: 'Gulab Jamun', category: 'Desserts', price: 120, image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400&q=80', rating: 4.5, desc: 'Sweet milk dumplings in rose-flavored syrup', spicy: 'None', veg: true },
    { id: 6, name: 'Mango Lassi', category: 'Beverages', price: 100, image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400&q=80', rating: 4.8, desc: 'Refreshing yogurt drink with mango pulp', spicy: 'None', veg: true },
    { id: 7, name: 'Samosa', category: 'Starters', price: 80, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80', rating: 4.7, desc: 'Crispy pastry filled with spiced potatoes', spicy: 'Medium', veg: true },
    { id: 8, name: 'Tandoori Chicken', category: 'Main Course', price: 420, image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=400&q=80', rating: 4.9, desc: 'Chicken marinated in yogurt and spices, cooked in tandoor', spicy: 'High', veg: false }
  ];

  const categories = ['All', 'Starters', 'Main Course', 'Desserts', 'Beverages'];
  const filteredMenu = selectedCategory === 'All' ? menuItems : menuItems.filter(item => item.category === selectedCategory);

  const galleryImages = [
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80',
    'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80',
    'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80',
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80'
  ];

  const addToCart = (item) => {
    const existing = cartItems.find(i => i.id === item.id);
    if (existing) {
      setCartItems(cartItems.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
    } else {
      setCartItems([...cartItems, { ...item, qty: 1 }]);
    }
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0);

  const handleReservation = (e) => {
    e.preventDefault();
    alert(`Reservation confirmed for ${reservation.name} on ${reservation.date} at ${reservation.time} for ${reservation.guests} guests!`);
    toast.success(`Reservation confirmed for ${reservation.name} on ${reservation.date} at ${reservation.time} for ${reservation.guests} guests!`);
    setReservation({ name: '', email: '', phone: '', date: '', time: '', guests: 2, notes: '' });
  };

  const NavBar = () => (
    <header className="bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-2xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between py-3 md:py-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <FaUtensils className="text-orange-600 text-xl" />
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-bold cursor-pointer" onClick={() => setCurrentPage('home')}>Spice Garden</h1>
                <p className="text-xs opacity-90 hidden md:block">Authentic Indian Cuisine</p>
              </div>
            </div>
            <button className="md:hidden" onClick={() => setShowCart(true)}>
              <FaUtensils className="text-2xl" />
            </button>
          </div>
          <nav className="hidden md:flex items-center gap-6 py-4">
            {['home', 'menu', 'about', 'gallery', 'reservation', 'contact'].map(page => (
              <button key={page} onClick={() => setCurrentPage(page)} className={`capitalize hover:bg-white/20 px-3 py-2 rounded transition text-sm ${currentPage === page ? 'bg-white/20 font-bold' : ''}`}>
                {page}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2 mt-2 md:mt-0">
            <button onClick={() => window.open('/demos/restaurant-admin-login', '_blank')} className="px-3 py-1.5 bg-white/20 backdrop-blur rounded-lg font-bold hover:bg-white/30 text-xs">
              Admin
            </button>
            <button onClick={() => setShowCart(true)} className="relative px-3 py-1.5 bg-white text-orange-600 rounded-lg font-bold hover:bg-gray-100 text-xs">
              Cart {cartItems.length > 0 && `(${cartItems.length})`}
            </button>
            <Link to="/" className="px-3 py-1.5 bg-white/20 backdrop-blur rounded-lg hover:bg-white/30 text-xs flex items-center gap-1">
              <FaArrowLeft /> Back
            </Link>
          </div>
        </div>
      </div>
    </header>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 dark:from-gray-900 dark:to-gray-800">
      <Helmet>
        <title>Spice Garden Restaurant - Authentic Indian Cuisine in Mumbai | Order Online</title>
        <meta name="description" content="Experience authentic Indian cuisine at Spice Garden Restaurant Mumbai. Book table reservations online, view our menu, and order food delivery. Open 11 AM - 11 PM daily." />
        <meta name="keywords" content="indian restaurant mumbai, authentic indian food, table reservation, food delivery, spice garden, best restaurant mumbai" />
        <meta property="og:title" content="Spice Garden Restaurant - Authentic Indian Cuisine" />
        <meta property="og:description" content="Experience the finest flavors of India at Spice Garden Restaurant" />
        <meta property="og:type" content="restaurant" />
        <link rel="canonical" href="https://spicegarden.example.com" />
      </Helmet>
      <NavBar />

      {currentPage === 'home' && (
        <div>
          {/* Slide + Zoom + Blur Edges Slider */}
          <section className="relative h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden group">
            {/* Static Background - Always Visible */}
            <div className="absolute inset-0">
              <img
                src={restaurantSlides[slideIndex > 0 ? slideIndex - 1 : restaurantSlides.length - 1].image}
                alt="Background"
                className="w-full h-full object-cover blur-xl opacity-40"
              />
            </div>

            <AnimatePresence>
              <motion.div
                key={slideIndex}
                initial={{ x: 400, scale: 1.4, opacity: 0 }}
                animate={{ x: 0, scale: 1, opacity: 1 }}
                exit={{ x: -400, scale: 0.8, opacity: 0 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <motion.div
                  className="w-full h-full relative"
                  animate={{ scale: [1, 1.12] }}
                  transition={{ duration: 12, ease: "linear" }}
                >
                  <img
                    src={restaurantSlides[slideIndex].image}
                    alt="Restaurant"
                    className="w-full h-full object-cover brightness-105 saturate-110"
                  />
                  {/* Gradient Vignette */}
                  <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/50" />
                  {/* Soft Edge Glow */}
                  <div className="absolute inset-0" style={{ boxShadow: 'inset 0 0 120px rgba(0,0,0,0.4)' }} />
                  {/* Animated Light Rays */}
                  <motion.div
                    animate={{ opacity: [0.1, 0.3, 0.1], rotate: [0, 5, 0] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-orange-400/20 to-transparent blur-3xl"
                  />
                  <motion.div
                    animate={{ opacity: [0.15, 0.35, 0.15], rotate: [0, -5, 0] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                    className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-red-400/20 to-transparent blur-3xl"
                  />
                </motion.div>
              </motion.div>
            </AnimatePresence>

            <div className="relative h-full flex items-center bg-gradient-to-r from-orange-900/60 via-transparent to-transparent">
              <div className="max-w-7xl mx-auto px-4 w-full">
                <motion.div
                  key={`content-${slideIndex}`}
                  initial={{ opacity: 0, x: -100, scale: 0.8, rotateZ: -5 }}
                  animate={{ opacity: 1, x: 0, scale: 1, rotateZ: 0 }}
                  transition={{ delay: 0.5, duration: 1.1, ease: [0.34, 1.56, 0.64, 1] }}
                  className="text-white max-w-2xl backdrop-blur-sm bg-black/10 p-8 rounded-2xl"
                >
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold mb-3"
                  >
                    {restaurantSlides[slideIndex].badge}
                  </motion.span>
                  <motion.h2
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                    className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 leading-tight"
                  >
                    {restaurantSlides[slideIndex].title}
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="text-base md:text-xl mb-4 opacity-90"
                  >
                    {restaurantSlides[slideIndex].subtitle}
                  </motion.p>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="flex flex-col sm:flex-row gap-3"
                  >
                    <button onClick={() => setCurrentPage('menu')} className="px-6 py-3 bg-white text-orange-600 rounded-lg font-bold hover:bg-gray-100 hover:scale-105 transition shadow-xl">
                      View Menu
                    </button>
                    <button onClick={() => setCurrentPage('reservation')} className="px-6 py-3 border-2 border-white rounded-lg font-bold hover:bg-white/10 hover:scale-105 transition">
                      Reserve Table
                    </button>
                  </motion.div>
                </motion.div>
              </div>
            </div>

            {/* Animated Arrows */}
            <motion.button
              whileHover={{ scale: 1.1, x: -5 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSlideIndex((slideIndex - 1 + restaurantSlides.length) % restaurantSlides.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full flex items-center justify-center transition opacity-0 group-hover:opacity-100 z-10"
            >
              <FaChevronLeft className="text-white text-xl" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1, x: 5 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSlideIndex((slideIndex + 1) % restaurantSlides.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full flex items-center justify-center transition opacity-0 group-hover:opacity-100 z-10"
            >
              <FaChevronRight className="text-white text-xl" />
            </motion.button>

            {/* Slide Indicators */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
              {restaurantSlides.map((_, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSlideIndex(i)}
                  className={`h-1.5 rounded-full transition-all ${i === slideIndex ? 'w-10 bg-white' : 'w-6 bg-white/50 hover:bg-white/70'}`}
                />
              ))}
            </div>
          </section>

          <section className="py-12 sm:py-16 bg-gradient-to-br from-orange-600 via-red-600 to-orange-700 text-white relative overflow-hidden">
            {/* Animated Food Pattern */}
            <div className="absolute inset-0 opacity-10">
              <motion.div animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="w-full h-full" style={{ backgroundImage: 'radial-gradient(circle, white 2px, transparent 2px)', backgroundSize: '40px 40px' }} />
            </div>
            <div className="max-w-7xl mx-auto px-4 relative z-10">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                {[
                  { number: '25+', label: 'Years Experience', icon: FaAward, gradient: 'from-yellow-300 via-yellow-400 to-orange-400' },
                  { number: '50K+', label: 'Happy Customers', icon: FaUsers, gradient: 'from-pink-300 via-pink-400 to-red-400' },
                  { number: '4.9/5', label: 'Customer Rating', icon: FaStar, gradient: 'from-green-300 via-green-400 to-emerald-400' },
                  { number: '100+', label: 'Menu Items', icon: FaUtensils, gradient: 'from-blue-300 via-blue-400 to-cyan-400' }
                ].map((stat, i) => (
                  <motion.div key={i} initial={{ opacity: 0, scale: 0.5, rotate: -10 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, type: 'spring', stiffness: 150 }}>
                    <motion.div whileHover={{ scale: 1.1, rotate: 5 }} transition={{ type: 'spring', stiffness: 300 }} className="relative bg-white/20 backdrop-blur-lg rounded-3xl p-4 sm:p-6 border-2 border-white/30 shadow-2xl text-center">
                      <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }} className={`w-14 h-14 sm:w-20 sm:h-20 bg-gradient-to-br ${stat.gradient} rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-xl transform -rotate-6`}>
                        <stat.icon className="text-2xl sm:text-3xl md:text-4xl text-white" />
                      </motion.div>
                      <motion.h3 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: i * 0.1 + 0.4 }} className="text-3xl sm:text-4xl md:text-5xl font-black mb-1 drop-shadow-lg">{stat.number}</motion.h3>
                      <p className="text-xs sm:text-sm md:text-base font-bold opacity-95">{stat.label}</p>
                      <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }} className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-300 rounded-full" />
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-12 sm:py-16 md:py-20 max-w-7xl mx-auto px-4">
            <div className="text-center mb-8 sm:mb-12">
              <motion.span initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="text-orange-600 font-semibold text-sm uppercase tracking-wide">Why Choose Us</motion.span>
              <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2 mb-3 sm:mb-4">The Spice Garden Experience</motion.h2>
              <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">We combine traditional recipes with modern culinary techniques to create unforgettable dining experiences</motion.p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {[
                { icon: FaLeaf, title: 'Fresh Ingredients', desc: 'Sourced daily from local organic farms', gradient: 'from-green-500 to-emerald-600', shadow: 'shadow-green-500/50' },
                { icon: FaMusic, title: 'Live Music', desc: 'Every Friday & Saturday evening', gradient: 'from-purple-500 to-pink-600', shadow: 'shadow-purple-500/50' },
                { icon: FaWifi, title: 'Free WiFi', desc: 'High-speed internet for all guests', gradient: 'from-blue-500 to-cyan-600', shadow: 'shadow-blue-500/50' },
                { icon: FaParking, title: 'Valet Parking', desc: 'Complimentary parking service', gradient: 'from-orange-500 to-red-600', shadow: 'shadow-orange-500/50' }
              ].map((feature, i) => (
                <motion.div key={i} initial={{ opacity: 0, scale: 0.8, rotateY: -90 }} whileInView={{ opacity: 1, scale: 1, rotateY: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15, type: 'spring', stiffness: 100 }} whileHover={{ scale: 1.05, rotateZ: 2 }} className="relative bg-white dark:bg-gray-800 rounded-2xl p-4 sm:p-6 shadow-xl hover:shadow-2xl transition-all">
                  <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }} className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-3 sm:mb-4 ${feature.shadow} shadow-lg relative`}>
                    <feature.icon className="text-xl sm:text-2xl text-white relative z-10" />
                    <motion.div animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }} className="absolute inset-0 bg-white/30 rounded-2xl" />
                  </motion.div>
                  <h3 className="text-sm sm:text-base font-bold mb-2">{feature.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{feature.desc}</p>
                  <motion.div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${feature.gradient} opacity-10 rounded-full blur-2xl`} animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }} />
                </motion.div>
              ))}
            </div>
          </section>

          <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-orange-600 via-red-600 to-orange-700 text-white relative overflow-hidden">
            <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} className="absolute inset-0 opacity-10">
              <div className="flex flex-wrap gap-12 p-8">
                {[...Array(40)].map((_, i) => (
                  <FaUtensils key={i} className="text-4xl" />
                ))}
              </div>
            </motion.div>
            <div className="max-w-7xl mx-auto px-4 relative z-10">
              <div className="text-center mb-8 sm:mb-12">
                <motion.span initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-bold uppercase tracking-wide mb-3">Popular Dishes</motion.span>
                <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black mt-2 mb-3 sm:mb-4 drop-shadow-lg">Chef's Special Recommendations</motion.h2>
                <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-sm sm:text-base md:text-lg opacity-90 max-w-2xl mx-auto">Handpicked favorites that keep our customers coming back</motion.p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                {menuItems.slice(0, 3).map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, rotateX: -90 }} whileInView={{ opacity: 1, rotateX: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15, type: 'spring', stiffness: 80 }} className="group cursor-pointer" onClick={() => setCurrentPage('menu')}>
                    <motion.div whileHover={{ scale: 1.05, rotateZ: 2 }} transition={{ type: 'spring', stiffness: 300 }} className="relative bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-2xl hover:shadow-orange-500/50 transition-all">
                      <div className="relative overflow-hidden h-48 sm:h-56 md:h-64">
                        <motion.img whileHover={{ scale: 1.15 }} transition={{ duration: 0.6 }} src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} className="absolute top-4 right-4 bg-gradient-to-br from-yellow-400 to-orange-500 text-white px-3 py-2 rounded-2xl font-bold flex items-center gap-1 shadow-xl">
                          <FaStar className="text-white" /> {item.rating}
                        </motion.div>
                        {item.spicy !== 'None' && (
                          <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                            <FaStar className="text-yellow-300 text-xs" /> {item.spicy}
                          </motion.div>
                        )}
                        {item.veg && (
                          <div className="absolute bottom-4 left-4 bg-green-600 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                            <FaLeaf className="text-xs" /> Veg
                          </div>
                        )}
                      </div>
                      <div className="p-4 sm:p-6">
                        <h3 className="text-xl sm:text-2xl font-black mb-2 group-hover:text-orange-600 transition-colors">{item.name}</h3>
                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">{item.desc}</p>
                        <div className="flex items-center justify-between gap-3">
                          <motion.div whileHover={{ scale: 1.1 }} className="flex-shrink-0">
                            <span className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">₹{item.price}</span>
                          </motion.div>
                          <motion.button whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(234, 88, 12, 0.4)' }} whileTap={{ scale: 0.95 }} onClick={(e) => { e.stopPropagation(); addToCart(item); }} className="px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl font-bold hover:from-orange-700 hover:to-red-700 transition-all shadow-lg text-sm sm:text-base">
                            Order Now
                          </motion.button>
                        </div>
                      </div>
                      <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute -bottom-8 -right-8 w-24 h-24 bg-gradient-to-br from-orange-400/20 to-red-400/20 rounded-full blur-2xl" />
                    </motion.div>
                  </motion.div>
                ))}
              </div>
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 }} className="text-center mt-8 sm:mt-12">
                <motion.button whileHover={{ scale: 1.05, boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }} whileTap={{ scale: 0.95 }} onClick={() => setCurrentPage('menu')} className="px-6 sm:px-10 py-3 sm:py-4 bg-white text-orange-600 rounded-2xl font-black hover:bg-gray-100 text-base sm:text-lg shadow-2xl">
                  View Full Menu →
                </motion.button>
              </motion.div>
            </div>
          </section>

          <section className="py-12 sm:py-16 md:py-20 bg-white dark:bg-gray-900 relative overflow-hidden">
            <motion.div animate={{ x: [-100, 100, -100] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute inset-0 opacity-5">
              <div className="flex gap-8">
                {[...Array(30)].map((_, i) => (
                  <FaStar key={i} className="text-6xl" />
                ))}
              </div>
            </motion.div>
            <div className="max-w-7xl mx-auto px-4 relative z-10">
              <div className="text-center mb-8 sm:mb-12">
                <motion.span initial={{ opacity: 0, rotateX: -90 }} whileInView={{ opacity: 1, rotateX: 0 }} viewport={{ once: true }} className="text-orange-600 font-semibold text-sm uppercase tracking-wide">Testimonials</motion.span>
                <motion.h2 initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1, type: 'spring' }} className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2 mb-3 sm:mb-4">What Our Customers Say</motion.h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                {[
                  { name: 'Amit Sharma', role: 'Food Blogger', image: 'https://randomuser.me/api/portraits/men/22.jpg', text: 'Best Indian restaurant in Mumbai! The butter chicken is absolutely divine. Highly recommended!', rating: 5 },
                  { name: 'Priya Patel', role: 'Regular Customer', image: 'https://randomuser.me/api/portraits/women/44.jpg', text: 'Amazing ambiance and delicious food. The staff is very courteous. My family loves this place!', rating: 5 },
                  { name: 'Rahul Kumar', role: 'Corporate Client', image: 'https://randomuser.me/api/portraits/men/32.jpg', text: 'We hosted our company dinner here. Excellent service and authentic flavors. Will definitely come back!', rating: 5 }
                ].map((review, i) => (
                  <motion.div key={i} initial={{ opacity: 0, rotateY: -90, scale: 0.5 }} whileInView={{ opacity: 1, rotateY: 0, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.2, type: 'spring', stiffness: 80 }}>
                    <motion.div whileHover={{ scale: 1.05, rotateZ: i === 1 ? 0 : i === 0 ? -2 : 2 }} transition={{ type: 'spring', stiffness: 300 }} className="relative bg-gradient-to-br from-orange-50 to-red-50 dark:from-gray-800 dark:to-gray-700 rounded-3xl p-4 sm:p-6 shadow-xl hover:shadow-2xl h-full">
                      <motion.div animate={{ rotate: 360, scale: [1, 1.2, 1] }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-orange-400/20 to-red-400/20 rounded-full blur-2xl" />
                      <div className="relative mb-4">
                        <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }} className="text-4xl sm:text-5xl text-orange-600 opacity-50 font-serif">“</motion.div>
                      </div>
                      <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 mb-4 sm:mb-6 italic relative z-10">{review.text}</p>
                      <div className="flex gap-1 mb-4">
                        {[...Array(review.rating)].map((_, idx) => <motion.div key={idx} whileHover={{ scale: 1.3, rotate: 360 }} transition={{ type: 'spring' }}><FaStar className="text-yellow-500 text-sm sm:text-base" /></motion.div>)}
                      </div>
                      <div className="flex items-center gap-3 relative z-10">
                        <motion.div whileHover={{ scale: 1.2, rotate: 360 }} transition={{ type: 'spring', stiffness: 300 }} className="relative">
                          <img src={review.image} alt={review.name} className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-4 border-orange-200 dark:border-orange-800" />
                          <motion.div animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }} transition={{ duration: 2, repeat: Infinity }} className="absolute inset-0 bg-orange-400 rounded-full" />
                        </motion.div>
                        <div>
                          <p className="font-bold text-sm sm:text-base">{review.name}</p>
                          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{review.role}</p>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-orange-600 via-red-600 to-orange-700 text-white relative overflow-hidden">
            <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
              <motion.div initial={{ rotateY: -180, scale: 0 }} whileInView={{ rotateY: 0, scale: 1 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 100 }}>
                <FaShieldAlt className="text-5xl sm:text-6xl mx-auto mb-4 sm:mb-6" />
              </motion.div>
              <motion.h2 initial={{ opacity: 0, x: -100 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ type: 'spring' }} className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Safety & Hygiene Certified</motion.h2>
              <motion.p initial={{ opacity: 0, x: 100 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ type: 'spring', delay: 0.1 }} className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 opacity-90">FSSAI Licensed | ISO 22000:2018 Certified | Regular Health Inspections</motion.p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                {[
                  { icon: FaLeaf, text: '100% Vegetarian Options', color: 'from-green-400 to-emerald-500' },
                  { icon: FaShieldAlt, text: 'Halal Certified', color: 'from-blue-400 to-cyan-500' },
                  { icon: FaUtensils, text: 'Gluten-Free Available', color: 'from-yellow-400 to-orange-500' }
                ].map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 50, rotateX: -90 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15, type: 'spring', stiffness: 100 }} whileHover={{ y: -8, scale: 1.05 }} className={`bg-gradient-to-br ${item.color} text-white px-3 sm:px-4 py-3 sm:py-4 rounded-2xl shadow-2xl`}>
                    <item.icon className="text-2xl sm:text-3xl mx-auto mb-2" />
                    <span className="text-xs sm:text-sm md:text-base font-bold block">{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-12 sm:py-16 md:py-20 max-w-7xl mx-auto px-4">
            <div className="bg-gradient-to-br from-orange-600 via-red-600 to-orange-700 rounded-3xl p-8 sm:p-12 text-white text-center relative overflow-hidden">
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full" />
              <motion.div animate={{ rotate: -360 }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }} className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/10 rounded-full" />
              <div className="relative z-10">
                <motion.h2 initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Reserve Your Table Today</motion.h2>
                <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 opacity-90">Experience authentic Indian cuisine in a warm, welcoming atmosphere</motion.p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                  <motion.button whileHover={{ scale: 1.05, rotate: 2 }} whileTap={{ scale: 0.95 }} onClick={() => setCurrentPage('reservation')} className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-orange-600 rounded-xl font-bold hover:bg-gray-100 text-base sm:text-lg shadow-xl">
                    Book a Table
                  </motion.button>
                  <motion.button whileHover={{ scale: 1.05, rotate: -2 }} whileTap={{ scale: 0.95 }} onClick={() => setCurrentPage('menu')} className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-white rounded-xl font-bold hover:bg-white/10 text-base sm:text-lg">
                    Order Online
                  </motion.button>
                </div>
                <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="mt-4 sm:mt-6 text-xs sm:text-sm opacity-75">Call: +91 98765 43210 | Email: info@spicegarden.com | Open: 11 AM - 11 PM Daily</motion.p>
              </div>
            </div>
          </section>
        </div>
      )}

      {currentPage === 'menu' && (
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            {/* Mobile Filter Toggle */}
            <button onClick={() => setShowFilters(true)} className="lg:hidden w-full bg-orange-600 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2">
              <FaFilter /> Show Filters
            </button>

            {/* Responsive Sidebar - Hidden on mobile, visible on desktop */}
            <aside className="hidden lg:block lg:w-80 flex-shrink-0 sticky top-24 h-fit max-h-[calc(100vh-7rem)] overflow-y-auto" style={{ scrollbarWidth: 'thin' }}>
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <FaFilter /> Filter Menu
                </h3>

                {/* Search */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">Search Dishes</label>
                  <div className="relative">
                    <FaSearch className="absolute left-3 top-3 text-gray-400" />
                    <input type="text" placeholder="Search..." className="w-full pl-10 pr-4 py-2 rounded-lg border dark:bg-gray-700" />
                  </div>
                </div>

                {/* Categories */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">Category</label>
                  <div className="space-y-2">
                    {categories.map(cat => (
                      <label key={cat} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded">
                        <input type="radio" name="category" checked={selectedCategory === cat} onChange={() => setSelectedCategory(cat)} className="text-orange-600" />
                        <span>{cat}</span>
                        <span className="ml-auto text-xs bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded">{cat === 'All' ? menuItems.length : menuItems.filter(i => i.category === cat).length}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Dietary */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">Dietary</label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded">
                      <input type="checkbox" className="text-orange-600" />
                      <span className="text-sm">🌱 Vegetarian Only</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded">
                      <input type="checkbox" className="text-orange-600" />
                      <span className="text-sm">🍖 Non-Veg Only</span>
                    </label>
                  </div>
                </div>

                {/* Spice Level */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">Spice Level</label>
                  <div className="space-y-2">
                    {['Mild', 'Medium', 'High'].map(level => (
                      <label key={level} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded">
                        <input type="checkbox" className="text-orange-600" />
                        <span className="text-sm">🌶️ {level}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">Price Range</label>
                  <div className="space-y-2">
                    {['Under ₹150', '₹150 - ₹300', '₹300 - ₹500', 'Above ₹500'].map(range => (
                      <label key={range} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded">
                        <input type="radio" name="price" className="text-orange-600" />
                        <span className="text-sm">{range}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button className="w-full bg-orange-600 text-white py-2 rounded-lg hover:bg-orange-700 font-bold">
                  Apply Filters
                </button>
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-grow">
              {/* Special Offers & Membership - Outside Sidebar */}
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="bg-gradient-to-br from-orange-600 to-red-600 rounded-xl p-6 shadow-lg text-white">
                  <h3 className="text-lg font-bold mb-3">🎉 Today's Offers</h3>
                  <div className="space-y-3">
                    <div className="bg-white/20 backdrop-blur rounded-lg p-3">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold">LUNCH20</span>
                        <span className="text-xs bg-white/30 px-2 py-1 rounded">20% OFF</span>
                      </div>
                      <p className="text-xs opacity-90">On lunch orders (12 PM - 3 PM)</p>
                    </div>
                    <div className="bg-white/20 backdrop-blur rounded-lg p-3">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold">FAMILY500</span>
                        <span className="text-xs bg-white/30 px-2 py-1 rounded">₹500 OFF</span>
                      </div>
                      <p className="text-xs opacity-90">On orders above ₹2000</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl p-6 shadow-lg text-white">
                  <h3 className="text-lg font-bold mb-2">👑 Gold Member</h3>
                  <p className="text-sm mb-4 opacity-90">Exclusive dining benefits</p>
                  <ul className="text-xs space-y-2 mb-4">
                    <li>✓ Free home delivery</li>
                    <li>✓ 10% discount on all orders</li>
                    <li>✓ Priority table booking</li>
                    <li>✓ Birthday special dessert</li>
                  </ul>
                  <button className="w-full bg-white text-orange-600 py-2 rounded-lg font-bold hover:bg-gray-100">
                    Join Now - ₹499/year
                  </button>
                </div>
              </div>
              <div className="mb-4 lg:mb-6">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">Our Menu</h2>
                <p className="text-gray-600 dark:text-gray-400 mt-1">{filteredMenu.length} dishes available</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {filteredMenu.map(item => (
                  <motion.div key={item.id} whileHover={{ y: -8 }} onClick={() => setSelectedItem(item)} className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg cursor-pointer">
                    <div className="relative">
                      <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
                      {item.veg && <span className="absolute top-2 right-2 px-2 py-1 bg-green-600 text-white text-xs rounded font-bold">VEG</span>}
                      <div className="absolute top-2 left-2 bg-orange-600 text-white px-2 py-1 rounded flex items-center gap-1">
                        <FaStar className="text-yellow-300" />
                        <span className="text-xs font-bold">{item.rating}</span>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-lg mb-2">{item.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{item.desc}</p>
                      <div className="flex items-center gap-2 mb-3 text-xs">
                        <span className="bg-orange-100 dark:bg-orange-900/30 text-orange-600 px-2 py-1 rounded flex items-center gap-1"><FaStar className="text-xs" /> {item.spicy}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-2xl font-bold text-orange-600">₹{item.price}</span>
                        <button onClick={(e) => { e.stopPropagation(); addToCart(item); }} className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 font-bold">
                          Add
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'about' && (
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="text-5xl font-bold mb-6">Our Story</h2>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
                Founded in 1995, Spice Garden has been serving authentic Indian cuisine for over 25 years. Our passion for traditional recipes combined with modern culinary techniques creates an unforgettable dining experience.
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
                Every dish is prepared with love using the finest ingredients, traditional spices, and time-honored cooking methods passed down through generations.
              </p>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-4 bg-white dark:bg-gray-800 rounded-lg">
                  <h3 className="text-3xl font-bold text-orange-600">25+</h3>
                  <p className="text-sm">Years</p>
                </div>
                <div className="p-4 bg-white dark:bg-gray-800 rounded-lg">
                  <h3 className="text-3xl font-bold text-orange-600">50K+</h3>
                  <p className="text-sm">Happy Customers</p>
                </div>
                <div className="p-4 bg-white dark:bg-gray-800 rounded-lg">
                  <h3 className="text-3xl font-bold text-orange-600">4.9</h3>
                  <p className="text-sm">Rating</p>
                </div>
              </div>
            </motion.div>
            <motion.img initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80" alt="About" className="rounded-2xl shadow-2xl" />
          </div>
        </div>
      )}

      {currentPage === 'gallery' && (
        <div className="max-w-7xl mx-auto px-4 py-12">
          <h2 className="text-5xl font-bold mb-12 text-center">Gallery</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {galleryImages.map((img, i) => (
              <motion.div key={i} whileHover={{ scale: 1.05 }} onClick={() => setCurrentImageIndex(i)} className="relative overflow-hidden rounded-xl shadow-lg cursor-pointer group">
                <img src={img} alt={`Gallery ${i + 1}`} className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white text-lg font-bold">View</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {currentPage === 'reservation' && (
        <div className="max-w-3xl mx-auto px-4 py-12">
          <h2 className="text-5xl font-bold mb-12 text-center">Reserve a Table</h2>
          <form onSubmit={handleReservation} className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-2xl">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block mb-2 font-semibold">Full Name *</label>
                <input type="text" required value={reservation.name} onChange={(e) => setReservation({ ...reservation, name: e.target.value })} className="w-full px-4 py-3 rounded-lg border dark:bg-gray-700" placeholder="John Doe" />
              </div>
              <div>
                <label className="block mb-2 font-semibold">Email *</label>
                <input type="email" required value={reservation.email} onChange={(e) => setReservation({ ...reservation, email: e.target.value })} className="w-full px-4 py-3 rounded-lg border dark:bg-gray-700" placeholder="john@example.com" />
              </div>
            </div>
            <div className="mb-6">
              <label className="block mb-2 font-semibold">Phone Number *</label>
              <input type="tel" required value={reservation.phone} onChange={(e) => setReservation({ ...reservation, phone: e.target.value })} className="w-full px-4 py-3 rounded-lg border dark:bg-gray-700" placeholder="+91 98765 43210" />
            </div>
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div>
                <label className="block mb-2 font-semibold">Date *</label>
                <input type="date" required value={reservation.date} onChange={(e) => setReservation({ ...reservation, date: e.target.value })} className="w-full px-4 py-3 rounded-lg border dark:bg-gray-700" />
              </div>
              <div>
                <label className="block mb-2 font-semibold">Time *</label>
                <input type="time" required value={reservation.time} onChange={(e) => setReservation({ ...reservation, time: e.target.value })} className="w-full px-4 py-3 rounded-lg border dark:bg-gray-700" />
              </div>
              <div>
                <label className="block mb-2 font-semibold">Guests *</label>
                <select value={reservation.guests} onChange={(e) => setReservation({ ...reservation, guests: e.target.value })} className="w-full px-4 py-3 rounded-lg border dark:bg-gray-700">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(n => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>
            </div>
            <div className="mb-6">
              <label className="block mb-2 font-semibold">Special Occasion (Optional)</label>
              <select value={reservation.occasion} onChange={(e) => setReservation({ ...reservation, occasion: e.target.value })} className="w-full px-4 py-3 rounded-lg border dark:bg-gray-700">
                <option value="">None</option>
                <option value="birthday">Birthday</option>
                <option value="anniversary">Anniversary</option>
                <option value="business">Business Meeting</option>
              </select>
            </div>
            <button type="submit" className="w-full bg-orange-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-orange-700 transition">
              Confirm Reservation
            </button>
          </form>
        </div>
      )}

      {currentPage === 'contact' && (
        <div className="max-w-7xl mx-auto px-4 py-12">
          <h2 className="text-5xl font-bold mb-12 text-center">Contact Us</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-6">Get In Touch</h3>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4">
                  <FaPhone className="text-2xl text-orange-600" />
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-gray-600 dark:text-gray-400">+91 98765 43210</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <FaMapMarkerAlt className="text-2xl text-orange-600" />
                  <div>
                    <p className="font-semibold">Address</p>
                    <p className="text-gray-600 dark:text-gray-400">123 MG Road, Mumbai, India</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <FaClock className="text-2xl text-orange-600" />
                  <div>
                    <p className="font-semibold">Hours</p>
                    <p className="text-gray-600 dark:text-gray-400">Mon-Sun: 11 AM - 11 PM</p>
                  </div>
                </div>
              </div>
              <div className="bg-gray-200 dark:bg-gray-700 h-64 rounded-xl flex items-center justify-center">
                <p className="text-gray-500">Map Integration</p>
                <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl p-6 text-white shadow-md flex flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full text-xs font-semibold mb-3">
                      <FaMapMarkerAlt /> Visit Our Restaurant
                    </div>
                    <h4 className="text-xl font-bold mb-1">123 MG Road, Mumbai</h4>
                    <p className="text-orange-100 text-sm mb-4">Valet parking available • Near Metro Station • Dine-in & Takeaway</p>
                  </div>
                  <a
                    href="https://maps.google.com/?q=MG+Road+Mumbai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white text-orange-700 rounded-xl text-sm font-bold hover:bg-orange-50 transition self-start"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  toast.success('Message sent! Spice Garden will reply shortly.');
                  e.currentTarget.reset();
                }}
                className="bg-white rounded-2xl p-8 shadow-md border border-gray-100"
              >
                <div className="mb-5">
                  <label className="block mb-2 text-sm font-semibold text-gray-700">Name *</label>
                  <input type="text" required placeholder="Your full name" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-orange-500 focus:ring-2 focus:ring-orange-100 outline-none transition" />
                </div>
                <div className="mb-5">
                  <label className="block mb-2 text-sm font-semibold text-gray-700">Email *</label>
                  <input type="email" required placeholder="you@example.com" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-orange-500 focus:ring-2 focus:ring-orange-100 outline-none transition" />
                </div>
                <div className="mb-6">
                  <label className="block mb-2 text-sm font-semibold text-gray-700">Message *</label>
                  <textarea rows="5" required placeholder="Ask about catering, private dining, or table availability..." className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-orange-500 focus:ring-2 focus:ring-orange-100 outline-none transition resize-none"></textarea>
                </div>
                <button type="submit" className="w-full bg-orange-600 text-white py-3.5 rounded-xl font-bold hover:bg-orange-700 shadow-md shadow-orange-600/20 transition">
                  Send Message
                </button>
              </form>
            </div>
          </div>
      )}

          <AnimatePresence>
            {selectedItem && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setSelectedItem(null)}>
                <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} onClick={(e) => e.stopPropagation()} className="bg-white dark:bg-gray-800 rounded-2xl max-w-2xl w-full overflow-hidden">
                  <div className="relative">
                    <img src={selectedItem.image} alt={selectedItem.name} className="w-full h-64 object-cover" />
                    <button onClick={() => setSelectedItem(null)} className="absolute top-4 right-4 p-2 bg-white rounded-full">
                      <FaTimes />
                    </button>
                  </div>
                  <div className="p-8">
                    <h3 className="text-3xl font-bold mb-4">{selectedItem.name}</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">{selectedItem.desc}</p>
                    <div className="flex gap-4 mb-6">
                      <span className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-600 rounded-full text-sm">Spicy: {selectedItem.spicy}</span>
                      <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full text-sm">{selectedItem.veg ? 'Vegetarian' : 'Non-Veg'}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-3xl font-bold text-orange-600">₹{selectedItem.price}</span>
                      <button onClick={() => { addToCart(selectedItem); setSelectedItem(null); }} className="px-8 py-3 bg-orange-600 text-white rounded-lg font-bold hover:bg-orange-700">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {showCart && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <motion.div initial={{ x: 300 }} animate={{ x: 0 }} exit={{ x: 300 }} className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full max-h-[80vh] overflow-auto">
                  <div className="p-6">
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="text-2xl font-bold">Your Order</h2>
                      <button onClick={() => setShowCart(false)}><FaTimes className="text-2xl" /></button>
                    </div>
                    {cartItems.length === 0 ? (
                      <p className="text-center py-8 text-gray-500">Cart is empty</p>
                    ) : (
                      <>
                        {cartItems.map(item => (
                          <div key={item.id} className="flex gap-4 mb-4 pb-4 border-b">
                            <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
                            <div className="flex-grow">
                              <h3 className="font-bold">{item.name}</h3>
                              <p className="text-orange-600">₹{item.price} x {item.qty}</p>
                            </div>
                          </div>
                        ))}
                        <div className="mt-6 pt-6 border-t">
                          <div className="flex justify-between text-xl font-bold mb-4">
                            <span>Total:</span>
                            <span className="text-orange-600">₹{cartTotal}</span>
                          </div>
                          <button className="w-full bg-orange-600 text-white py-3 rounded-lg font-bold hover:bg-orange-700">
                            Proceed to Checkout
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          <footer className="bg-gradient-to-br from-orange-900 via-red-900 to-orange-900 text-white py-12 sm:py-16 mt-20">
            <div className="max-w-7xl mx-auto px-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                      <FaUtensils className="text-orange-600 text-2xl" />
                    </div>
                    <h3 className="text-xl font-bold">Spice Garden</h3>
                  </div>
                  <p className="text-sm text-gray-300 mb-4">Authentic Indian cuisine crafted with love and tradition since 1995.</p>
                  <div className="flex gap-3">
                    <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition"><FaFacebook /></a>
                    <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition"><FaInstagram /></a>
                    <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition"><FaTwitter /></a>
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition"><FaFacebook /></a>
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition"><FaInstagram /></a>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition"><FaTwitter /></a>
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-4">Quick Links</h4>
                  <ul className="space-y-2 text-sm">
                    <li><button onClick={() => setCurrentPage('home')} className="text-gray-300 hover:text-white transition">Home</button></li>
                    <li><button onClick={() => setCurrentPage('menu')} className="text-gray-300 hover:text-white transition">Menu</button></li>
                    <li><button onClick={() => setCurrentPage('reservation')} className="text-gray-300 hover:text-white transition">Reservations</button></li>
                    <li><button onClick={() => setCurrentPage('about')} className="text-gray-300 hover:text-white transition">About Us</button></li>
                    <li><button onClick={() => setCurrentPage('contact')} className="text-gray-300 hover:text-white transition">Contact</button></li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-4">Popular Dishes</h4>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li>Butter Chicken</li>
                    <li>Chicken Biryani</li>
                    <li>Paneer Tikka</li>
                    <li>Dal Makhani</li>
                    <li>Tandoori Chicken</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-4">Contact Us</h4>
                  <ul className="space-y-3 text-sm text-gray-300">
                    <li className="flex items-start gap-2"><FaPhone className="mt-1" /> +91 98765 43210</li>
                    <li className="flex items-start gap-2"><FaMapMarkerAlt className="mt-1" /> 123 MG Road, Mumbai, India</li>
                    <li className="flex items-start gap-2"><FaClock className="mt-1" /> Mon-Sun: 11 AM - 11 PM</li>
                    <li className="flex items-start gap-2"><FaEnvelope className="mt-1" /> info@spicegarden.com</li>
                  </ul>
                </div>
              </div>
              <div className="border-t border-orange-700 pt-8 text-center">
                <p className="text-sm text-gray-300 mb-2">© 2024 Spice Garden Restaurant. All rights reserved.</p>
                <p className="text-xs text-gray-400">FSSAI Licensed | ISO 22000:2018 Certified | Built by Nirav Patel</p>
              </div>
            </div>
          </footer>

          {/* Mobile Filters Modal */}
          <AnimatePresence>
            {showFilters && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 z-50 flex items-end lg:hidden">
                <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} className="bg-white dark:bg-gray-800 rounded-t-2xl w-full max-h-[85vh] overflow-auto">
                  <div className="p-6">
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="text-2xl font-bold flex items-center gap-2"><FaFilter /> Filters</h2>
                      <button onClick={() => setShowFilters(false)}><FaTimes className="text-2xl" /></button>
                    </div>

                    <div className="mb-6">
                      <label className="block text-sm font-semibold mb-2">Search Dishes</label>
                      <div className="relative">
                        <FaSearch className="absolute left-3 top-3 text-gray-400" />
                        <input type="text" placeholder="Search..." className="w-full pl-10 pr-4 py-2 rounded-lg border dark:bg-gray-700" />
                      </div>
                    </div>

                    <div className="mb-6">
                      <label className="block text-sm font-semibold mb-2">Category</label>
                      <div className="space-y-2">
                        {categories.map(cat => (
                          <label key={cat} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded">
                            <input type="radio" name="category" checked={selectedCategory === cat} onChange={() => setSelectedCategory(cat)} className="text-orange-600" />
                            <span>{cat}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="mb-6">
                      <label className="block text-sm font-semibold mb-2">Dietary</label>
                      <div className="space-y-2">
                        <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded">
                          <input type="checkbox" className="text-orange-600" />
                          <span className="text-sm">🌱 Vegetarian Only</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded">
                          <input type="checkbox" className="text-orange-600" />
                          <span className="text-sm">🍖 Non-Veg Only</span>
                        </label>
                      </div>
                    </div>

                    <div className="mb-6">
                      <label className="block text-sm font-semibold mb-2">Spice Level</label>
                      <div className="space-y-2">
                        {['Mild', 'Medium', 'High'].map(level => (
                          <label key={level} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded">
                            <input type="checkbox" className="text-orange-600" />
                            <span className="text-sm">🌶️ {level}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="mb-6">
                      <label className="block text-sm font-semibold mb-2">Price Range</label>
                      <div className="space-y-2">
                        {['Under ₹150', '₹150 - ₹300', '₹300 - ₹500', 'Above ₹500'].map(range => (
                          <label key={range} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded">
                            <input type="radio" name="price" className="text-orange-600" />
                            <span className="text-sm">{range}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <button onClick={() => setShowFilters(false)} className="w-full bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700 font-bold">
                      Apply Filters
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      );
};

      export default RestaurantDemo;
