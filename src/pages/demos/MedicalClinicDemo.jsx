import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaUserMd, FaStar, FaPhone, FaClock, FaCalendarAlt, FaHospital, FaAmbulance, FaStethoscope, FaHeartbeat, FaBrain, FaBone, FaChild, FaEye, FaTimes, FaCheckCircle, FaUsers, FaFilter, FaSearch, FaArrowLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import SEO from '../../components/common/SEO';

const MedicalClinicDemo = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [appointment, setAppointment] = useState({ doctor: '', date: '', time: '', name: '', phone: '', email: '', symptoms: '' });
  const [showSuccess, setShowSuccess] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    { image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1600&q=80', title: 'Your Health, Our Priority', subtitle: 'Expert medical care with compassion', badge: '⭐ Trusted by 50,000+ Patients' },
    { image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1600&q=80', title: '24/7 Emergency Care', subtitle: 'Always here when you need us', badge: '🚑 Round the Clock Service' },
    { image: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=1600&q=80', title: 'Advanced Medical Technology', subtitle: 'State-of-the-art equipment & facilities', badge: '🏥 Modern Healthcare' }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentPage]);

  const doctors = [
    { id: 1, name: 'Dr. Priya Sharma', specialty: 'Cardiologist', experience: '15 years', image: 'https://randomuser.me/api/portraits/women/44.jpg', rating: 4.9, fee: 1200, education: 'MBBS, MD (Cardiology)', available: ['Mon', 'Wed', 'Fri'], timings: '9 AM - 5 PM' },
    { id: 2, name: 'Dr. Rajesh Kumar', specialty: 'Orthopedic', experience: '12 years', image: 'https://randomuser.me/api/portraits/men/32.jpg', rating: 4.8, fee: 1000, education: 'MBBS, MS (Orthopedics)', available: ['Tue', 'Thu', 'Sat'], timings: '10 AM - 6 PM' },
    { id: 3, name: 'Dr. Anita Desai', specialty: 'Pediatrician', experience: '10 years', image: 'https://randomuser.me/api/portraits/women/68.jpg', rating: 4.9, fee: 800, education: 'MBBS, MD (Pediatrics)', available: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], timings: '8 AM - 4 PM' },
    { id: 4, name: 'Dr. Amit Patel', specialty: 'Dermatologist', experience: '8 years', image: 'https://randomuser.me/api/portraits/men/22.jpg', rating: 4.7, fee: 900, education: 'MBBS, MD (Dermatology)', available: ['Wed', 'Thu', 'Fri', 'Sat'], timings: '11 AM - 7 PM' },
    { id: 5, name: 'Dr. Sneha Reddy', specialty: 'Neurologist', experience: '14 years', image: 'https://randomuser.me/api/portraits/women/32.jpg', rating: 4.9, fee: 1500, education: 'MBBS, DM (Neurology)', available: ['Mon', 'Wed', 'Fri'], timings: '9 AM - 3 PM' },
    { id: 6, name: 'Dr. Vikram Singh', specialty: 'ENT Specialist', experience: '11 years', image: 'https://randomuser.me/api/portraits/men/46.jpg', rating: 4.8, fee: 950, education: 'MBBS, MS (ENT)', available: ['Tue', 'Thu', 'Sat'], timings: '10 AM - 5 PM' }
  ];

  const services = [
    { icon: FaHeartbeat, name: 'Cardiology', desc: 'Heart health and cardiovascular care', price: 1200 },
    { icon: FaBone, name: 'Orthopedics', desc: 'Bone and joint treatment', price: 1000 },
    { icon: FaChild, name: 'Pediatrics', desc: 'Child healthcare services', price: 800 },
    { icon: FaBrain, name: 'Neurology', desc: 'Brain and nervous system care', price: 1500 },
    { icon: FaEye, name: 'Ophthalmology', desc: 'Eye care and vision treatment', price: 850 },
    { icon: FaStethoscope, name: 'General Medicine', desc: 'Primary healthcare consultation', price: 500 }
  ];

  const facilities = [
    { icon: FaAmbulance, title: '24/7 Emergency', desc: 'Round the clock emergency services' },
    { icon: FaHospital, title: 'Modern Equipment', desc: 'State-of-the-art medical technology' },
    { icon: FaUserMd, title: 'Expert Doctors', desc: 'Highly qualified medical professionals' },
    { icon: FaHeartbeat, title: 'ICU Facility', desc: 'Advanced intensive care unit' }
  ];

  const handleAppointment = (e) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setCurrentPage('home');
    }, 3000);
  };

  const NavBar = () => (
    <header className="bg-white dark:bg-gray-800 border-b-4 border-blue-600 sticky top-0 z-50 shadow-md">
      <div className="bg-blue-600 text-white py-1.5">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-between text-xs">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><FaPhone className="text-xs" /> +91 98765 43210</span>
            <span className="hidden sm:flex items-center gap-1"><FaClock /> Mon-Sat: 8 AM - 8 PM</span>
          </div>
          <button className="px-3 py-1 bg-red-600 rounded font-bold hover:bg-red-700">Emergency</button>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-green-600 rounded-lg flex items-center justify-center">
              <FaHospital className="text-white text-2xl" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-blue-600 cursor-pointer" onClick={() => setCurrentPage('home')}>HealthCare Plus</h1>
              <p className="text-xs text-gray-600 dark:text-gray-400 hidden sm:block">Your Health, Our Priority</p>
            </div>
          </div>
          <nav className="hidden lg:flex items-center gap-1">
            {['home', 'doctors', 'services', 'about', 'appointment', 'contact'].map(page => (
              <button key={page} onClick={() => setCurrentPage(page)} className={`capitalize px-4 py-2 rounded-lg transition text-sm ${currentPage === page ? 'bg-blue-600 text-white font-bold' : 'hover:bg-blue-50 dark:hover:bg-gray-700'}`}>
                {page}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => window.open('/demos/medical-admin-login', '_blank')} className="px-3 py-2 bg-gray-800 text-white rounded-lg font-bold hover:bg-gray-900 text-xs">
              Admin
            </button>
            <Link to="/" className="px-3 py-2 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 dark:hover:bg-gray-700 text-xs flex items-center gap-1">
              <FaArrowLeft /> Back
            </Link>
          </div>
        </div>
      </div>
    </header>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 dark:from-gray-900 dark:to-gray-800">
      <SEO
        title="HealthCare Plus Clinic - Live Interactive Demo"
        description="Interactive medical clinic web app demo featuring doctor profiles, department services, emergency hotline, and online appointment booking."
        keywords="medical clinic demo, doctor appointment booking, healthcare website, react"
      />
      <NavBar />

      {currentPage === 'home' && (
        <div>
          {/* Zoom Blur Reveal + Spotlight + Particles Slider */}
          <section className="relative h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden group">
            {/* Static Background - Always Visible */}
            <div className="absolute inset-0">
              <img
                src={heroSlides[currentSlide > 0 ? currentSlide - 1 : heroSlides.length - 1].image}
                alt="Background"
                className="w-full h-full object-cover blur-xl opacity-50"
              />
            </div>

            <AnimatePresence>
              <motion.div
                key={currentSlide}
                initial={{ scale: 1.5, filter: 'blur(20px)', opacity: 0 }}
                animate={{ scale: 1, filter: 'blur(0px)', opacity: 1 }}
                exit={{ scale: 0.8, filter: 'blur(20px)', opacity: 0 }}
                transition={{ duration: 1, ease: [0.43, 0.13, 0.23, 0.96] }}
                className="absolute inset-0"
              >
                <motion.div
                  className="w-full h-full relative"
                  animate={{ scale: [1, 1.1] }}
                  transition={{ duration: 10, ease: "linear" }}
                >
                  <img
                    src={heroSlides[currentSlide].image}
                    alt="Hero"
                    className="w-full h-full object-cover brightness-110"
                  />

                  {/* Radial Spotlight Effect */}
                  <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/20 to-black/60" />

                  {/* Animated Corner Spotlights */}
                  <motion.div
                    animate={{
                      opacity: [0.3, 0.6, 0.3],
                      scale: [1, 1.4, 1]
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-radial from-blue-400/40 via-blue-400/10 to-transparent rounded-full"
                    style={{ filter: 'blur(40px)' }}
                  />
                  <motion.div
                    animate={{
                      opacity: [0.25, 0.5, 0.25],
                      scale: [1.2, 1, 1.2]
                    }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-radial from-green-400/40 via-green-400/10 to-transparent rounded-full"
                    style={{ filter: 'blur(40px)' }}
                  />

                  {/* Elegant Floating Particles */}
                  {[...Array(12)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{
                        y: [0, -100 - i * 10, -200 - i * 15],
                        opacity: [0, 0.6, 0],
                        scale: [0.5, 1, 0.5]
                      }}
                      transition={{
                        duration: 3 + i * 0.3,
                        repeat: Infinity,
                        delay: i * 0.4,
                        ease: "easeOut"
                      }}
                      className="absolute w-1 h-1 bg-white rounded-full"
                      style={{
                        left: `${15 + i * 7}%`,
                        bottom: '10%',
                        boxShadow: '0 0 10px rgba(255,255,255,0.5)'
                      }}
                    />
                  ))}
                </motion.div>
              </motion.div>
            </AnimatePresence>

            <div className="relative h-full flex items-center">
              <div className="max-w-7xl mx-auto px-4 w-full">
                <motion.div
                  key={`content-${currentSlide}`}
                  initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ delay: 0.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="text-white max-w-2xl"
                >
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold mb-4"
                  >
                    {heroSlides[currentSlide].badge}
                  </motion.span>
                  <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                    className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight"
                  >
                    {heroSlides[currentSlide].title}
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="text-lg md:text-xl mb-6 opacity-90"
                  >
                    {heroSlides[currentSlide].subtitle}
                  </motion.p>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="flex flex-col sm:flex-row gap-3"
                  >
                    <button onClick={() => setCurrentPage('appointment')} className="px-6 py-3 bg-white text-blue-600 rounded-lg font-bold hover:bg-gray-100 hover:scale-105 transition shadow-xl">
                      Book Appointment
                    </button>
                    <button onClick={() => setCurrentPage('doctors')} className="px-6 py-3 border-2 border-white rounded-lg font-bold hover:bg-white/10 hover:scale-105 transition">
                      Our Doctors
                    </button>
                  </motion.div>
                </motion.div>
              </div>
            </div>

            {/* Animated Prev/Next Arrows */}
            <motion.button
              whileHover={{ scale: 1.1, x: -5 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setCurrentSlide((currentSlide - 1 + heroSlides.length) % heroSlides.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full flex items-center justify-center transition opacity-0 group-hover:opacity-100 z-10"
            >
              <FaChevronLeft className="text-white text-xl" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1, x: 5 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setCurrentSlide((currentSlide + 1) % heroSlides.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full flex items-center justify-center transition opacity-0 group-hover:opacity-100 z-10"
            >
              <FaChevronRight className="text-white text-xl" />
            </motion.button>

            {/* Animated Slide Indicators */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
              {heroSlides.map((_, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setCurrentSlide(i)}
                  className={`h-1.5 rounded-full transition-all ${i === currentSlide ? 'w-10 bg-white' : 'w-6 bg-white/50 hover:bg-white/70'}`}
                />
              ))}
            </div>
          </section>

          <section className="py-12 sm:py-16 bg-gradient-to-r from-blue-600 via-blue-700 to-green-600 text-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 relative z-10">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                {[
                  { number: '50K+', label: 'Patients Treated', icon: FaUsers, color: 'from-blue-400 to-blue-600' },
                  { number: '25+', label: 'Specialist Doctors', icon: FaUserMd, color: 'from-green-400 to-green-600' },
                  { number: '18+', label: 'Years Experience', icon: FaHospital, color: 'from-purple-400 to-purple-600' },
                  { number: '4.9/5', label: 'Patient Rating', icon: FaStar, color: 'from-yellow-400 to-orange-500' }
                ].map((stat, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15, type: 'spring' }} className="relative">
                    <motion.div whileHover={{ scale: 1.05, y: -5 }} className="bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-6 border border-white/20 shadow-2xl">
                      <motion.div animate={{ rotate: [0, 5, -5, 0] }} transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }} className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                        <stat.icon className="text-xl sm:text-2xl md:text-3xl text-white" />
                      </motion.div>
                      <motion.h3 initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: i * 0.15 + 0.3, type: 'spring', stiffness: 200 }} className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1">{stat.number}</motion.h3>
                      <p className="text-xs sm:text-sm md:text-base opacity-90 font-medium">{stat.label}</p>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-12 sm:py-16 md:py-20 max-w-7xl mx-auto px-4">
            <div className="text-center mb-8 sm:mb-12">
              <motion.span initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-blue-600 font-semibold text-sm uppercase tracking-wide">Our Facilities</motion.span>
              <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2 mb-3 sm:mb-4">World-Class Healthcare Services</motion.h2>
              <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">State-of-the-art medical technology combined with compassionate care</motion.p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {[
                { icon: FaAmbulance, title: '24/7 Emergency', desc: 'Round the clock emergency services with rapid response', color: 'red', bg: 'from-red-50 to-red-100' },
                { icon: FaHospital, title: 'Modern Equipment', desc: 'Latest medical technology and diagnostic tools', color: 'blue', bg: 'from-blue-50 to-blue-100' },
                { icon: FaUserMd, title: 'Expert Doctors', desc: '25+ highly qualified medical professionals', color: 'green', bg: 'from-green-50 to-green-100' },
                { icon: FaHeartbeat, title: 'ICU Facility', desc: 'Advanced intensive care with 24/7 monitoring', color: 'purple', bg: 'from-purple-50 to-purple-100' }
              ].map((facility, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }} className={`relative bg-gradient-to-br ${facility.bg} dark:bg-gray-800 rounded-2xl p-4 sm:p-6 shadow-lg transition-all overflow-hidden group`}>
                  <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute -top-10 -right-10 w-32 h-32 bg-white/30 dark:bg-white/5 rounded-full blur-2xl" />
                  <div className={`w-14 h-14 sm:w-16 sm:h-16 bg-${facility.color}-600 rounded-xl flex items-center justify-center mb-3 sm:mb-4 relative z-10 group-hover:scale-110 transition-transform shadow-lg`}>
                    <facility.icon className="text-2xl sm:text-3xl text-white" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold mb-2 relative z-10">{facility.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 relative z-10">{facility.desc}</p>
                  <motion.div initial={{ width: 0 }} whileInView={{ width: '100%' }} viewport={{ once: true }} transition={{ delay: i * 0.1 + 0.5, duration: 0.6 }} className={`absolute bottom-0 left-0 h-1 bg-${facility.color}-600`} />
                </motion.div>
              ))}
            </div>
          </section>

          <section className="py-12 sm:py-16 md:py-20 bg-white dark:bg-gray-900 relative overflow-hidden">
            <div className="absolute inset-0 opacity-5">
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }} className="w-full h-full" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width="40" height="40" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M20 0v40M0 20h40" stroke="%230000ff" stroke-width="2" fill="none"/%3E%3C/svg%3E")', backgroundSize: '80px 80px' }} />
            </div>
            <div className="max-w-7xl mx-auto px-4 relative z-10">
              <div className="text-center mb-8 sm:mb-12">
                <motion.span initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-blue-600 font-semibold text-sm uppercase tracking-wide">Our Specialties</motion.span>
                <motion.h2 initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2 mb-3 sm:mb-4">Comprehensive Medical Services</motion.h2>
                <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Expert care across multiple specialties with state-of-the-art facilities</motion.p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {services.slice(0, 6).map((service, i) => (
                  <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08, type: 'spring', stiffness: 100 }} className="group cursor-pointer" onClick={() => setCurrentPage('services')}>
                    <motion.div whileHover={{ y: -12, rotateY: 5 }} transition={{ type: 'spring', stiffness: 300 }} className="relative bg-gradient-to-br from-white to-blue-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-2xl transition-all overflow-hidden border-2 border-transparent hover:border-blue-200 dark:hover:border-blue-800">
                      <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }} className="absolute -top-8 -right-8 w-24 h-24 bg-blue-400/20 rounded-full blur-2xl" />
                      <motion.div animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2] }} transition={{ duration: 4, repeat: Infinity, delay: i * 0.3 }} className="absolute -bottom-6 -left-6 w-20 h-20 bg-green-400/20 rounded-full blur-xl" />
                      <div className="relative mb-3 sm:mb-4">
                        <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }} className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center mx-auto shadow-xl relative z-10">
                          <service.icon className="text-3xl sm:text-4xl text-white" />
                        </motion.div>
                        <motion.div animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }} transition={{ duration: 2, repeat: Infinity }} className="absolute inset-0 flex items-center justify-center">
                          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-blue-400 rounded-2xl" />
                        </motion.div>
                      </div>
                      <h3 className="font-bold text-lg sm:text-xl mb-2 text-center group-hover:text-blue-600 transition-colors">{service.name}</h3>
                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-3 sm:mb-4 text-center min-h-[2.5rem] sm:min-h-[3rem]">{service.desc}</p>
                      <div className="flex items-center justify-center gap-2 mb-3 sm:mb-4">
                        <motion.div whileHover={{ scale: 1.1 }} className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-4 py-2 rounded-full shadow-lg">
                          <span className="text-xl sm:text-2xl font-bold">₹{service.price}</span>
                        </motion.div>
                      </div>
                      <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-2 sm:py-3 rounded-xl font-bold hover:from-blue-700 hover:to-blue-800 transition-all shadow-md group-hover:shadow-xl">
                        Book Consultation
                      </motion.button>
                      <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08 + 0.3 }} className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-green-600 to-blue-600 origin-left" />
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-20 max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-wide">Meet Our Team</span>
              <h2 className="text-4xl font-bold mt-2 mb-4">Expert Medical Professionals</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {doctors.slice(0, 3).map((doctor, i) => (
                <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-2xl transition cursor-pointer" onClick={() => { setSelectedDoctor(doctor); }}>
                  <img src={doctor.image} alt={doctor.name} className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-blue-100" />
                  <h3 className="font-bold text-xl text-center mb-1">{doctor.name}</h3>
                  <p className="text-blue-600 text-center mb-2">{doctor.specialty}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 text-center mb-3">{doctor.experience} Experience</p>
                  <div className="flex items-center justify-center gap-1 mb-4">
                    <FaStar className="text-yellow-500" />
                    <span className="font-semibold">{doctor.rating}</span>
                  </div>
                  <button onClick={(e) => { e.stopPropagation(); setAppointment({ ...appointment, doctor: doctor.name }); setCurrentPage('appointment'); }} className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-bold">
                    Book Appointment
                  </button>
                </motion.div>
              ))}
            </div>
            <div className="text-center mt-12">
              <button onClick={() => setCurrentPage('doctors')} className="px-8 py-4 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 text-lg shadow-lg">
                View All Doctors →
              </button>
            </div>
          </section>

          <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-blue-50 via-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 relative overflow-hidden">
            <div className="absolute inset-0 opacity-5">
              <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 50, repeat: Infinity, ease: "linear" }} className="w-full h-full" style={{ backgroundImage: 'radial-gradient(circle, #3b82f6 2px, transparent 2px)', backgroundSize: '50px 50px' }} />
            </div>
            <div className="max-w-7xl mx-auto px-4 relative z-10">
              <div className="text-center mb-8 sm:mb-12">
                <motion.span initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-blue-600 font-semibold text-sm uppercase tracking-wide">Patient Reviews</motion.span>
                <motion.h2 initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2 mb-3 sm:mb-4">What Our Patients Say</motion.h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                {[
                  { name: 'Rajesh Sharma', role: 'Patient', image: 'https://randomuser.me/api/portraits/men/46.jpg', text: 'Excellent medical care! Dr. Priya is very knowledgeable and caring. The staff is professional and friendly.', rating: 5 },
                  { name: 'Anita Desai', role: 'Patient', image: 'https://randomuser.me/api/portraits/women/68.jpg', text: 'Best clinic in Mumbai! Modern facilities and expert doctors. I highly recommend HealthCare Plus to everyone.', rating: 5 },
                  { name: 'Vikram Singh', role: 'Patient', image: 'https://randomuser.me/api/portraits/men/22.jpg', text: 'Quick appointment booking and minimal wait time. The doctors are very experienced and explain everything clearly.', rating: 5 }
                ].map((review, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: i === 0 ? -50 : i === 2 ? 50 : 0, y: 50 }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15, type: 'spring', stiffness: 100 }}>
                    <motion.div whileHover={{ y: -8, boxShadow: '0 25px 50px -12px rgba(59, 130, 246, 0.25)' }} className="relative bg-white dark:bg-gray-800 rounded-2xl p-4 sm:p-6 shadow-lg h-full flex flex-col">
                      <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }} className="absolute -top-3 -left-3 w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full blur-xl" />
                      <div className="flex items-center gap-3 sm:gap-4 mb-4">
                        <motion.img whileHover={{ scale: 1.1, rotate: 5 }} src={review.image} alt={review.name} className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-4 border-blue-100 dark:border-blue-900" />
                        <div className="flex-1">
                          <p className="font-bold text-sm sm:text-base">{review.name}</p>
                          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{review.role}</p>
                        </div>
                      </div>
                      <div className="flex gap-1 mb-3 sm:mb-4">
                        {[...Array(review.rating)].map((_, idx) => <motion.div key={idx} initial={{ scale: 0, rotate: -180 }} whileInView={{ scale: 1, rotate: 0 }} transition={{ delay: i * 0.15 + idx * 0.1 }}><FaStar className="text-yellow-500 text-sm sm:text-base" /></motion.div>)}
                      </div>
                      <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 italic flex-1">"{review.text}"</p>
                      <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.15 + 0.5 }} className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-green-600 rounded-b-2xl origin-left" />
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-r from-blue-600 via-green-600 to-blue-600 text-white relative overflow-hidden">
            <motion.div animate={{ x: ['0%', '-50%'], y: ['0%', '50%'] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute inset-0 opacity-10">
              <div className="w-[200%] h-[200%] grid grid-cols-8 gap-4">{[...Array(64)].map((_, i) => <div key={i} className="w-16 h-16 border-2 border-white rounded-lg" />)}</div>
            </motion.div>
            <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
              <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 200 }}>
                <FaStethoscope className="text-5xl sm:text-6xl mx-auto mb-4 sm:mb-6" />
              </motion.div>
              <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Accredited & Certified Healthcare</motion.h2>
              <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 opacity-90">NABH Accredited | ISO 9001:2015 Certified | Government Approved</motion.p>
              <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6">
                {[
                  { icon: FaCheckCircle, text: 'Insurance Accepted' },
                  { icon: FaCheckCircle, text: 'Cashless Treatment' },
                  { icon: FaCheckCircle, text: 'EMI Available' }
                ].map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1, type: 'spring', stiffness: 200 }} whileHover={{ scale: 1.1, rotate: 5 }} className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 sm:px-4 md:px-6 py-2 sm:py-3 rounded-xl shadow-lg">
                    <item.icon className="text-base sm:text-lg" />
                    <span className="text-sm sm:text-base font-semibold">{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-12 sm:py-16 md:py-20 max-w-7xl mx-auto px-4">
            <div className="bg-gradient-to-br from-blue-600 to-green-600 rounded-3xl p-8 sm:p-12 text-white text-center relative overflow-hidden">
              <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }} transition={{ duration: 5, repeat: Infinity }} className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
              <motion.div animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.2, 0.1] }} transition={{ duration: 7, repeat: Infinity }} className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
              <div className="relative z-10">
                <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Book Your Appointment Today</motion.h2>
                <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 opacity-90">Expert medical care is just a click away</motion.p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setCurrentPage('appointment')} className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-blue-600 rounded-xl font-bold hover:bg-gray-100 text-base sm:text-lg shadow-xl">
                    Book Appointment
                  </motion.button>
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-white rounded-xl font-bold hover:bg-white/10 text-base sm:text-lg flex items-center justify-center gap-2">
                    <FaAmbulance /> Emergency: +91 98765 43210
                  </motion.button>
                </div>
                <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="mt-4 sm:mt-6 text-xs sm:text-sm opacity-75">Email: info@healthcareplus.com | Mon-Sat: 8 AM - 8 PM | Emergency: 24/7</motion.p>
              </div>
            </div>
          </section>
        </div>
      )}

      {currentPage === 'doctors' && (
        <div className="max-w-7xl mx-auto px-4 py-12">
          <h2 className="text-5xl font-bold mb-12 text-center">Our Expert Doctors</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {doctors.map(doctor => (
              <motion.div key={doctor.id} whileHover={{ y: -8 }} onClick={() => setSelectedDoctor(doctor)} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg cursor-pointer">
                <img src={doctor.image} alt={doctor.name} className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-blue-100" />
                <h3 className="font-bold text-xl text-center mb-1">{doctor.name}</h3>
                <p className="text-blue-600 text-center mb-2">{doctor.specialty}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 text-center mb-3">{doctor.experience} Experience</p>
                <div className="flex items-center justify-center gap-1 mb-4">
                  <FaStar className="text-yellow-500" />
                  <span className="font-semibold">{doctor.rating}</span>
                </div>
                <div className="text-center mb-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400">{doctor.education}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Available: {doctor.available.join(', ')}</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-blue-600 mb-3">₹{doctor.fee}</p>
                  <button onClick={(e) => { e.stopPropagation(); setAppointment({ ...appointment, doctor: doctor.name }); setCurrentPage('appointment'); }} className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
                    Book Appointment
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {currentPage === 'services' && (
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Fixed Left Sidebar - Filters Only */}
            <aside className="w-full lg:w-80 flex-shrink-0 lg:sticky lg:top-24 h-fit max-h-[calc(100vh-7rem)] overflow-y-auto" style={{ scrollbarWidth: 'thin' }}>
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <FaFilter /> Filter Services
                </h3>

                {/* Search */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">Search Services</label>
                  <div className="relative">
                    <FaSearch className="absolute left-3 top-3 text-gray-400" />
                    <input type="text" placeholder="Search..." className="w-full pl-10 pr-4 py-2 rounded-lg border dark:bg-gray-700" />
                  </div>
                </div>

                {/* Specialties */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">Specialty</label>
                  <div className="space-y-2">
                    {services.map((service, i) => (
                      <label key={i} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded">
                        <input type="checkbox" className="text-blue-600" />
                        <span className="text-sm">{service.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">Consultation Fee</label>
                  <div className="space-y-2">
                    {['Under ₹800', '₹800 - ₹1200', '₹1200 - ₹1500', 'Above ₹1500'].map(range => (
                      <label key={range} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded">
                        <input type="radio" name="price" className="text-blue-600" />
                        <span className="text-sm">{range}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Availability */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">Availability</label>
                  <div className="space-y-2">
                    {['Today', 'Tomorrow', 'This Week', 'Anytime'].map(time => (
                      <label key={time} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded">
                        <input type="radio" name="availability" className="text-blue-600" />
                        <span className="text-sm">{time}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-bold">
                  Apply Filters
                </button>
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-grow">
              {/* Health Packages & Insurance - Outside Sidebar */}
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="bg-gradient-to-br from-blue-600 to-green-600 rounded-xl p-6 shadow-lg text-white">
                  <h3 className="text-lg font-bold mb-3">🎁 Health Packages</h3>
                  <div className="space-y-3">
                    <div className="bg-white/20 backdrop-blur rounded-lg p-3">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold">Basic Checkup</span>
                        <span className="text-xs bg-white/30 px-2 py-1 rounded">₹2,999</span>
                      </div>
                      <p className="text-xs opacity-90">Full body checkup + consultation</p>
                    </div>
                    <div className="bg-white/20 backdrop-blur rounded-lg p-3">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold">Premium Care</span>
                        <span className="text-xs bg-white/30 px-2 py-1 rounded">₹5,999</span>
                      </div>
                      <p className="text-xs opacity-90">Advanced tests + 3 consultations</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                  <h3 className="text-lg font-bold mb-3">🛡️ Insurance Accepted</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {['HDFC Ergo', 'Star Health', 'ICICI Lombard', 'Max Bupa'].map(ins => (
                      <div key={ins} className="border rounded-lg p-2 text-center text-xs font-semibold">{ins}</div>
                    ))}
                  </div>
                  <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-bold text-sm">
                    Check Coverage
                  </button>
                </div>
              </div>
              <div className="mb-6">
                <h2 className="text-4xl font-bold">Our Services</h2>
                <p className="text-gray-600 dark:text-gray-400 mt-1">{services.length} specialties available</p>
              </div>

              <div className="grid grid-cols-1 gap-6">
                {services.map((service, i) => (
                  <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-2xl transition">
                    <div className="flex items-start gap-4 sm:gap-6">
                      <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center flex-shrink-0">
                        <service.icon className="text-3xl text-blue-600" />
                      </div>
                      <div className="flex-grow">
                        <h3 className="font-bold text-2xl mb-2">{service.name}</h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-4">{service.desc}</p>
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-3xl font-bold text-blue-600">₹{service.price}</span>
                          <div className="flex items-center gap-1 text-sm">
                            <FaStar className="text-yellow-500" />
                            <span className="font-semibold">4.8</span>
                            <span className="text-gray-500">(120+ reviews)</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => setCurrentPage('appointment')} className="flex-grow bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-bold">
                            Book Now
                          </button>
                          <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 font-bold">
                            Details
                          </button>
                        </div>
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
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="text-5xl font-bold mb-6">About HealthCare Plus</h2>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
                Established in 2005, HealthCare Plus has been providing world-class medical services for over 18 years. Our state-of-the-art facility is equipped with the latest medical technology and staffed by highly qualified professionals.
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
                We believe in patient-centered care, combining medical excellence with compassion to ensure the best possible outcomes for our patients.
              </p>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                  <h3 className="text-3xl font-bold text-blue-600">50K+</h3>
                  <p className="text-sm">Patients Treated</p>
                </div>
                <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                  <h3 className="text-3xl font-bold text-blue-600">25+</h3>
                  <p className="text-sm">Specialist Doctors</p>
                </div>
                <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                  <h3 className="text-3xl font-bold text-blue-600">4.9</h3>
                  <p className="text-sm">Patient Rating</p>
                </div>
              </div>
            </motion.div>
            <motion.img initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&q=80" alt="About" className="rounded-2xl shadow-2xl" />
          </div>
        </div>
      )}

      {currentPage === 'appointment' && (
        <div className="max-w-3xl mx-auto px-4 py-12">
          <h2 className="text-5xl font-bold mb-12 text-center">Book Appointment</h2>
          <form onSubmit={handleAppointment} className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-2xl">
            <div className="mb-6">
              <label className="block mb-2 font-semibold">Select Doctor *</label>
              <select required value={appointment.doctor} onChange={(e) => setAppointment({ ...appointment, doctor: e.target.value })} className="w-full px-4 py-3 rounded-lg border dark:bg-gray-700">
                <option value="">Choose a doctor</option>
                {doctors.map(d => <option key={d.id} value={d.name}>{d.name} - {d.specialty} (₹{d.fee})</option>)}
              </select>
            </div>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block mb-2 font-semibold">Full Name *</label>
                <input type="text" required value={appointment.name} onChange={(e) => setAppointment({ ...appointment, name: e.target.value })} className="w-full px-4 py-3 rounded-lg border dark:bg-gray-700" placeholder="John Doe" />
              </div>
              <div>
                <label className="block mb-2 font-semibold">Email *</label>
                <input type="email" required value={appointment.email} onChange={(e) => setAppointment({ ...appointment, email: e.target.value })} className="w-full px-4 py-3 rounded-lg border dark:bg-gray-700" placeholder="john@example.com" />
              </div>
            </div>
            <div className="mb-6">
              <label className="block mb-2 font-semibold">Phone Number *</label>
              <input type="tel" required value={appointment.phone} onChange={(e) => setAppointment({ ...appointment, phone: e.target.value })} className="w-full px-4 py-3 rounded-lg border dark:bg-gray-700" placeholder="+91 98765 43210" />
            </div>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block mb-2 font-semibold">Preferred Date *</label>
                <input type="date" required value={appointment.date} onChange={(e) => setAppointment({ ...appointment, date: e.target.value })} className="w-full px-4 py-3 rounded-lg border dark:bg-gray-700" />
              </div>
              <div>
                <label className="block mb-2 font-semibold">Preferred Time *</label>
                <input type="time" required value={appointment.time} onChange={(e) => setAppointment({ ...appointment, time: e.target.value })} className="w-full px-4 py-3 rounded-lg border dark:bg-gray-700" />
              </div>
            </div>
            <div className="mb-6">
              <label className="block mb-2 font-semibold">Symptoms / Reason for Visit</label>
              <textarea rows="4" value={appointment.symptoms} onChange={(e) => setAppointment({ ...appointment, symptoms: e.target.value })} className="w-full px-4 py-3 rounded-lg border dark:bg-gray-700" placeholder="Describe your symptoms..."></textarea>
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition">
              Confirm Appointment
            </button>
          </form>
        </div>
      )}

      {currentPage === 'contact' && (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
              Patient Support
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-3">Contact Us</h2>
            <p className="text-gray-600 text-base sm:text-lg">
              Have a question about appointments, departments, or emergency care? Reach out and our team will respond promptly.
            </p>
          </div>
          <div className="grid md:grid-cols-12 gap-8 items-stretch">
            <div className="md:col-span-5 flex flex-col gap-5">
              <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                  <FaPhone className="text-xl" />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-base mb-0.5">Emergency Hotline</p>
                  <p className="text-gray-700 font-medium">+91 98765 43210</p>
                  <p className="text-xs text-emerald-600 font-semibold mt-1">24/7 Available</p>
                </div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                  <FaHospital className="text-xl" />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-base mb-0.5">Clinic Address</p>
                  <p className="text-gray-600 text-sm">123 Medical Center Road</p>
                  <p className="text-gray-600 text-sm">Mumbai, Maharashtra 400001</p>
                </div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                  <FaClock className="text-xl" />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-base mb-0.5">Working Hours</p>
                  <p className="text-gray-600 text-sm">Mon–Sat: 8:00 AM – 8:00 PM</p>
                  <p className="text-gray-600 text-sm">Sunday: 9:00 AM – 5:00 PM</p>
                  <p className="text-xs text-red-600 font-semibold mt-1">Emergency Care: 24/7</p>
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl p-6 text-white shadow-md mt-auto">
                <p className="font-bold text-lg mb-1">Need an urgent appointment?</p>
                <p className="text-blue-100 text-sm mb-4">Skip the queue and book your consultation online in under a minute.</p>
                <button
                  type="button"
                  onClick={() => setCurrentPage('appointment')}
                  className="px-5 py-2.5 bg-white text-blue-700 rounded-xl text-sm font-semibold hover:bg-blue-50 transition"
                >
                  Book Appointment
                </button>
              </div>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                toast.success('Message sent! Our clinic team will contact you shortly.');
                e.currentTarget.reset();
              }}
              className="md:col-span-7 bg-white rounded-2xl p-7 sm:p-9 shadow-md border border-gray-100 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Send Us a Message</h3>
                <div className="grid sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="block mb-2 text-sm font-semibold text-gray-700">Name *</label>
                    <input type="text" required placeholder="Your full name" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition" />
                  </div>
                  <div>
                    <label className="block mb-2 text-sm font-semibold text-gray-700">Email *</label>
                    <input type="email" required placeholder="you@example.com" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition" />
                  </div>
                </div>
                <div className="mb-5">
                  <label className="block mb-2 text-sm font-semibold text-gray-700">Subject *</label>
                  <input type="text" required placeholder="How can we help you?" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition" />
                </div>
                <div className="mb-6">
                  <label className="block mb-2 text-sm font-semibold text-gray-700">Message *</label>
                  <textarea rows="5" required placeholder="Share details about your inquiry..." className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition resize-none"></textarea>
                </div>
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-bold hover:bg-blue-700 shadow-md shadow-blue-600/20 transition">
                Send Message
              </button>
            </form>
          </div>
        </div>
      )}

      <AnimatePresence>
        {selectedDoctor && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setSelectedDoctor(null)}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} onClick={(e) => e.stopPropagation()} className="bg-white dark:bg-gray-800 rounded-2xl max-w-2xl w-full p-8">
              <button onClick={() => setSelectedDoctor(null)} className="float-right"><FaTimes className="text-2xl" /></button>
              <div className="text-center mb-6">
                <img src={selectedDoctor.image} alt={selectedDoctor.name} className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-blue-100" />
                <h3 className="text-3xl font-bold mb-2">{selectedDoctor.name}</h3>
                <p className="text-xl text-blue-600 mb-2">{selectedDoctor.specialty}</p>
                <div className="flex items-center justify-center gap-1 mb-4">
                  <FaStar className="text-yellow-500" />
                  <span className="font-semibold">{selectedDoctor.rating}</span>
                </div>
              </div>
              <div className="space-y-4 mb-6">
                <p><strong>Experience:</strong> {selectedDoctor.experience}</p>
                <p><strong>Education:</strong> {selectedDoctor.education}</p>
                <p><strong>Available Days:</strong> {selectedDoctor.available.join(', ')}</p>
                <p><strong>Timings:</strong> {selectedDoctor.timings}</p>
                <p><strong>Consultation Fee:</strong> <span className="text-2xl font-bold text-blue-600">₹{selectedDoctor.fee}</span></p>
              </div>
              <button onClick={() => { setAppointment({ ...appointment, doctor: selectedDoctor.name }); setSelectedDoctor(null); setCurrentPage('appointment'); }} className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700">
                Book Appointment
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSuccess && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="bg-white dark:bg-gray-800 rounded-2xl p-8 text-center max-w-md">
              <FaCheckCircle className="text-6xl text-green-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-4">Appointment Confirmed!</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Your appointment has been successfully booked. You will receive a confirmation email shortly.
              </p>
              <p className="text-sm text-gray-500">Redirecting to home...</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white py-12 sm:py-16 mt-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-green-600 rounded-lg flex items-center justify-center">
                  <FaHospital className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-bold">HealthCare Plus</h3>
              </div>
              <p className="text-sm text-gray-400 mb-4">Your trusted partner in health. Providing quality medical care since 2005.</p>
              <div className="flex gap-3">
                <a href="tel:+919876543210" aria-label="Call Emergency Hotline" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition"><FaPhone /></a>
                <button type="button" onClick={() => setCurrentPage('appointment')} aria-label="Book Appointment" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition"><FaCalendarAlt /></button>
                <button type="button" onClick={() => setCurrentPage('about')} aria-label="About HealthCare Plus" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition"><FaHospital /></button>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => setCurrentPage('home')} className="text-gray-400 hover:text-white transition">Home</button></li>
                <li><button onClick={() => setCurrentPage('doctors')} className="text-gray-400 hover:text-white transition">Our Doctors</button></li>
                <li><button onClick={() => setCurrentPage('services')} className="text-gray-400 hover:text-white transition">Services</button></li>
                <li><button onClick={() => setCurrentPage('appointment')} className="text-gray-400 hover:text-white transition">Book Appointment</button></li>
                <li><button onClick={() => setCurrentPage('about')} className="text-gray-400 hover:text-white transition">About Us</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Cardiology</li>
                <li>Orthopedics</li>
                <li>Pediatrics</li>
                <li>Neurology</li>
                <li>Emergency Care</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Contact Info</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-start gap-2"><FaPhone className="mt-1" /> +91 98765 43210</li>
                <li className="flex items-start gap-2"><FaHospital className="mt-1" /> 123 Medical Center Road, Mumbai 400001</li>
                <li className="flex items-start gap-2"><FaClock className="mt-1" /> Mon-Sat: 8 AM - 8 PM<br />Emergency: 24/7</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center">
            <p className="text-sm text-gray-400 mb-2">© 2024 HealthCare Plus Clinic. All rights reserved.</p>
            <p className="text-xs text-gray-500">NABH Accredited | ISO 9001:2015 Certified | Built by Nirav Patel</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MedicalClinicDemo;
