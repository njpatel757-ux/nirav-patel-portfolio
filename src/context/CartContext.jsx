import { createContext, useContext, useState, useEffect } from 'react';
import { storage } from '../services/storage';
import toast from 'react-hot-toast';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    setCart(storage.getCart());
    setWishlist(storage.getWishlist());
  }, []);

  const addToCart = (product) => {
    const updatedCart = storage.addToCart(product);
    setCart(updatedCart);
    toast.success(`${product.name} added to cart`);
  };

  const removeFromCart = (productId) => {
    const updatedCart = storage.removeFromCart(productId);
    setCart(updatedCart);
    toast.success('Item removed from cart');
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }
    const updatedCart = storage.updateCartQuantity(productId, quantity);
    setCart(updatedCart);
  };

  const clearCart = () => {
    storage.clearCart();
    setCart([]);
    toast.success('Cart cleared');
  };

  const addToWishlist = (product) => {
    const updatedWishlist = storage.addToWishlist(product);
    setWishlist(updatedWishlist);
    toast.success(`${product.name} added to wishlist`);
  };

  const removeFromWishlist = (productId) => {
    const updatedWishlist = storage.removeFromWishlist(productId);
    setWishlist(updatedWishlist);
    toast.success('Item removed from wishlist');
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
  const cartCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  return (
    <CartContext.Provider value={{
      cart,
      wishlist,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      addToWishlist,
      removeFromWishlist,
      cartTotal,
      cartCount,
    }}>
      {children}
    </CartContext.Provider>
  );
};
