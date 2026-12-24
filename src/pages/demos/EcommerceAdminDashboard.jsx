import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaShoppingBag, FaBox, FaShoppingCart, FaUsers, FaChartLine, FaBell, FaSignOutAlt, FaSearch, FaPlus, FaEdit, FaTrash, FaEye, FaArrowUp, FaArrowDown, FaDownload, FaBars, FaTimes } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';

const EcommerceAdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [editItem, setEditItem] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleExport = () => {
    let data = [];
    if (activeTab === 'orders') {
      data = orders.map(order => ({
        'Order ID': order.id,
        'Customer': order.customer,
        'Items': order.items,
        'Amount': order.amount,
        'Status': order.status,
        'Date': order.date
      }));
    } else if (activeTab === 'products') {
      data = products.map(product => ({
        'ID': product.id,
        'Name': product.name,
        'Category': product.category,
        'Price': product.price,
        'Stock': product.stock,
        'Sales': product.sales
      }));
    } else if (activeTab === 'customers') {
      data = customers.map(customer => ({
        'ID': customer.id,
        'Name': customer.name,
        'Email': customer.email,
        'Orders': customer.orders,
        'Total Spent': customer.spent,
        'Joined': customer.joined
      }));
    }
    
    if (data.length > 0) {
      const csv = [
        Object.keys(data[0]).join(','),
        ...data.map(row => Object.values(row).join(','))
      ].join('\n');
      
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${activeTab}-${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
    }
  };

  useEffect(() => {
    const isAuthenticated = sessionStorage.getItem('ecommerceAdminAuth');
    if (!isAuthenticated) {
      navigate('/demos/ecommerce-admin-login', { replace: true });
    }
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.removeItem('ecommerceAdminAuth');
    navigate('/demos/ecommerce-admin-login', { replace: true });
  };

  const stats = [
    { label: 'Total Sales', value: '₹2,45,680', change: '+18%', trend: 'up', color: 'from-purple-500 to-pink-500', icon: FaChartLine },
    { label: 'Orders', value: '156', change: '+12%', trend: 'up', color: 'from-blue-500 to-cyan-500', icon: FaShoppingCart },
    { label: 'Products', value: '89', change: '+5', trend: 'up', color: 'from-green-500 to-emerald-500', icon: FaBox },
    { label: 'Customers', value: '1,247', change: '+23%', trend: 'up', color: 'from-orange-500 to-red-500', icon: FaUsers }
  ];

  const orders = [
    { id: '#ORD-5678', customer: 'Priya Sharma', items: 'Summer Dress, Handbag', amount: '₹3,450', status: 'Processing', date: '2024-03-08' },
    { id: '#ORD-5679', customer: 'Amit Kumar', items: 'Sneakers, T-Shirt x2', amount: '₹4,200', status: 'Shipped', date: '2024-03-08' },
    { id: '#ORD-5680', customer: 'Neha Patel', items: 'Jeans, Belt', amount: '₹2,890', status: 'Delivered', date: '2024-03-07' },
    { id: '#ORD-5681', customer: 'Rahul Singh', items: 'Jacket, Scarf', amount: '₹5,670', status: 'Pending', date: '2024-03-08' }
  ];

  const products = [
    { id: 1, name: 'Summer Dress', category: 'Women', price: '₹1,899', stock: 45, sales: 234, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=200&q=80' },
    { id: 2, name: 'Denim Jeans', category: 'Men', price: '₹2,499', stock: 12, sales: 189, image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=200&q=80' },
    { id: 3, name: 'Sneakers', category: 'Footwear', price: '₹3,999', stock: 8, sales: 156, image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=200&q=80' },
    { id: 4, name: 'Leather Handbag', category: 'Accessories', price: '₹4,599', stock: 23, sales: 98, image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=200&q=80' }
  ];

  const customers = [
    { id: 1, name: 'Priya Sharma', email: 'priya@example.com', orders: 12, spent: '₹45,670', joined: 'Jan 2024' },
    { id: 2, name: 'Amit Kumar', email: 'amit@example.com', orders: 8, spent: '₹32,450', joined: 'Feb 2024' },
    { id: 3, name: 'Neha Patel', email: 'neha@example.com', orders: 15, spent: '₹56,890', joined: 'Dec 2023' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl shadow-luxury sticky top-0 z-50 border-b border-gray-200/50 dark:border-gray-700/50">
        <div className="flex items-center justify-between px-4 sm:px-8 py-5">
          <div className="flex items-center gap-3 sm:gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
              {sidebarOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
            </button>
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
              <FaShoppingBag className="text-lg sm:text-2xl text-white" />
            </div>
            <div>
              <h1 className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">StyleHub</h1>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium hidden sm:block">E-commerce Management</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="relative hidden md:block">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" placeholder="Search products..." className="pl-12 pr-6 py-3 bg-gray-100 dark:bg-gray-800 border-0 rounded-2xl w-60 lg:w-80 focus:ring-2 focus:ring-purple-500 transition-all" />
            </div>
            <button onClick={handleExport} className="hidden sm:flex items-center gap-2 px-4 py-3 bg-purple-600 text-white rounded-2xl hover:bg-purple-700 font-semibold text-sm">
              <FaDownload /> Export
            </button>
            <button className="relative p-2 sm:p-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-2xl transition-all">
              <FaBell className="text-lg sm:text-xl text-gray-600 dark:text-gray-300" />
              <span className="absolute top-1 right-1 sm:top-2 sm:right-2 w-2 sm:w-2.5 h-2 sm:h-2.5 bg-red-500 rounded-full ring-2 ring-white dark:ring-gray-900"></span>
            </button>
            <button onClick={handleLogout} className="flex items-center gap-2 px-3 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all text-sm sm:text-base">
              <FaSignOutAlt /> <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex relative">
        {/* Mobile Overlay */}
        {sidebarOpen && <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/50 z-40 lg:hidden" />}
        
        {/* Sidebar */}
        <div className={`fixed lg:sticky top-0 lg:top-[89px] left-0 w-72 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl h-screen lg:h-[calc(100vh-89px)] shadow-luxury border-r border-gray-200/50 dark:border-gray-700/50 z-50 lg:z-auto transition-transform duration-200 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
          <nav className="p-6 space-y-2 mt-20 lg:mt-0">
            {[
              { id: 'overview', icon: FaChartLine, label: 'Overview', gradient: 'from-blue-500 to-cyan-500' },
              { id: 'orders', icon: FaShoppingCart, label: 'Orders', gradient: 'from-purple-500 to-pink-500', badge: '156' },
              { id: 'products', icon: FaBox, label: 'Products', gradient: 'from-green-500 to-emerald-500', badge: '89' },
              { id: 'customers', icon: FaUsers, label: 'Customers', gradient: 'from-orange-500 to-red-500', badge: '1247' }
            ].map(item => (
              <button key={item.id} onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }} className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl font-semibold transition-all duration-300 ${activeTab === item.id ? `bg-gradient-to-r ${item.gradient} text-white shadow-lg transform scale-105` : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'}`}>
                <div className="flex items-center gap-4">
                  <item.icon className="text-xl" /> {item.label}
                </div>
                {item.badge && <span className="px-2 py-1 bg-white/20 text-white text-xs rounded-lg font-bold">{item.badge}</span>}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {activeTab === 'overview' && (
            <div>
              <div className="mb-8">
                <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Dashboard Overview</h2>
                <p className="text-gray-600 dark:text-gray-400">Track your store performance</p>
              </div>
              
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8">
                {stats.map((stat, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="relative overflow-hidden bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-luxury hover:shadow-premium transition-all duration-300 border border-gray-100 dark:border-gray-700">
                    <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.color} opacity-10 rounded-full -mr-16 -mt-16`}></div>
                    <div className="relative">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                          <stat.icon className="text-white text-xl" />
                        </div>
                        <span className={`flex items-center gap-1 text-sm font-bold ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                          {stat.trend === 'up' ? <FaArrowUp /> : <FaArrowDown />} {stat.change}
                        </span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm font-medium mb-1">{stat.label}</p>
                      <p className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-luxury border border-gray-100 dark:border-gray-700">
                  <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Recent Orders</h3>
                  <div className="space-y-4">
                    {orders.slice(0, 3).map(order => (
                      <div key={order.id} className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl hover:shadow-md transition-all">
                        <div>
                          <p className="font-bold text-gray-900 dark:text-white">{order.id}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{order.customer}</p>
                        </div>
                        <span className={`px-4 py-2 rounded-xl text-xs font-bold ${order.status === 'Delivered' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : order.status === 'Shipped' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'}`}>
                          {order.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-luxury border border-gray-100 dark:border-gray-700">
                  <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Top Products</h3>
                  <div className="space-y-4">
                    {products.slice(0, 3).map(product => (
                      <div key={product.id} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl hover:shadow-md transition-all">
                        <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded-xl" />
                        <div className="flex-1">
                          <p className="font-bold text-gray-900 dark:text-white">{product.name}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{product.sales} sales</p>
                        </div>
                        <p className="font-bold text-purple-600">{product.price}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 mb-6 sm:mb-8">
                <div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-1 sm:mb-2">Orders Management</h2>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Manage customer orders</p>
                </div>
                <button onClick={() => { setModalType('order'); setEditItem(null); setShowModal(true); }} className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-2xl font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all text-sm sm:text-base">
                  <FaPlus /> New Order
                </button>
              </div>

              <div className="hidden lg:block bg-white dark:bg-gray-800 rounded-3xl shadow-luxury overflow-hidden border border-gray-100 dark:border-gray-700">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-900">
                    <tr>
                      <th className="px-8 py-5 text-left font-bold text-gray-900 dark:text-white">Order ID</th>
                      <th className="px-8 py-5 text-left font-bold text-gray-900 dark:text-white">Customer</th>
                      <th className="px-8 py-5 text-left font-bold text-gray-900 dark:text-white">Items</th>
                      <th className="px-8 py-5 text-left font-bold text-gray-900 dark:text-white">Amount</th>
                      <th className="px-8 py-5 text-left font-bold text-gray-900 dark:text-white">Status</th>
                      <th className="px-8 py-5 text-left font-bold text-gray-900 dark:text-white">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map(order => (
                      <tr key={order.id} className="border-t border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900 transition-all">
                        <td className="px-8 py-5 font-bold text-gray-900 dark:text-white">{order.id}</td>
                        <td className="px-8 py-5 text-gray-700 dark:text-gray-300">{order.customer}</td>
                        <td className="px-8 py-5 text-sm text-gray-600 dark:text-gray-400">{order.items}</td>
                        <td className="px-8 py-5 font-bold text-gray-900 dark:text-white">{order.amount}</td>
                        <td className="px-8 py-5">
                          <span className={`px-4 py-2 rounded-xl text-xs font-bold ${
                            order.status === 'Delivered' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                            order.status === 'Shipped' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                            order.status === 'Processing' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' :
                            'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="px-8 py-5">
                          <div className="flex gap-2">
                            <button className="p-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl transition-all"><FaEye className="text-blue-600" /></button>
                            <button onClick={() => { setModalType('order'); setEditItem(order); setShowModal(true); }} className="p-2 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-xl transition-all"><FaEdit className="text-purple-600" /></button>
                            <button className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all"><FaTrash className="text-red-600" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="lg:hidden space-y-4">
                {orders.map(order => (
                  <div key={order.id} className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-gray-100 dark:border-gray-700">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-bold text-lg">{order.id}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{order.customer}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-lg text-xs font-bold ${
                        order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                        order.status === 'Shipped' ? 'bg-blue-100 text-blue-700' :
                        order.status === 'Processing' ? 'bg-purple-100 text-purple-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                    <p className="text-sm mb-2 text-gray-600 dark:text-gray-400">{order.items}</p>
                    <p className="text-xl font-bold text-purple-600 mb-4">{order.amount}</p>
                    <div className="flex gap-2">
                      <button className="flex-1 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-blue-600 text-sm font-semibold">View</button>
                      <button className="flex-1 p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-purple-600 text-sm font-semibold">Edit</button>
                      <button className="flex-1 p-2 bg-red-50 dark:bg-red-900/20 rounded-lg text-red-600 text-sm font-semibold">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 mb-6 sm:mb-8">
                <div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-1 sm:mb-2">Products Management</h2>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Manage your inventory</p>
                </div>
                <button onClick={() => { setModalType('product'); setEditItem(null); setShowModal(true); }} className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all text-sm sm:text-base">
                  <FaPlus /> Add Product
                </button>
              </div>

              <div className="hidden lg:block bg-white dark:bg-gray-800 rounded-3xl shadow-luxury overflow-hidden border border-gray-100 dark:border-gray-700">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-900">
                    <tr>
                      <th className="px-8 py-5 text-left font-bold text-gray-900 dark:text-white">Product</th>
                      <th className="px-8 py-5 text-left font-bold text-gray-900 dark:text-white">Category</th>
                      <th className="px-8 py-5 text-left font-bold text-gray-900 dark:text-white">Price</th>
                      <th className="px-8 py-5 text-left font-bold text-gray-900 dark:text-white">Stock</th>
                      <th className="px-8 py-5 text-left font-bold text-gray-900 dark:text-white">Sales</th>
                      <th className="px-8 py-5 text-left font-bold text-gray-900 dark:text-white">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(product => (
                      <tr key={product.id} className="border-t border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900 transition-all">
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-4">
                            <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded-xl" />
                            <div>
                              <p className="font-bold text-gray-900 dark:text-white">{product.name}</p>
                              <p className="text-sm text-gray-600 dark:text-gray-400">ID: {product.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-5 text-gray-700 dark:text-gray-300">{product.category}</td>
                        <td className="px-8 py-5 font-bold text-gray-900 dark:text-white">{product.price}</td>
                        <td className="px-8 py-5">
                          <span className={`px-4 py-2 rounded-xl text-xs font-bold ${product.stock > 20 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : product.stock > 10 ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
                            {product.stock} units
                          </span>
                        </td>
                        <td className="px-8 py-5 text-gray-700 dark:text-gray-300">{product.sales} sold</td>
                        <td className="px-8 py-5">
                          <div className="flex gap-2">
                            <button className="p-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl transition-all"><FaEye className="text-blue-600" /></button>
                            <button onClick={() => { setModalType('product'); setEditItem(product); setShowModal(true); }} className="p-2 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-xl transition-all"><FaEdit className="text-purple-600" /></button>
                            <button className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all"><FaTrash className="text-red-600" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="lg:hidden space-y-4">
                {products.map(product => (
                  <div key={product.id} className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg border border-gray-100 dark:border-gray-700">
                    <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
                    <div className="p-4">
                      <h3 className="font-bold text-lg mb-1">{product.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{product.category}</p>
                      <div className="flex justify-between items-center mb-4">
                        <p className="text-2xl font-bold text-purple-600">{product.price}</p>
                        <span className={`px-3 py-1 rounded-lg text-xs font-bold ${product.stock > 20 ? 'bg-green-100 text-green-700' : product.stock > 10 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                          {product.stock} units
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{product.sales} sold</p>
                      <div className="flex gap-2">
                        <button className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm font-semibold">Edit</button>
                        <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"><FaTrash /></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'customers' && (
            <div>
              <div className="mb-6 sm:mb-8">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-1 sm:mb-2">Customer Management</h2>
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">View and manage customers</p>
              </div>

              <div className="hidden lg:block bg-white dark:bg-gray-800 rounded-3xl shadow-luxury overflow-hidden border border-gray-100 dark:border-gray-700">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-900">
                    <tr>
                      <th className="px-8 py-5 text-left font-bold text-gray-900 dark:text-white">Name</th>
                      <th className="px-8 py-5 text-left font-bold text-gray-900 dark:text-white">Email</th>
                      <th className="px-8 py-5 text-left font-bold text-gray-900 dark:text-white">Orders</th>
                      <th className="px-8 py-5 text-left font-bold text-gray-900 dark:text-white">Total Spent</th>
                      <th className="px-8 py-5 text-left font-bold text-gray-900 dark:text-white">Joined</th>
                      <th className="px-8 py-5 text-left font-bold text-gray-900 dark:text-white">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customers.map(customer => (
                      <tr key={customer.id} className="border-t border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900 transition-all">
                        <td className="px-8 py-5 font-bold text-gray-900 dark:text-white">{customer.name}</td>
                        <td className="px-8 py-5 text-gray-600 dark:text-gray-400">{customer.email}</td>
                        <td className="px-8 py-5 text-gray-700 dark:text-gray-300">{customer.orders}</td>
                        <td className="px-8 py-5 font-bold text-green-600">{customer.spent}</td>
                        <td className="px-8 py-5 text-gray-600 dark:text-gray-400">{customer.joined}</td>
                        <td className="px-8 py-5">
                          <button className="p-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl transition-all"><FaEye className="text-blue-600" /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="lg:hidden space-y-4">
                {customers.map(customer => (
                  <div key={customer.id} className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-gray-100 dark:border-gray-700">
                    <p className="font-bold text-lg mb-1">{customer.name}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{customer.email}</p>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Orders</p>
                        <p className="text-lg font-bold">{customer.orders}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Total Spent</p>
                        <p className="text-lg font-bold text-green-600">{customer.spent}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Joined</p>
                        <p className="text-sm font-semibold">{customer.joined}</p>
                      </div>
                    </div>
                    <button className="w-full p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-blue-600 text-sm font-semibold">View Details</button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-t border-gray-200/50 dark:border-gray-700/50 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0">
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 text-center sm:text-left">© 2024 StyleHub. All rights reserved.</p>
            <div className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
              <button type="button" onClick={() => navigate('/demos/ecommerce')} className="hover:text-purple-600 transition">Storefront</button>
              <button type="button" onClick={() => toast('StyleHub Privacy & Data Policy (Demo)', { icon: '🔒' })} className="hover:text-purple-600 transition">Privacy Policy</button>
              <button type="button" onClick={() => toast('Admin support desk: support@stylehub-demo.app', { icon: '💬' })} className="hover:text-purple-600 transition">Support</button>
            </div>
          </div>
        </div>
      </footer>

      {/* CRUD Modal */}
      {showModal && (
        <div onClick={() => setShowModal(false)} className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div onClick={(e) => e.stopPropagation()} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-3xl w-full max-h-[85vh] overflow-hidden">
            <div className="sticky top-0 bg-gradient-to-r from-purple-500 to-pink-600 px-8 py-6 flex justify-between items-center">
              <h3 className="text-3xl font-bold text-white">{editItem ? 'Edit' : 'Add'} {modalType === 'order' ? 'Order' : 'Product'}</h3>
              <button onClick={() => setShowModal(false)} className="text-white hover:bg-white/20 rounded-full p-2 transition-all">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="p-8 overflow-y-auto max-h-[calc(85vh-88px)]">
              <div className="space-y-4">
                {modalType === 'order' && (
                  <>
                    <div>
                      <label className="block text-sm font-bold mb-2">Customer Name *</label>
                      <input type="text" placeholder="Enter customer name" className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-xl border-2 border-transparent focus:border-purple-500 transition-all" required />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2">Items *</label>
                      <input type="text" placeholder="Summer Dress, Handbag" className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-xl border-2 border-transparent focus:border-purple-500 transition-all" required />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold mb-2">Amount *</label>
                        <input type="text" placeholder="₹3,450" className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-xl border-2 border-transparent focus:border-purple-500 transition-all" required />
                      </div>
                      <div>
                        <label className="block text-sm font-bold mb-2">Status *</label>
                        <select className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-xl border-2 border-transparent focus:border-purple-500 transition-all">
                          <option>Pending</option>
                          <option>Processing</option>
                          <option>Shipped</option>
                          <option>Delivered</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}
                {modalType === 'product' && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold mb-2">Product Name *</label>
                        <input type="text" placeholder="Summer Dress" className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-xl border-2 border-transparent focus:border-purple-500 transition-all" required />
                      </div>
                      <div>
                        <label className="block text-sm font-bold mb-2">Category *</label>
                        <input type="text" placeholder="Women" className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-xl border-2 border-transparent focus:border-purple-500 transition-all" required />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold mb-2">Price *</label>
                        <input type="text" placeholder="₹1,899" className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-xl border-2 border-transparent focus:border-purple-500 transition-all" required />
                      </div>
                      <div>
                        <label className="block text-sm font-bold mb-2">Stock *</label>
                        <input type="number" placeholder="45" className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-xl border-2 border-transparent focus:border-purple-500 transition-all" required />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2">Description</label>
                      <textarea placeholder="Beautiful summer dress perfect for any occasion..." rows="3" className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-xl border-2 border-transparent focus:border-purple-500 transition-all"></textarea>
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2">Image URL *</label>
                      <input type="text" placeholder="https://..." className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-xl border-2 border-transparent focus:border-purple-500 transition-all" required />
                    </div>
                    <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
                      <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/><path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/></svg>
                        SEO Details
                      </h4>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-bold mb-2">Meta Title</label>
                          <input type="text" placeholder="Trendy Summer Dress - StyleHub" className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-xl border-2 border-transparent focus:border-purple-500 transition-all" />
                        </div>
                        <div>
                          <label className="block text-sm font-bold mb-2">Meta Description</label>
                          <textarea placeholder="Shop the latest summer dress collection..." rows="2" className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-xl border-2 border-transparent focus:border-purple-500 transition-all"></textarea>
                        </div>
                        <div>
                          <label className="block text-sm font-bold mb-2">Keywords</label>
                          <input type="text" placeholder="summer dress, women fashion, trendy" className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-xl border-2 border-transparent focus:border-purple-500 transition-all" />
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
              <div className="flex gap-4 mt-8">
                <button onClick={() => setShowModal(false)} className="flex-1 px-6 py-3 bg-gray-200 dark:bg-gray-700 rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-all">Cancel</button>
                <button onClick={() => setShowModal(false)} className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-xl font-semibold hover:shadow-xl transition-all">Save Changes</button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default EcommerceAdminDashboard;
