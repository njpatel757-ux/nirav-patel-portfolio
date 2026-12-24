import { useState, useEffect } from 'react';
import { FaUtensils, FaShoppingCart, FaCalendarAlt, FaUsers, FaChartLine, FaPlus, FaEdit, FaTrash, FaEye, FaArrowUp, FaBell, FaSignOutAlt, FaSearch, FaBars, FaTimes } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';

const RestaurantAdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const isAuthenticated = sessionStorage.getItem('restaurantAdminAuth');
    if (!isAuthenticated) {
      navigate('/demos/restaurant-admin-login', { replace: true });
    }
  }, [navigate]);

  const handleLogout = () => {
    toast.success('Logged out successfully!', { duration: 2000 });
    setTimeout(() => {
      sessionStorage.removeItem('restaurantAdminAuth');
      navigate('/demos/restaurant-admin-login', { replace: true });
    }, 500);
  };

  const stats = [
    { label: 'Today Orders', value: '47', change: '+12%', color: 'from-orange-500 to-red-500', icon: FaShoppingCart },
    { label: 'Reservations', value: '23', change: '+8%', color: 'from-blue-500 to-cyan-500', icon: FaCalendarAlt },
    { label: 'Revenue', value: '₹45,280', change: '+15%', color: 'from-green-500 to-emerald-500', icon: FaChartLine },
    { label: 'Customers', value: '156', change: '+5%', color: 'from-purple-500 to-pink-500', icon: FaUsers }
  ];

  const orders = [
    { id: '#ORD-1234', customer: 'Amit Sharma', items: 'Butter Chicken, Naan x2', amount: '₹680', status: 'Preparing' },
    { id: '#ORD-1235', customer: 'Priya Patel', items: 'Paneer Tikka, Dal Makhani', amount: '₹530', status: 'Ready' },
    { id: '#ORD-1236', customer: 'Rahul Kumar', items: 'Biryani, Raita', amount: '₹420', status: 'Delivered' },
    { id: '#ORD-1237', customer: 'Sneha Reddy', items: 'Samosa x4, Lassi x2', amount: '₹520', status: 'Pending' }
  ];

  const reservations = [
    { id: 'RES-101', customer: 'Amit Sharma', date: '2024-03-20', time: '7:00 PM', guests: 4, status: 'Confirmed' },
    { id: 'RES-102', customer: 'Priya Patel', date: '2024-03-20', time: '8:30 PM', guests: 2, status: 'Pending' },
    { id: 'RES-103', customer: 'Rahul Kumar', date: '2024-03-21', time: '6:00 PM', guests: 6, status: 'Confirmed' },
    { id: 'RES-104', customer: 'Sneha Reddy', date: '2024-03-21', time: '9:00 PM', guests: 3, status: 'Cancelled' }
  ];

  const menuItems = [
    { id: 1, name: 'Butter Chicken', category: 'Main Course', price: '₹380', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=80' },
    { id: 2, name: 'Paneer Tikka', category: 'Starter', price: '₹280', image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80' },
    { id: 3, name: 'Biryani', category: 'Main Course', price: '₹350', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80' },
    { id: 4, name: 'Gulab Jamun', category: 'Dessert', price: '₹120', image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400&q=80' }
  ];

  const customers = [
    { id: 1, name: 'Amit Sharma', email: 'amit@example.com', phone: '+91 98765 43210', orders: 12, spent: '₹8,160' },
    { id: 2, name: 'Priya Patel', email: 'priya@example.com', phone: '+91 98765 43211', orders: 8, spent: '₹4,240' },
    { id: 3, name: 'Rahul Kumar', email: 'rahul@example.com', phone: '+91 98765 43212', orders: 15, spent: '₹6,300' }
  ];

  const handleDelete = (type, id) => {
    toast((t) => (
      <div className="flex flex-col gap-3">
        <p className="font-semibold">Delete {type}?</p>
        <p className="text-sm text-gray-300">This action cannot be undone.</p>
        <div className="flex gap-2">
          <button onClick={() => { toast.success(`${type} deleted successfully!`); toast.dismiss(t.id); }} className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-semibold">Delete</button>
          <button onClick={() => toast.dismiss(t.id)} className="px-4 py-2 bg-gray-600 text-white rounded-lg text-sm font-semibold">Cancel</button>
        </div>
      </div>
    ), { duration: Infinity });
  };

  const handleAdd = (type) => {
    toast.success(`${type} added successfully!`, { icon: '✅' });
  };

  const handleEdit = (type) => {
    toast.success(`${type} updated successfully!`, { icon: '✏️' });
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Toaster position="top-right" toastOptions={{ duration: 3000, style: { background: '#333', color: '#fff' } }} />
      {/* Header */}
      <div className="bg-white shadow-lg sticky top-0 z-50">
        <div className="flex items-center justify-between px-4 sm:px-8 py-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 hover:bg-gray-100 rounded-lg">
              {sidebarOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
            </button>
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center">
              <FaUtensils className="text-lg sm:text-2xl text-white" />
            </div>
            <div>
              <h1 className="text-lg sm:text-2xl font-bold text-orange-600">Spice Garden</h1>
              <p className="text-xs text-gray-500 hidden sm:block">Restaurant Admin</p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="relative hidden md:block">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="pl-12 pr-6 py-3 bg-gray-100 rounded-xl w-60 lg:w-80 focus:ring-2 focus:ring-orange-500" 
              />
            </div>
            <button className="relative p-2 sm:p-3 hover:bg-gray-100 rounded-xl">
              <FaBell className="text-lg sm:text-xl" />
              <span className="absolute top-1 right-1 sm:top-2 sm:right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button onClick={handleLogout} className="flex items-center gap-2 px-3 sm:px-6 py-2 sm:py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 text-sm sm:text-base">
              <FaSignOutAlt className="sm:inline" /> <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex relative">
        {/* Mobile Overlay */}
        {sidebarOpen && <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/50 z-40 lg:hidden" />}
        
        {/* Sidebar */}
        <div className={`fixed lg:sticky top-0 lg:top-[89px] left-0 w-64 bg-white shadow-lg h-screen lg:h-[calc(100vh-89px)] z-50 lg:z-auto transition-transform duration-200 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
          <nav className="p-4 space-y-2 mt-20 lg:mt-0">
            {[
              { id: 'overview', icon: FaChartLine, label: 'Overview' },
              { id: 'orders', icon: FaShoppingCart, label: 'Orders', badge: '4' },
              { id: 'reservations', icon: FaCalendarAlt, label: 'Reservations', badge: '2' },
              { id: 'menu', icon: FaUtensils, label: 'Menu Items' },
              { id: 'customers', icon: FaUsers, label: 'Customers' }
            ].map(item => (
              <button 
                key={item.id} 
                onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }} 
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-semibold transition-all ${activeTab === item.id ? 'bg-orange-600 text-white' : 'hover:bg-gray-100'}`}>
                <div className="flex items-center gap-3">
                  <item.icon className="text-lg" />
                  <span>{item.label}</span>
                </div>
                {item.badge && <span className="px-2 py-1 bg-white/20 text-xs rounded-lg">{item.badge}</span>}
              </button>
            ))}
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-4 sm:p-6 lg:p-8">
          {activeTab === 'overview' && (
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">Dashboard Overview</h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-8">
                {stats.map((stat, i) => (
                  <div key={i} className="bg-white rounded-xl p-4 sm:p-6 shadow-lg">
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mb-3 sm:mb-4`}>
                      <stat.icon className="text-white text-lg sm:text-xl" />
                    </div>
                    <p className="text-gray-600 text-xs sm:text-sm mb-1">{ stat.label}</p>
                    <p className="text-2xl sm:text-3xl font-bold mb-1 sm:mb-2">{stat.value}</p>
                    <span className="text-xs sm:text-sm text-green-600 font-semibold flex items-center gap-1">
                      <FaArrowUp /> {stat.change}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 mb-4 sm:mb-6">
                <h2 className="text-2xl sm:text-3xl font-bold">Orders Management</h2>
                <button className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-orange-600 text-white rounded-xl font-semibold hover:bg-orange-700 text-sm sm:text-base">
                  <FaPlus /> New Order
                </button>
              </div>
              
              {/* Desktop Table */}
              <div className="hidden lg:block bg-white rounded-xl shadow-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left font-bold">Order ID</th>
                      <th className="px-6 py-4 text-left font-bold">Customer</th>
                      <th className="px-6 py-4 text-left font-bold">Items</th>
                      <th className="px-6 py-4 text-left font-bold">Amount</th>
                      <th className="px-6 py-4 text-left font-bold">Status</th>
                      <th className="px-6 py-4 text-left font-bold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map(order => (
                      <tr key={order.id} className="border-t hover:bg-gray-50">
                        <td className="px-6 py-4 font-bold">{order.id}</td>
                        <td className="px-6 py-4">{order.customer}</td>
                        <td className="px-6 py-4 text-sm">{order.items}</td>
                        <td className="px-6 py-4 font-bold">{order.amount}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-lg text-xs font-bold ${
                            order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                            order.status === 'Ready' ? 'bg-blue-100 text-blue-700' :
                            order.status === 'Preparing' ? 'bg-orange-100 text-orange-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            <button className="p-2 hover:bg-blue-50 rounded-lg"><FaEye className="text-blue-600" /></button>
                            <button className="p-2 hover:bg-orange-50 rounded-lg"><FaEdit className="text-orange-600" /></button>
                            <button className="p-2 hover:bg-red-50 rounded-lg"><FaTrash className="text-red-600" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="lg:hidden space-y-4">
                {orders.map(order => (
                  <div key={order.id} className="bg-white rounded-xl p-4 shadow-lg">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-bold text-lg">{order.id}</p>
                        <p className="text-sm text-gray-600">{order.customer}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-lg text-xs font-bold ${
                        order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                        order.status === 'Ready' ? 'bg-blue-100 text-blue-700' :
                        order.status === 'Preparing' ? 'bg-orange-100 text-orange-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                    <p className="text-sm mb-2">{order.items}</p>
                    <p className="text-xl font-bold text-orange-600 mb-4">{order.amount}</p>
                    <div className="flex gap-2">
                      <button className="flex-1 p-2 bg-blue-50 rounded-lg text-blue-600 text-sm font-semibold">View</button>
                      <button className="flex-1 p-2 bg-orange-50 rounded-lg text-orange-600 text-sm font-semibold">Edit</button>
                      <button className="flex-1 p-2 bg-red-50 rounded-lg text-red-600 text-sm font-semibold">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'reservations' && (
            <div>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 mb-4 sm:mb-6">
                <h2 className="text-2xl sm:text-3xl font-bold">Reservations</h2>
                <button className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700 text-sm sm:text-base">
                  <FaPlus /> New Reservation
                </button>
              </div>
              
              {/* Desktop Table */}
              <div className="hidden lg:block bg-white rounded-xl shadow-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left font-bold">ID</th>
                      <th className="px-6 py-4 text-left font-bold">Customer</th>
                      <th className="px-6 py-4 text-left font-bold">Date</th>
                      <th className="px-6 py-4 text-left font-bold">Time</th>
                      <th className="px-6 py-4 text-left font-bold">Guests</th>
                      <th className="px-6 py-4 text-left font-bold">Status</th>
                      <th className="px-6 py-4 text-left font-bold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reservations.map(res => (
                      <tr key={res.id} className="border-t hover:bg-gray-50">
                        <td className="px-6 py-4 font-bold">{res.id}</td>
                        <td className="px-6 py-4">{res.customer}</td>
                        <td className="px-6 py-4">{res.date}</td>
                        <td className="px-6 py-4">{res.time}</td>
                        <td className="px-6 py-4">{res.guests}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-lg text-xs font-bold ${
                            res.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
                            res.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {res.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            <button className="p-2 hover:bg-blue-50 rounded-lg"><FaEye className="text-blue-600" /></button>
                            <button className="p-2 hover:bg-purple-50 rounded-lg"><FaEdit className="text-purple-600" /></button>
                            <button className="p-2 hover:bg-red-50 rounded-lg"><FaTrash className="text-red-600" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="lg:hidden space-y-4">
                {reservations.map(res => (
                  <div key={res.id} className="bg-white rounded-xl p-4 shadow-lg">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-bold text-lg">{res.id}</p>
                        <p className="text-sm text-gray-600">{res.customer}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-lg text-xs font-bold ${
                        res.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
                        res.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {res.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      <div>
                        <p className="text-xs text-gray-500">Date</p>
                        <p className="text-sm font-semibold">{res.date}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Time</p>
                        <p className="text-sm font-semibold">{res.time}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Guests</p>
                        <p className="text-sm font-semibold">{res.guests} people</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="flex-1 p-2 bg-blue-50 rounded-lg text-blue-600 text-sm font-semibold">View</button>
                      <button className="flex-1 p-2 bg-purple-50 rounded-lg text-purple-600 text-sm font-semibold">Edit</button>
                      <button className="flex-1 p-2 bg-red-50 rounded-lg text-red-600 text-sm font-semibold">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'menu' && (
            <div>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 mb-4 sm:mb-6">
                <h2 className="text-2xl sm:text-3xl font-bold">Menu Items</h2>
                <button className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 text-sm sm:text-base">
                  <FaPlus /> Add Item
                </button>
              </div>
              
              {/* Desktop Table */}
              <div className="hidden lg:block bg-white rounded-xl shadow-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left font-bold">Image</th>
                      <th className="px-6 py-4 text-left font-bold">Name</th>
                      <th className="px-6 py-4 text-left font-bold">Category</th>
                      <th className="px-6 py-4 text-left font-bold">Price</th>
                      <th className="px-6 py-4 text-left font-bold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {menuItems.map(item => (
                      <tr key={item.id} className="border-t hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                        </td>
                        <td className="px-6 py-4 font-bold">{item.name}</td>
                        <td className="px-6 py-4 text-gray-600">{item.category}</td>
                        <td className="px-6 py-4 font-bold text-orange-600">{item.price}</td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            <button className="p-2 hover:bg-green-50 rounded-lg"><FaEdit className="text-green-600" /></button>
                            <button className="p-2 hover:bg-red-50 rounded-lg"><FaTrash className="text-red-600" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="lg:hidden space-y-4">
                {menuItems.map(item => (
                  <div key={item.id} className="bg-white rounded-xl overflow-hidden shadow-lg">
                    <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
                    <div className="p-4">
                      <h3 className="font-bold text-lg mb-1">{item.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">{item.category}</p>
                      <p className="text-2xl font-bold text-orange-600 mb-4">{item.price}</p>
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
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">Customers</h2>
              
              {/* Desktop Table */}
              <div className="hidden lg:block bg-white rounded-xl shadow-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left font-bold">Name</th>
                      <th className="px-6 py-4 text-left font-bold">Email</th>
                      <th className="px-6 py-4 text-left font-bold">Phone</th>
                      <th className="px-6 py-4 text-left font-bold">Orders</th>
                      <th className="px-6 py-4 text-left font-bold">Total Spent</th>
                      <th className="px-6 py-4 text-left font-bold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customers.map(customer => (
                      <tr key={customer.id} className="border-t hover:bg-gray-50">
                        <td className="px-6 py-4 font-bold">{customer.name}</td>
                        <td className="px-6 py-4 text-gray-600">{customer.email}</td>
                        <td className="px-6 py-4">{customer.phone}</td>
                        <td className="px-6 py-4">{customer.orders}</td>
                        <td className="px-6 py-4 font-bold text-green-600">{customer.spent}</td>
                        <td className="px-6 py-4">
                          <button className="p-2 hover:bg-blue-50 rounded-lg"><FaEye className="text-blue-600" /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="lg:hidden space-y-4">
                {customers.map(customer => (
                  <div key={customer.id} className="bg-white rounded-xl p-4 shadow-lg">
                    <p className="font-bold text-lg mb-1">{customer.name}</p>
                    <p className="text-sm text-gray-600 mb-1">{customer.email}</p>
                    <p className="text-sm text-gray-600 mb-4">{customer.phone}</p>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-gray-500">Orders</p>
                        <p className="text-lg font-bold">{customer.orders}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Total Spent</p>
                        <p className="text-lg font-bold text-green-600">{customer.spent}</p>
                      </div>
                    </div>
                    <button className="w-full p-2 bg-blue-50 rounded-lg text-blue-600 text-sm font-semibold">View Details</button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0">
            <p className="text-xs sm:text-sm text-gray-600 text-center sm:text-left">© 2024 Spice Garden. All rights reserved.</p>
            <div className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm text-gray-600">
              <button type="button" onClick={() => navigate('/demos/restaurant')} className="hover:text-orange-600 transition">Restaurant Site</button>
              <button type="button" onClick={() => toast('Spice Garden Terms & Privacy (Demo)', { icon: '🔒' })} className="hover:text-orange-600 transition">Privacy Policy</button>
              <button type="button" onClick={() => toast('Kitchen admin support: desk@spicegarden-demo.app', { icon: '💬' })} className="hover:text-orange-600 transition">Support</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RestaurantAdminDashboard;
