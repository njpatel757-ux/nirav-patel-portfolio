import { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import SEO from '../../components/common/SEO';
import VedaLayout from './vedaroots/VedaLayout';
import VedaHome from './vedaroots/VedaHome';
import VedaShop from './vedaroots/VedaShop';
import VedaDoshaQuiz from './vedaroots/VedaDoshaQuiz';
import VedaIngredients from './vedaroots/VedaIngredients';

const CART_KEY = 'vedaroots_cart';

const VedaRootsDemo = () => {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...product, qty: 1 }];
    });
    toast.success(`${product.name} added to bag`);
  };

  const handleUpdateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const handleRemove = (id) => setCart((prev) => prev.filter((i) => i.id !== id));
  const handleClearCart = () => setCart([]);

  return (
    <>
      <SEO
        title="VedaRoots Botanicals | D2C Ayurveda & Wellness Skincare"
        description="Luxury D2C Ayurvedic skincare storefront inspired by Forest Essentials & Kama Ayurveda with filterable shop, live bag drawer (coupon VEDA15), Dosha skin quiz, and botanical glossary."
        keywords="ayurveda d2c store react, botanical skincare ui, dosha quiz web app, forest essentials inspired"
      />
      <VedaLayout
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClearCart={handleClearCart}
      >
        <Routes>
          <Route index element={<VedaHome onAddToCart={handleAddToCart} />} />
          <Route path="shop" element={<VedaShop onAddToCart={handleAddToCart} />} />
          <Route path="dosha-quiz" element={<VedaDoshaQuiz onAddToCart={handleAddToCart} />} />
          <Route path="ingredients" element={<VedaIngredients />} />
          <Route path="*" element={<Navigate to="/demos/vedaroots" replace />} />
        </Routes>
      </VedaLayout>
    </>
  );
};

export default VedaRootsDemo;
