import { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import SEO from '../../components/common/SEO';
import SpiceLayout from './spicegarden/SpiceLayout';
import SpiceHome from './spicegarden/SpiceHome';
import SpiceMenu from './spicegarden/SpiceMenu';
import SpiceReserve from './spicegarden/SpiceReserve';
import SpiceEvents from './spicegarden/SpiceEvents';

const CART_KEY = 'spicegarden_cart_v2';

const RestaurantDemo = () => {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); } catch { return []; }
  });

  useEffect(() => { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }, [cart]);

  const handleAddToCart = (dish) => {
    setCart((prev) => {
      const ex = prev.find((i) => i.id === dish.id);
      if (ex) return prev.map((i) => (i.id === dish.id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { ...dish, qty: 1 }];
    });
    toast.success(`${dish.name} added to order.`);
  };

  const handleUpdateQty = (id, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.id !== id));
      return;
    }
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)));
  };

  return (
    <>
      <SEO
        title="Spice Garden | Multi-Page Heritage Indian Restaurant"
        description="Dishoom & OpenTable-inspired restaurant website featuring dietary & spice-filtered menu, online ordering cart, Chef's Tasting Menu, time-slot reservations, private dining catering, and POS Admin portal."
        keywords="restaurant website demo, opentable reservation ui, dietary filter menu, online ordering cart"
      />
      <SpiceLayout
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={(id) => setCart((prev) => prev.filter((i) => i.id !== id))}
        onClearCart={() => setCart([])}
      >
        <Routes>
          <Route index element={<SpiceHome onAddToCart={handleAddToCart} />} />
          <Route path="menu" element={<SpiceMenu onAddToCart={handleAddToCart} />} />
          <Route path="reserve" element={<SpiceReserve />} />
          <Route path="events" element={<SpiceEvents />} />
          <Route path="*" element={<Navigate to="/demos/restaurant" replace />} />
        </Routes>
      </SpiceLayout>
    </>
  );
};

export default RestaurantDemo;
