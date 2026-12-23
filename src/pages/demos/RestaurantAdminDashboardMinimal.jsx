import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const RestaurantAdminDashboardMinimal = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  useEffect(() => {
    const isAuthenticated = sessionStorage.getItem('restaurantAdminAuth');
    if (!isAuthenticated) {
      navigate('/demos/restaurant-admin-login', { replace: true });
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <h1 className="text-3xl font-bold mb-4">Restaurant Admin Dashboard</h1>
        <div className="flex gap-4 mb-6">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`px-6 py-3 rounded-lg font-semibold ${activeTab === 'overview' ? 'bg-orange-600 text-white' : 'bg-gray-200'}`}
          >
            Overview
          </button>
          <button 
            onClick={() => setActiveTab('orders')}
            className={`px-6 py-3 rounded-lg font-semibold ${activeTab === 'orders' ? 'bg-orange-600 text-white' : 'bg-gray-200'}`}
          >
            Orders
          </button>
          <button 
            onClick={() => setActiveTab('reservations')}
            className={`px-6 py-3 rounded-lg font-semibold ${activeTab === 'reservations' ? 'bg-orange-600 text-white' : 'bg-gray-200'}`}
          >
            Reservations
          </button>
        </div>

        {activeTab === 'overview' && (
          <div className="bg-blue-50 p-6 rounded-lg">
            <h2 className="text-2xl font-bold mb-4">Overview</h2>
            <p>Dashboard statistics and charts go here</p>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="bg-green-50 p-6 rounded-lg">
            <h2 className="text-2xl font-bold mb-4">Orders</h2>
            <table className="w-full">
              <thead>
                <tr className="bg-gray-200">
                  <th className="p-3 text-left">Order ID</th>
                  <th className="p-3 text-left">Customer</th>
                  <th className="p-3 text-left">Amount</th>
                  <th className="p-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">#ORD-1234</td>
                  <td className="p-3">Amit Sharma</td>
                  <td className="p-3">₹680</td>
                  <td className="p-3">Preparing</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">#ORD-1235</td>
                  <td className="p-3">Priya Patel</td>
                  <td className="p-3">₹530</td>
                  <td className="p-3">Ready</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'reservations' && (
          <div className="bg-purple-50 p-6 rounded-lg">
            <h2 className="text-2xl font-bold mb-4">Reservations</h2>
            <p>Reservation list goes here</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RestaurantAdminDashboardMinimal;
