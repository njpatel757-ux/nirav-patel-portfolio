const STORAGE_KEYS = {
  CART: 'ecommerce_cart',
  WISHLIST: 'ecommerce_wishlist',
  AUTH_TOKEN: 'authToken',
  USER: 'user',
};

export const storage = {
  // Cart operations
  getCart: () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.CART)) || [];
    } catch {
      return [];
    }
  },
  
  setCart: (cart) => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  },
  
  addToCart: (product) => {
    const cart = storage.getCart();
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      existing.quantity = (existing.quantity || 1) + 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    storage.setCart(cart);
    return cart;
  },
  
  removeFromCart: (productId) => {
    const cart = storage.getCart().filter(item => item.id !== productId);
    storage.setCart(cart);
    return cart;
  },
  
  updateCartQuantity: (productId, quantity) => {
    const cart = storage.getCart();
    const item = cart.find(item => item.id === productId);
    if (item) {
      item.quantity = quantity;
      storage.setCart(cart);
    }
    return cart;
  },
  
  clearCart: () => {
    localStorage.removeItem(STORAGE_KEYS.CART);
  },
  
  // Wishlist operations
  getWishlist: () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.WISHLIST)) || [];
    } catch {
      return [];
    }
  },
  
  setWishlist: (wishlist) => {
    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
  },
  
  addToWishlist: (product) => {
    const wishlist = storage.getWishlist();
    if (!wishlist.find(item => item.id === product.id)) {
      wishlist.push(product);
      storage.setWishlist(wishlist);
    }
    return wishlist;
  },
  
  removeFromWishlist: (productId) => {
    const wishlist = storage.getWishlist().filter(item => item.id !== productId);
    storage.setWishlist(wishlist);
    return wishlist;
  },
  
  // Auth operations
  setAuthToken: (token) => {
    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
  },
  
  getAuthToken: () => {
    return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  },
  
  removeAuthToken: () => {
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
  },
  
  setUser: (user) => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  },
  
  getUser: () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.USER));
    } catch {
      return null;
    }
  },
  
  removeUser: () => {
    localStorage.removeItem(STORAGE_KEYS.USER);
  },
  
  clearAll: () => {
    Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
  },
};
