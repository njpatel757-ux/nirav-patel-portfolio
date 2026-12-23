import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaShoppingCart, FaHeart, FaSearch, FaTimes, FaUser, FaStar, FaFilter, FaTruck, FaShieldAlt, FaUndo, FaHeadset, FaUsers, FaCheckCircle, FaArrowLeft, FaChevronLeft, FaChevronRight, FaTag } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import SEO from '../../components/common/SEO';

const EcommerceDemo = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [category, setCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [heroSlide, setHeroSlide] = useState(0);

  const heroSlides = [
    { image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80', title: 'Summer Collection 2024', subtitle: 'Flat 30% OFF on all items', badge: '🔥 Hot Deal', discount: '30% OFF', bgImage: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1600' },
    { image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80', title: 'New Arrivals', subtitle: 'Latest fashion trends', badge: '✨ New', discount: 'Buy 2 Get 1', bgImage: 'https://images.unsplash.com/photo-1558769132-cb1aea3c8565?w=1600' },
    { image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80', title: 'Premium Collection', subtitle: 'Luxury meets affordability', badge: '👑 Premium', discount: 'Up to 50%', bgImage: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600' }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentPage]);

  const products = [
    { id: 1, name: 'Classic White Shirt', price: 1299, category: 'Men', image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&q=80', rating: 4.5, reviews: 128, sizes: ['S', 'M', 'L', 'XL'], colors: ['White', 'Blue'], inStock: true },
    { id: 2, name: 'Denim Jacket', price: 2499, category: 'Women', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80', rating: 4.8, reviews: 256, sizes: ['S', 'M', 'L'], colors: ['Blue', 'Black'], inStock: true },
    { id: 3, name: 'Casual Sneakers', price: 1899, category: 'Shoes', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&q=80', rating: 4.6, reviews: 189, sizes: ['7', '8', '9', '10'], colors: ['White', 'Black'], inStock: true },
    { id: 4, name: 'Summer Dress', price: 1799, category: 'Women', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80', rating: 4.7, reviews: 342, sizes: ['S', 'M', 'L'], colors: ['Red', 'Blue', 'Green'], inStock: true },
    { id: 5, name: 'Leather Wallet', price: 899, category: 'Accessories', image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&q=80', rating: 4.4, reviews: 95, sizes: ['One Size'], colors: ['Brown', 'Black'], inStock: true },
    { id: 6, name: 'Sports Watch', price: 3499, category: 'Accessories', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80', rating: 4.9, reviews: 412, sizes: ['One Size'], colors: ['Silver', 'Gold', 'Black'], inStock: true },
    { id: 7, name: 'Formal Blazer', price: 3999, category: 'Men', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&q=80', rating: 4.6, reviews: 178, sizes: ['M', 'L', 'XL'], colors: ['Black', 'Navy'], inStock: true },
    { id: 8, name: 'Running Shoes', price: 2299, category: 'Shoes', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80', rating: 4.8, reviews: 523, sizes: ['7', '8', '9', '10', '11'], colors: ['Black', 'Blue', 'Red'], inStock: false }
  ];

  const categories = ['All', 'Men', 'Women', 'Shoes', 'Accessories'];
  const filteredProducts = category === 'All' ? products : products.filter(p => p.category === category);

  const addToCart = (product, size = 'M', color = product.colors[0]) => {
    const existing = cart.find(item => item.id === product.id && item.size === size && item.color === color);
    if (existing) {
      setCart(cart.map(item => item.id === product.id && item.size === size && item.color === color ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { ...product, qty: 1, size, color }]);
    }
  };

  const removeFromCart = (id, size, color) => {
    setCart(cart.filter(item => !(item.id === id && item.size === size && item.color === color)));
  };

  const updateCartQuantity = (id, size, color, newQty) => {
    if (newQty < 1) {
      removeFromCart(id, size, color);
      return;
    }
    setCart(cart.map(item =>
      item.id === id && item.size === size && item.color === color
        ? { ...item, qty: newQty }
        : item
    ));
  };

  const toggleWishlist = (product) => {
    if (wishlist.find(item => item.id === product.id)) {
      setWishlist(wishlist.filter(item => item.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  const NavBar = () => (
    <header className="bg-white dark:bg-gray-900 shadow-xl sticky top-0 z-50">
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-6 text-xs font-semibold">
          <span className="flex items-center gap-1"><FaTruck /> Free Shipping ₹999+</span>
          <span className="hidden sm:flex items-center gap-1"><FaShieldAlt /> Secure Payment</span>
          <span className="hidden md:flex items-center gap-1"><FaUndo /> 30-Day Returns</span>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent cursor-pointer" onClick={() => setCurrentPage('home')}>StyleHub</h1>
          <div className="hidden md:flex items-center gap-2">
            {['home', 'shop', 'about', 'contact'].map(page => (
              <button key={page} onClick={() => setCurrentPage(page)} className={`capitalize px-4 py-2 rounded-full transition text-sm font-semibold ${currentPage === page ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' : 'hover:bg-purple-50 dark:hover:bg-gray-800'}`}>
                {page}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => window.open('/demos/ecommerce-admin-login', '_blank')} className="px-3 py-2 bg-gray-800 text-white rounded-lg font-bold hover:bg-gray-900 text-xs">
              Admin
            </button>
            <button className="p-2 hover:bg-purple-50 dark:hover:bg-gray-800 rounded-full transition">
              <FaSearch className="text-xl" />
            </button>
            <button onClick={() => setCurrentPage('wishlist')} className="relative p-2 hover:bg-purple-50 dark:hover:bg-gray-800 rounded-full transition">
              <FaHeart className="text-xl" />
              {wishlist.length > 0 && <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">{wishlist.length}</span>}
            </button>
            <button onClick={() => setShowCart(true)} className="relative p-2 hover:bg-purple-50 dark:hover:bg-gray-800 rounded-full transition">
              <FaShoppingCart className="text-xl" />
              {cart.length > 0 && <span className="absolute -top-1 -right-1 bg-purple-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">{cart.length}</span>}
            </button>
            <button onClick={() => setCurrentPage('account')} className="p-2 hover:bg-purple-50 dark:hover:bg-gray-800 rounded-full transition">
              <FaUser className="text-xl" />
            </button>
            <Link to="/" className="p-2 hover:bg-purple-50 dark:hover:bg-gray-800 rounded-full transition">
              <FaArrowLeft className="text-xl" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <SEO
        title="StyleHub Fashion Store - Live E-commerce Demo"
        description="Interactive e-commerce web app demo featuring product catalog, category filtering, search, wishlist, shopping cart drawer, and checkout flow."
        keywords="ecommerce demo, fashion store, shopping cart, react context api"
      />
      <NavBar />

      {currentPage === 'home' && (
        <div>
          {/* Split Screen Reveal + Product Showcase Slider */}
          <section className="relative h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden group">
            {/* Animated Background Layer with Different Image */}
            <AnimatePresence>
              <motion.div
                key={`bg-${heroSlide}`}
                initial={{ scale: 1, opacity: 0, rotate: 0 }}
                animate={{ scale: 1.3, opacity: 1, rotate: 5 }}
                exit={{ scale: 1.5, opacity: 0, rotate: 10 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <motion.img
                  src={heroSlides[heroSlide].bgImage}
                  alt="Background"
                  className="w-full h-full object-cover"
                  animate={{
                    scale: [1, 1.1, 1],
                    rotate: [0, -3, 0]
                  }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                  animate={{ opacity: [0.3, 0.4, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-pink-900/25 to-purple-900/30"
                />
                <motion.div
                  animate={{
                    backgroundPosition: ['0% 0%', '100% 100%'],
                    opacity: [0.05, 0.1, 0.05]
                  }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.02) 10px, rgba(255,255,255,0.02) 20px)',
                    backgroundSize: '200% 200%'
                  }}
                />
              </motion.div>
            </AnimatePresence>

            <AnimatePresence>
              <motion.div
                key={heroSlide}
                className="absolute inset-0"
              >
                {/* Split Screen Effect */}
                <div className="absolute inset-0 flex">
                  {/* Left Half - Image Slide In */}
                  <motion.div
                    initial={{ x: '-100%' }}
                    animate={{ x: 0 }}
                    exit={{ x: '-100%', opacity: 0 }}
                    transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                    className="w-1/2 relative overflow-hidden"
                  >
                    <motion.img
                      src={heroSlides[heroSlide].image}
                      alt="Hero"
                      className="w-full h-full object-cover"
                      animate={{ scale: [1.2, 1] }}
                      transition={{ duration: 8, ease: "linear" }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-purple-900/50" />
                  </motion.div>

                  {/* Right Half - Content Slide In */}
                  <motion.div
                    initial={{ x: '100%' }}
                    animate={{ x: 0 }}
                    exit={{ x: '100%', opacity: 0 }}
                    transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                    className="w-1/2 bg-gradient-to-br from-purple-600 via-pink-600 to-purple-700 flex items-center justify-center relative overflow-hidden"
                  >
                    {/* Animated Background Pattern */}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 opacity-10"
                      style={{
                        backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                        backgroundSize: '50px 50px'
                      }}
                    />

                    {/* Floating Price Tags */}
                    <motion.div
                      animate={{ y: [0, -20, 0], rotate: [-5, 5, -5] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute top-20 left-10 bg-white text-purple-600 px-4 py-2 rounded-lg shadow-2xl font-bold flex items-center gap-2"
                    >
                      <FaTag /> {heroSlides[heroSlide].discount}
                    </motion.div>
                    <motion.div
                      animate={{ y: [0, 20, 0], rotate: [5, -5, 5] }}
                      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                      className="absolute bottom-32 right-10 bg-yellow-400 text-gray-900 px-4 py-2 rounded-lg shadow-2xl font-bold"
                    >
                      🎁 Free Shipping
                    </motion.div>
                    <motion.div
                      animate={{ scale: [1, 1.1, 1], rotate: [0, 10, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                      className="absolute top-1/3 right-20 bg-red-500 text-white px-3 py-1 rounded-full shadow-2xl text-sm font-bold"
                    >
                      Limited Time!
                    </motion.div>

                    {/* Content */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5, duration: 0.6 }}
                      className="text-white text-center px-8 z-10"
                    >
                      <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold mb-4"
                      >
                        {heroSlides[heroSlide].badge}
                      </motion.span>
                      <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight"
                      >
                        {heroSlides[heroSlide].title}
                      </motion.h2>
                      <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                        className="text-xl md:text-2xl mb-6 opacity-90"
                      >
                        {heroSlides[heroSlide].subtitle}
                      </motion.p>
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9 }}
                        className="flex flex-col sm:flex-row gap-3 justify-center"
                      >
                        <button onClick={() => setCurrentPage('shop')} className="px-8 py-4 bg-white text-purple-600 rounded-lg font-bold hover:bg-gray-100 hover:scale-105 transition shadow-xl">
                          Shop Now
                        </button>
                        <button className="px-8 py-4 border-2 border-white rounded-lg font-bold hover:bg-white/10 hover:scale-105 transition">
                          View Collections
                        </button>
                      </motion.div>
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Arrows */}
            <motion.button
              whileHover={{ scale: 1.1, x: -5 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setHeroSlide((heroSlide - 1 + heroSlides.length) % heroSlides.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition opacity-0 group-hover:opacity-100 z-10 shadow-xl"
            >
              <FaChevronLeft className="text-purple-600 text-xl" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1, x: 5 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setHeroSlide((heroSlide + 1) % heroSlides.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition opacity-0 group-hover:opacity-100 z-10 shadow-xl"
            >
              <FaChevronRight className="text-purple-600 text-xl" />
            </motion.button>

            {/* Slide Indicators */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
              {heroSlides.map((_, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setHeroSlide(i)}
                  className={`h-2 rounded-full transition-all ${i === heroSlide ? 'w-12 bg-white' : 'w-8 bg-white/50 hover:bg-white/70'}`}
                />
              ))}
            </div>
          </section>

          <section className="py-12 sm:py-16 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 text-white relative overflow-hidden">
            {/* Animated Mesh Background */}
            <motion.div animate={{ backgroundPosition: ['0% 0%', '100% 100%'], opacity: [0.3, 0.15, 0.3] }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }} className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(45deg, rgba(255,255,255,0.1) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.1) 75%), linear-gradient(45deg, rgba(255,255,255,0.1) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.1) 75%)', backgroundSize: '60px 60px', backgroundPosition: '0 0, 30px 30px' }} />
            <div className="max-w-7xl mx-auto px-4 relative z-10">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                {[
                  { number: '1M+', label: 'Happy Customers', icon: FaUsers, delay: 0 },
                  { number: '10K+', label: 'Products', icon: FaShoppingCart, delay: 0.15 },
                  { number: '4.8/5', label: 'Customer Rating', icon: FaStar, delay: 0.3 },
                  { number: '24/7', label: 'Support', icon: FaHeadset, delay: 0.45 }
                ].map((stat, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: stat.delay, duration: 0.6, type: 'spring', stiffness: 100 }}>
                    <motion.div whileHover={{ y: -10, boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }} transition={{ type: 'spring', stiffness: 400 }} className="bg-white/10 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-white/20 text-center relative overflow-hidden group">
                      {/* Shine Effect */}
                      <motion.div animate={{ x: ['-100%', '200%'] }} transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }} className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
                      <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-white/30 to-white/10 rounded-2xl flex items-center justify-center mx-auto mb-3 relative">
                        <stat.icon className="text-2xl sm:text-3xl md:text-4xl relative z-10" />
                        <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }} transition={{ duration: 2, repeat: Infinity }} className="absolute inset-0 bg-white/30 rounded-2xl" />
                      </div>
                      <motion.h3 initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: stat.delay + 0.3, type: 'spring', stiffness: 200 }} className="text-3xl sm:text-4xl md:text-5xl font-bold mb-1">{stat.number}</motion.h3>
                      <p className="text-xs sm:text-sm md:text-base opacity-90 font-semibold">{stat.label}</p>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4">
            <div className="text-center mb-10 sm:mb-12">
              <motion.span initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-purple-600 font-semibold text-sm uppercase tracking-wide">Why Shop With Us</motion.span>
              <motion.h2 initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-3xl sm:text-4xl font-bold mt-2 mb-4">Your Trusted Fashion Partner</motion.h2>
              <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Quality products, unbeatable prices, and exceptional service</motion.p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {[
                { icon: FaTruck, title: 'Free Shipping', desc: 'On orders above ₹999', color: 'blue', pattern: 'dots' },
                { icon: FaShieldAlt, title: 'Secure Payment', desc: '100% secure transactions', color: 'green', pattern: 'grid' },
                { icon: FaUndo, title: 'Easy Returns', desc: '30-day return policy', color: 'orange', pattern: 'diagonal' },
                { icon: FaHeadset, title: '24/7 Support', desc: 'Dedicated customer service', color: 'purple', pattern: 'circles' }
              ].map((feature, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, type: 'spring' }} whileHover={{ y: -10, scale: 1.02 }} className="relative bg-white dark:bg-gray-800 rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-2xl transition-all overflow-hidden group">
                  {/* Animated Pattern Background */}
                  <div className="absolute inset-0 opacity-5">
                    {feature.pattern === 'dots' && <motion.div animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="w-full h-full" style={{ backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)', backgroundSize: '20px 20px' }} />}
                    {feature.pattern === 'grid' && <motion.div animate={{ backgroundPosition: ['0% 0%', '50% 50%'] }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }} className="w-full h-full" style={{ backgroundImage: 'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)', backgroundSize: '30px 30px' }} />}
                    {feature.pattern === 'diagonal' && <motion.div animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }} className="w-full h-full" style={{ backgroundImage: 'repeating-linear-gradient(45deg, currentColor, currentColor 2px, transparent 2px, transparent 10px)', backgroundSize: '200% 200%' }} />}
                    {feature.pattern === 'circles' && <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 4, repeat: Infinity }} className="w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, currentColor 2px, transparent 2px), radial-gradient(circle at 80% 50%, currentColor 2px, transparent 2px)', backgroundSize: '40px 40px' }} />}
                  </div>
                  <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }} className={`w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-${feature.color}-400 to-${feature.color}-600 rounded-2xl flex items-center justify-center mb-3 sm:mb-4 relative z-10 shadow-lg`}>
                    <feature.icon className="text-2xl sm:text-3xl text-white" />
                  </motion.div>
                  <h3 className="text-base sm:text-lg font-bold mb-2 relative z-10">{feature.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 relative z-10">{feature.desc}</p>
                  <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 + 0.4 }} className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-${feature.color}-400 to-${feature.color}-600 origin-left`} />
                </motion.div>
              ))}
            </div>
          </section>

          <section className="py-12 sm:py-16 md:py-20 bg-gray-100 dark:bg-gray-800 relative overflow-hidden">
            <div className="absolute inset-0">
              <motion.div animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="w-full h-full opacity-5" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(139, 92, 246, 0.3) 35px, rgba(139, 92, 246, 0.3) 70px)', backgroundSize: '200% 200%' }} />
            </div>
            <div className="max-w-7xl mx-auto px-4 relative z-10">
              <div className="text-center mb-8 sm:mb-12">
                <motion.span initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="text-purple-600 font-semibold text-sm uppercase tracking-wide">Featured Products</motion.span>
                <motion.h2 initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2 mb-3 sm:mb-4">Trending This Week</motion.h2>
                <motion.p initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Discover the hottest styles everyone's talking about</motion.p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                {products.filter(p => p.inStock).slice(0, 4).map((product, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 50, rotateY: -30 }} whileInView={{ opacity: 1, y: 0, rotateY: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, type: 'spring', stiffness: 100 }} className="group cursor-pointer" onClick={() => setSelectedProduct(product)}>
                    <motion.div whileHover={{ y: -10, scale: 1.02 }} transition={{ type: 'spring', stiffness: 400 }} className="relative bg-white dark:bg-gray-700 rounded-2xl overflow-hidden shadow-lg hover:shadow-purple-500/30 hover:shadow-2xl transition-all">
                      <div className="relative overflow-hidden aspect-square">
                        <motion.img whileHover={{ scale: 1.1, rotate: 2 }} transition={{ duration: 0.5 }} src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <motion.button whileHover={{ scale: 1.2, rotate: 15 }} whileTap={{ scale: 0.9 }} onClick={(e) => { e.stopPropagation(); toggleWishlist(product); }} className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg z-10">
                          <FaHeart className={wishlist.find(item => item.id === product.id) ? 'text-red-500' : 'text-gray-400'} />
                        </motion.button>
                        <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }} className="absolute top-3 left-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-2 sm:px-3 py-1 rounded-full font-bold flex items-center gap-1 text-xs sm:text-sm shadow-lg">
                          <FaStar className="text-yellow-300" /> {product.rating}
                        </motion.div>
                        <motion.div initial={{ y: 100 }} whileHover={{ y: 0 }} transition={{ type: 'spring', stiffness: 300 }} className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-purple-600 to-transparent p-3 sm:p-4">
                          <p className="text-white text-xs sm:text-sm font-semibold">{product.reviews} reviews</p>
                        </motion.div>
                      </div>
                      <div className="p-3 sm:p-4">
                        <h3 className="font-bold text-sm sm:text-base md:text-lg mb-1 sm:mb-2 line-clamp-1 group-hover:text-purple-600 transition-colors">{product.name}</h3>
                        <div className="flex items-center gap-1 mb-2 sm:mb-3">
                          <FaStar className="text-yellow-500 text-xs" />
                          <span className="text-xs sm:text-sm">{product.rating}</span>
                          <span className="text-xs text-gray-500">({product.reviews})</span>
                        </div>
                        <div className="flex justify-between items-center gap-2">
                          <motion.span whileHover={{ scale: 1.1 }} className="text-lg sm:text-xl md:text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">₹{product.price}</motion.span>
                          <motion.button whileHover={{ scale: 1.05, boxShadow: '0 10px 25px rgba(139, 92, 246, 0.4)' }} whileTap={{ scale: 0.95 }} onClick={(e) => { e.stopPropagation(); addToCart(product); }} className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 font-bold text-xs sm:text-sm shadow-md">
                            Add
                          </motion.button>
                        </div>
                      </div>
                      <motion.div animate={{ x: ['-100%', '200%'] }} transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }} className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 pointer-events-none" />
                    </motion.div>
                  </motion.div>
                ))}
              </div>
              <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 }} className="text-center mt-8 sm:mt-12">
                <motion.button whileHover={{ scale: 1.05, boxShadow: '0 20px 60px rgba(139, 92, 246, 0.4)' }} whileTap={{ scale: 0.95 }} onClick={() => setCurrentPage('shop')} className="px-6 sm:px-10 py-3 sm:py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl font-bold hover:from-purple-700 hover:to-pink-700 text-base sm:text-lg shadow-2xl">
                  View All Products →
                </motion.button>
              </motion.div>
            </div>
          </section>

          <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
            <div className="max-w-7xl mx-auto px-4">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                  <h2 className="text-5xl font-bold mb-6">Special Offer!</h2>
                  <p className="text-2xl mb-4">Get 20% off on your first purchase</p>
                  <p className="text-lg mb-8 opacity-90">Use code: WELCOME20 at checkout</p>
                  <button onClick={() => setCurrentPage('shop')} className="px-8 py-4 bg-white text-purple-600 rounded-lg font-bold hover:bg-gray-100 text-lg shadow-xl">
                    Shop Now
                  </button>
                </motion.div>
                <motion.img initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80" alt="Offer" className="rounded-2xl shadow-2xl" />
              </div>
            </div>
          </section>

          <section className="py-20 max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <span className="text-purple-600 font-semibold text-sm uppercase tracking-wide">Shop By Category</span>
              <h2 className="text-4xl font-bold mt-2 mb-4">Explore Our Collections</h2>
            </div>
            <div className="grid md:grid-cols-4 gap-6">
              {categories.filter(c => c !== 'All').map((cat, i) => (
                <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} onClick={() => { setCategory(cat); setCurrentPage('shop'); }} className="relative h-64 rounded-xl overflow-hidden cursor-pointer group">
                  <img src={products.find(p => p.category === cat)?.image} alt={cat} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                    <h3 className="text-white text-2xl font-bold">{cat}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          <section className="py-12 sm:py-16 md:py-20 bg-white dark:bg-gray-800 relative overflow-hidden">
            <div className="absolute inset-0">
              <motion.div animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }} className="w-full h-full opacity-5" style={{ backgroundImage: 'linear-gradient(45deg, #a855f7 25%, transparent 25%, transparent 75%, #a855f7 75%), linear-gradient(-45deg, #ec4899 25%, transparent 25%, transparent 75%, #ec4899 75%)', backgroundSize: '60px 60px', backgroundPosition: '0 0, 30px 30px' }} />
            </div>
            <div className="max-w-7xl mx-auto px-4 relative z-10">
              <div className="text-center mb-8 sm:mb-12">
                <motion.span initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 200 }} className="text-purple-600 font-semibold text-sm uppercase tracking-wide">Customer Reviews</motion.span>
                <motion.h2 initial={{ opacity: 0, rotateX: 90 }} whileInView={{ opacity: 1, rotateX: 0 }} viewport={{ once: true }} transition={{ delay: 0.1, type: 'spring' }} className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2 mb-3 sm:mb-4">What Our Customers Say</motion.h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                {[
                  { name: 'Priya Sharma', role: 'Fashion Enthusiast', image: 'https://randomuser.me/api/portraits/women/44.jpg', text: 'Amazing quality and fast delivery! The clothes fit perfectly and look exactly like the pictures. Highly recommended!', rating: 5 },
                  { name: 'Amit Patel', role: 'Regular Customer', image: 'https://randomuser.me/api/portraits/men/22.jpg', text: 'Best online shopping experience! Great prices, excellent customer service, and hassle-free returns. Love StyleHub!', rating: 5 },
                  { name: 'Sneha Reddy', role: 'Verified Buyer', image: 'https://randomuser.me/api/portraits/women/32.jpg', text: 'Fantastic collection and trendy designs! I\'ve ordered multiple times and never been disappointed. 5 stars!', rating: 5 }
                ].map((review, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 100, scale: 0.8 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.15, type: 'spring', stiffness: 100 }}>
                    <motion.div whileHover={{ y: -15, rotateZ: i === 1 ? 0 : i === 0 ? 3 : -3, boxShadow: '0 30px 60px -15px rgba(139, 92, 246, 0.4)' }} transition={{ type: 'spring', stiffness: 300 }} className="relative bg-gradient-to-br from-gray-50 to-purple-50 dark:from-gray-700 dark:to-gray-600 rounded-3xl p-4 sm:p-6 shadow-lg h-full overflow-hidden">
                      <motion.div animate={{ x: [0, 100, 0], y: [0, -50, 0], scale: [1, 1.5, 1], opacity: [0.3, 0.1, 0.3] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full blur-3xl" />
                      <div className="relative z-10">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <motion.div whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }} transition={{ type: 'spring' }} className="relative">
                              <img src={review.image} alt={review.name} className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-4 border-purple-200 dark:border-purple-800" />
                              <motion.div animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }} transition={{ duration: 2, repeat: Infinity }} className="absolute inset-0 bg-purple-500 rounded-full" />
                            </motion.div>
                            <div>
                              <p className="font-bold text-sm sm:text-base">{review.name}</p>
                              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{review.role}</p>
                            </div>
                          </div>
                          <motion.div whileHover={{ rotate: 360, scale: 1.2 }} transition={{ type: 'spring', stiffness: 200 }} className="bg-gradient-to-br from-purple-600 to-pink-600 text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-bold shadow-lg">
                            {review.rating}.0
                          </motion.div>
                        </div>
                        <div className="flex gap-1 mb-3 sm:mb-4">
                          {[...Array(review.rating)].map((_, idx) => <motion.div key={idx} initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 + idx * 0.05 }} whileHover={{ y: -5, scale: 1.3 }}><FaStar className="text-yellow-500 text-sm sm:text-base" /></motion.div>)}
                        </div>
                        <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 italic">"{review.text}"</p>
                      </div>
                      <motion.div animate={{ scaleY: [0, 1, 0] }} transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }} className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-600 via-pink-600 to-purple-600 origin-top" />
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-900 dark:to-gray-800 relative overflow-hidden">
            <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.2, 0.1] }} transition={{ duration: 8, repeat: Infinity }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full blur-3xl" />
            <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
              <motion.div initial={{ scale: 0, rotate: -180 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 150 }}>
                <FaShieldAlt className="text-5xl sm:text-6xl text-purple-600 mx-auto mb-4 sm:mb-6" />
              </motion.div>
              <motion.h2 initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ type: 'spring' }} className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">100% Secure Shopping</motion.h2>
              <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-6 sm:mb-8">SSL Encrypted | PCI DSS Compliant | Trusted Payment Partners</motion.p>
              <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6">
                {[
                  { icon: FaCheckCircle, text: 'Verified Seller', gradient: 'from-green-500 to-emerald-600' },
                  { icon: FaCheckCircle, text: 'Authentic Products', gradient: 'from-blue-500 to-cyan-600' },
                  { icon: FaCheckCircle, text: 'Quality Guaranteed', gradient: 'from-purple-500 to-pink-600' }
                ].map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, scale: 0, rotate: -180 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, type: 'spring', stiffness: 150 }} whileHover={{ scale: 1.1, y: -5, boxShadow: '0 20px 40px rgba(139, 92, 246, 0.3)' }} className="relative">
                    <div className={`flex items-center gap-2 bg-gradient-to-r ${item.gradient} text-white px-3 sm:px-4 md:px-6 py-2 sm:py-3 rounded-xl shadow-lg font-semibold text-sm sm:text-base`}>
                      <item.icon />
                      <span>{item.text}</span>
                    </div>
                    <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }} className={`absolute inset-0 bg-gradient-to-r ${item.gradient} rounded-xl`} />
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-12 sm:py-16 md:py-20 max-w-7xl mx-auto px-4">
            <div className="bg-gradient-to-br from-purple-600 via-pink-600 to-purple-700 rounded-3xl p-8 sm:p-12 text-white text-center relative overflow-hidden">
              <motion.div animate={{ x: [0, 100, 0], y: [0, -50, 0] }} transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }} className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-2xl" />
              <motion.div animate={{ x: [0, -100, 0], y: [0, 50, 0] }} transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-2xl" />
              <div className="relative z-10">
                <motion.h2 initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Ready to Upgrade Your Wardrobe?</motion.h2>
                <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 opacity-90">Join 1 million+ happy customers shopping with StyleHub</motion.p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                  <motion.button whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }} whileTap={{ scale: 0.95 }} onClick={() => setCurrentPage('shop')} className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-purple-600 rounded-xl font-bold hover:bg-gray-100 text-base sm:text-lg shadow-xl">
                    Start Shopping
                  </motion.button>
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setCurrentPage('account')} className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-white rounded-xl font-bold hover:bg-white/10 text-base sm:text-lg">
                    Create Account
                  </motion.button>
                </div>
                <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="mt-4 sm:mt-6 text-xs sm:text-sm opacity-75">support@stylehub.com | +91 1800-123-4567 | 24/7 Customer Support</motion.p>
              </div>
            </div>
          </section>
        </div>
      )}

      {currentPage === 'shop' && (
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex gap-8">
            {/* Fixed Left Sidebar - Filters Only */}
            <aside className="w-80 flex-shrink-0 sticky top-24 h-fit max-h-[calc(100vh-7rem)] overflow-y-auto" style={{ scrollbarWidth: 'thin' }}>
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <FaFilter /> Filters
                </h3>

                {/* Search */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">Search Products</label>
                  <div className="relative">
                    <FaSearch className="absolute left-3 top-3 text-gray-400" />
                    <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search..." className="w-full pl-10 pr-4 py-2 rounded-lg border dark:bg-gray-700" />
                  </div>
                </div>

                {/* Categories */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">Category</label>
                  <div className="space-y-2">
                    {categories.map(cat => (
                      <label key={cat} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded">
                        <input type="radio" name="category" checked={category === cat} onChange={() => setCategory(cat)} className="text-purple-600" />
                        <span>{cat}</span>
                        <span className="ml-auto text-xs bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded">{cat === 'All' ? products.length : products.filter(p => p.category === cat).length}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">Price Range</label>
                  <div className="space-y-2">
                    {['All', 'Under ₹1000', '₹1000 - ₹2000', '₹2000 - ₹3000', 'Above ₹3000'].map(range => (
                      <label key={range} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded">
                        <input type="radio" name="price" className="text-purple-600" />
                        <span className="text-sm">{range}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Rating Filter */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">Rating</label>
                  <div className="space-y-2">
                    {[4.5, 4.0, 3.5, 3.0].map(rating => (
                      <label key={rating} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded">
                        <input type="checkbox" className="text-purple-600" />
                        <div className="flex items-center gap-1">
                          <FaStar className="text-yellow-500 text-sm" />
                          <span className="text-sm">{rating} & above</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Availability */}
                <div className="mb-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="text-purple-600" />
                    <span className="text-sm font-semibold">In Stock Only</span>
                  </label>
                </div>

                <button className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 font-bold">
                  Apply Filters
                </button>
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-grow">
              {/* Coupons Section - Outside Sidebar */}
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl p-6 shadow-lg text-white">
                  <h3 className="text-lg font-bold mb-3">🎉 Active Coupons</h3>
                  <div className="space-y-3">
                    <div className="bg-white/20 backdrop-blur rounded-lg p-3">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold">WELCOME20</span>
                        <span className="text-xs bg-white/30 px-2 py-1 rounded">20% OFF</span>
                      </div>
                      <p className="text-xs opacity-90">First purchase discount</p>
                    </div>
                    <div className="bg-white/20 backdrop-blur rounded-lg p-3">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold">SAVE500</span>
                        <span className="text-xs bg-white/30 px-2 py-1 rounded">₹500 OFF</span>
                      </div>
                      <p className="text-xs opacity-90">On orders above ₹2999</p>
                    </div>
                  </div>
                </div>

                {/* Membership - Outside Sidebar */}
                <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl p-6 shadow-lg text-white">
                  <h3 className="text-lg font-bold mb-2">👑 Premium Member</h3>
                  <p className="text-sm mb-4 opacity-90">Get exclusive benefits & early access</p>
                  <ul className="text-xs space-y-2 mb-4">
                    <li>✓ Free shipping on all orders</li>
                    <li>✓ Extra 10% discount</li>
                    <li>✓ Priority customer support</li>
                    <li>✓ Early sale access</li>
                  </ul>
                  <button className="w-full bg-white text-orange-600 py-2 rounded-lg font-bold hover:bg-gray-100">
                    Upgrade Now - ₹999/year
                  </button>
                </div>
              </div>
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-4xl font-bold">Shop</h2>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">{filteredProducts.length} products found</p>
                </div>
                <div className="flex gap-4 items-center">
                  <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-4 py-2 rounded-lg border dark:bg-gray-800">
                    <option value="featured">Featured</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                    <option value="newest">Newest First</option>
                  </select>
                  <div className="flex gap-2">
                    <button className="p-2 border rounded hover:bg-gray-100 dark:hover:bg-gray-700">⊞</button>
                    <button className="p-2 border rounded hover:bg-gray-100 dark:hover:bg-gray-700">☰</button>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {filteredProducts.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase())).map(product => (
                  <motion.div key={product.id} whileHover={{ y: -5 }} className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg group">
                    <div className="relative overflow-hidden cursor-pointer" onClick={() => setSelectedProduct(product)}>
                      <img src={product.image} alt={product.name} className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500" />
                      {!product.inStock && <div className="absolute inset-0 bg-black/50 flex items-center justify-center"><span className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold">Out of Stock</span></div>}
                      <button onClick={(e) => { e.stopPropagation(); toggleWishlist(product); }} className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-lg">
                        <FaHeart className={wishlist.find(item => item.id === product.id) ? 'text-red-500' : 'text-gray-400'} />
                      </button>
                      <div className="absolute top-4 left-4 flex flex-col gap-2">
                        {product.rating >= 4.5 && <span className="bg-green-600 text-white px-2 py-1 rounded text-xs font-bold">Bestseller</span>}
                        {!product.inStock && <span className="bg-red-600 text-white px-2 py-1 rounded text-xs font-bold">Sold Out</span>}
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold mb-2">{product.name}</h3>
                      <div className="flex items-center gap-1 mb-2">
                        <FaStar className="text-yellow-500" />
                        <span className="text-sm">{product.rating}</span>
                        <span className="text-xs text-gray-500">({product.reviews})</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xl font-bold text-purple-600">₹{product.price}</span>
                        <button onClick={() => product.inStock && addToCart(product)} disabled={!product.inStock} className={`px-4 py-2 rounded-lg font-bold ${product.inStock ? 'bg-purple-600 text-white hover:bg-purple-700' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}>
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

      {currentPage === 'wishlist' && (
        <div className="max-w-7xl mx-auto px-4 py-12">
          <h2 className="text-4xl font-bold mb-8">My Wishlist</h2>
          {wishlist.length === 0 ? (
            <div className="text-center py-20">
              <FaHeart className="text-6xl text-gray-300 mx-auto mb-4" />
              <p className="text-xl text-gray-500">Your wishlist is empty</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-4 gap-6">
              {wishlist.map(product => (
                <div key={product.id} className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg">
                  <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <h3 className="font-bold mb-2">{product.name}</h3>
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold text-purple-600">₹{product.price}</span>
                      <button onClick={() => toggleWishlist(product)} className="text-red-500">Remove</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {currentPage === 'about' && (
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="text-5xl font-bold mb-6">About StyleHub</h2>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
                Founded in 2020, StyleHub has become India's leading online fashion destination. We believe fashion should be accessible, affordable, and sustainable.
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
                With over 10,000 products and 1 million happy customers, we're committed to bringing you the latest trends at unbeatable prices.
              </p>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                  <h3 className="text-3xl font-bold text-purple-600">1M+</h3>
                  <p className="text-sm">Customers</p>
                </div>
                <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                  <h3 className="text-3xl font-bold text-purple-600">10K+</h3>
                  <p className="text-sm">Products</p>
                </div>
                <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                  <h3 className="text-3xl font-bold text-purple-600">4.8</h3>
                  <p className="text-sm">Rating</p>
                </div>
              </div>
            </motion.div>
            <motion.img initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80" alt="About" className="rounded-2xl shadow-2xl" />
          </div>
        </div>
      )}

      {currentPage === 'contact' && (
        <div className="max-w-3xl mx-auto px-4 py-14 sm:py-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">Contact Us</h2>
            <p className="text-gray-600">Questions about orders, sizing, or returns? Send us a message anytime.</p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              toast.success('Thanks for reaching out! Our support team will reply within 24 hours.');
              e.currentTarget.reset();
            }}
            className="bg-white rounded-2xl p-7 sm:p-9 shadow-md border border-gray-100"
          >
            <div className="grid md:grid-cols-2 gap-5 mb-5">
              <div>
                <label className="block mb-2 text-sm font-semibold text-gray-700">Name *</label>
                <input type="text" required placeholder="Your full name" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-purple-500 focus:ring-2 focus:ring-purple-100 outline-none transition" />
              </div>
              <div>
                <label className="block mb-2 text-sm font-semibold text-gray-700">Email *</label>
                <input type="email" required placeholder="you@example.com" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-purple-500 focus:ring-2 focus:ring-purple-100 outline-none transition" />
              </div>
            </div>
            <div className="mb-5">
              <label className="block mb-2 text-sm font-semibold text-gray-700">Subject *</label>
              <input type="text" required placeholder="Order inquiry or feedback" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-purple-500 focus:ring-2 focus:ring-purple-100 outline-none transition" />
            </div>
            <div className="mb-6">
              <label className="block mb-2 text-sm font-semibold text-gray-700">Message *</label>
              <textarea rows="5" required placeholder="How can we help you today?" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-purple-500 focus:ring-2 focus:ring-purple-100 outline-none transition resize-none"></textarea>
            </div>
            <button type="submit" className="w-full bg-purple-600 text-white py-3.5 rounded-xl font-bold hover:bg-purple-700 shadow-md shadow-purple-600/20 transition">
              Send Message
            </button>
          </form>
        </div>
      )}

      {currentPage === 'account' && (
        <div className="max-w-7xl mx-auto px-4 py-12">
          <h2 className="text-4xl font-bold mb-8">My Account</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-bold mb-4">Profile</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-2">John Doe</p>
              <p className="text-gray-600 dark:text-gray-400 mb-4">john@example.com</p>
              <button className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">Edit Profile</button>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-bold mb-4">Orders</h3>
              <p className="text-3xl font-bold text-purple-600 mb-2">12</p>
              <p className="text-gray-600 dark:text-gray-400 mb-4">Total Orders</p>
              <button className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">View Orders</button>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-bold mb-4">Wishlist</h3>
              <p className="text-3xl font-bold text-purple-600 mb-2">{wishlist.length}</p>
              <p className="text-gray-600 dark:text-gray-400 mb-4">Saved Items</p>
              <button onClick={() => setCurrentPage('wishlist')} className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">View Wishlist</button>
            </div>
          </div>
        </div>
      )}

      <AnimatePresence>
        {selectedProduct && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setSelectedProduct(null)}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} onClick={(e) => e.stopPropagation()} className="bg-white dark:bg-gray-800 rounded-2xl max-w-4xl w-full overflow-hidden">
              <div className="grid md:grid-cols-2">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-96 object-cover" />
                <div className="p-8">
                  <button onClick={() => setSelectedProduct(null)} className="float-right"><FaTimes className="text-2xl" /></button>
                  <h3 className="text-3xl font-bold mb-4">{selectedProduct.name}</h3>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center gap-1">
                      <FaStar className="text-yellow-500" />
                      <span className="font-semibold">{selectedProduct.rating}</span>
                    </div>
                    <span className="text-gray-500">({selectedProduct.reviews} reviews)</span>
                  </div>
                  <p className="text-3xl font-bold text-purple-600 mb-6">₹{selectedProduct.price}</p>
                  <div className="mb-6">
                    <p className="font-semibold mb-2">Available Sizes:</p>
                    <div className="flex gap-2">
                      {selectedProduct.sizes.map(size => (
                        <button key={size} className="px-4 py-2 border rounded-lg hover:border-purple-600">{size}</button>
                      ))}
                    </div>
                  </div>
                  <div className="mb-6">
                    <p className="font-semibold mb-2">Available Colors:</p>
                    <div className="flex gap-2">
                      {selectedProduct.colors.map(color => (
                        <button key={color} className="px-4 py-2 border rounded-lg hover:border-purple-600">{color}</button>
                      ))}
                    </div>
                  </div>
                  <button onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }} className="w-full bg-purple-600 text-white py-3 rounded-lg font-bold hover:bg-purple-700 mb-3">
                    Add to Cart
                  </button>
                  <button onClick={() => toggleWishlist(selectedProduct)} className="w-full border-2 border-purple-600 text-purple-600 py-3 rounded-lg font-bold hover:bg-purple-50">
                    Add to Wishlist
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showCart && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm" onClick={() => setShowCart(false)} />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }} className="fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-gray-800 shadow-2xl z-50 flex flex-col">
              <div className="flex items-center justify-between p-6 border-b dark:border-gray-700">
                <div>
                  <h2 className="text-2xl font-bold">Shopping Cart</h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{cart.reduce((sum, item) => sum + item.qty, 0)} items</p>
                </div>
                <button onClick={() => setShowCart(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition">
                  <FaTimes className="text-xl" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-6">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <FaShoppingCart className="text-6xl text-gray-300 dark:text-gray-600 mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Your cart is empty</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">Add items to get started</p>
                    <button onClick={() => setShowCart(false)} className="px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition">
                      Continue Shopping
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item, index) => (
                      <motion.div key={index} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -100 }} className="flex gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                        <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-lg" />
                        <div className="flex-1">
                          <h3 className="font-semibold mb-1 line-clamp-2">{item.name}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Size: {item.size}, Color: {item.color}</p>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2 bg-white dark:bg-gray-800 rounded-lg border dark:border-gray-600">
                              <button onClick={() => updateCartQuantity(item.id, item.size, item.color, item.qty - 1)} className="px-3 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-l-lg transition">-</button>
                              <span className="px-3 font-semibold">{item.qty}</span>
                              <button onClick={() => updateCartQuantity(item.id, item.size, item.color, item.qty + 1)} className="px-3 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-r-lg transition">+</button>
                            </div>
                            <button onClick={() => removeFromCart(item.id, item.size, item.color)} className="text-red-500 text-sm hover:underline">Remove</button>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-purple-600">₹{item.price * item.qty}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
              {cart.length > 0 && (
                <div className="border-t dark:border-gray-700 p-6 space-y-4">
                  <div className="flex justify-between text-lg">
                    <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                    <span className="font-semibold">₹{cartTotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Shipping</span>
                    <span className="text-green-600 font-semibold">{cartTotal >= 999 ? 'FREE' : '₹50'}</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold pt-4 border-t dark:border-gray-700">
                    <span>Total</span>
                    <span className="text-purple-600">₹{cartTotal >= 999 ? cartTotal : cartTotal + 50}</span>
                  </div>
                  {cartTotal < 999 && (
                    <p className="text-sm text-center text-gray-600 dark:text-gray-400">Add ₹{999 - cartTotal} more for FREE shipping! 🚚</p>
                  )}
                  <button className="w-full bg-purple-600 text-white py-4 rounded-xl font-bold hover:bg-purple-700 transition shadow-lg">
                    Proceed to Checkout
                  </button>
                  <button onClick={() => setShowCart(false)} className="w-full border-2 border-gray-300 dark:border-gray-600 py-3 rounded-xl font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                    Continue Shopping
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <footer className="bg-gradient-to-br from-purple-900 via-pink-900 to-purple-900 text-white py-12 sm:py-16 mt-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">StyleHub</h3>
              <p className="text-sm text-gray-300 mb-4">Your one-stop destination for trendy fashion. Quality products at unbeatable prices.</p>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition"><FaUser /></a>
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition"><FaHeart /></a>
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition"><FaShoppingCart /></a>
                <button type="button" onClick={() => setCurrentPage('account')} aria-label="My Account" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition"><FaUser /></button>
                <button type="button" onClick={() => setCurrentPage('wishlist')} aria-label="Wishlist" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition"><FaHeart /></button>
                <button type="button" onClick={() => setShowCart(true)} aria-label="Shopping Cart" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition"><FaShoppingCart /></button>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Shop</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => { setCategory('Men'); setCurrentPage('shop'); }} className="text-gray-300 hover:text-white transition">Men's Fashion</button></li>
                <li><button onClick={() => { setCategory('Women'); setCurrentPage('shop'); }} className="text-gray-300 hover:text-white transition">Women's Fashion</button></li>
                <li><button onClick={() => { setCategory('Shoes'); setCurrentPage('shop'); }} className="text-gray-300 hover:text-white transition">Shoes</button></li>
                <li><button onClick={() => { setCategory('Accessories'); setCurrentPage('shop'); }} className="text-gray-300 hover:text-white transition">Accessories</button></li>
                <li><button onClick={() => setCurrentPage('wishlist')} className="text-gray-300 hover:text-white transition">Wishlist</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Customer Service</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>Track Order</li>
                <li>Returns & Exchange</li>
                <li>Shipping Info</li>
                <li>Size Guide</li>
                <li>FAQs</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Contact</h4>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex items-start gap-2"><FaHeadset className="mt-1" /> 24/7 Support</li>
                <li className="flex items-start gap-2"><FaShoppingCart className="mt-1" /> +91 1800-123-4567</li>
                <li className="flex items-start gap-2"><FaUser className="mt-1" /> support@stylehub.com</li>
                <li className="flex items-center gap-2"><FaTruck /> Free Shipping on ₹999+</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-purple-700 pt-8">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <p className="text-sm text-gray-300">© 2024 StyleHub Fashion. All rights reserved.</p>
              <div className="flex gap-4 text-xs text-gray-400">
                <button className="hover:text-white transition">Privacy Policy</button>
                <button className="hover:text-white transition">Terms of Service</button>
                <button className="hover:text-white transition">Refund Policy</button>
              </div>
            </div>
            <p className="text-xs text-gray-500 text-center mt-4">SSL Encrypted | PCI DSS Compliant | Built by Nirav Patel</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default EcommerceDemo;
