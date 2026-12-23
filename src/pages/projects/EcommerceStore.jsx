import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowLeft, FaGithub, FaExternalLinkAlt, FaShoppingCart, FaHeart } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import CartDrawer from '../../components/common/CartDrawer';
import SEO from '../../components/common/SEO';
import Container from '../../components/common/Container';
import Button from '../../components/common/Button';
import { DeviceMockup } from '../../components/common/DeviceMockup';
import { BackgroundShapes } from '../../components/common/BackgroundShapes';
import { siteConfig } from '../../config/siteConfig';

const EcommerceStore = () => {
  const { cart, wishlist, addToCart, addToWishlist, removeFromWishlist } = useCart();
  const [showCart, setShowCart] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const showcaseImages = [
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80',
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=80',
    'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&q=80',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&q=80'
  ];

  const openLightbox = (index) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const nextImage = () => setCurrentImageIndex((prev) => (prev + 1) % showcaseImages.length);
  const prevImage = () => setCurrentImageIndex((prev) => (prev - 1 + showcaseImages.length) % showcaseImages.length);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightboxOpen) return;
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen]);

  const products = [
    { id: 1, name: 'Classic White Shirt', price: 1299, image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&q=80', category: 'Men' },
    { id: 2, name: 'Denim Jacket', price: 2499, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80', category: 'Women' },
    { id: 3, name: 'Casual Sneakers', price: 1899, image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&q=80', category: 'Shoes' },
    { id: 4, name: 'Summer Dress', price: 1799, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80', category: 'Women' },
    { id: 5, name: 'Leather Wallet', price: 899, image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&q=80', category: 'Accessories' },
    { id: 6, name: 'Sports Watch', price: 3499, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80', category: 'Accessories' }
  ];

  const isInWishlist = (productId) => wishlist.some(item => item.id === productId);

  const handleWishlistToggle = (product) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <>
      <SEO 
        title="StyleHub Fashion Store - Case Study | Nirav Patel"
        description="Full-featured e-commerce platform with product catalog, shopping cart, and checkout. Built with React and Context API."
      />

      {/* UNIQUE LAYOUT 3: Magazine/Editorial Style with Bento Grid */}
      <section className="bg-white dark:bg-gray-900 pt-20">
        {/* Top Bar */}
        <div className="border-b dark:border-gray-800 py-4">
          <Container>
            <Link to="/projects" className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-purple-600 transition-all">
              <FaArrowLeft /> Back to Projects
            </Link>
          </Container>
        </div>
        
        {/* Bento Grid Hero */}
        <Container className="py-16">
          <div className="grid grid-cols-12 gap-6">
            {/* Large Feature */}
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="col-span-12 lg:col-span-7 bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl p-6 sm:p-10 md:p-12 text-white relative overflow-hidden">
              <div className="relative z-10">
                <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold mb-4">E-commerce Platform</span>
                <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">StyleHub Fashion Store</h1>
                <p className="text-base sm:text-xl text-white/90 mb-8 max-w-xl">
                  Complete e-commerce frontend with product filtering, shopping cart, wishlist, and smooth checkout experience.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link to="/demos/ecommerce">
                    <button type="button" className="px-6 sm:px-8 py-3.5 sm:py-4 bg-white text-purple-600 rounded-xl font-bold hover:bg-gray-100 transition-all flex items-center gap-2">
                      <FaExternalLinkAlt /> Live Demo
                    </button>
                  </Link>
                  <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer">
                    <button type="button" className="px-6 sm:px-8 py-3.5 sm:py-4 bg-white/10 backdrop-blur-md hover:bg-white/20 border-2 border-white/30 rounded-xl font-bold transition-all flex items-center gap-2">
                      <FaGithub /> Code
                    </button>
                  </a>
                </div>
              </div>
              <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
            </motion.div>
            
            {/* Tech Stack Cards */}
            <div className="col-span-12 lg:col-span-5 grid grid-rows-2 gap-6">
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="bg-gray-50 dark:bg-gray-800 rounded-3xl p-8">
                <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-4">Tech Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {['React', 'Context API', 'Tailwind CSS', 'Framer Motion', 'React Hook Form'].map(tag => (
                    <span key={tag} className="px-4 py-2 bg-white dark:bg-gray-700 rounded-lg text-sm font-medium shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
              
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="bg-purple-50 dark:bg-purple-900/20 rounded-3xl p-8">
                <div className="grid grid-cols-2 gap-4">
                  {showcaseImages.map((img, i) => (
                    <div key={i} onClick={() => openLightbox(i)} className="relative overflow-hidden rounded-2xl cursor-pointer group">
                      <img src={img} alt={`Store ${i + 1}`} className="w-full h-32 object-cover transition-transform duration-500 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="text-white text-xs font-semibold">View</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-bold mb-4">The Challenge</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                StyleHub, a fashion brand, wanted to expand online sales. Their existing website had poor UX, slow loading, and no mobile optimization, resulting in 70% cart abandonment rate.
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                They needed a modern e-commerce platform targeting 40% revenue increase through digital channels.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <h2 className="text-3xl font-bold mb-4">The Solution</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Built a complete e-commerce frontend with advanced product filtering, persistent shopping cart, wishlist functionality, and streamlined checkout process.
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                Implemented Context API for state management and optimized images for fast loading on all devices.
              </p>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Key Features</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: 'Product Filtering', desc: 'Filter by category, price, size, and color' },
                { title: 'Shopping Cart', desc: 'Add, remove, update quantities seamlessly' },
                { title: 'Wishlist', desc: 'Save favorite items for later' },
                { title: 'Quick View', desc: 'Preview products without leaving page' },
                { title: 'Checkout Flow', desc: 'Multi-step checkout with validation' },
                { title: 'Order Tracking', desc: 'Real-time order status updates' }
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

      <section className="section-padding bg-gray-50 dark:bg-gray-800/50">
        <Container>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Featured Products</h2>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600 dark:text-gray-400">Cart: {cart.length} items</span>
              <span className="text-sm text-gray-600 dark:text-gray-400">Wishlist: {wishlist.length}</span>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg group"
              >
                <div className="relative overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110" />
                  <button 
                    onClick={() => handleWishlistToggle(product)}
                    className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-lg hover:bg-red-50 transition-colors"
                  >
                    <FaHeart className={isInWishlist(product.id) ? 'text-red-500' : 'text-gray-400'} />
                  </button>
                </div>
                <div className="p-4">
                  <span className="text-xs text-purple-600 dark:text-purple-400 font-semibold">{product.category}</span>
                  <h3 className="font-bold text-lg mb-2">{product.name}</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold">₹{product.price}</span>
                    <button
                      onClick={() => addToCart(product)}
                      className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2"
                    >
                      <FaShoppingCart /> Add
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-padding bg-purple-600 text-white">
        <Container>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-4xl font-bold mb-2">45%</h3>
              <p>Increase in Online Sales</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-2">35%</h3>
              <p>Lower Cart Abandonment</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-2">2.5s</h3>
              <p>Average Page Load Time</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to Launch Your Online Store?</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Let's build a high-converting e-commerce platform that drives sales and delights customers.
            </p>
            <Link to="/contact">
              <Button variant="primary" size="lg">Start Your Project</Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* Floating Cart Button */}
      {cart.length > 0 && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          onClick={() => setShowCart(true)}
          className="fixed bottom-8 right-8 w-16 h-16 bg-purple-600 hover:bg-purple-700 text-white rounded-full shadow-2xl flex items-center justify-center z-40 transition-all"
        >
          <FaShoppingCart className="text-2xl" />
          <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold">
            {cart.length}
          </span>
        </motion.button>
      )}

      <CartDrawer isOpen={showCart} onClose={() => setShowCart(false)} />

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightboxOpen(false)} className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
            <button onClick={() => setLightboxOpen(false)} className="absolute top-4 right-4 text-white text-4xl hover:text-purple-500 transition-colors z-10">×</button>
            <button onClick={(e) => { e.stopPropagation(); prevImage(); }} className="absolute left-4 text-white text-6xl hover:text-purple-500 transition-colors z-10">‹</button>
            <button onClick={(e) => { e.stopPropagation(); nextImage(); }} className="absolute right-4 text-white text-6xl hover:text-purple-500 transition-colors z-10">›</button>
            <motion.img key={currentImageIndex} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.3 }} src={showcaseImages[currentImageIndex]} alt={`Gallery ${currentImageIndex + 1}`} className="max-w-full max-h-[90vh] object-contain rounded-lg" onClick={(e) => e.stopPropagation()} />
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm bg-black/50 px-4 py-2 rounded-full">{currentImageIndex + 1} / {showcaseImages.length}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default EcommerceStore;
