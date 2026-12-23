import { useState } from 'react';

const RestaurantAdminDashboardTest = () => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-red-500 p-8">
      <h1 className="text-4xl font-bold text-white mb-4">TEST PAGE - If you see this, routing works!</h1>
      <p className="text-white text-xl">Active Tab: {activeTab}</p>
      <button 
        onClick={() => setActiveTab('orders')} 
        className="mt-4 px-6 py-3 bg-white text-black rounded-lg font-bold"
      >
        Click Me - Change to Orders
      </button>
      
      {activeTab === 'overview' && (
        <div className="mt-8 bg-white p-8 rounded-lg">
          <h2 className="text-2xl font-bold">Overview Tab Content</h2>
          <p>This is the overview section</p>
        </div>
      )}
      
      {activeTab === 'orders' && (
        <div className="mt-8 bg-white p-8 rounded-lg">
          <h2 className="text-2xl font-bold">Orders Tab Content</h2>
          <p>This is the orders section</p>
        </div>
      )}
    </div>
  );
};

export default RestaurantAdminDashboardTest;
