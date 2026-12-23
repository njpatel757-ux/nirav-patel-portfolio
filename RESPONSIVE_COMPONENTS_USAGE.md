# 🎯 Responsive Admin Components - Usage Guide

## Components Created

1. **ResponsiveAdminLayout** - Main layout wrapper
2. **ResponsiveTable** - Reusable table with mobile cards

---

## 📦 ResponsiveAdminLayout

### Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| title | string | Yes | Dashboard title |
| subtitle | string | Yes | Subtitle text |
| icon | Component | Yes | React icon component |
| brandColor | string | No | 'orange', 'blue', 'green', 'purple' (default: 'orange') |
| navItems | array | Yes | Navigation items |
| activeTab | string | Yes | Current active tab |
| setActiveTab | function | Yes | Tab change handler |
| searchPlaceholder | string | No | Search input placeholder |
| searchQuery | string | Yes | Search value |
| setSearchQuery | function | Yes | Search change handler |
| showFilters | boolean | No | Filter panel visibility |
| setShowFilters | function | No | Filter toggle handler |
| filterContent | JSX | No | Filter panel content |
| children | JSX | Yes | Main content |
| onLogout | function | Yes | Logout handler |
| onExport | function | No | Export handler |
| darkMode | boolean | No | Dark mode state |
| setDarkMode | function | No | Dark mode toggle |
| quickStats | array | No | Sidebar quick stats |

### Usage Example

```jsx
import ResponsiveAdminLayout from '../components/common/ResponsiveAdminLayout';
import { FaUtensils, FaShoppingCart, FaCalendarAlt } from 'react-icons/fa';

const RestaurantAdmin = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const navItems = [
    { id: 'overview', icon: FaChartLine, label: 'Overview', gradient: 'from-blue-500 to-cyan-500' },
    { id: 'orders', icon: FaShoppingCart, label: 'Orders', gradient: 'from-orange-500 to-red-500', badge: '4' },
    { id: 'menu', icon: FaUtensils, label: 'Menu Items', gradient: 'from-green-500 to-emerald-500', badge: '12' }
  ];

  const quickStats = [
    { label: 'Active Orders', value: '12', color: 'text-orange-600' },
    { label: 'Avg. Prep Time', value: '18 min', color: 'text-blue-600' }
  ];

  const filterContent = (
    <div className="px-4 lg:px-8 py-4 flex flex-col lg:flex-row gap-3">
      <select className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-xl">
        <option>All Status</option>
      </select>
    </div>
  );

  return (
    <ResponsiveAdminLayout
      title="Spice Garden"
      subtitle={`Live Dashboard • ${new Date().toLocaleDateString()}`}
      icon={FaUtensils}
      brandColor="orange"
      navItems={navItems}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      searchPlaceholder="Search orders..."
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
      showFilters={showFilters}
      setShowFilters={setShowFilters}
      filterContent={filterContent}
      onLogout={() => navigate('/login')}
      onExport={handleExport}
      darkMode={darkMode}
      setDarkMode={setDarkMode}
      quickStats={quickStats}
    >
      {/* Your content here */}
      {activeTab === 'overview' && <OverviewContent />}
      {activeTab === 'orders' && <OrdersContent />}
    </ResponsiveAdminLayout>
  );
};
```

---

## 📊 ResponsiveTable

### Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| columns | array | Yes | Column definitions |
| data | array | Yes | Table data |
| onView | function | No | View action handler |
| onEdit | function | No | Edit action handler |
| onDelete | function | No | Delete action handler |
| renderMobileCard | function | Yes | Mobile card renderer |
| minWidth | string | No | Min table width (default: '800px') |

### Usage Example

```jsx
import ResponsiveTable from '../components/common/ResponsiveTable';

const OrdersTable = () => {
  const columns = [
    { label: 'Order ID', key: 'id', render: (row) => <span className="font-bold">{row.id}</span> },
    { label: 'Customer', key: 'customer' },
    { label: 'Amount', key: 'amount', render: (row) => <span className="font-bold">{row.amount}</span> },
    { 
      label: 'Status', 
      key: 'status', 
      render: (row) => (
        <span className={`px-4 py-2 rounded-xl text-xs font-bold ${
          row.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
        }`}>
          {row.status}
        </span>
      )
    }
  ];

  const data = [
    { id: '#ORD-1234', customer: 'Amit Sharma', amount: '₹680', status: 'Preparing' },
    { id: '#ORD-1235', customer: 'Priya Patel', amount: '₹530', status: 'Delivered' }
  ];

  const renderMobileCard = (order, { onView, onEdit, onDelete }) => (
    <div className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 rounded-2xl p-4 border border-gray-200 dark:border-gray-700">
      <div className="flex justify-between items-start mb-3">
        <div>
          <p className="font-bold text-lg text-gray-900 dark:text-white">{order.id}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">{order.customer}</p>
        </div>
        <span className="px-4 py-2 rounded-xl text-xs font-bold bg-orange-100 text-orange-700">
          {order.status}
        </span>
      </div>
      
      <div className="mb-3 pb-3 border-b border-gray-200 dark:border-gray-700">
        <p className="text-xs text-gray-500 dark:text-gray-400">Amount</p>
        <p className="text-lg font-bold text-gray-900 dark:text-white">{order.amount}</p>
      </div>
      
      <div className="flex gap-2">
        <button onClick={() => onView(order)} className="flex-1 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center gap-1 text-blue-600 text-sm">
          <FaEye /> View
        </button>
        <button onClick={() => onEdit(order)} className="flex-1 p-2 bg-orange-50 dark:bg-orange-900/20 rounded-xl flex items-center justify-center gap-1 text-orange-600 text-sm">
          <FaEdit /> Edit
        </button>
        <button onClick={() => onDelete(order)} className="flex-1 p-2 bg-red-50 dark:bg-red-900/20 rounded-xl flex items-center justify-center gap-1 text-red-600 text-sm">
          <FaTrash /> Del
        </button>
      </div>
    </div>
  );

  return (
    <ResponsiveTable
      columns={columns}
      data={data}
      onView={(row) => console.log('View', row)}
      onEdit={(row) => console.log('Edit', row)}
      onDelete={(row) => console.log('Delete', row)}
      renderMobileCard={renderMobileCard}
      minWidth="800px"
    />
  );
};
```

---

## 🎨 Brand Colors

Available colors: `orange`, `blue`, `green`, `purple`

Each color includes:
- Gradient variations
- Text colors
- Background colors
- Hover states

---

## ✅ Migration Checklist

For each dashboard:

1. Import components
2. Define navItems array
3. Define quickStats (optional)
4. Wrap content in ResponsiveAdminLayout
5. Replace tables with ResponsiveTable
6. Define renderMobileCard for each table
7. Remove old layout code
8. Test on mobile/tablet/desktop

---

## 📱 Responsive Features

- Hamburger menu on mobile
- Slide-in sidebar (0.2s animation)
- Mobile card layouts
- Responsive top bar
- Touch-optimized buttons
- Dark mode support
- Filter panel toggle

---

## 🚀 Benefits

- **Consistency**: All dashboards look the same
- **Maintainability**: Update once, apply everywhere
- **Responsive**: Works on all devices
- **Reusable**: Less code duplication
- **Fast**: Optimized animations
