import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowLeft, FaGithub, FaExternalLinkAlt, FaUsers, FaChartLine, FaDollarSign, FaShoppingBag } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import SEO from '../../components/common/SEO';
import Container from '../../components/common/Container';
import Button from '../../components/common/Button';
import { DeviceMockup } from '../../components/common/DeviceMockup';
import { BackgroundShapes } from '../../components/common/BackgroundShapes';
import { siteConfig } from '../../config/siteConfig';

const AdminDashboard = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const dashboardScreens = [
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80'
  ];

  const openLightbox = (index) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const nextImage = () => setCurrentImageIndex((prev) => (prev + 1) % dashboardScreens.length);
  const prevImage = () => setCurrentImageIndex((prev) => (prev - 1 + dashboardScreens.length) % dashboardScreens.length);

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
  const stats = [
    { icon: FaUsers, label: 'Total Users', value: '12,458', change: '+12%', iconBg: 'bg-blue-100 dark:bg-blue-900/30', iconColor: 'text-blue-600 dark:text-blue-400' },
    { icon: FaDollarSign, label: 'Revenue', value: '₹8.5L', change: '+23%', iconBg: 'bg-green-100 dark:bg-green-900/30', iconColor: 'text-green-600 dark:text-green-400' },
    { icon: FaShoppingBag, label: 'Orders', value: '3,842', change: '+8%', iconBg: 'bg-purple-100 dark:bg-purple-900/30', iconColor: 'text-purple-600 dark:text-purple-400' },
    { icon: FaChartLine, label: 'Growth', value: '45%', change: '+5%', iconBg: 'bg-orange-100 dark:bg-orange-900/30', iconColor: 'text-orange-600 dark:text-orange-400' }
  ];

  const users = [
    { id: 1, name: 'Amit Sharma', email: 'amit@example.com', role: 'Admin', status: 'Active' },
    { id: 2, name: 'Priya Patel', email: 'priya@example.com', role: 'User', status: 'Active' },
    { id: 3, name: 'Rahul Kumar', email: 'rahul@example.com', role: 'User', status: 'Inactive' }
  ];

  return (
    <>
      <SEO 
        title="CloudMetrics Dashboard - Case Study | Nirav Patel"
        description="Analytics dashboard for SaaS platform with charts, user management, and real-time data. Built with React and Recharts."
      />

      {/* UNIQUE LAYOUT 4: Dashboard/App Style with Top Navigation */}
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 pt-16 md:pt-20">
        {/* Top Navigation Bar */}
        <nav className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border-b dark:border-gray-700 sticky top-16 md:top-20 z-30">
          <Container>
            <div className="flex items-center justify-between py-4">
              <Link to="/projects" className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-indigo-600 transition-all">
                <FaArrowLeft /> Back
              </Link>
              <div className="flex gap-3">
                <Link to="/demos/admin-dashboard">
                  <button type="button" className="px-4 sm:px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition-all flex items-center gap-2 text-sm sm:text-base">
                    <FaExternalLinkAlt className="text-sm" /> Demo
                  </button>
                </Link>
                <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer">
                  <button type="button" className="px-4 sm:px-6 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg font-semibold transition-all flex items-center gap-2 text-sm sm:text-base">
                    <FaGithub /> Code
                  </button>
                </a>
              </div>
            </div>
          </Container>
        </nav>
        
        <Container className="py-10 md:py-12">
          {/* Dashboard Header */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
            <div className="flex items-start justify-between mb-6">
              <div>
                <span className="inline-block px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full text-xs font-semibold mb-3">SaaS Dashboard</span>
                <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">CloudMetrics Dashboard</h1>
                <p className="text-base sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl">
                  Comprehensive admin dashboard with interactive charts, user management, and real-time analytics for business insights.
                </p>
              </div>
            </div>
            
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              {[
                { label: 'React 18', value: 'Framework', gradient: 'from-blue-500 to-blue-600' },
                { label: 'Recharts', value: 'Visualization', gradient: 'from-purple-500 to-purple-600' },
                { label: 'Tailwind', value: 'Styling', gradient: 'from-cyan-500 to-cyan-600' },
                { label: 'Real-time', value: 'Updates', gradient: 'from-green-500 to-green-600' }
              ].map((stat, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className={`bg-gradient-to-br ${stat.gradient} rounded-2xl p-6 text-white shadow-lg`}>
                  <p className="text-sm opacity-90 mb-1">{stat.value}</p>
                  <p className="text-2xl font-bold">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* Dashboard Preview */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }} onClick={() => openLightbox(0)} className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700 cursor-pointer group relative">
            <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80" alt="Dashboard" className="w-full h-[500px] object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white text-xl font-semibold">View Full Size</span>
            </div>
          </motion.div>
        </Container>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightboxOpen(false)} className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
            <button onClick={() => setLightboxOpen(false)} className="absolute top-4 right-4 text-white text-4xl hover:text-indigo-500 transition-colors z-10">×</button>
            <button onClick={(e) => { e.stopPropagation(); prevImage(); }} className="absolute left-4 text-white text-6xl hover:text-indigo-500 transition-colors z-10">‹</button>
            <button onClick={(e) => { e.stopPropagation(); nextImage(); }} className="absolute right-4 text-white text-6xl hover:text-indigo-500 transition-colors z-10">›</button>
            <motion.img key={currentImageIndex} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.3 }} src={dashboardScreens[currentImageIndex]} alt={`Dashboard ${currentImageIndex + 1}`} className="max-w-full max-h-[90vh] object-contain rounded-lg" onClick={(e) => e.stopPropagation()} />
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm bg-black/50 px-4 py-2 rounded-full">{currentImageIndex + 1} / {dashboardScreens.length}</div>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="section-padding">
        <Container>
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-bold mb-4">The Challenge</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                CloudMetrics SaaS company needed an admin dashboard to monitor user activity, track KPIs, and manage customer accounts. Their existing solution was slow and lacked real-time updates.
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                They required a modern, responsive dashboard with data visualization and efficient user management.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <h2 className="text-3xl font-bold mb-4">The Solution</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Built a comprehensive admin dashboard with interactive charts using Recharts, user management table with CRUD operations, and real-time statistics cards.
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                Implemented dark mode support and responsive design for seamless experience across devices.
              </p>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Key Features</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: 'Interactive Charts', desc: 'Line, bar, and pie charts with Recharts' },
                { title: 'User Management', desc: 'CRUD operations with search and filters' },
                { title: 'Real-time Stats', desc: 'Live KPI cards with trend indicators' },
                { title: 'Activity Timeline', desc: 'Recent user actions and events' },
                { title: 'Export Data', desc: 'Download reports in CSV/PDF format' },
                { title: 'Dark Mode', desc: 'Toggle between light and dark themes' }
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
          <h2 className="text-3xl font-bold mb-8 text-center">Dashboard Overview</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 ${stat.iconBg} rounded-lg flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
                  </div>
                  <span className="text-green-600 dark:text-green-400 text-sm font-semibold">{stat.change}</span>
                </div>
                <h3 className="text-2xl font-bold mb-1">{stat.value}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
          >
            <h3 className="text-xl font-bold mb-6">User Management</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b dark:border-gray-700">
                    <th className="text-left py-3 px-4">Name</th>
                    <th className="text-left py-3 px-4">Email</th>
                    <th className="text-left py-3 px-4">Role</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                      <td className="py-3 px-4 font-medium">{user.name}</td>
                      <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{user.email}</td>
                      <td className="py-3 px-4">
                        <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm">
                          {user.role}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          user.status === 'Active' 
                            ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' 
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <Link to="/demos/admin-dashboard" className="text-primary-600 dark:text-primary-400 hover:underline text-sm font-medium">
                          Manage in Demo
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </Container>
      </section>

      <section className="section-padding bg-indigo-600 text-white">
        <Container>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-4xl font-bold mb-2">50%</h3>
              <p>Faster Data Access</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-2">85%</h3>
              <p>Admin Efficiency Increase</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-2">Real-time</h3>
              <p>Data Updates</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Need a Custom Dashboard?</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Let's build a powerful admin dashboard that provides actionable insights for your business.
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

export default AdminDashboard;
