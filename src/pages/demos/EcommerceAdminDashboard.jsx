import { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import toast from 'react-hot-toast';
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
  FaBell,
  FaDownload,
  FaStar,
  FaCopy,
  FaArrowUp,
} from 'react-icons/fa';

const STORAGE_KEYS = {
  products: 'stylehub_admin_products_v3',
  orders: 'stylehub_admin_orders_v3',
  coupons: 'stylehub_admin_coupons_v3',
  settings: 'stylehub_admin_settings_v3',
};

const getStockStatus = (stock) => (stock <= 0 ? 'Out of Stock' : stock <= 6 ? 'Low Stock' : 'Active');

const INITIAL_PRODUCTS = [
  {
    id: 'PRD-101', sku: 'SH-DRS-01', name: 'Silk Wrap Evening Dress', collection: 'Signature Silk',
    category: 'Dresses', price: 4299, mrp: 5499, cost: 2150, stock: 24, maxStock: 40, variants: 4, sold: 142, rating: 4.9,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d58183?w=200&q=80',
  },
  {
    id: 'PRD-102', sku: 'SH-JKT-04', name: 'Tailored Wool Blend Blazer', collection: 'Executive Edit',
    category: 'Outerwear', price: 6499, mrp: 7999, cost: 3400, stock: 6, maxStock: 30, variants: 3, sold: 88, rating: 4.8,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=200&q=80',
  },
  {
    id: 'PRD-103', sku: 'SH-TOP-09', name: 'Linen Oversized Shirt', collection: 'Resort Capsule',
    category: 'Tops', price: 1899, mrp: 2499, cost: 820, stock: 42, maxStock: 50, variants: 5, sold: 231, rating: 4.7,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=200&q=80',
  },
  {
    id: 'PRD-104', sku: 'SH-FTW-12', name: 'Italian Leather Loafers', collection: 'Atelier Footwear',
    category: 'Footwear', price: 5499, mrp: 6999, cost: 2900, stock: 3, maxStock: 25, variants: 4, sold: 64, rating: 4.9,
    image: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=200&q=80',
  },
  {
    id: 'PRD-105', sku: 'SH-ACC-07', name: 'Structured Tote Handbag', collection: 'Everyday Luxe',
    category: 'Accessories', price: 3299, mrp: 3999, cost: 1450, stock: 18, maxStock: 30, variants: 3, sold: 119, rating: 4.6,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=200&q=80',
  },
  {
    id: 'PRD-106', sku: 'SH-DNM-03', name: 'High-Rise Straight Denim', collection: 'Core Denim',
    category: 'Bottoms', price: 2799, mrp: 3499, cost: 1200, stock: 0, maxStock: 35, variants: 6, sold: 197, rating: 4.5,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=200&q=80',
  },
];

const INITIAL_ORDERS = [
  { id: 'ORD-9041', customer: 'Ananya Verma', email: 'ananya.v@gmail.com', date: '24 Dec 2026', items: 2, total: 6198, payment: 'UPI', status: 'Processing', address: 'Bandra West, Mumbai 400050', carrier: 'BlueDart Express' },
  { id: 'ORD-9040', customer: 'Rohan Kulkarni', email: 'rohan.k@outlook.com', date: '24 Dec 2026', items: 1, total: 6499, payment: 'Card', status: 'Shipped', address: 'Indiranagar, Bengaluru 560038', carrier: 'Delhivery Air' },
  { id: 'ORD-9039', customer: 'Priya Shah', email: 'priya.shah@gmail.com', date: '23 Dec 2026', items: 3, total: 9697, payment: 'UPI', status: 'Delivered', address: 'Bodakdev, Ahmedabad 380054', carrier: 'BlueDart Express' },
  { id: 'ORD-9038', customer: 'Vikram Singh', email: 'vikram.s@icloud.com', date: '23 Dec 2026', items: 1, total: 5499, payment: 'COD', status: 'Delivered', address: 'Vasant Kunj, New Delhi 110070', carrier: 'Ecom Express' },
  { id: 'ORD-9037', customer: 'Neha Nair', email: 'neha.n@gmail.com', date: '22 Dec 2026', items: 2, total: 4698, payment: 'Card', status: 'Refunded', address: 'Jubilee Hills, Hyderabad 500033', carrier: 'Delhivery Surface' },
];

const INITIAL_CUSTOMERS = [
  { id: 'CUS-01', name: 'Priya Shah', email: 'priya.shah@gmail.com', city: 'Ahmedabad', orders: 9, ltv: 38450, lastActive: '2 hrs ago', segment: 'VIP' },
  { id: 'CUS-02', name: 'Ananya Verma', email: 'ananya.v@gmail.com', city: 'Mumbai', orders: 6, ltv: 24900, lastActive: '14 mins ago', segment: 'VIP' },
  { id: 'CUS-03', name: 'Rohan Kulkarni', email: 'rohan.k@outlook.com', city: 'Bengaluru', orders: 3, ltv: 14200, lastActive: '1 day ago', segment: 'Repeat' },
  { id: 'CUS-04', name: 'Vikram Singh', email: 'vikram.s@icloud.com', city: 'Delhi NCR', orders: 1, ltv: 5499, lastActive: '2 days ago', segment: 'New' },
  { id: 'CUS-05', name: 'Neha Nair', email: 'neha.n@gmail.com', city: 'Hyderabad', orders: 2, ltv: 8990, lastActive: '3 days ago', segment: 'Repeat' },
];

const INITIAL_COUPONS = [
  { id: 'CPN-1', code: 'WELCOME15', discount: '15% OFF', minOrder: 1999, uses: 142, limit: 500, active: true },
  { id: 'CPN-2', code: 'FESTIVE25', discount: '25% OFF', minOrder: 4999, uses: 89, limit: 250, active: true },
  { id: 'CPN-3', code: 'FREESHIP', discount: 'Free Shipping', minOrder: 0, uses: 310, limit: 350, active: false },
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
  Processing: 'bg-amber-50 text-amber-800 border-amber-200',
  Shipped: 'bg-sky-50 text-sky-800 border-sky-200',
  Delivered: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Refunded: 'bg-rose-50 text-rose-800 border-rose-200',
};

const PAYMENT_BADGE = {
  UPI: 'bg-violet-50 text-violet-700 border-violet-200',
  Card: 'bg-slate-100 text-slate-700 border-slate-200',
  COD: 'bg-amber-50 text-amber-800 border-amber-200',
};

const CATEGORY_BADGE = {
  Dresses: 'bg-pink-50 text-pink-700 border-pink-200',
  Outerwear: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  Tops: 'bg-sky-50 text-sky-700 border-sky-200',
  Footwear: 'bg-amber-50 text-amber-800 border-amber-200',
  Accessories: 'bg-violet-50 text-violet-700 border-violet-200',
  Bottoms: 'bg-teal-50 text-teal-700 border-teal-200',
};

const STATUS_STYLE = {
  Active: { pill: 'bg-emerald-50 text-emerald-700 border-emerald-200', dot: 'bg-emerald-500' },
  'Low Stock': { pill: 'bg-amber-50 text-amber-800 border-amber-200', dot: 'bg-amber-500' },
  'Out of Stock': { pill: 'bg-rose-50 text-rose-700 border-rose-200', dot: 'bg-rose-500' },
};

const formatINR = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

const initials = (name) =>
  name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();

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

const exportCSV = (filename, headers, rows) => {
  const csv = [headers.join(','), ...rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
  toast.success(`Exported ${filename}`);
};

const EcommerceAdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [chartRange, setChartRange] = useState('7d');
  const [showNotifs, setShowNotifs] = useState(false);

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

  // Filters & Selection
  const [productQuery, setProductQuery] = useState('');
  const [productCat, setProductCat] = useState('All');
  const [stockFilter, setStockFilter] = useState('All');
  const [productSort, setProductSort] = useState('default');
  const [selectedIds, setSelectedIds] = useState([]);

  const [orderStatusFilter, setOrderStatusFilter] = useState('All');
  const [customerQuery, setCustomerQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showProductModal, setShowProductModal] = useState(false);
  const [productForm, setProductForm] = useState({ name: '', sku: '', collection: 'New Arrival', category: 'Dresses', price: '', cost: '', stock: '' });
  const [couponForm, setCouponForm] = useState({ code: '', discount: '', minOrder: '', limit: '200' });

  useEffect(() => {
    const isAuth = sessionStorage.getItem('ecommerceAdminAuth');
    if (!isAuth) navigate('/demos/ecommerce-admin-login', { replace: true });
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

  // Derived metrics (always dynamically computed from live stock)
  const grossRevenue = useMemo(() => orders.filter((o) => o.status !== 'Refunded').reduce((s, o) => s + o.total, 0), [orders]);
  const avgOrderValue = useMemo(() => {
    const valid = orders.filter((o) => o.status !== 'Refunded');
    return valid.length ? Math.round(grossRevenue / valid.length) : 0;
  }, [orders, grossRevenue]);

  const productStats = useMemo(() => {
    let active = 0;
    let low = 0;
    let out = 0;
    let invValue = 0;
    products.forEach((p) => {
      const st = getStockStatus(p.stock);
      if (st === 'Active') active += 1;
      else if (st === 'Low Stock') low += 1;
      else out += 1;
      invValue += p.price * p.stock;
    });
    return { total: products.length, active, low, out, invValue };
  }, [products]);

  const lowStockProducts = useMemo(() => products.filter((p) => p.stock <= 6), [products]);
  const pendingOrdersCount = orders.filter((o) => o.status === 'Processing').length;

  const chartData = chartRange === '7d' ? REVENUE_7D : REVENUE_30D;
  const maxChart = Math.max(...chartData.map((d) => d.value), 1);

  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => {
      const st = getStockStatus(p.stock);
      if (productCat !== 'All' && p.category !== productCat) return false;
      if (stockFilter !== 'All' && st !== stockFilter) return false;
      if (productQuery.trim()) {
        const q = productQuery.toLowerCase();
        if (!p.name.toLowerCase().includes(q) && !p.sku.toLowerCase().includes(q) && !(p.collection || '').toLowerCase().includes(q)) return false;
      }
      return true;
    });
    if (productSort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (productSort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (productSort === 'stock-asc') list = [...list].sort((a, b) => a.stock - b.stock);
    if (productSort === 'sold-desc') list = [...list].sort((a, b) => (b.sold || 0) - (a.sold || 0));
    return list;
  }, [products, productCat, stockFilter, productQuery, productSort]);

  const filteredOrders = useMemo(() => (orderStatusFilter === 'All' ? orders : orders.filter((o) => o.status === orderStatusFilter)), [orders, orderStatusFilter]);

  const filteredCustomers = useMemo(() => {
    if (!customerQuery.trim()) return INITIAL_CUSTOMERS;
    const q = customerQuery.toLowerCase();
    return INITIAL_CUSTOMERS.filter((c) => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.city.toLowerCase().includes(q));
  }, [customerQuery]);

  const allVisibleSelected = filteredProducts.length > 0 && filteredProducts.every((p) => selectedIds.includes(p.id));

  const toggleSelectAll = () => {
    if (allVisibleSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredProducts.map((p) => p.id));
    }
  };

  const toggleSelect = (id) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleBulkRestock = () => {
    setProducts((prev) => prev.map((p) => (selectedIds.includes(p.id) ? { ...p, stock: p.stock + 10 } : p)));
    toast.success(`Restocked +10 units for ${selectedIds.length} products.`);
    setSelectedIds([]);
  };

  const handleBulkDelete = () => {
    setProducts((prev) => prev.filter((p) => !selectedIds.includes(p.id)));
    toast.success(`Deleted ${selectedIds.length} selected products.`);
    setSelectedIds([]);
  };

  const openAddProduct = () => {
    setEditingProduct(null);
    setProductForm({ name: '', sku: `SH-${Math.floor(100 + Math.random() * 900)}`, collection: 'Seasonal Edit', category: 'Dresses', price: '', cost: '', stock: '12' });
    setShowProductModal(true);
  };

  const openEditProduct = (p) => {
    setEditingProduct(p);
    setProductForm({
      name: p.name,
      sku: p.sku,
      collection: p.collection || 'Core Collection',
      category: p.category,
      price: String(p.price),
      cost: String(p.cost || Math.round(p.price * 0.5)),
      stock: String(p.stock),
    });
    setShowProductModal(true);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    const price = Math.max(0, Number(productForm.price) || 0);
    const cost = Math.max(0, Number(productForm.cost) || Math.round(price * 0.5));
    const stock = Math.max(0, Number(productForm.stock) || 0);
    if (editingProduct) {
      setProducts((prev) => prev.map((p) => (p.id === editingProduct.id ? { ...p, ...productForm, price, cost, stock } : p)));
      toast.success(`Updated ${productForm.name}.`);
    } else {
      const next = {
        id: `PRD-${Date.now().toString().slice(-3)}`,
        name: productForm.name,
        sku: productForm.sku || 'SH-NEW',
        collection: productForm.collection || 'New Arrival',
        category: productForm.category,
        price,
        mrp: Math.round(price * 1.25),
        cost,
        stock,
        maxStock: Math.max(30, stock),
        variants: 3,
        sold: 0,
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=200&q=80',
      };
      setProducts((prev) => [next, ...prev]);
      toast.success(`Added ${next.name} to catalog.`);
    }
    setShowProductModal(false);
  };

  const handleAdjustStock = (id, delta) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, stock: Math.max(0, p.stock + delta) } : p)));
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
        limit: Number(couponForm.limit) || 200,
        active: true,
      },
      ...prev,
    ]);
    setCouponForm({ code: '', discount: '', minOrder: '', limit: '200' });
    toast.success('Discount code created.');
  };

  return (
    <div className="min-h-screen bg-[#F5F6FA] text-slate-900 flex font-sans antialiased">
      {sidebarOpen && <div className="fixed inset-0 bg-black/45 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Enterprise Merchant Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-[#0F172A] text-slate-300 flex flex-col justify-between transition-transform lg:translate-x-0 border-r border-slate-800 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="h-16 px-5 border-b border-slate-800/90 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white flex items-center justify-center shadow-md shadow-violet-500/20">
                <FaShoppingBag className="text-sm" />
              </div>
              <div>
                <p className="text-sm font-bold text-white leading-tight flex items-center gap-1.5">
                  StyleHub
                  <span className="px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider bg-violet-500/20 text-violet-300 border border-violet-500/30">
                    PRO
                  </span>
                </p>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider">Merchant Console</p>
              </div>
            </div>
            <button type="button" onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white">
              <FaTimes />
            </button>
          </div>

          <div className="px-3 pt-4 pb-2">
            <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500 mb-2">Workspace</p>
            <nav className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition ${
                      active
                        ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-sm shadow-violet-900/40'
                        : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                    }`}
                  >
                    <item.icon className="text-xs shrink-0" />
                    <span>{item.label}</span>
                    {item.id === 'products' && productStats.low + productStats.out > 0 && (
                      <span className={`ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded-full ${active ? 'bg-white/20 text-white' : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'}`}>
                        {productStats.low + productStats.out}
                      </span>
                    )}
                    {item.id === 'orders' && pendingOrdersCount > 0 && (
                      <span className={`ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded-full ${active ? 'bg-white/20 text-white' : 'bg-violet-500/20 text-violet-300'}`}>
                        {pendingOrdersCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Bottom Store Profile & Actions */}
        <div className="p-4 border-t border-slate-800/90 space-y-2.5">
          <div className="flex items-center gap-2.5 p-2.5 rounded-lg bg-slate-900/90 border border-slate-800">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
              NP
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">Nirav Patel</p>
              <p className="text-[10px] text-slate-400 truncate">Store Owner · Admin</p>
            </div>
          </div>
          <Link
            to="/demos/ecommerce"
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition"
          >
            <FaExternalLinkAlt className="text-[10px]" /> View Storefront
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-slate-700/80 hover:border-rose-500/60 hover:text-rose-300 text-xs font-medium text-slate-400 transition"
          >
            <FaSignOutAlt className="text-[11px]" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Enterprise Topbar */}
        <header className="sticky top-0 z-20 h-16 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button type="button" onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 text-slate-600 hover:text-slate-900">
              <FaBars />
            </button>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-bold text-slate-900 truncate leading-tight">
                {activeTab === 'overview' ? 'Merchant Overview' : NAV_ITEMS.find((n) => n.id === activeTab)?.label}
              </h1>
              <p className="hidden sm:block text-[11px] text-slate-500">
                {settings.storeName} · Last synced just now
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live Store
            </span>

            {/* Notification Bell */}
            <div className="relative">
              <button
                type="button"
                aria-label="Notifications"
                onClick={() => setShowNotifs((v) => !v)}
                className="relative w-9 h-9 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-600 transition"
              >
                <FaBell className="text-sm" />
                {lowStockProducts.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center">
                    {lowStockProducts.length}
                  </span>
                )}
              </button>
              {showNotifs && (
                <div className="absolute right-0 mt-2 w-72 bg-white border border-slate-200 rounded-xl shadow-xl p-3 z-50 space-y-2">
                  <p className="text-xs font-bold text-slate-900 px-1">Store Alerts</p>
                  {lowStockProducts.map((p) => (
                    <div key={p.id} className="p-2.5 rounded-lg bg-amber-50/70 border border-amber-200/70 text-xs">
                      <p className="font-semibold text-slate-900">{p.name}</p>
                      <p className="text-[11px] text-amber-800">{p.stock === 0 ? 'Out of stock' : `Only ${p.stock} units left`}</p>
                    </div>
                  ))}
                  {pendingOrdersCount > 0 && (
                    <div className="p-2.5 rounded-lg bg-violet-50 border border-violet-200/70 text-xs">
                      <p className="font-semibold text-slate-900">{pendingOrdersCount} order awaiting dispatch</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() =>
                exportCSV(
                  'stylehub-products.csv',
                  ['SKU', 'Name', 'Category', 'Price', 'Cost', 'Stock', 'Sold', 'Status'],
                  products.map((p) => [p.sku, p.name, p.category, p.price, p.cost || 0, p.stock, p.sold || 0, getStockStatus(p.stock)])
                )
              }
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition"
            >
              <FaDownload className="text-[10px]" /> Export
            </button>

            <button
              type="button"
              onClick={openAddProduct}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-sm transition"
            >
              <FaPlus className="text-[10px]" /> Add Product
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-[1440px] w-full mx-auto space-y-5">
          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Gross Revenue', value: formatINR(grossRevenue), badge: '+18.4%', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
                  { label: 'Orders', value: orders.length, badge: `${pendingOrdersCount} pending`, color: 'text-violet-700 bg-violet-50 border-violet-200' },
                  { label: 'Avg. Order Value', value: formatINR(avgOrderValue), badge: '+6.2%', color: 'text-sky-700 bg-sky-50 border-sky-200' },
                  { label: 'Inventory Alerts', value: productStats.low + productStats.out, badge: `${productStats.out} OOS`, color: 'text-amber-800 bg-amber-50 border-amber-200' },
                ].map((kpi) => (
                  <div key={kpi.label} className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-xs font-medium text-slate-500">{kpi.label}</p>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${kpi.color}`}>{kpi.badge}</span>
                    </div>
                    <p className="text-2xl font-bold text-slate-900 tabular-nums">{kpi.value}</p>
                  </div>
                ))}
              </div>

              <div className="grid lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-sm font-bold text-slate-900">Revenue Performance</h2>
                      <p className="text-xs text-slate-500">Storefront gross sales in INR</p>
                    </div>
                    <div className="inline-flex border border-slate-200 rounded-lg p-0.5 bg-slate-50 text-xs">
                      {['7d', '30d'].map((r) => (
                        <button key={r} type="button" onClick={() => setChartRange(r)} className={`px-3 py-1 rounded-md font-semibold transition ${chartRange === r ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'}`}>
                          {r.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="h-52 flex items-end gap-3 sm:gap-5 px-1">
                    {chartData.map((d) => (
                      <div key={d.label} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                        <span className="text-[10px] font-semibold text-slate-500 tabular-nums">{Math.round(d.value / 1000)}k</span>
                        <div className="w-full max-w-[56px] rounded-t-md bg-gradient-to-t from-violet-600 to-indigo-500 hover:from-violet-700 transition-all" style={{ height: `${Math.max(8, Math.round((d.value / maxChart) * 100))}%` }} />
                        <span className="text-[11px] font-semibold text-slate-600">{d.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
                  <div className="flex items-center gap-2 mb-4">
                    <FaExclamationTriangle className="text-amber-500 text-sm" />
                    <h2 className="text-sm font-bold text-slate-900">Restock Queue</h2>
                  </div>
                  <div className="space-y-2.5">
                    {lowStockProducts.map((p) => (
                      <div key={p.id} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center gap-3">
                        <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover border border-slate-200 shrink-0" />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-slate-900 truncate">{p.name}</p>
                          <p className="text-[10px] text-slate-500">{p.sku} · {p.stock} left</p>
                        </div>
                        <button type="button" onClick={() => handleAdjustStock(p.id, 10)} className="px-2.5 py-1 rounded-md bg-white border border-slate-300 text-[10px] font-bold text-violet-700 hover:border-violet-400">
                          +10
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* PRODUCTS CATALOG (PRODUCTION GRADE) */}
          {activeTab === 'products' && (
            <div className="space-y-5">
              {/* 5-Card Inventory Health Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {[
                  { label: 'Total SKUs', value: productStats.total, accent: 'border-l-slate-700', sub: 'Catalog items' },
                  { label: 'Active', value: productStats.active, accent: 'border-l-emerald-500', sub: 'Healthy stock' },
                  { label: 'Low Stock', value: productStats.low, accent: 'border-l-amber-500', sub: '≤ 6 units left' },
                  { label: 'Out of Stock', value: productStats.out, accent: 'border-l-rose-500', sub: 'Action needed' },
                  { label: 'Inventory Value', value: formatINR(productStats.invValue), accent: 'border-l-violet-600', sub: 'Retail stock worth' },
                ].map((stat) => (
                  <div key={stat.label} className={`bg-white border border-slate-200 border-l-4 ${stat.accent} rounded-xl px-4 py-3.5 shadow-xs`}>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">{stat.label}</p>
                    <p className="text-xl font-bold text-slate-900 tabular-nums mt-0.5">{stat.value}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{stat.sub}</p>
                  </div>
                ))}
              </div>

              {/* Filter & Bulk Action Toolbar */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs space-y-3">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                  <div className="relative flex-1 max-w-md">
                    <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
                    <input
                      type="text"
                      value={productQuery}
                      onChange={(e) => setProductQuery(e.target.value)}
                      placeholder="Search by product name, SKU, or collection..."
                      className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-none focus:border-violet-600"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <select value={productCat} onChange={(e) => setProductCat(e.target.value)} className="px-3 py-2 border border-slate-300 rounded-lg text-xs font-medium bg-white text-slate-800">
                      {['All', 'Dresses', 'Outerwear', 'Tops', 'Bottoms', 'Footwear', 'Accessories'].map((c) => <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>)}
                    </select>
                    <select value={stockFilter} onChange={(e) => setStockFilter(e.target.value)} className="px-3 py-2 border border-slate-300 rounded-lg text-xs font-medium bg-white text-slate-800">
                      <option value="All">All Statuses</option>
                      <option value="Active">Active</option>
                      <option value="Low Stock">Low Stock</option>
                      <option value="Out of Stock">Out of Stock</option>
                    </select>
                    <select value={productSort} onChange={(e) => setProductSort(e.target.value)} className="px-3 py-2 border border-slate-300 rounded-lg text-xs font-medium bg-white text-slate-800">
                      <option value="default">Sort: Default</option>
                      <option value="sold-desc">Best Selling</option>
                      <option value="price-desc">Price: High → Low</option>
                      <option value="price-asc">Price: Low → High</option>
                      <option value="stock-asc">Stock: Low → High</option>
                    </select>
                  </div>
                </div>

                {/* Contextual Bulk Actions Bar */}
                {selectedIds.length > 0 && (
                  <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-violet-50 border border-violet-200 text-xs">
                    <span className="font-semibold text-violet-900">{selectedIds.length} product{selectedIds.length > 1 ? 's' : ''} selected</span>
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={handleBulkRestock} className="px-3 py-1.5 rounded-md bg-white border border-violet-300 text-violet-800 font-semibold hover:bg-violet-100">
                        Restock +10
                      </button>
                      <button type="button" onClick={handleBulkDelete} className="px-3 py-1.5 rounded-md bg-rose-600 text-white font-semibold hover:bg-rose-700">
                        Delete Selected
                      </button>
                      <button type="button" onClick={() => setSelectedIds([])} className="px-2 py-1 text-slate-600 hover:text-slate-900">
                        Clear
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Production-Grade Products Data Table */}
              <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-x-auto">
                <table className="w-full min-w-[960px] text-left text-xs">
                  <thead className="bg-slate-50/90 border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="pl-5 pr-2 py-3.5 w-10">
                        <input type="checkbox" checked={allVisibleSelected} onChange={toggleSelectAll} className="accent-violet-600 rounded" aria-label="Select all products" />
                      </th>
                      <th className="px-4 py-3.5">Product</th>
                      <th className="px-4 py-3.5">SKU</th>
                      <th className="px-4 py-3.5">Category</th>
                      <th className="px-4 py-3.5">Price &amp; Margin</th>
                      <th className="px-4 py-3.5">Stock Level</th>
                      <th className="px-4 py-3.5">Sales</th>
                      <th className="px-4 py-3.5">Status</th>
                      <th className="px-5 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredProducts.map((p) => {
                      const status = getStockStatus(p.stock);
                      const stStyle = STATUS_STYLE[status];
                      const margin = p.price > 0 ? Math.round(((p.price - (p.cost || p.price * 0.5)) / p.price) * 100) : 0;
                      const barPct = Math.min(100, Math.round((p.stock / (p.maxStock || 30)) * 100));
                      const barColor = status === 'Out of Stock' ? 'bg-rose-500' : status === 'Low Stock' ? 'bg-amber-500' : 'bg-emerald-500';
                      const checked = selectedIds.includes(p.id);

                      return (
                        <tr key={p.id} className={`transition ${checked ? 'bg-violet-50/40' : 'hover:bg-slate-50/90'}`}>
                          <td className="pl-5 pr-2 py-4">
                            <input type="checkbox" checked={checked} onChange={() => toggleSelect(p.id)} className="accent-violet-600 rounded" aria-label={`Select ${p.name}`} />
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-3.5">
                              <img
                                src={p.image}
                                alt={p.name}
                                className="w-11 h-11 rounded-lg object-cover border border-slate-200 bg-slate-100 shrink-0"
                              />
                              <div className="min-w-0">
                                <p className="font-bold text-slate-900 truncate">{p.name}</p>
                                <div className="flex items-center gap-2 mt-0.5 text-[10px] text-slate-500">
                                  <span>{p.collection || 'Core Line'}</span>
                                  <span>•</span>
                                  <span>{p.variants || 3} variants</span>
                                  <span>•</span>
                                  <span className="inline-flex items-center gap-0.5 text-amber-600 font-semibold">
                                    <FaStar className="text-[9px]" /> {p.rating || 4.8}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <button
                              type="button"
                              onClick={() => { navigator.clipboard?.writeText(p.sku); toast.success(`Copied ${p.sku}`); }}
                              className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-mono text-[11px] font-medium transition"
                            >
                              {p.sku} <FaCopy className="text-[9px] text-slate-400" />
                            </button>
                          </td>
                          <td className="px-4 py-4">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold border ${CATEGORY_BADGE[p.category] || 'bg-slate-100 text-slate-700 border-slate-200'}`}>
                              {p.category}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-baseline gap-1.5">
                              <span className="font-bold text-slate-900 tabular-nums">{formatINR(p.price)}</span>
                              {p.mrp > p.price && <span className="text-[10px] text-slate-400 line-through tabular-nums">{formatINR(p.mrp)}</span>}
                            </div>
                            <span className="inline-block mt-0.5 text-[10px] font-semibold text-emerald-700">{margin}% margin</span>
                          </td>
                          <td className="px-4 py-4">
                            <div className="w-28 space-y-1.5">
                              <div className="inline-flex items-center border border-slate-200 rounded-md bg-white shadow-2xs">
                                <button type="button" onClick={() => handleAdjustStock(p.id, -1)} className="px-2 py-1 text-slate-500 hover:bg-slate-100 rounded-l-md">
                                  <FaMinus className="text-[8px]" />
                                </button>
                                <span className="px-2.5 font-bold tabular-nums text-slate-900">{p.stock}</span>
                                <button type="button" onClick={() => handleAdjustStock(p.id, 1)} className="px-2 py-1 text-slate-500 hover:bg-slate-100 rounded-r-md">
                                  <FaPlus className="text-[8px]" />
                                </button>
                              </div>
                              <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                                <div className={`h-full rounded-full transition-all ${barColor}`} style={{ width: `${barPct}%` }} />
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <p className="font-bold text-slate-900 tabular-nums">{p.sold || 0}</p>
                            <p className="text-[10px] text-emerald-600 inline-flex items-center gap-0.5">
                              <FaArrowUp className="text-[8px]" /> units
                            </p>
                          </td>
                          <td className="px-4 py-4">
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border whitespace-nowrap ${stStyle.pill}`}>
                              <span className={`w-1.5 h-1.5 rounded-full ${stStyle.dot}`} />
                              {status}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-right whitespace-nowrap space-x-1">
                            <button type="button" aria-label="Edit product" onClick={() => openEditProduct(p)} className="p-2 rounded-lg text-slate-500 hover:text-violet-700 hover:bg-violet-50 transition">
                              <FaEdit />
                            </button>
                            <button type="button" aria-label="Delete product" onClick={() => { setProducts((prev) => prev.filter((x) => x.id !== p.id)); toast.success('Product removed.'); }} className="p-2 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition">
                              <FaTrash />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                <div className="px-5 py-3 border-t border-slate-100 bg-slate-50/60 flex items-center justify-between text-[11px] text-slate-500">
                  <span>Showing <strong className="text-slate-800">{filteredProducts.length}</strong> of {products.length} products</span>
                  <span>Stock ≤ 6 automatically flags <strong className="text-amber-700">Low Stock</strong></span>
                </div>
              </div>
            </div>
          )}

          {/* ORDERS */}
          {activeTab === 'orders' && (
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              <div className={`${selectedOrder ? 'lg:col-span-8' : 'lg:col-span-12'} space-y-4`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-2">
                    {['All', 'Processing', 'Shipped', 'Delivered', 'Refunded'].map((s) => (
                      <button key={s} type="button" onClick={() => setOrderStatusFilter(s)} className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition ${orderStatusFilter === s ? 'bg-violet-600 text-white border-violet-600' : 'bg-white text-slate-600 border-slate-200 hover:border-violet-400'}`}>
                        {s}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => exportCSV('stylehub-orders.csv', ['Order ID', 'Customer', 'Date', 'Payment', 'Total', 'Status'], orders.map((o) => [o.id, o.customer, o.date, o.payment, o.total, o.status]))}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <FaDownload className="text-[10px]" /> Export Orders
                  </button>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-x-auto">
                  <table className="w-full min-w-[700px] text-left text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px]">
                      <tr>
                        <th className="px-5 py-3">Order ID</th>
                        <th className="px-5 py-3">Customer</th>
                        <th className="px-5 py-3">Payment</th>
                        <th className="px-5 py-3">Carrier</th>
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
                            <p className="text-[11px] text-slate-500">{o.items} items · {o.date}</p>
                          </td>
                          <td className="px-5 py-3.5">
                            <span className={`px-2 py-0.5 rounded-md border text-[10px] font-bold ${PAYMENT_BADGE[o.payment]}`}>{o.payment}</span>
                          </td>
                          <td className="px-5 py-3.5 text-slate-600">{o.carrier}</td>
                          <td className="px-5 py-3.5 font-bold tabular-nums">{formatINR(o.total)}</td>
                          <td className="px-5 py-3.5" onClick={(e) => e.stopPropagation()}>
                            <select value={o.status} onChange={(e) => handleOrderStatus(o.id, e.target.value)} className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${ORDER_BADGE[o.status]}`}>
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
                <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold border mb-1.5 ${ORDER_BADGE[selectedOrder.status]}`}>{selectedOrder.status}</span>
                      <h3 className="text-lg font-bold text-slate-900">{selectedOrder.id}</h3>
                    </div>
                    <button type="button" onClick={() => setSelectedOrder(null)} className="text-slate-400 hover:text-slate-700"><FaTimes /></button>
                  </div>
                  <div className="space-y-2.5 text-xs border-y border-slate-100 py-4">
                    <div className="flex justify-between"><span className="text-slate-500">Customer</span><strong className="text-slate-900">{selectedOrder.customer}</strong></div>
                    <div className="flex justify-between"><span className="text-slate-500">Email</span><span className="text-slate-700">{selectedOrder.email}</span></div>
                    <div className="flex justify-between"><span className="text-slate-500">Carrier</span><span className="text-slate-700">{selectedOrder.carrier}</span></div>
                    <div className="flex justify-between"><span className="text-slate-500">Ship To</span><span className="text-slate-700 text-right">{selectedOrder.address}</span></div>
                    <div className="flex justify-between pt-2 border-t border-slate-100"><span className="font-bold">Total Paid</span><strong className="text-violet-700 text-sm">{formatINR(selectedOrder.total)}</strong></div>
                  </div>
                  <button type="button" onClick={() => toast.success(`Invoice PDF generated for ${selectedOrder.id}`)} className="w-full py-2.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-violet-700 transition">
                    Download GST Invoice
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
                <input type="text" value={customerQuery} onChange={(e) => setCustomerQuery(e.target.value)} placeholder="Search name, email, or city..." className="w-full pl-8 pr-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900" />
              </div>
              <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-x-auto">
                <table className="w-full min-w-[680px] text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="px-5 py-3">Customer</th>
                      <th className="px-5 py-3">City</th>
                      <th className="px-5 py-3">Orders</th>
                      <th className="px-5 py-3">Lifetime Value</th>
                      <th className="px-5 py-3">Last Active</th>
                      <th className="px-5 py-3">Segment</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredCustomers.map((c) => (
                      <tr key={c.id} className="hover:bg-slate-50">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full bg-violet-100 text-violet-800 text-[11px] font-bold flex items-center justify-center shrink-0">
                              {initials(c.name)}
                            </span>
                            <div>
                              <p className="font-semibold text-slate-900">{c.name}</p>
                              <p className="text-[11px] text-slate-500">{c.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-slate-600">{c.city}</td>
                        <td className="px-5 py-3.5 font-semibold">{c.orders}</td>
                        <td className="px-5 py-3.5 font-bold tabular-nums">{formatINR(c.ltv)}</td>
                        <td className="px-5 py-3.5 text-slate-500">{c.lastActive}</td>
                        <td className="px-5 py-3.5">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                            c.segment === 'VIP' ? 'bg-violet-50 text-violet-800 border-violet-200' :
                            c.segment === 'Repeat' ? 'bg-sky-50 text-sky-800 border-sky-200' :
                            'bg-slate-100 text-slate-700 border-slate-200'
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
              <form onSubmit={handleAddCoupon} className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs">
                <h2 className="text-sm font-bold text-slate-900">Create Promo Code</h2>
                <input required type="text" placeholder="CODE (e.g. SUMMER20)" value={couponForm.code} onChange={(e) => setCouponForm({ ...couponForm, code: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-mono uppercase text-slate-900" />
                <input required type="text" placeholder="Discount (e.g. 20% OFF)" value={couponForm.discount} onChange={(e) => setCouponForm({ ...couponForm, discount: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-900" />
                <div className="grid grid-cols-2 gap-2">
                  <input type="number" placeholder="Min Order (₹)" value={couponForm.minOrder} onChange={(e) => setCouponForm({ ...couponForm, minOrder: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-900" />
                  <input type="number" placeholder="Usage Limit" value={couponForm.limit} onChange={(e) => setCouponForm({ ...couponForm, limit: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-900" />
                </div>
                <button type="submit" className="w-full py-2.5 rounded-lg bg-violet-600 text-white text-xs font-semibold hover:bg-violet-700">Create Discount</button>
              </form>
              <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl divide-y divide-slate-100 shadow-xs">
                {coupons.map((c) => {
                  const pct = Math.min(100, Math.round((c.uses / Math.max(1, c.limit || 200)) * 100));
                  return (
                    <div key={c.id} className="p-5 flex flex-wrap items-center justify-between gap-4">
                      <div className="min-w-[200px] flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-mono text-sm font-bold text-slate-900">{c.code}</p>
                          <span className="px-2 py-0.5 rounded bg-violet-50 text-violet-700 border border-violet-200 text-[10px] font-bold">{c.discount}</span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">Min {formatINR(c.minOrder)} · {c.uses} / {c.limit || 200} redeemed</p>
                        <div className="h-1.5 w-48 rounded-full bg-slate-100 overflow-hidden mt-2">
                          <div className="h-full bg-violet-600 rounded-full" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setCoupons((prev) => prev.map((x) => (x.id === c.id ? { ...x, active: !x.active } : x)))}
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border ${
                            c.active ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-100 text-slate-500 border-slate-200'
                          }`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${c.active ? 'bg-emerald-500' : 'bg-slate-400'}`} />
                          {c.active ? 'Active' : 'Paused'}
                        </button>
                        <button type="button" onClick={() => setCoupons((prev) => prev.filter((x) => x.id !== c.id))} className="text-slate-400 hover:text-rose-600 p-1.5">
                          <FaTrash className="text-xs" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* SETTINGS */}
          {activeTab === 'settings' && (
            <div className="max-w-2xl bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5 shadow-xs">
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
                Show promotional shipping banner on storefront
              </label>
              <button type="button" onClick={() => toast.success('Storefront settings saved.')} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-violet-600 text-white text-xs font-semibold hover:bg-violet-700">
                <FaCheckCircle /> Save Changes
              </button>
            </div>
          )}
        </main>

        <footer className="bg-white border-t border-slate-200 px-4 sm:px-6 py-3.5 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 StyleHub Merchant Console</span>
          <div className="flex items-center gap-5">
            <Link to="/demos/ecommerce" className="hover:text-violet-700">Storefront</Link>
            <button type="button" onClick={() => toast('StyleHub Privacy Policy (Demo)', { icon: '🔒' })} className="hover:text-violet-700">Privacy</button>
            <button type="button" onClick={() => toast(`Support: ${settings.supportEmail}`, { icon: '💬' })} className="hover:text-violet-700">Support</button>
          </div>
        </footer>
      </div>

      {/* Add/Edit Product Modal */}
      <AnimatePresence>
        {showProductModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setShowProductModal(false)}>
            <motion.form initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} onSubmit={handleSaveProduct} onClick={(e) => e.stopPropagation()} className="bg-white rounded-xl shadow-2xl border border-slate-200 max-w-md w-full p-6 space-y-4">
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
              <div className="grid grid-cols-3 gap-3">
                <input required type="number" min={0} placeholder="Price (₹)" value={productForm.price} onChange={(e) => setProductForm({ ...productForm, price: e.target.value })} className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-900" />
                <input type="number" min={0} placeholder="Cost (₹)" value={productForm.cost} onChange={(e) => setProductForm({ ...productForm, cost: e.target.value })} className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-900" />
                <input required type="number" min={0} placeholder="Stock" value={productForm.stock} onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })} className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-900" />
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
