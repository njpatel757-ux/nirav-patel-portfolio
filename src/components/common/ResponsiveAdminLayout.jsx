import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaBell, FaSignOutAlt, FaSearch, FaFilter, FaCog, FaMoon, FaSun, FaDownload } from 'react-icons/fa';

const ResponsiveAdminLayout = ({
  title,
  subtitle,
  icon: Icon,
  brandColor = 'orange',
  navItems,
  activeTab,
  setActiveTab,
  searchPlaceholder = 'Search...',
  searchQuery,
  setSearchQuery,
  showFilters,
  setShowFilters,
  filterContent,
  children,
  onLogout,
  onExport,
  darkMode,
  setDarkMode,
  quickStats
}) => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const colorClasses = {
    orange: {
      gradient: 'from-orange-600 via-red-600 to-pink-600',
      bg: 'from-orange-500 to-red-600',
      text: 'text-orange-600',
      bgLight: 'bg-orange-100 dark:bg-orange-900/30',
      hover: 'hover:bg-orange-700'
    },
    blue: {
      gradient: 'from-blue-600 via-cyan-600 to-blue-600',
      bg: 'from-blue-500 to-cyan-600',
      text: 'text-blue-600',
      bgLight: 'bg-blue-100 dark:bg-blue-900/30',
      hover: 'hover:bg-blue-700'
    },
    green: {
      gradient: 'from-green-600 via-emerald-600 to-green-600',
      bg: 'from-green-500 to-emerald-600',
      text: 'text-green-600',
      bgLight: 'bg-green-100 dark:bg-green-900/30',
      hover: 'hover:bg-green-700'
    },
    purple: {
      gradient: 'from-purple-600 via-pink-600 to-purple-600',
      bg: 'from-purple-500 to-pink-600',
      text: 'text-purple-600',
      bgLight: 'bg-purple-100 dark:bg-purple-900/30',
      hover: 'hover:bg-purple-700'
    }
  };

  const colors = colorClasses[brandColor] || colorClasses.orange;

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        {/* Top Bar */}
        <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-2xl shadow-2xl sticky top-0 z-50 border-b border-gray-200/50 dark:border-gray-700/50">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between px-4 lg:px-8 py-4 gap-4">
            <div className="flex items-center gap-4 lg:gap-6 w-full lg:w-auto">
              <button onClick={() => setShowMobileMenu(!showMobileMenu)} className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all">
                {showMobileMenu ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
              </button>
              <div className="relative">
                <div className={`w-12 h-12 lg:w-14 lg:h-14 bg-gradient-to-br ${colors.gradient} rounded-2xl flex items-center justify-center shadow-xl animate-pulse`}>
                  <Icon className="text-xl lg:text-2xl text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 lg:w-4 lg:h-4 bg-green-500 rounded-full border-2 border-white dark:border-gray-900 animate-ping"></div>
              </div>
              <div>
                <h1 className={`text-xl lg:text-2xl font-bold bg-gradient-to-r ${colors.gradient} bg-clip-text text-transparent`}>{title}</h1>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-medium flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  {subtitle}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2 lg:gap-3 w-full lg:w-auto overflow-x-auto">
              <div className="relative group flex-1 lg:flex-initial">
                <FaSearch className="absolute left-3 lg:left-4 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-orange-500 transition-colors text-sm lg:text-base" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={searchPlaceholder}
                  className="pl-9 lg:pl-12 pr-4 lg:pr-6 py-2 lg:py-3 bg-gray-100 dark:bg-gray-800 border-0 rounded-2xl w-full lg:w-96 focus:ring-2 focus:ring-orange-500 transition-all placeholder:text-gray-400 text-sm lg:text-base" 
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} className="absolute right-3 lg:right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">×</button>
                )}
              </div>
              
              {setShowFilters && (
                <button onClick={() => setShowFilters(!showFilters)} className={`p-2 lg:p-3 rounded-2xl transition-all ${showFilters ? colors.bgLight + ' ' + colors.text : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}>
                  <FaFilter className="text-lg lg:text-xl" />
                </button>
              )}
              
              {setDarkMode && (
                <button onClick={() => setDarkMode(!darkMode)} className="p-2 lg:p-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-2xl transition-all">
                  {darkMode ? <FaSun className="text-lg lg:text-xl text-yellow-500" /> : <FaMoon className="text-lg lg:text-xl text-gray-600" />}
                </button>
              )}
              
              <button className="relative p-2 lg:p-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-2xl transition-all group">
                <FaBell className="text-lg lg:text-xl text-gray-600 dark:text-gray-300 group-hover:animate-bounce" />
                <span className="absolute top-1 right-1 lg:top-2 lg:right-2 w-2 h-2 lg:w-2.5 lg:h-2.5 bg-red-500 rounded-full ring-2 ring-white dark:ring-gray-900 animate-pulse"></span>
              </button>
              
              <button className="hidden lg:block p-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-2xl transition-all">
                <FaCog className="text-xl text-gray-600 dark:text-gray-300 hover:rotate-90 transition-transform duration-300" />
              </button>
              
              {onExport && (
                <button onClick={onExport} className="hidden lg:flex items-center gap-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-xl hover:bg-gray-300 dark:hover:bg-gray-600 transition-all text-sm">
                  <FaDownload /> Export
                </button>
              )}
              
              <button onClick={onLogout} className={`flex items-center gap-2 px-3 lg:px-6 py-2 lg:py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl font-semibold hover:shadow-xl transform hover:-translate-y-0.5 transition-all text-sm lg:text-base`}>
                <FaSignOutAlt className="lg:inline" /> <span className="hidden lg:inline">Logout</span>
              </button>
            </div>
          </div>

          {/* Filters Panel */}
          {filterContent && (
            <AnimatePresence>
              {showFilters && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="border-t border-gray-200 dark:border-gray-700 overflow-hidden">
                  {filterContent}
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>

        <div className="flex">
          {/* Mobile Menu Overlay */}
          <AnimatePresence>
            {showMobileMenu && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setShowMobileMenu(false)}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
              />
            )}
          </AnimatePresence>

          {/* Sidebar */}
          <div className={`fixed lg:block top-0 left-0 h-screen lg:h-[calc(100vh-89px)] w-72 bg-white/90 dark:bg-gray-900/90 backdrop-blur-2xl shadow-2xl border-r border-gray-200/50 dark:border-gray-700/50 z-50 lg:z-auto transition-transform duration-200 lg:transition-none overflow-y-auto ${showMobileMenu ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:sticky lg:top-0`}>
            <nav className="p-4 lg:p-6 space-y-2">
              {navItems.map(item => (
                <button 
                  key={item.id} 
                  onClick={() => { setActiveTab(item.id); setShowMobileMenu(false); }} 
                  className={`w-full flex items-center justify-between px-4 lg:px-5 py-3 lg:py-4 rounded-2xl font-semibold transition-all duration-300 group text-sm lg:text-base ${activeTab === item.id ? `bg-gradient-to-r ${item.gradient} text-white shadow-xl transform scale-105` : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'}`}>
                  <div className="flex items-center gap-2 lg:gap-4">
                    <item.icon className={`text-lg lg:text-xl ${activeTab === item.id ? 'animate-pulse' : 'group-hover:scale-110 transition-transform'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className={`px-2 py-1 rounded-lg text-xs font-bold ${activeTab === item.id ? 'bg-white/20' : 'bg-red-500 text-white'}`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}
            </nav>

            {/* Quick Stats */}
            {quickStats && (
              <div className="px-4 lg:px-6 py-4 border-t border-gray-200 dark:border-gray-700">
                <p className="text-xs font-bold text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-wider">Quick Stats</p>
                <div className="space-y-3">
                  {quickStats.map((stat, i) => (
                    <div key={i} className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</span>
                      <span className={`font-bold ${stat.color || colors.text}`}>{stat.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Main Content */}
          <div className="flex-1 p-4 lg:p-8 overflow-y-auto">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResponsiveAdminLayout;
