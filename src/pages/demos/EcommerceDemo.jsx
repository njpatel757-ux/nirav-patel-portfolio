import { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import SEO from '../../components/common/SEO';
import StyleHubLayout from './stylehub/StyleHubLayout';
import StyleHubHome from './stylehub/StyleHubHome';
import StyleHubShop from './stylehub/StyleHubShop';
import StyleHubPDP from './stylehub/StyleHubPDP';
import StyleHubTrackOrder from './stylehub/StyleHubTrackOrder';

const BAG_KEY = 'stylehub_bag_v2';
const WISH_KEY = 'stylehub_wish_v2';

const EcommerceDemo = () => {
  const [bag, setBag] = useState(() => {
    try { return JSON.parse(localStorage.getItem(BAG_KEY) || '[]'); } catch { return []; }
  });
  const [wishlistIds, setWishlistIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem(WISH_KEY) || '[]'); } catch { return []; }
  });

  useEffect(() => { localStorage.setItem(BAG_KEY, JSON.stringify(bag)); }, [bag]);
  useEffect(() => { localStorage.setItem(WISH_KEY, JSON.stringify(wishlistIds)); }, [wishlistIds]);

  const handleToggleWishlist = (id) => {
    setWishlistIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      toast.success('Saved to your wishlist.');
      return [...prev, id];
    });
  };

  const handleAddToBag = (item) => {
    setBag((prev) => {
      const exists = prev.find((x) => x.key === item.key);
      if (exists) return prev.map((x) => (x.key === item.key ? { ...x, qty: x.qty + 1 } : x));
      return [...prev, { ...item, qty: 1 }];
    });
    toast.success(`${item.name} added to bag.`);
  };

  const handleUpdateQty = (key, qty) => {
    if (qty <= 0) {
      setBag((prev) => prev.filter((x) => x.key !== key));
      return;
    }
    setBag((prev) => prev.map((x) => (x.key === key ? { ...x, qty } : x)));
  };

  const handleRemove = (key) => setBag((prev) => prev.filter((x) => x.key !== key));
  const handleClearBag = () => setBag([]);

  return (
    <>
      <SEO
        title="StyleHub | Multi-Page Fashion & Lifestyle Storefront"
        description="Zara & Myntra-inspired multi-page fashion e-commerce platform with Flash Sale countdown, filterable catalog, Product Detail Pages with pincode delivery ETA, coupon bag drawer, order tracking, and Merchant Admin portal."
        keywords="fashion ecommerce demo, myntra zara inspired ui, product detail page, coupon cart drawer, react multi page store"
      />
      <StyleHubLayout
        bag={bag}
        wishlistCount={wishlistIds.length}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClearBag={handleClearBag}
      >
        <Routes>
          <Route index element={<StyleHubHome wishlistIds={wishlistIds} onToggleWishlist={handleToggleWishlist} />} />
          <Route path="shop" element={<StyleHubShop wishlistIds={wishlistIds} onToggleWishlist={handleToggleWishlist} />} />
          <Route path="product/:slug" element={<StyleHubPDP wishlistIds={wishlistIds} onToggleWishlist={handleToggleWishlist} onAddToBag={handleAddToBag} />} />
          <Route path="track" element={<StyleHubTrackOrder />} />
          <Route path="*" element={<Navigate to="/demos/ecommerce" replace />} />
        </Routes>
      </StyleHubLayout>
    </>
  );
};

export default EcommerceDemo;
