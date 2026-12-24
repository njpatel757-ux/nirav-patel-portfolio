import { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import {
  FaShoppingBag,
  FaChartLine,
  FaBox,
  FaClipboardList,
  FaUsers,
  FaTag,
  FaCog,
  FaSignOutAlt,
  FaSearch,
  FaPlus,
  FaEdit,
  FaTrash,
  FaTimes,
  FaBars,
  FaExclamationTriangle,
  FaExternalLinkAlt,
  FaMinus,
  FaCheckCircle,
} from 'react-icons/fa';

const STORAGE_KEYS = {
  products: 'stylehub_admin_products_v2',
  orders: 'stylehub_admin_orders_v2',
  coupons: 'stylehub_admin_coupons_v2',
  settings: 'stylehub_admin_settings_v2',
};

const INITIAL_PRODUCTS = [
  { id: 'PRD-101', sku: 'SH-DRS-01', name: 'Silk Wrap Evening Dress', category: 'Dresses', price: 4299, stock: 24, status: 'Active' },
  { id: 'PRD-102', sku: 'SH-JKT-04', name: 'Tailored Wool Blend Blazer', category: 'Outerwear', price: 6499, stock: 6, status: 'Active' },
  { id: 'PRD-103', sku: 'SH-TOP-09', name: 'Linen Oversized Shirt', category: 'Tops', price: 1899, stock: 42, status: 'Active' },
  { id: 'PRD-104', sku: 'SH-FTW-12', name: 'Italian Leather Loafers', category: 'Footwear', price: 5499, stock: 3, status: 'Low Stock' },
  { id: 'PRD-105', sku: 'SH-ACC-07', name: 'Structured Tote Handbag', category: 'Accessories', price: 3299, stock: 18, status: 'Active' },
  { id: 'PRD-106', sku: 'SH-DNM-03', name: 'High-Rise Straight Denim', category: 'Bottoms', price: 2799, stock: 0, status: 'Out of Stock' },
];

const INITIAL_ORDERS = [
  { id: 'ORD-9041', customer: 'Ananya Verma', email: 'ananya.v@gmail.com', date: '24 Dec 2026', items: 2, total: 6198, payment: 'UPI', status: 'Processing', address: 'Bandra West, Mumbai 400050' },
  { id: 'ORD-9040', customer: 'Rohan Kulkarni', email: 'rohan.k@outlook.com', date: '24 Dec 2026', items: 1, total: 6499, payment: 'Card', status: 'Shipped', address: 'Indiranagar, Bengaluru 560038' },
  { id: 'ORD-9039', customer: 'Priya Shah', email: 'priya.shah@gmail.com', date: '23 Dec 2026', items: 3, total: 9697, payment: 'UPI', status: 'Delivered', address: 'Bodakdev, Ahmedabad 380054' },
  { id: 'ORD-9038', customer: 'Vikram Singh', email: 'vikram.s@icloud.com', date: '23 Dec 2026', items: 1, total: 5499, payment: 'COD', status: 'Delivered', address: 'Vasant Kunj, New Delhi 110070' },
  { id: 'ORD-9037', customer: 'Neha Nair', email: 'neha.n@gmail.com', date: '22 Dec 2026', items: 2, total: 4698, payment: 'Card', status: 'Refunded', address: 'Jubilee Hills, Hyderabad 500033' },
];

const INITIAL_CUSTOMERS = [
  { id: 'CUS-01', name: 'Priya Shah', email: 'priya.shah@gmail.com', city: 'Ahmedabad', orders: 9, ltv: 38450, segment: 'VIP' },
  { id: 'CUS-02', name: 'Ananya Verma', email: 'ananya.v@gmail.com', city: 'Mumbai', orders: 6, ltv: 24900, segment: 'VIP' },
  { id: 'CUS-03', name: 'Rohan Kulkarni', email: 'rohan.k@outlook.com', city: 'Bengaluru', orders: 3, ltv: 14200, segment: 'Repeat' },
  { id: 'CUS-04', name: 'Vikram Singh', email: 'vikram.s@icloud.com', city: 'Delhi NCR', orders: 1, ltv: 5499, segment: 'New' },
  { id: 'CUS-05', name: 'Neha Nair', email: 'neha.n@gmail.com', city: 'Hyderabad', orders: 2, ltv: 8990, segment: 'Repeat' },
];

const INITIAL_COUPONS = [
  { id: 'CPN-1', code: 'WELCOME15', discount: '15% OFF', minOrder: 1999, uses: 142, active: true },
  { id: 'CPN-2', code: 'FESTIVE25', discount: '25% OFF', minOrder: 4999, uses: 89, active: true },
  { id: 'CPN-3', code: 'FREESHIP', discount: 'Free Shipping', minOrder: 0, uses: 310, active: false },
];

const REVENUE_7D = [
  { label: 'Mon', value: 42000 },
  { label: 'Tue', value: 58500 },
  { label: 'Wed', value: 49200 },
  { label: 'Thu', value: 71800 },
  { label: 'Fri', value: 94000 },
  { label: 'Sat', value: 112500 },
  { label: 'Sun', value: 86400 },
];

const REVENUE_30D = [
  { label: 'W1', value: 284000 },
  { label: 'W2', value: 342000 },
  { label: 'W3', value: 319000 },
  { label: 'W4', value: 428000 },
];

const ORDER_BADGE = {
  Processing: 'bg-amber-50 text-amber-700 border-amber-200',
  Shipped: 'bg-blue-50 text-blue-700 border-blue-200',
  Delivered: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Refunded: 'bg-rose-50 text-rose-700 border-rose-200',
};

const formatINR = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: FaChartLine },
  { id: 'products', label: 'Products', icon: FaBox },
  { id: 'orders', label: 'Orders', icon: FaClipboardList },
  { id: 'customers', label: 'Customers', icon: FaUsers },
  { id: 'coupons', label: 'Discounts', icon: FaTag },
  { id: 'settings', label: 'Settings', icon: FaCog },
];

const loadLS = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const EcommerceAdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [chartRange, setChartRange] = useState('7d');

  const [products, setProducts] = useState(() => loadLS(STORAGE_KEYS.products, INITIAL_PRODUCTS));
  const [orders, setOrders] = useState(() => loadLS(STORAGE_KEYS.orders, INITIAL_ORDERS));
  const [coupons, setCoupons] = useState(() => loadLS(STORAGE_KEYS.coupons, INITIAL_COUPONS));
  const [settings, setSettings] = useState(() =>
    loadLS(STORAGE_KEYS.settings, {
      storeName: 'StyleHub Fashion',
      supportEmail: 'concierge@stylehub.in',
      freeShippingThreshold: 999,
      gstPercent: 12,
      announcementEnabled: true,
    })
  );

  // Filters & Modals
  const [productQuery, setProductQuery] = useState('');
  const [productCat, setProductCat] = useState('All');
  const [orderStatusFilter, setOrderStatusFilter] = useState('All');
  const [customerQuery, setCustomerQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showProductModal, setShowProductModal] = useState(false);
  const [productForm, setProductForm] = useState({ name: '', sku: '', category: 'Dresses', price: '', stock: '' });
  const [couponForm, setCouponForm] = useState({ code: '', discount: '', minOrder: '' });

  useEffect(() => {
    const isAuth = sessionStorage.getItem('ecommerceAdminAuth');
    if (!isAuth) {
      navigate('/demos/ecommerce-admin-login', { replace: true });
    }
  }, [navigate]);

  useEffect(() => { localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.coupons, JSON.stringify(coupons)); }, [coupons]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings)); }, [settings]);

  const handleLogout = () => {
    sessionStorage.removeItem('ecommerceAdminAuth');
    toast.success('Signed out of StyleHub Merchant Admin.');
    navigate('/demos/ecommerce-admin-login', { replace: true });
  };

  // Derived metrics
  const grossRevenue = useMemo(() => orders.filter((o) => o.status !== 'Refunded').reduce((s, o) => s + o.total, 0), [orders]);
  const avgOrderValue = useMemo(() => {
    const valid = orders.filter((o) => o.status !== 'Refunded');
    return valid.length ? Math.round(grossRevenue / valid.length) : 0;
  }, [orders, grossRevenue]);
  const lowStockProducts = useMemo(() => products.filter((p) => p.stock <= 6), [products]);

  const chartData = chartRange === '7d' ? REVENUE_7D : REVENUE_30D;
  const maxChart = Math.max(...chartData.map((d) => d.value), 1);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (productCat !== 'All' && p.category !== productCat) return false;
      if (productQuery.trim() && !p.name.toLowerCase().includes(productQuery.toLowerCase()) && !p.sku.toLowerCase().includes(productQuery.toLowerCase())) return false;
      return true;
    });
  }, [products, productCat, productQuery]);

  const filteredOrders = useMemo(() => {
    return orderStatusFilter === 'All' ? orders : orders.filter((o) => o.status === orderStatusFilter);
  }, [orders, orderStatusFilter]);

  const filteredCustomers = useMemo(() => {
    if (!customerQuery.trim()) return INITIAL_CUSTOMERS;
    const q = customerQuery.toLowerCase();
    return INITIAL_CUSTOMERS.filter((c) => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.city.toLowerCase().includes(q));
  }, [customerQuery]);

  const computeStatus = (stock) => (stock <= 0 ? 'Out of Stock' : stock <= 6 ? 'Low Stock' : 'Active');

  const openAddProduct = () => {
    setEditingProduct(null);
    setProductForm({ name: '', sku: `SH-${Math.floor(100 + Math.random() * 900)}`, category: 'Dresses', price: '', stock: '10' });
    setShowProductModal(true);
  };

  const openEditProduct = (p) => {
    setEditingProduct(p);
    setProductForm({ name: p.name, sku: p.sku, category: p.category, price: String(p.price), stock: String(p.stock) });
    setShowProductModal(true);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    const price = Math.max(0, Number(productForm.price) || 0);
    const stock = Math.max(0, Number(productForm.stock) || 0);
    if (editingProduct) {
      setProducts((prev) =>
        prev.map((p) => (p.id === editingProduct.id ? { ...p, ...productForm, price, stock, status: computeStatus(stock) } : p))
      );
      toast.success(`Updated ${productForm.name}.`);
    } else {
      const next = {
        id: `PRD-${Date.now().toString().slice(-3)}`,
        name: productForm.name,
        sku: productForm.sku || 'SH-NEW',
        category: productForm.category,
        price,
        stock,
        status: computeStatus(stock),
      };
      setProducts((prev) => [next, ...prev]);
      toast.success(`Added ${next.name} to catalog.`);
    }
    setShowProductModal(false);
  };

  const handleDeleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    toast.success('Product removed from catalog.');
  };

  const handleAdjustStock = (id, delta) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const stock = Math.max(0, p.stock + delta);
        return { ...p, stock, status: computeStatus(stock) };
      })
    );
  };

  const handleOrderStatus = (id, status) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    if (selectedOrder?.id === id) setSelectedOrder((prev) => ({ ...prev, status }));
    toast.success(`Order ${id} marked ${status}.`);
  };

  const handleAddCoupon = (e) => {
    e.preventDefault();
    if (!couponForm.code.trim() || !couponForm.discount.trim()) return;
    setCoupons((prev) => [
      {
        id: `CPN-${Date.now()}`,
        code: couponForm.code.trim().toUpperCase(),
        discount: couponForm.discount.trim(),
        minOrder: Number(couponForm.minOrder) || 0,
        uses: 0,
        active: true,
      },
      ...prev,
    ]);
    setCouponForm({ code: '', discount: '', minOrder: '' });
    toast.success('Discount code created.');
  };

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-slate-900 flex font-sans antialiased">
      <Toaster position="top-right" />

      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Merchant Dark Sidebar (Shopify Polaris / Stripe inspired) */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-[#111827] text-slate-300 flex flex-col justify-between transition-transform lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="h-16 px-5 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-violet-600 text-white flex items-center justify-center">
                <FaShoppingBag className="text-sm" />
              </div>
              <div>
                <p className="text-sm font-bold text-white leading-tight">StyleHub</p>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider">Merchant Console</p>
              </div>
            </div>
            <button type="button" onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white">
              <FaTimes />
            </button>
          </div>

          <nav className="p-3 space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition ${
                    active ? 'bg-violet-600 text-white shadow-sm' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <item.icon className="text-xs shrink-0" />
                  <span>{item.label}</span>
                  {item.id === 'orders' && (
                    <span className="ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-800 text-violet-300">
                      {orders.filter((o) => o.status === 'Processing').length}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800 space-y-2">
          <Link
            to="/demos/ecommerce"
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition"
          >
            <FaExternalLinkAlt className="text-[10px]" /> View Storefront
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-slate-700 hover:border-rose-500/60 hover:text-rose-300 text-xs font-medium text-slate-400 transition"
          >
            <FaSignOutAlt className="text-[11px]" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 text-slate-600 hover:text-slate-900">
              <FaBars />
            </button>
            <h1 className="text-lg font-bold text-slate-900 capitalize">{activeTab === 'overview' ? 'Merchant Overview' : activeTab}</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Live Store
            </span>
            <button
              type="button"
              onClick={openAddProduct}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold transition"
            >
              <FaPlus className="text-[10px]" /> Add Product
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto space-y-6">
          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Gross Revenue', value: formatINR(grossRevenue), delta: '+18.4% vs last wk' },
                  { label: 'Total Orders', value: orders.length, delta: `${orders.filter((o) => o.status === 'Processing').length} to fulfill` },
                  { label: 'Avg. Order Value', value: formatINR(avgOrderValue), delta: '+6.2% trend' },
                  { label: 'Low Stock SKUs', value: lowStockProducts.length, delta: 'Needs restock' },
                ].map((kpi) => (
                  <div key={kpi.label} className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
                    <p className="text-xs font-medium text-slate-500 mb-1">{kpi.label}</p>
                    <p className="text-2xl font-bold text-slate-900 tabular-nums">{kpi.value}</p>
                    <p className="text-[11px] text-violet-700 font-medium mt-1.5">{kpi.delta}</p>
                  </div>
                ))}
              </div>

              <div className="grid lg:grid-cols-12 gap-6">
                {/* Revenue Bar Chart */}
                <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-sm font-bold text-slate-900">Revenue Performance</h2>
                      <p className="text-xs text-slate-500">Completed &amp; shipped storefront sales (INR)</p>
                    </div>
                    <div className="inline-flex border border-slate-200 rounded-lg p-0.5 bg-slate-50 text-xs">
                      {['7d', '30d'].map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setChartRange(r)}
                          className={`px-3 py-1 rounded-md font-semibold transition ${chartRange === r ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'}`}
                        >
                          {r.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="h-52 flex items-end gap-3 sm:gap-5 px-1">
                    {chartData.map((d) => {
                      const pct = Math.max(8, Math.round((d.value / maxChart) * 100));
                      return (
                        <div key={d.label} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                          <span className="text-[10px] font-medium text-slate-500 tabular-nums">{Math.round(d.value / 1000)}k</span>
                          <div className="w-full max-w-[52px] rounded-t-md bg-violet-600/90 hover:bg-violet-700 transition-all" style={{ height: `${pct}%` }} />
                          <span className="text-[11px] font-semibold text-slate-600">{d.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Low Stock Alerts */}
                <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <FaExclamationTriangle className="text-amber-500 text-sm" />
                    <h2 className="text-sm font-bold text-slate-900">Inventory Alerts</h2>
                  </div>
                  <div className="space-y-3">
                    {lowStockProducts.length === 0 ? (
                      <p className="text-xs text-slate-500">All SKUs are well-stocked.</p>
                    ) : (
                      lowStockProducts.map((p) => (
                        <div key={p.id} className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-slate-900 truncate">{p.name}</p>
                            <p className="text-[11px] text-slate-500">{p.sku} · {p.stock} left</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleAdjustStock(p.id, 10)}
                            className="px-2.5 py-1 rounded bg-white border border-slate-300 text-[10px] font-bold text-violet-700 hover:border-violet-400 shrink-0"
                          >
                            +10
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* Recent Orders Preview */}
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                  <h2 className="text-sm font-bold text-slate-900">Recent Orders</h2>
                  <button type="button" onClick={() => setActiveTab('orders')} className="text-xs font-semibold text-violet-700 hover:underline">
                    Manage all →
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider text-[10px]">
                      <tr>
                        <th className="px-6 py-3">Order</th>
                        <th className="px-6 py-3">Customer</th>
                        <th className="px-6 py-3">Payment</th>
                        <th className="px-6 py-3">Total</th>
                        <th className="px-6 py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {orders.slice(0, 4).map((o) => (
                        <tr key={o.id} onClick={() => { setSelectedOrder(o); setActiveTab('orders'); }} className="hover:bg-slate-50 cursor-pointer">
                          <td className="px-6 py-3.5 font-mono font-semibold text-slate-900">{o.id}</td>
                          <td className="px-6 py-3.5 text-slate-700">{o.customer}</td>
                          <td className="px-6 py-3.5 text-slate-500">{o.payment}</td>
                          <td className="px-6 py-3.5 font-semibold tabular-nums">{formatINR(o.total)}</td>
                          <td className="px-6 py-3.5">
                            <span className={`px-2 py-0.5 rounded-full border text-[10px] font-semibold ${ORDER_BADGE[o.status]}`}>{o.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* PRODUCTS CRUD */}
          {activeTab === 'products' && (
            <div className="space-y-4">
              <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-sm">
                  <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
                  <input
                    type="text"
                    value={productQuery}
                    onChange={(e) => setProductQuery(e.target.value)}
                    placeholder="Search product or SKU..."
                    className="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-none focus:border-violet-600"
                  />
                </div>
                <select
                  value={productCat}
                  onChange={(e) => setProductCat(e.target.value)}
                  className="px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white text-slate-800"
                >
                  {['All', 'Dresses', 'Outerwear', 'Tops', 'Bottoms', 'Footwear', 'Accessories'].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="px-5 py-3">Product</th>
                      <th className="px-5 py-3">SKU</th>
                      <th className="px-5 py-3">Category</th>
                      <th className="px-5 py-3">Price</th>
                      <th className="px-5 py-3">Stock</th>
                      <th className="px-5 py-3">Status</th>
                      <th className="px-5 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredProducts.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50">
                        <td className="px-5 py-3.5 font-semibold text-slate-900">{p.name}</td>
                        <td className="px-5 py-3.5 font-mono text-slate-500">{p.sku}</td>
                        <td className="px-5 py-3.5 text-slate-600">{p.category}</td>
                        <td className="px-5 py-3.5 font-semibold tabular-nums">{formatINR(p.price)}</td>
                        <td className="px-5 py-3.5">
                          <div className="inline-flex items-center border border-slate-200 rounded">
                            <button type="button" onClick={() => handleAdjustStock(p.id, -1)} className="px-2 py-1 hover:bg-slate-100"><FaMinus className="text-[9px]" /></button>
                            <span className="px-2.5 font-semibold tabular-nums">{p.stock}</span>
                            <button type="button" onClick={() => handleAdjustStock(p.id, 1)} className="px-2 py-1 hover:bg-slate-100"><FaPlus className="text-[9px]" /></button>
                          </div>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                            p.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                            p.status === 'Low Stock' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                            'bg-rose-50 text-rose-700 border-rose-200'
                          }`}>{p.status}</span>
                        </td>
                        <td className="px-5 py-3.5 text-right space-x-2">
                          <button type="button" onClick={() => openEditProduct(p)} className="text-slate-500 hover:text-violet-700 p-1"><FaEdit /></button>
                          <button type="button" onClick={() => handleDeleteProduct(p.id)} className="text-slate-500 hover:text-rose-600 p-1"><FaTrash /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ORDERS */}
          {activeTab === 'orders' && (
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              <div className={`${selectedOrder ? 'lg:col-span-8' : 'lg:col-span-12'} space-y-4`}>
                <div className="flex flex-wrap gap-2">
                  {['All', 'Processing', 'Shipped', 'Delivered', 'Refunded'].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setOrderStatusFilter(s)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                        orderStatusFilter === s ? 'bg-violet-600 text-white border-violet-600' : 'bg-white text-slate-600 border-slate-200 hover:border-violet-400'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
                  <table className="w-full min-w-[660px] text-left text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px]">
                      <tr>
                        <th className="px-5 py-3">Order ID</th>
                        <th className="px-5 py-3">Customer</th>
                        <th className="px-5 py-3">Date</th>
                        <th className="px-5 py-3">Total</th>
                        <th className="px-5 py-3">Fulfillment</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredOrders.map((o) => (
                        <tr key={o.id} onClick={() => setSelectedOrder(o)} className={`hover:bg-slate-50 cursor-pointer ${selectedOrder?.id === o.id ? 'bg-violet-50/50' : ''}`}>
                          <td className="px-5 py-3.5 font-mono font-bold text-slate-900">{o.id}</td>
                          <td className="px-5 py-3.5">
                            <p className="font-semibold text-slate-900">{o.customer}</p>
                            <p className="text-[11px] text-slate-500">{o.items} items · {o.payment}</p>
                          </td>
                          <td className="px-5 py-3.5 text-slate-500">{o.date}</td>
                          <td className="px-5 py-3.5 font-semibold tabular-nums">{formatINR(o.total)}</td>
                          <td className="px-5 py-3.5" onClick={(e) => e.stopPropagation()}>
                            <select
                              value={o.status}
                              onChange={(e) => handleOrderStatus(o.id, e.target.value)}
                              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border focus:outline-none ${ORDER_BADGE[o.status]}`}
                            >
                              {['Processing', 'Shipped', 'Delivered', 'Refunded'].map((st) => <option key={st}>{st}</option>)}
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {selectedOrder && (
                <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[10px] font-mono text-slate-500">ORDER DOSSIER</p>
                      <h3 className="text-lg font-bold text-slate-900">{selectedOrder.id}</h3>
                    </div>
                    <button type="button" onClick={() => setSelectedOrder(null)} className="text-slate-400 hover:text-slate-700"><FaTimes /></button>
                  </div>
                  <div className="space-y-2 text-xs border-y border-slate-100 py-4">
                    <div className="flex justify-between"><span className="text-slate-500">Customer</span><strong className="text-slate-900">{selectedOrder.customer}</strong></div>
                    <div className="flex justify-between"><span className="text-slate-500">Email</span><span className="text-slate-700">{selectedOrder.email}</span></div>
                    <div className="flex justify-between"><span className="text-slate-500">Payment</span><span className="text-slate-700">{selectedOrder.payment}</span></div>
                    <div className="flex justify-between"><span className="text-slate-500">Ship To</span><span className="text-slate-700 text-right">{selectedOrder.address}</span></div>
                    <div className="flex justify-between pt-2 border-t border-slate-100"><span className="font-bold">Order Total</span><strong className="text-violet-700">{formatINR(selectedOrder.total)}</strong></div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toast.success(`Invoice PDF queued for ${selectedOrder.id}`)}
                    className="w-full py-2.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-violet-700 transition"
                  >
                    Download Tax Invoice
                  </button>
                </div>
              )}
            </div>
          )}

          {/* CUSTOMERS */}
          {activeTab === 'customers' && (
            <div className="space-y-4">
              <div className="relative max-w-sm">
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
                <input
                  type="text"
                  value={customerQuery}
                  onChange={(e) => setCustomerQuery(e.target.value)}
                  placeholder="Search name, email, or city..."
                  className="w-full pl-8 pr-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900"
                />
              </div>
              <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="px-5 py-3">Customer</th>
                      <th className="px-5 py-3">City</th>
                      <th className="px-5 py-3">Orders</th>
                      <th className="px-5 py-3">Lifetime Value</th>
                      <th className="px-5 py-3">Segment</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredCustomers.map((c) => (
                      <tr key={c.id} className="hover:bg-slate-50">
                        <td className="px-5 py-3.5">
                          <p className="font-semibold text-slate-900">{c.name}</p>
                          <p className="text-[11px] text-slate-500">{c.email}</p>
                        </td>
                        <td className="px-5 py-3.5 text-slate-600">{c.city}</td>
                        <td className="px-5 py-3.5 font-semibold">{c.orders}</td>
                        <td className="px-5 py-3.5 font-semibold tabular-nums">{formatINR(c.ltv)}</td>
                        <td className="px-5 py-3.5">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            c.segment === 'VIP' ? 'bg-violet-100 text-violet-800' :
                            c.segment === 'Repeat' ? 'bg-blue-100 text-blue-800' :
                            'bg-slate-100 text-slate-700'
                          }`}>{c.segment}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* DISCOUNTS */}
          {activeTab === 'coupons' && (
            <div className="grid lg:grid-cols-12 gap-6">
              <form onSubmit={handleAddCoupon} className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <h2 className="text-sm font-bold text-slate-900">Create Promo Code</h2>
                <input required type="text" placeholder="CODE (e.g. SUMMER20)" value={couponForm.code} onChange={(e) => setCouponForm({ ...couponForm, code: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-mono uppercase text-slate-900" />
                <input required type="text" placeholder="Discount (e.g. 20% OFF)" value={couponForm.discount} onChange={(e) => setCouponForm({ ...couponForm, discount: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-900" />
                <input type="number" placeholder="Min Order Value (₹)" value={couponForm.minOrder} onChange={(e) => setCouponForm({ ...couponForm, minOrder: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-900" />
                <button type="submit" className="w-full py-2.5 rounded-lg bg-violet-600 text-white text-xs font-semibold hover:bg-violet-700">Create Discount</button>
              </form>
              <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
                {coupons.map((c) => (
                  <div key={c.id} className="p-5 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="font-mono text-sm font-bold text-slate-900">{c.code}</p>
                      <p className="text-xs text-slate-500">{c.discount} · Min {formatINR(c.minOrder)} · {c.uses} redemptions</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setCoupons((prev) => prev.map((x) => (x.id === c.id ? { ...x, active: !x.active } : x)))}
                        className={`px-3 py-1 rounded-full text-[11px] font-bold border ${
                          c.active ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-100 text-slate-500 border-slate-200'
                        }`}
                      >
                        {c.active ? 'Active' : 'Paused'}
                      </button>
                      <button type="button" onClick={() => setCoupons((prev) => prev.filter((x) => x.id !== c.id))} className="text-slate-400 hover:text-rose-600 p-1.5">
                        <FaTrash className="text-xs" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SETTINGS */}
          {activeTab === 'settings' && (
            <div className="max-w-2xl bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
              <h2 className="text-base font-bold text-slate-900">Storefront Configuration</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Store Name</label>
                  <input type="text" value={settings.storeName} onChange={(e) => setSettings({ ...settings, storeName: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-900" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Support Email</label>
                  <input type="email" value={settings.supportEmail} onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-900" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Free Shipping Threshold (₹)</label>
                  <input type="number" value={settings.freeShippingThreshold} onChange={(e) => setSettings({ ...settings, freeShippingThreshold: Number(e.target.value) })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-900" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">GST Tax Rate (%)</label>
                  <input type="number" value={settings.gstPercent} onChange={(e) => setSettings({ ...settings, gstPercent: Number(e.target.value) })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-900" />
                </div>
              </div>
              <label className="flex items-center gap-2.5 text-sm text-slate-700 pt-2">
                <input type="checkbox" checked={settings.announcementEnabled} onChange={(e) => setSettings({ ...settings, announcementEnabled: e.target.checked })} className="accent-violet-600" />
                Show top promotional shipping banner on storefront
              </label>
              <button
                type="button"
                onClick={() => toast.success('Storefront settings saved.')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-violet-600 text-white text-xs font-semibold hover:bg-violet-700"
              >
                <FaCheckCircle /> Save Changes
              </button>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-slate-200 px-4 sm:px-6 py-4 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 StyleHub Merchant Console</span>
          <div className="flex items-center gap-5">
            <Link to="/demos/ecommerce" className="hover:text-violet-700">Storefront</Link>
            <button type="button" onClick={() => toast('StyleHub Privacy & Data Policy (Demo)', { icon: '🔒' })} className="hover:text-violet-700">Privacy</button>
            <button type="button" onClick={() => toast(`Support: ${settings.supportEmail}`, { icon: '💬' })} className="hover:text-violet-700">Support</button>
          </div>
        </footer>
      </div>

      {/* Product Add/Edit Modal */}
      <AnimatePresence>
        {showProductModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
            onClick={() => setShowProductModal(false)}
          >
            <motion.form
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onSubmit={handleSaveProduct}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-xl shadow-2xl border border-slate-200 max-w-md w-full p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900">{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
                <button type="button" onClick={() => setShowProductModal(false)} className="text-slate-400 hover:text-slate-700"><FaTimes /></button>
              </div>
              <input required type="text" placeholder="Product Name" value={productForm.name} onChange={(e) => setProductForm({ ...productForm, name: e.target.value })} className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-900" />
              <div className="grid grid-cols-2 gap-3">
                <input required type="text" placeholder="SKU" value={productForm.sku} onChange={(e) => setProductForm({ ...productForm, sku: e.target.value })} className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm font-mono text-slate-900" />
                <select value={productForm.category} onChange={(e) => setProductForm({ ...productForm, category: e.target.value })} className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm bg-white text-slate-900">
                  {['Dresses', 'Outerwear', 'Tops', 'Bottoms', 'Footwear', 'Accessories'].map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input required type="number" min={0} placeholder="Price (₹)" value={productForm.price} onChange={(e) => setProductForm({ ...productForm, price: e.target.value })} className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-900" />
                <input required type="number" min={0} placeholder="Stock Qty" value={productForm.stock} onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })} className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-900" />
              </div>
              <button type="submit" className="w-full py-2.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold">
                {editingProduct ? 'Save Product Changes' : 'Create Product'}
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EcommerceAdminDashboard;
