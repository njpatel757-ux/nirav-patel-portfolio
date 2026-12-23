import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaUsers, FaDollarSign, FaShoppingBag, FaChartLine, FaBell, FaSearch, FaCog, FaSignOutAlt, FaEllipsisV, FaArrowUp, FaArrowDown, FaDownload, FaFilter, FaHome, FaBox, FaChartBar, FaEnvelope, FaCalendar, FaFile, FaTimes, FaCheckCircle, FaClock, FaExclamationTriangle } from 'react-icons/fa';

const AdminDashboardDemo = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const [selectedPage, setSelectedPage] = useState('dashboard');
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const stats = [
    { icon: FaUsers, label: 'Total Users', value: '12,458', change: '+12%', trend: 'up', color: 'blue' },
    { icon: FaDollarSign, label: 'Revenue', value: '₹8.5L', change: '+23%', trend: 'up', color: 'green' },
    { icon: FaShoppingBag, label: 'Orders', value: '3,842', change: '+8%', trend: 'up', color: 'purple' },
    { icon: FaChartLine, label: 'Growth', value: '45%', change: '-5%', trend: 'down', color: 'orange' }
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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Top Navigation */}
      <nav className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border-b dark:border-gray-700 sticky top-0 z-50 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <h1 className="text-2xl font-bold text-indigo-600">CloudMetrics</h1>
              <div className="relative hidden md:block">
                <FaSearch className="absolute left-3 top-3 text-gray-400" />
                <input type="text" placeholder="Search..." className="pl-10 pr-4 py-2 w-80 rounded-lg border dark:bg-gray-700 dark:border-gray-600" />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button onClick={() => setShowNotifications(!showNotifications)} className="relative p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition">
                <FaBell className="text-xl" />
                <span className="absolute top-1 right-1 w-5 h-5 bg-red-600 text-white text-xs rounded-full flex items-center justify-center font-bold">{notifications.filter(n => !n.read).length}</span>
              </button>
              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <FaCog className="text-xl" />
              </button>
              <div className="flex items-center gap-3 pl-4 border-l dark:border-gray-700">
                <img src="https://randomuser.me/api/portraits/men/46.jpg" alt="Admin" className="w-10 h-10 rounded-full" />
                <div className="hidden md:block">
                  <p className="font-semibold text-sm">Admin User</p>
                  <p className="text-xs text-gray-500">admin@cloudmetrics.com</p>
                </div>
              </div>
              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <FaSignOutAlt className="text-xl" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white dark:bg-gray-800 border-r dark:border-gray-700 min-h-screen fixed left-0 top-16 bottom-0 overflow-y-auto shadow-xl">
          <nav className="p-4 space-y-1">
            {sidebarItems.map((item, i) => (
              <motion.button
                key={i}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedPage(item.page)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition group ${selectedPage === item.page ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}
              >
                <div className="flex items-center gap-3">
                  <item.icon className={selectedPage === item.page ? 'text-white' : 'text-gray-600 dark:text-gray-400 group-hover:text-indigo-600'} />
                  <span className="font-medium">{item.label}</span>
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
            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl p-4 text-white">
              <h4 className="font-bold mb-2">Upgrade to Pro</h4>
              <p className="text-xs opacity-90 mb-3">Get advanced analytics & unlimited storage</p>
              <button className="w-full bg-white text-indigo-600 py-2 rounded-lg text-sm font-bold hover:bg-gray-100 transition">Upgrade Now</button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="ml-64 p-6 pb-24">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold capitalize">{selectedPage}</h2>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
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
              <select value={selectedPeriod} onChange={(e) => setSelectedPeriod(e.target.value)} className="px-4 py-2 rounded-lg border dark:bg-gray-800 dark:border-gray-700">
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="year">This Year</option>
              </select>
              <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center gap-2">
                <FaDownload /> Export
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
                whileHover={{ y: -5, shadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all cursor-pointer border border-transparent hover:border-indigo-500"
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

          {selectedPage !== 'dashboard' && (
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
              <a href="#" className="hover:text-indigo-600 transition">Privacy Policy</a>
              <a href="#" className="hover:text-indigo-600 transition">Terms of Service</a>
              <a href="#" className="hover:text-indigo-600 transition">Support</a>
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
    </div>
  );
};

export default AdminDashboardDemo;
