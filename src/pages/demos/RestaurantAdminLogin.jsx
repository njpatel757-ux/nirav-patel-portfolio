import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaUtensils, FaUser, FaLock, FaEye, FaEyeSlash, FaArrowLeft } from 'react-icons/fa';
import { useNavigate, Link } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';

const RestaurantAdminLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!credentials.username || !credentials.password) {
      toast.error('Please fill in all fields');
      return;
    }
    if (credentials.username === 'admin' && credentials.password === 'admin123') {
      toast.success('Login successful! Redirecting...', { icon: '🎉' });
      setTimeout(() => {
        sessionStorage.setItem('restaurantAdminAuth', 'true');
        navigate('/demos/restaurant-admin', { replace: true });
      }, 1000);
    } else {
      toast.error('Invalid credentials! Use: admin / admin123', { duration: 4000 });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-600 via-red-600 to-pink-600 flex items-center justify-center p-4">
      <Toaster position="top-center" />
      <Link to="/" className="fixed top-4 left-4 flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-lg hover:bg-white/30 transition font-semibold z-50">
        <FaArrowLeft /> Back to Portfolio
      </Link>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="bg-gradient-to-r from-orange-600 to-red-600 p-8 text-white text-center">
          <FaUtensils className="text-6xl mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-2">Spice Garden</h1>
          <p className="text-orange-100">Restaurant Admin Portal</p>
        </div>
        
        <form onSubmit={handleLogin} className="p-8">
          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-2">Username</label>
            <div className="relative">
              <FaUser className="absolute left-4 top-4 text-gray-400" />
              <input type="text" value={credentials.username} onChange={(e) => setCredentials({...credentials, username: e.target.value})} className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-600 focus:outline-none" placeholder="Enter username" required />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-2">Password</label>
            <div className="relative">
              <FaLock className="absolute left-4 top-4 text-gray-400" />
              <input type={showPassword ? 'text' : 'password'} value={credentials.password} onChange={(e) => setCredentials({...credentials, password: e.target.value})} className="w-full pl-12 pr-12 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-600 focus:outline-none" placeholder="Enter password" required />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-4 text-gray-400">
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <button type="submit" className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white py-3 rounded-lg font-bold hover:shadow-lg transition">
            Login to Dashboard
          </button>

          <div className="mt-6 p-4 bg-orange-50 rounded-lg">
            <p className="text-sm text-gray-600 text-center">Demo Credentials:</p>
            <p className="text-sm text-center font-mono mt-1"><strong>admin</strong> / <strong>admin123</strong></p>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default RestaurantAdminLogin;
