import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaUsers, FaDollarSign, FaShoppingBag, FaChartLine, FaBell, FaSearch, FaCog, FaSignOutAlt, FaEllipsisV, FaArrowUp, FaArrowDown, FaDownload, FaFilter, FaHome, FaBox, FaChartBar, FaEnvelope, FaCalendar, FaFile, FaTimes, FaCheckCircle, FaClock, FaExclamationTriangle, FaArrowLeft, FaBars, FaMoon, FaSun, FaEdit, FaTrash, FaPlus, FaEye } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import SEO from '../../components/common/SEO';

const AdminDashboardDemo = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const [selectedPage, setSelectedPage] = useState('dashboard');
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [messages, setMessages] = useState([]);
  const [products, setProducts] = useState([]);
  const [events, setEvents] = useState([]);
  const [showUserModal, setShowUserModal] = useState(false);
  const [showProductModal, setShowProductModal] = useState(false);
  const [showEventModal, setShowEventModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [editingEvent, setEditingEvent] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    return () => {
      document.documentElement.classList.remove('dark');
    };
  }, [darkMode]);

  useEffect(() => {
    setUsers(usersData);
    setOrders(recentOrders);
    setMessages(messagesData);
    setProducts([
      { id: 1, name: 'Premium Plan', price: 2499, stock: 100, category: 'Subscription', status: 'Active', sales: 1247 },
      { id: 2, name: 'Pro Plan', price: 1999, stock: 150, category: 'Subscription', status: 'Active', sales: 892 },
      { id: 3, name: 'Basic Plan', price: 999, stock: 200, category: 'Subscription', status: 'Active', sales: 2156 },
      { id: 4, name: 'Enterprise Plan', price: 4999, stock: 50, category: 'Subscription', status: 'Active', sales: 345 },
    ]);
    setEvents([
      { id: 1, title: 'Team Meeting', date: '2024-03-08', time: '10:00 AM', type: 'meeting', color: 'blue' },
      { id: 2, title: 'Product Launch', date: '2024-03-15', time: '2:00 PM', type: 'event', color: 'purple' },
      { id: 3, title: 'Client Call', date: '2024-03-20', time: '11:00 AM', type: 'call', color: 'green' },
      { id: 4, title: 'Project Deadline', date: '2024-03-25', time: '5:00 PM', type: 'deadline', color: 'red' },
    ]);
  }, []);

  const handleDeleteUser = (id) => {
    if (window.confirm('Delete this user?')) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  const handleSaveUser = (userData) => {
    if (editingUser) {
      setUsers(users.map(u => u.id === editingUser.id ? { ...userData, id: editingUser.id } : u));
    } else {
      setUsers([...users, { ...userData, id: Date.now(), avatar: 'https://randomuser.me/api/portraits/men/1.jpg' }]);
    }
    setShowUserModal(false);
    setEditingUser(null);
  };

  const stats = [
    { icon: FaUsers, label: 'Total Users', value: '12,458', change: '+12%', trend: 'up', color: 'blue', count: 12458 },
    { icon: FaDollarSign, label: 'Revenue', value: '₹8.5L', change: '+23%', trend: 'up', color: 'green', count: 850000 },
    { icon: FaShoppingBag, label: 'Orders', value: '3,842', change: '+8%', trend: 'up', color: 'purple', count: 3842 },
    { icon: FaChartLine, label: 'Growth', value: '45%', change: '-5%', trend: 'down', color: 'orange', count: 45 }
  ];

  const usersData = [
    { id: 1, name: 'Amit Sharma', email: 'amit@example.com', role: 'Admin', status: 'Active', joined: '2024-01-15', avatar: 'https://randomuser.me/api/portraits/men/22.jpg', orders: 12, spent: '₹45,000' },
    { id: 2, name: 'Priya Patel', email: 'priya@example.com', role: 'User', status: 'Active', joined: '2024-02-20', avatar: 'https://randomuser.me/api/portraits/women/44.jpg', orders: 8, spent: '₹32,000' },
    { id: 3, name: 'Rahul Kumar', email: 'rahul@example.com', role: 'User', status: 'Inactive', joined: '2024-01-10', avatar: 'https://randomuser.me/api/portraits/men/32.jpg', orders: 5, spent: '₹18,000' },
    { id: 4, name: 'Sneha Reddy', email: 'sneha@example.com', role: 'User', status: 'Active', joined: '2024-03-05', avatar: 'https://randomuser.me/api/portraits/women/32.jpg', orders: 15, spent: '₹67,000' },
    { id: 5, name: 'Vikram Singh', email: 'vikram@example.com', role: 'Moderator', status: 'Active', joined: '2024-02-01', avatar: 'https://randomuser.me/api/portraits/men/46.jpg', orders: 20, spent: '₹89,000' },
  ];

  const messagesData = [
    { id: 1, from: 'Amit Sharma', subject: 'Product Inquiry', message: 'I need help with my recent order', time: '2 mins ago', status: 'Unread', priority: 'High', avatar: 'https://randomuser.me/api/portraits/men/22.jpg' },
    { id: 2, from: 'Priya Patel', subject: 'Refund Request', message: 'Please process my refund for order #1234', time: '15 mins ago', status: 'Read', priority: 'Medium', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
    { id: 3, from: 'Rahul Kumar', subject: 'Feature Request', message: 'Can you add dark mode to the app?', time: '1 hour ago', status: 'Read', priority: 'Low', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
  ];

  const recentOrders = [
    { id: '#ORD-2024-001', customer: 'Amit Sharma', product: 'Premium Plan', amount: '₹2,499', status: 'Completed', date: '2024-03-07' },
    { id: '#ORD-2024-002', customer: 'Priya Patel', product: 'Basic Plan', amount: '₹999', status: 'Pending', date: '2024-03-07' },
    { id: '#ORD-2024-003', customer: 'Rahul Kumar', product: 'Enterprise Plan', amount: '₹4,999', status: 'Completed', date: '2024-03-06' },
    { id: '#ORD-2024-004', customer: 'Sneha Reddy', product: 'Pro Plan', amount: '₹1,999', status: 'Processing', date: '2024-03-06' },
    { id: '#ORD-2024-005', customer: 'Vikram Singh', product: 'Basic Plan', amount: '₹999', status: 'Completed', date: '2024-03-05' }
  ];

  const topProducts = [
    { name: 'Premium Plan', sales: 1247, revenue: '₹3.1L', trend: '+15%' },
    { name: 'Pro Plan', sales: 892, revenue: '₹1.8L', trend: '+8%' },
    { name: 'Basic Plan', sales: 2156, revenue: '₹2.2L', trend: '+22%' },
    { name: 'Enterprise Plan', sales: 345, revenue: '₹1.7L', trend: '+5%' }
  ];

  const recentActivity = [
    { user: 'Amit Sharma', action: 'Purchased Premium Plan', time: '2 mins ago', avatar: 'https://randomuser.me/api/portraits/men/22.jpg' },
    { user: 'Priya Patel', action: 'Updated profile information', time: '15 mins ago', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
    { user: 'Rahul Kumar', action: 'Cancelled subscription', time: '1 hour ago', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
    { user: 'Sneha Reddy', action: 'Submitted support ticket', time: '2 hours ago', avatar: 'https://randomuser.me/api/portraits/women/32.jpg' }
  ];

  const notifications = [
    { id: 1, title: 'New Order Received', message: 'Order #ORD-2024-001 from Amit Sharma', time: '2 mins ago', type: 'success', read: false },
    { id: 2, title: 'Payment Pending', message: 'Order #ORD-2024-002 awaiting payment', time: '15 mins ago', type: 'warning', read: false },
    { id: 3, title: 'Server Alert', message: 'High CPU usage detected', time: '1 hour ago', type: 'error', read: true },
    { id: 4, title: 'New User Signup', message: '5 new users registered today', time: '2 hours ago', type: 'info', read: true }
  ];

  const sidebarItems = [
    { icon: FaHome, label: 'Dashboard', page: 'dashboard' },
    { icon: FaUsers, label: 'Users', page: 'users', badge: '12' },
    { icon: FaShoppingBag, label: 'Orders', page: 'orders', badge: '5' },
    { icon: FaBox, label: 'Products', page: 'products' },
    { icon: FaChartBar, label: 'Analytics', page: 'analytics' },
    { icon: FaEnvelope, label: 'Messages', page: 'messages', badge: '3' },
    { icon: FaCalendar, label: 'Calendar', page: 'calendar' },
    { icon: FaFile, label: 'Reports', page: 'reports' },
    { icon: FaCog, label: 'Settings', page: 'settings' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-indigo-900/20 dark:to-purple-900/20">
      <SEO
        title="CloudMetrics Admin Dashboard - Live SaaS Demo"
        description="Interactive SaaS admin dashboard demo with analytics KPIs, user and product management, orders tracking, calendar events, and reporting."
        keywords="admin dashboard demo, saas analytics, user management, react dashboard"
      />
      {/* Top Navigation */}
      <nav className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border-b dark:border-gray-700 sticky top-0 z-50 shadow-lg">
        <div className="px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 sm:gap-8">
              <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <FaBars className="text-xl" />
              </button>
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">CloudMetrics</h1>
              <div className="relative hidden md:block">
                <FaSearch className="absolute left-3 top-3 text-gray-400" />
                <input type="text" placeholder="Search..." className="pl-10 pr-4 py-2 w-60 lg:w-80 rounded-lg border dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-indigo-500 transition" />
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
              <motion.button
                whileTap={{ scale: 0.9, rotate: 180 }}
                onClick={() => setDarkMode(!darkMode)}
                className="relative p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition overflow-hidden group"
              >
                <motion.div
                  initial={false}
                  animate={{ rotate: darkMode ? 180 : 0, scale: darkMode ? 0 : 1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <FaSun className="text-xl text-yellow-500" />
                </motion.div>
                <motion.div
                  initial={false}
                  animate={{ rotate: darkMode ? 0 : -180, scale: darkMode ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center justify-center"
                >
                  <FaMoon className="text-xl text-indigo-500" />
                </motion.div>
              </motion.button>
              <button onClick={() => setShowNotifications(!showNotifications)} className="relative p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition">
                <FaBell className="text-lg sm:text-xl" />
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute top-0 right-0 w-4 h-4 sm:w-5 sm:h-5 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full flex items-center justify-center font-bold shadow-lg"
                >
                  {notifications.filter(n => !n.read).length}
                </motion.span>
              </button>
              <button className="hidden sm:block p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <FaCog className="text-xl" />
              </button>
              <div className="hidden sm:flex items-center gap-3 pl-4 border-l dark:border-gray-700">
                <img src="https://randomuser.me/api/portraits/men/46.jpg" alt="Admin" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full ring-2 ring-indigo-500" />
                <div className="hidden lg:block">
                  <p className="font-semibold text-sm">Admin User</p>
                  <p className="text-xs text-gray-500">admin@cloudmetrics.com</p>
                </div>
              </div>
              <Link to="/" className="flex items-center gap-2 px-2 sm:px-3 py-1.5 sm:py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition text-xs sm:text-sm">
                <FaArrowLeft /> <span className="hidden sm:inline">Back</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`w-64 bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border-r dark:border-gray-700 min-h-screen fixed left-0 top-16 bottom-0 overflow-y-auto shadow-2xl z-40 transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <nav className="p-4 space-y-1">
            {sidebarItems.map((item, i) => (
              <motion.button
                key={i}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => { setSelectedPage(item.page); setSidebarOpen(false); }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all group ${selectedPage === item.page ? 'bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-lg shadow-indigo-500/50' : 'hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 dark:hover:from-indigo-900/20 dark:hover:to-purple-900/20'}`}
              >
                <div className="flex items-center gap-3">
                  <item.icon className={`text-lg ${selectedPage === item.page ? 'text-white' : 'text-gray-600 dark:text-gray-400 group-hover:text-indigo-600'}`} />
                  <span className="font-medium text-sm">{item.label}</span>
                </div>
                {item.badge && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className={`px-2.5 py-1 text-xs font-bold rounded-full shadow-lg ${selectedPage === item.page ? 'bg-white text-indigo-600' : 'bg-gradient-to-r from-red-500 to-pink-500 text-white'}`}
                  >
                    {item.badge}
                  </motion.span>
                )}
              </motion.button>
            ))}
          </nav>
          <div className="p-4 border-t dark:border-gray-700 mt-4">
            <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-4 text-white shadow-xl">
              <h4 className="font-bold mb-2">Upgrade to Pro</h4>
              <p className="text-xs opacity-90 mb-3">Get advanced analytics & unlimited storage</p>
              <button className="w-full bg-white text-indigo-600 py-2 rounded-lg text-sm font-bold hover:bg-gray-100 transition shadow-lg">Upgrade Now</button>
            </div>
          </div>
        </aside>

        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
        )}

        {/* Main Content */}
        <main className="lg:ml-64 p-4 sm:p-6 pb-24">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold capitalize bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">{selectedPage}</h2>
              <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm sm:text-base">
                {selectedPage === 'dashboard' && "Welcome back, here's what's happening today"}
                {selectedPage === 'users' && 'Manage all registered users'}
                {selectedPage === 'orders' && 'View and manage customer orders'}
                {selectedPage === 'products' && 'Manage your product catalog'}
                {selectedPage === 'analytics' && 'Detailed analytics and insights'}
                {selectedPage === 'messages' && 'Customer messages and support tickets'}
                {selectedPage === 'calendar' && 'Schedule and upcoming events'}
                {selectedPage === 'reports' && 'Generate and download reports'}
                {selectedPage === 'settings' && 'Configure your dashboard settings'}
              </p>
            </div>
            <div className="flex gap-3">
              <select value={selectedPeriod} onChange={(e) => setSelectedPeriod(e.target.value)} className="px-3 sm:px-4 py-2 rounded-lg border dark:bg-gray-800 dark:border-gray-700 text-sm focus:ring-2 focus:ring-indigo-500 transition">
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="year">This Year</option>
              </select>
              <button className="px-3 sm:px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-lg hover:shadow-indigo-500/50 flex items-center gap-2 text-sm font-semibold transition">
                <FaDownload /> <span className="hidden sm:inline">Export</span>
              </button>
            </div>
          </div>

          {selectedPage === 'dashboard' && (
            <>
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5, boxShadow: '0 20px 25px -5px rgba(99, 102, 241, 0.3)' }}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all cursor-pointer border border-transparent hover:border-indigo-500/50"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 bg-${stat.color}-100 dark:bg-${stat.color}-900/30 rounded-lg flex items-center justify-center`}>
                    <stat.icon className={`text-2xl text-${stat.color}-600`} />
                  </div>
                  <span className={`flex items-center gap-1 text-sm font-semibold ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.trend === 'up' ? <FaArrowUp /> : <FaArrowDown />}
                    {stat.change}
                  </span>
                </div>
                <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6 mb-6">
            {/* Revenue Chart */}
            <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-shadow">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold">Revenue Overview</h3>
                  <p className="text-sm text-gray-500 mt-1">Monthly revenue comparison</p>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1 text-xs font-semibold bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 rounded-lg">Monthly</button>
                  <button className="px-3 py-1 text-xs font-semibold hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">Yearly</button>
                </div>
              </div>
              <div className="h-64 flex items-end justify-between gap-2">
                {[65, 45, 78, 52, 88, 72, 95, 68, 82, 58, 90, 75].map((height, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    whileHover={{ opacity: 0.8, scale: 1.05 }}
                    className="flex-1 bg-gradient-to-t from-indigo-600 to-indigo-400 rounded-t-lg cursor-pointer relative group"
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                      ₹{(height * 1000).toLocaleString()}
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="flex justify-between mt-4 text-xs text-gray-500">
                {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((month, i) => (
                  <span key={i}>{month}</span>
                ))}
              </div>
            </div>

            {/* Top Products */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">Top Products</h3>
                <button className="text-indigo-600 text-sm font-semibold">View All</button>
              </div>
              <div className="space-y-4">
                {topProducts.map((product, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="font-semibold mb-1">{product.name}</p>
                      <p className="text-sm text-gray-500">{product.sales} sales</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-indigo-600">{product.revenue}</p>
                      <p className="text-xs text-green-600">{product.trend}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Recent Orders Table */}
            <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">Recent Orders</h3>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                    <FaFilter />
                  </button>
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                    <FaEllipsisV />
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-semibold text-sm">Order ID</th>
                      <th className="text-left py-3 px-4 font-semibold text-sm">Customer</th>
                      <th className="text-left py-3 px-4 font-semibold text-sm">Product</th>
                      <th className="text-left py-3 px-4 font-semibold text-sm">Amount</th>
                      <th className="text-left py-3 px-4 font-semibold text-sm">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order, i) => (
                      <tr key={i} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer transition" onClick={() => setSelectedOrder(order)}>
                        <td className="py-3 px-4 font-medium text-sm">{order.id}</td>
                        <td className="py-3 px-4 text-sm">{order.customer}</td>
                        <td className="py-3 px-4 text-sm">{order.product}</td>
                        <td className="py-3 px-4 font-semibold text-sm">{order.amount}</td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            order.status === 'Completed' ? 'bg-green-100 text-green-600 dark:bg-green-900/30' :
                            order.status === 'Pending' ? 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30' :
                            'bg-blue-100 text-blue-600 dark:bg-blue-900/30'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">Recent Activity</h3>
                <button className="text-indigo-600 text-sm font-semibold">View All</button>
              </div>
              <div className="space-y-4">
                {recentActivity.map((activity, i) => (
                  <div key={i} className="flex gap-3">
                    <img src={activity.avatar} alt={activity.user} className="w-10 h-10 rounded-full" />
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{activity.user}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{activity.action}</p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
            </>
          )}

          {selectedPage !== 'dashboard' && selectedPage === 'users' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div className="flex-1 w-full sm:w-auto">
                  <div className="relative">
                    <FaSearch className="absolute left-3 top-3 text-gray-400" />
                    <input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search users..." className="w-full pl-10 pr-4 py-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600" />
                  </div>
                </div>
                <div className="flex gap-3 w-full sm:w-auto">
                  <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-4 py-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600">
                    <option>All</option>
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                  <button onClick={() => { setEditingUser(null); setShowUserModal(true); }} className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-lg flex items-center gap-2 font-semibold">
                    <FaPlus /> <span className="hidden sm:inline">Add User</span>
                  </button>
                </div>
              </div>
              <div className="hidden md:block bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th className="text-left py-4 px-6 font-semibold">User</th>
                      <th className="text-left py-4 px-6 font-semibold">Email</th>
                      <th className="text-left py-4 px-6 font-semibold">Role</th>
                      <th className="text-left py-4 px-6 font-semibold">Status</th>
                      <th className="text-left py-4 px-6 font-semibold">Joined</th>
                      <th className="text-right py-4 px-6 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.filter(u => (statusFilter === 'All' || u.status === statusFilter) && (u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase()))).map((user) => (
                      <tr key={user.id} className="border-t dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
                            <span className="font-semibold">{user.name}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-gray-600 dark:text-gray-400">{user.email}</td>
                        <td className="py-4 px-6"><span className="px-3 py-1 bg-blue-100 text-blue-600 dark:bg-blue-900/30 rounded-full text-sm font-semibold">{user.role}</span></td>
                        <td className="py-4 px-6"><span className={`px-3 py-1 rounded-full text-sm font-semibold ${user.status === 'Active' ? 'bg-green-100 text-green-600 dark:bg-green-900/30' : 'bg-gray-100 text-gray-600 dark:bg-gray-700'}`}>{user.status}</span></td>
                        <td className="py-4 px-6 text-gray-600 dark:text-gray-400">{user.joined}</td>
                        <td className="py-4 px-6">
                          <div className="flex items-center justify-end gap-2">
                            <button onClick={() => { setEditingUser(user); setShowUserModal(true); }} className="p-2 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg text-indigo-600"><FaEdit /></button>
                            <button onClick={() => handleDeleteUser(user.id)} className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg text-red-600"><FaTrash /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="md:hidden space-y-4">
                {users.filter(u => (statusFilter === 'All' || u.status === statusFilter) && (u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase()))).map((user) => (
                  <div key={user.id} className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg">
                    <div className="flex items-start gap-3 mb-3">
                      <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full" />
                      <div className="flex-1">
                        <h3 className="font-bold">{user.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{user.email}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${user.status === 'Active' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'}`}>{user.status}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                      <div><span className="text-gray-500">Role:</span> <span className="font-semibold">{user.role}</span></div>
                      <div><span className="text-gray-500">Joined:</span> <span className="font-semibold">{user.joined}</span></div>
                      <div><span className="text-gray-500">Orders:</span> <span className="font-semibold">{user.orders}</span></div>
                      <div><span className="text-gray-500">Spent:</span> <span className="font-semibold">{user.spent}</span></div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => { setEditingUser(user); setShowUserModal(true); }} className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center justify-center gap-2"><FaEdit /> Edit</button>
                      <button onClick={() => handleDeleteUser(user.id)} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"><FaTrash /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedPage === 'orders' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div className="flex-1 w-full sm:w-auto"><div className="relative"><FaSearch className="absolute left-3 top-3 text-gray-400" /><input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search orders..." className="w-full pl-10 pr-4 py-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600" /></div></div>
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-4 py-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600"><option>All</option><option>Completed</option><option>Pending</option><option>Processing</option></select>
              </div>
              <div className="hidden md:block bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden"><table className="w-full"><thead className="bg-gray-50 dark:bg-gray-700"><tr><th className="text-left py-4 px-6 font-semibold">Order ID</th><th className="text-left py-4 px-6 font-semibold">Customer</th><th className="text-left py-4 px-6 font-semibold">Product</th><th className="text-left py-4 px-6 font-semibold">Amount</th><th className="text-left py-4 px-6 font-semibold">Status</th><th className="text-left py-4 px-6 font-semibold">Date</th><th className="text-right py-4 px-6 font-semibold">Actions</th></tr></thead><tbody>{orders.filter(o => (statusFilter === 'All' || o.status === statusFilter) && (o.id.toLowerCase().includes(searchTerm.toLowerCase()) || o.customer.toLowerCase().includes(searchTerm.toLowerCase()))).map((order) => (<tr key={order.id} className="border-t dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50"><td className="py-4 px-6 font-semibold text-indigo-600">{order.id}</td><td className="py-4 px-6">{order.customer}</td><td className="py-4 px-6 text-gray-600 dark:text-gray-400">{order.product}</td><td className="py-4 px-6 font-bold text-green-600">{order.amount}</td><td className="py-4 px-6"><select value={order.status} onChange={(e) => setOrders(orders.map(o => o.id === order.id ? {...o, status: e.target.value} : o))} className={`px-3 py-1 rounded-full text-sm font-semibold border-0 ${order.status === 'Completed' ? 'bg-green-100 text-green-600' : order.status === 'Pending' ? 'bg-yellow-100 text-yellow-600' : 'bg-blue-100 text-blue-600'}`}><option>Completed</option><option>Pending</option><option>Processing</option></select></td><td className="py-4 px-6 text-gray-600 dark:text-gray-400">{order.date}</td><td className="py-4 px-6"><div className="flex items-center justify-end gap-2"><button onClick={() => setSelectedOrder(order)} className="p-2 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg text-indigo-600"><FaEye /></button><button onClick={() => setOrders(orders.filter(o => o.id !== order.id))} className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg text-red-600"><FaTrash /></button></div></td></tr>))}</tbody></table></div>
              <div className="md:hidden space-y-4">{orders.filter(o => (statusFilter === 'All' || o.status === statusFilter) && (o.id.toLowerCase().includes(searchTerm.toLowerCase()) || o.customer.toLowerCase().includes(searchTerm.toLowerCase()))).map((order) => (<div key={order.id} className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg"><div className="flex items-start justify-between mb-3"><div><h3 className="font-bold text-indigo-600">{order.id}</h3><p className="text-sm text-gray-600 dark:text-gray-400">{order.customer}</p></div><select value={order.status} onChange={(e) => setOrders(orders.map(o => o.id === order.id ? {...o, status: e.target.value} : o))} className={`px-2 py-1 rounded-full text-xs font-semibold ${order.status === 'Completed' ? 'bg-green-100 text-green-600' : order.status === 'Pending' ? 'bg-yellow-100 text-yellow-600' : 'bg-blue-100 text-blue-600'}`}><option>Completed</option><option>Pending</option><option>Processing</option></select></div><div className="grid grid-cols-2 gap-2 text-sm mb-3"><div><span className="text-gray-500">Product:</span> <span className="font-semibold">{order.product}</span></div><div><span className="text-gray-500">Amount:</span> <span className="font-semibold text-green-600">{order.amount}</span></div><div><span className="text-gray-500">Date:</span> <span className="font-semibold">{order.date}</span></div></div><div className="flex gap-2"><button onClick={() => setSelectedOrder(order)} className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center justify-center gap-2"><FaEye /> View</button><button onClick={() => setOrders(orders.filter(o => o.id !== order.id))} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"><FaTrash /></button></div></div>))}</div>
            </div>
          )}

          {selectedPage === 'messages' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div className="flex-1 w-full sm:w-auto"><div className="relative"><FaSearch className="absolute left-3 top-3 text-gray-400" /><input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search messages..." className="w-full pl-10 pr-4 py-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600" /></div></div>
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-4 py-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600"><option>All</option><option>Unread</option><option>Read</option></select>
              </div>
              <div className="space-y-4">{messages.filter(m => (statusFilter === 'All' || m.status === statusFilter) && (m.from.toLowerCase().includes(searchTerm.toLowerCase()) || m.subject.toLowerCase().includes(searchTerm.toLowerCase()))).map((msg) => (<motion.div key={msg.id} whileHover={{scale: 1.02}} className={`bg-white dark:bg-gray-800 rounded-xl p-4 sm:p-6 shadow-lg cursor-pointer ${msg.status === 'Unread' ? 'border-l-4 border-indigo-600' : ''}`} onClick={() => { setMessages(messages.map(m => m.id === msg.id ? {...m, status: 'Read'} : m)); }}><div className="flex items-start gap-4"><img src={msg.avatar} alt={msg.from} className="w-12 h-12 rounded-full" /><div className="flex-1"><div className="flex items-start justify-between mb-2"><div><h3 className="font-bold">{msg.from}</h3><p className="text-sm text-gray-600 dark:text-gray-400">{msg.subject}</p></div><div className="flex items-center gap-2"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${msg.priority === 'High' ? 'bg-red-100 text-red-600' : msg.priority === 'Medium' ? 'bg-yellow-100 text-yellow-600' : 'bg-blue-100 text-blue-600'}`}>{msg.priority}</span><button onClick={(e) => { e.stopPropagation(); setMessages(messages.filter(m => m.id !== msg.id)); }} className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg text-red-600"><FaTrash /></button></div></div><p className="text-gray-700 dark:text-gray-300 mb-2">{msg.message}</p><p className="text-xs text-gray-500">{msg.time}</p></div></div></motion.div>))}</div>
            </div>
          )}

          {selectedPage === 'products' && (
            <div className="space-y-6"><div className="flex flex-col sm:flex-row gap-4 justify-between"><div className="flex-1"><div className="relative"><FaSearch className="absolute left-3 top-3 text-gray-400" /><input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search products..." className="w-full pl-10 pr-4 py-2 rounded-lg border dark:bg-gray-700" /></div></div><button onClick={() => { setEditingProduct(null); setShowProductModal(true); }} className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-lg flex items-center gap-2 font-semibold"><FaPlus /> Add Product</button></div><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">{products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase())).map((product) => (<motion.div key={product.id} whileHover={{y: -5}} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"><div className="flex items-start justify-between mb-4"><div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold">{product.name.charAt(0)}</div><span className={`px-3 py-1 rounded-full text-xs font-semibold ${product.status === 'Active' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'}`}>{product.status}</span></div><h3 className="font-bold text-lg mb-2">{product.name}</h3><p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{product.category}</p><div className="flex items-center justify-between mb-4"><div><p className="text-2xl font-bold text-indigo-600">₹{product.price}</p><p className="text-xs text-gray-500">{product.sales} sales</p></div><div className="text-right"><p className="text-sm text-gray-600 dark:text-gray-400">Stock</p><p className="font-bold">{product.stock}</p></div></div><div className="flex gap-2"><button onClick={() => { setEditingProduct(product); setShowProductModal(true); }} className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center justify-center gap-2"><FaEdit /> Edit</button><button onClick={() => setProducts(products.filter(p => p.id !== product.id))} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"><FaTrash /></button></div></motion.div>))}</div></div>
          )}

          {selectedPage === 'analytics' && (
            <div className="space-y-6"><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">{stats.map((stat, i) => (<motion.div key={i} initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} transition={{delay: i * 0.1}} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"><div className="flex items-center justify-between mb-4"><div className={`w-12 h-12 bg-${stat.color}-100 dark:bg-${stat.color}-900/30 rounded-lg flex items-center justify-center`}><stat.icon className={`text-2xl text-${stat.color}-600`} /></div><span className={`flex items-center gap-1 text-sm font-semibold ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>{stat.trend === 'up' ? <FaArrowUp /> : <FaArrowDown />}{stat.change}</span></div><h3 className="text-3xl font-bold mb-1">{stat.value}</h3><p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p></motion.div>))}</div><div className="grid lg:grid-cols-2 gap-6"><div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"><h3 className="text-xl font-bold mb-6">Revenue Trend</h3><div className="h-64 flex items-end justify-between gap-2">{[65, 45, 78, 52, 88, 72, 95, 68, 82, 58, 90, 75].map((height, i) => (<motion.div key={i} initial={{height: 0}} animate={{height: `${height}%`}} transition={{delay: i * 0.1, duration: 0.5}} className="flex-1 bg-gradient-to-t from-indigo-600 to-indigo-400 rounded-t-lg" />))}</div></div><div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"><h3 className="text-xl font-bold mb-6">Top Categories</h3><div className="space-y-4">{[{name: 'Subscriptions', value: 65, color: 'indigo'}, {name: 'Services', value: 45, color: 'purple'}, {name: 'Products', value: 78, color: 'pink'}].map((cat, i) => (<div key={i}><div className="flex items-center justify-between mb-2"><span className="font-semibold">{cat.name}</span><span className="text-sm text-gray-600">{cat.value}%</span></div><div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2"><motion.div initial={{width: 0}} animate={{width: `${cat.value}%`}} transition={{delay: i * 0.2}} className={`h-2 bg-gradient-to-r from-${cat.color}-600 to-${cat.color}-400 rounded-full`} /></div></div>))}</div></div></div></div>
          )}

          {selectedPage === 'calendar' && (
            <div className="space-y-6"><div className="flex flex-col lg:flex-row gap-6"><div className="flex-1 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"><div className="flex items-center justify-between mb-6"><button onClick={() => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() - 1)))} className="px-4 py-2 border dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">&larr; Prev</button><h3 className="text-2xl font-bold">{currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</h3><button onClick={() => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() + 1)))} className="px-4 py-2 border dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">Next &rarr;</button></div><div className="grid grid-cols-7 gap-2 mb-2">{['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (<div key={day} className="text-center font-semibold text-sm py-2">{day}</div>))}</div><div className="grid grid-cols-7 gap-2">{Array.from({length: 35}, (_, i) => {const firstDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay(); const day = i - firstDay + 1; const dateStr = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`; const dayEvents = events.filter(e => e.date === dateStr); const isToday = new Date().toDateString() === new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day).toDateString(); return (<div key={i} onClick={() => { if (day > 0 && day <= new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate()) { setSelectedDate(dateStr); setShowEventModal(true); setEditingEvent(null); }}} className={`min-h-20 p-2 rounded-lg text-sm cursor-pointer ${day < 1 || day > new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate() ? 'text-gray-400 bg-gray-50 dark:bg-gray-900' : 'hover:bg-indigo-50 dark:hover:bg-indigo-900/20'} ${isToday ? 'bg-indigo-600 text-white font-bold' : ''}`}><div className="font-semibold mb-1">{day > 0 && day <= new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate() ? day : ''}</div>{dayEvents.map(event => (<div key={event.id} onClick={(e) => { e.stopPropagation(); setEditingEvent(event); setShowEventModal(true); }} className={`text-xs px-2 py-1 rounded mb-1 bg-${event.color}-100 text-${event.color}-600 dark:bg-${event.color}-900/30 truncate hover:bg-${event.color}-200`}>{event.title}</div>))}</div>);})}</div></div><div className="lg:w-80 space-y-4"><div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"><div className="flex items-center justify-between mb-4"><h3 className="text-xl font-bold">Upcoming Events</h3><button onClick={() => { setSelectedDate(new Date().toISOString().split('T')[0]); setEditingEvent(null); setShowEventModal(true); }} className="px-3 py-1 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm flex items-center gap-1"><FaPlus /> Add</button></div><div className="space-y-3">{events.sort((a, b) => new Date(a.date) - new Date(b.date)).slice(0, 5).map(event => (<div key={event.id} className="p-3 border dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer" onClick={() => { setEditingEvent(event); setShowEventModal(true); }}><div className="flex items-start justify-between"><div className="flex-1"><h4 className="font-semibold mb-1">{event.title}</h4><p className="text-xs text-gray-600 dark:text-gray-400">{new Date(event.date).toLocaleDateString()} at {event.time}</p></div><span className={`px-2 py-1 rounded text-xs font-semibold bg-${event.color}-100 text-${event.color}-600 dark:bg-${event.color}-900/30`}>{event.type}</span></div></div>))}</div></div><div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"><h3 className="text-xl font-bold mb-4">Event Types</h3><div className="space-y-2">{[{type: 'meeting', color: 'blue', count: events.filter(e => e.type === 'meeting').length}, {type: 'event', color: 'purple', count: events.filter(e => e.type === 'event').length}, {type: 'call', color: 'green', count: events.filter(e => e.type === 'call').length}, {type: 'deadline', color: 'red', count: events.filter(e => e.type === 'deadline').length}].map(item => (<div key={item.type} className="flex items-center justify-between"><div className="flex items-center gap-2"><div className={`w-3 h-3 rounded-full bg-${item.color}-600`} /><span className="capitalize">{item.type}</span></div><span className="font-bold">{item.count}</span></div>))}</div></div></div></div></div>
          )}

          {selectedPage === 'reports' && (
            <div className="space-y-6"><div className="grid md:grid-cols-3 gap-6">{[{title: 'Sales Report', desc: 'Monthly sales data', icon: FaChartLine, color: 'indigo'}, {title: 'User Report', desc: 'User activity data', icon: FaUsers, color: 'purple'}, {title: 'Revenue Report', desc: 'Financial overview', icon: FaDollarSign, color: 'green'}].map((report, i) => (<motion.div key={i} whileHover={{scale: 1.05}} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg cursor-pointer"><div className={`w-16 h-16 bg-${report.color}-100 dark:bg-${report.color}-900/30 rounded-xl flex items-center justify-center mb-4`}><report.icon className={`text-3xl text-${report.color}-600`} /></div><h3 className="text-xl font-bold mb-2">{report.title}</h3><p className="text-gray-600 dark:text-gray-400 mb-4">{report.desc}</p><button className="w-full px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-lg flex items-center justify-center gap-2 font-semibold"><FaDownload /> Download</button></motion.div>))}</div></div>
          )}

          {selectedPage === 'settings' && (
            <div className="space-y-6"><div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"><h3 className="text-xl font-bold mb-6">General Settings</h3><div className="space-y-4"><div><label className="block text-sm font-semibold mb-2">Company Name</label><input defaultValue="CloudMetrics" className="w-full px-4 py-2 rounded-lg border dark:bg-gray-700" /></div><div><label className="block text-sm font-semibold mb-2">Email</label><input type="email" defaultValue="admin@cloudmetrics.com" className="w-full px-4 py-2 rounded-lg border dark:bg-gray-700" /></div><div><label className="block text-sm font-semibold mb-2">Timezone</label><select className="w-full px-4 py-2 rounded-lg border dark:bg-gray-700"><option>UTC +5:30 (IST)</option><option>UTC +0:00 (GMT)</option></select></div><button className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold">Save Changes</button></div></div><div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"><h3 className="text-xl font-bold mb-6">Notifications</h3><div className="space-y-4">{['Email Notifications', 'Push Notifications', 'SMS Alerts'].map((item, i) => (<label key={i} className="flex items-center justify-between cursor-pointer"><span>{item}</span><input type="checkbox" defaultChecked className="w-5 h-5 text-indigo-600 rounded" /></label>))}</div></div></div>
          )}

          {selectedPage !== 'dashboard' && selectedPage !== 'users' && selectedPage !== 'orders' && selectedPage !== 'messages' && selectedPage !== 'products' && selectedPage !== 'analytics' && selectedPage !== 'calendar' && selectedPage !== 'reports' && selectedPage !== 'settings' && (
            <div className="bg-white dark:bg-gray-800 rounded-xl p-12 shadow-lg text-center">
              <div className="max-w-md mx-auto">
                <div className="w-20 h-20 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  {sidebarItems.find(item => item.page === selectedPage)?.icon && (
                    <span className="text-4xl text-indigo-600">
                      {(() => {
                        const Icon = sidebarItems.find(item => item.page === selectedPage).icon;
                        return <Icon />;
                      })()}
                    </span>
                  )}
                </div>
                <h3 className="text-2xl font-bold mb-2 capitalize">{selectedPage} Page</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  This is the {selectedPage} section. Content for this page will be displayed here.
                </p>
                <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition">
                  Explore Features
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Footer */}
      <footer className="fixed bottom-0 left-64 right-0 bg-white dark:bg-gray-800 border-t dark:border-gray-700 py-4 z-30">
        <div className="px-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">© 2024 CloudMetrics. All rights reserved.</p>
              <p className="text-xs text-gray-500 mt-1">Built by Nirav Patel</p>
            </div>
            <div className="flex gap-6 text-sm text-gray-600 dark:text-gray-400">
              <button type="button" onClick={() => toast('Privacy Policy (demo modal placeholder)')} className="hover:text-indigo-600 transition">Privacy Policy</button>
              <button type="button" onClick={() => toast('Terms of Service (demo modal placeholder)')} className="hover:text-indigo-600 transition">Terms of Service</button>
              <button type="button" onClick={() => setSelectedPage('messages')} className="hover:text-indigo-600 transition">Support</button>
            </div>
          </div>
        </div>
      </footer>

      {/* Notifications Dropdown */}
      <AnimatePresence>
        {showNotifications && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              onClick={() => setShowNotifications(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="fixed top-20 right-6 w-96 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border dark:border-gray-700 z-50 overflow-hidden"
            >
              <div className="p-4 border-b dark:border-gray-700 flex items-center justify-between">
                <h3 className="font-bold text-lg">Notifications</h3>
                <button onClick={() => setShowNotifications(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
                  <FaTimes />
                </button>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {notifications.map((notif) => (
                  <div key={notif.id} className={`p-4 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer transition ${!notif.read ? 'bg-indigo-50 dark:bg-indigo-900/10' : ''}`}>
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                        notif.type === 'success' ? 'bg-green-100 text-green-600' :
                        notif.type === 'warning' ? 'bg-yellow-100 text-yellow-600' :
                        notif.type === 'error' ? 'bg-red-100 text-red-600' :
                        'bg-blue-100 text-blue-600'
                      }`}>
                        {notif.type === 'success' && <FaCheckCircle />}
                        {notif.type === 'warning' && <FaClock />}
                        {notif.type === 'error' && <FaExclamationTriangle />}
                        {notif.type === 'info' && <FaBell />}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-sm mb-1">{notif.title}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">{notif.message}</p>
                        <p className="text-xs text-gray-500">{notif.time}</p>
                      </div>
                      {!notif.read && <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>}
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-3 border-t dark:border-gray-700 text-center">
                <button className="text-sm text-indigo-600 font-semibold hover:underline">Mark all as read</button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Order Details Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedOrder(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-gray-800 rounded-2xl max-w-2xl w-full p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold">Order Details</h3>
                <button onClick={() => setSelectedOrder(null)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                  <FaTimes className="text-xl" />
                </button>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Order ID</p>
                    <p className="font-semibold">{selectedOrder.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Date</p>
                    <p className="font-semibold">{selectedOrder.date}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Customer</p>
                    <p className="font-semibold">{selectedOrder.customer}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Amount</p>
                    <p className="font-semibold text-green-600">{selectedOrder.amount}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Product</p>
                    <p className="font-semibold">{selectedOrder.product}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Status</p>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                      selectedOrder.status === 'Completed' ? 'bg-green-100 text-green-600' :
                      selectedOrder.status === 'Pending' ? 'bg-yellow-100 text-yellow-600' :
                      'bg-blue-100 text-blue-600'
                    }`}>
                      {selectedOrder.status}
                    </span>
                  </div>
                </div>
                <div className="flex gap-3 pt-4">
                  <button className="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition">View Invoice</button>
                  <button className="flex-1 border-2 border-indigo-600 text-indigo-600 py-3 rounded-lg font-semibold hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition">Contact Customer</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* User Modal */}
      <AnimatePresence>
        {showUserModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowUserModal(false)}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} onClick={(e) => e.stopPropagation()} className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full p-6 shadow-2xl">
              <h3 className="text-2xl font-bold mb-4">{editingUser ? 'Edit User' : 'Add New User'}</h3>
              <form onSubmit={(e) => { e.preventDefault(); const formData = new FormData(e.target); handleSaveUser({ name: formData.get('name'), email: formData.get('email'), role: formData.get('role'), status: formData.get('status'), joined: new Date().toISOString().split('T')[0], orders: 0, spent: '₹0' }); }}>
                <div className="space-y-4">
                  <div><label className="block text-sm font-semibold mb-2">Name</label><input name="name" defaultValue={editingUser?.name} required className="w-full px-4 py-2 rounded-lg border dark:bg-gray-700" /></div>
                  <div><label className="block text-sm font-semibold mb-2">Email</label><input name="email" type="email" defaultValue={editingUser?.email} required className="w-full px-4 py-2 rounded-lg border dark:bg-gray-700" /></div>
                  <div><label className="block text-sm font-semibold mb-2">Role</label><select name="role" defaultValue={editingUser?.role || 'User'} className="w-full px-4 py-2 rounded-lg border dark:bg-gray-700"><option>User</option><option>Admin</option><option>Moderator</option></select></div>
                  <div><label className="block text-sm font-semibold mb-2">Status</label><select name="status" defaultValue={editingUser?.status || 'Active'} className="w-full px-4 py-2 rounded-lg border dark:bg-gray-700"><option>Active</option><option>Inactive</option></select></div>
                </div>
                <div className="flex gap-3 mt-6"><button type="button" onClick={() => setShowUserModal(false)} className="flex-1 px-4 py-2 border-2 border-gray-300 dark:border-gray-600 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-700">Cancel</button><button type="submit" className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700">Save</button></div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Event Modal */}
      <AnimatePresence>
        {showEventModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowEventModal(false)}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} onClick={(e) => e.stopPropagation()} className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-4"><h3 className="text-2xl font-bold">{editingEvent ? 'Edit Event' : 'Add New Event'}</h3>{editingEvent && (<button onClick={() => { setEvents(events.filter(e => e.id !== editingEvent.id)); setShowEventModal(false); }} className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg text-red-600"><FaTrash /></button>)}</div>
              <form onSubmit={(e) => { e.preventDefault(); const formData = new FormData(e.target); const eventData = { title: formData.get('title'), date: formData.get('date'), time: formData.get('time'), type: formData.get('type'), color: formData.get('type') === 'meeting' ? 'blue' : formData.get('type') === 'event' ? 'purple' : formData.get('type') === 'call' ? 'green' : 'red' }; if (editingEvent) { setEvents(events.map(ev => ev.id === editingEvent.id ? { ...eventData, id: editingEvent.id } : ev)); } else { setEvents([...events, { ...eventData, id: Date.now() }]); } setShowEventModal(false); setEditingEvent(null); }}>
                <div className="space-y-4">
                  <div><label className="block text-sm font-semibold mb-2">Event Title</label><input name="title" defaultValue={editingEvent?.title} required className="w-full px-4 py-2 rounded-lg border dark:bg-gray-700" placeholder="Team Meeting" /></div>
                  <div><label className="block text-sm font-semibold mb-2">Date</label><input name="date" type="date" defaultValue={editingEvent?.date || selectedDate} required className="w-full px-4 py-2 rounded-lg border dark:bg-gray-700" /></div>
                  <div><label className="block text-sm font-semibold mb-2">Time</label><input name="time" type="time" defaultValue={editingEvent?.time} required className="w-full px-4 py-2 rounded-lg border dark:bg-gray-700" /></div>
                  <div><label className="block text-sm font-semibold mb-2">Event Type</label><select name="type" defaultValue={editingEvent?.type || 'meeting'} className="w-full px-4 py-2 rounded-lg border dark:bg-gray-700"><option value="meeting">Meeting</option><option value="event">Event</option><option value="call">Call</option><option value="deadline">Deadline</option></select></div>
                </div>
                <div className="flex gap-3 mt-6"><button type="button" onClick={() => setShowEventModal(false)} className="flex-1 px-4 py-2 border-2 border-gray-300 dark:border-gray-600 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-700">Cancel</button><button type="submit" className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700">Save</button></div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboardDemo;
