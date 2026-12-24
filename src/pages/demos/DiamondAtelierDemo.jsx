import { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import SEO from '../../components/common/SEO';
import CaratLayout from './carat/CaratLayout';
import CaratHome from './carat/CaratHome';
import CaratJewelry from './carat/CaratJewelry';
import CaratProductDetail from './carat/CaratProductDetail';
import CaratDiamonds from './carat/CaratDiamonds';
import CaratEducation from './carat/CaratEducation';
import CaratAppointments from './carat/CaratAppointments';

const BAG_KEY = 'carat_bag_items';
const WISH_KEY = 'carat_wishlist_ids';

const DiamondAtelierDemo = () => {
  const [bag, setBag] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(BAG_KEY) || '[]');
    } catch {
      return [];
    }
  });
  const [wishlistIds, setWishlistIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(WISH_KEY) || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(BAG_KEY, JSON.stringify(bag));
  }, [bag]);

  useEffect(() => {
    localStorage.setItem(WISH_KEY, JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  const handleToggleWishlist = (id) => {
    setWishlistIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((x) => x !== id);
      }
      toast.success('Saved to your wishlist.');
      return [...prev, id];
    });
  };

  const handleAddToBag = (item) => {
    setBag((prev) => {
      const existing = prev.find((p) => p.key === item.key);
      if (existing) {
        return prev.map((p) => (p.key === item.key ? { ...p, qty: p.qty + 1 } : p));
      }
      return [...prev, { ...item, qty: 1 }];
    });
    toast.success(`${item.name} added to your shopping bag.`);
  };

  const handleUpdateQty = (key, qty) => {
    if (qty <= 0) {
      setBag((prev) => prev.filter((p) => p.key !== key));
      return;
    }
    setBag((prev) => prev.map((p) => (p.key === key ? { ...p, qty } : p)));
  };

  const handleRemoveFromBag = (key) => {
    setBag((prev) => prev.filter((p) => p.key !== key));
  };

  const handleClearBag = () => setBag([]);

  return (
    <>
      <SEO
        title="Carat & Crown | Multi-Page Luxury Diamond & Jewelry Store"
        description="Ivory editorial luxury jewelry storefront inspired by Tiffany & Blue Nile featuring Loose Diamond Search Table, Fine Jewelry Catalog, Product Detail Pages, Shopping Bag, Wishlist, 4Cs Guide, and Private Appointments."
        keywords="luxury jewelry storefront, loose diamond search, 4cs guide, gia certified diamonds, react multi page ecommerce"
      />
      <CaratLayout
        bag={bag}
        wishlistCount={wishlistIds.length}
        onUpdateQty={handleUpdateQty}
        onRemoveFromBag={handleRemoveFromBag}
        onClearBag={handleClearBag}
      >
        <Routes>
          <Route index element={<CaratHome wishlistIds={wishlistIds} onToggleWishlist={handleToggleWishlist} />} />
          <Route path="jewelry" element={<CaratJewelry wishlistIds={wishlistIds} onToggleWishlist={handleToggleWishlist} />} />
          <Route
            path="jewelry/:slug"
            element={
              <CaratProductDetail
                wishlistIds={wishlistIds}
                onToggleWishlist={handleToggleWishlist}
                onAddToBag={handleAddToBag}
              />
            }
          />
          <Route path="diamonds" element={<CaratDiamonds onAddToBag={handleAddToBag} />} />
          <Route path="education" element={<CaratEducation />} />
          <Route path="appointments" element={<CaratAppointments />} />
          <Route path="*" element={<Navigate to="/demos/diamond-atelier" replace />} />
        </Routes>
      </CaratLayout>
    </>
  );
};

export default DiamondAtelierDemo;
