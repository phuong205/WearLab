import React, { createContext, useState, useEffect } from 'react';
import { cartAPI } from '../api';
import { useAuth } from './AuthContext';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);
  const { token } = useAuth();

  useEffect(() => {
    if (token) {
      loadCart();
    }
  }, [token]);

  const loadCart = async () => {
    try {
      setLoading(true);
      const response = await cartAPI.get();
      setCart(response.data);
    } catch (err) {
      console.error('Lỗi tải giỏ hàng:', err);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId, quantity, size, color) => {
    try {
      const response = await cartAPI.add({ productId, quantity, size, color });
      setCart(response.data.cart);
      return response.data;
    } catch (err) {
      throw err;
    }
  };

  const updateCartItem = async (itemId, quantity) => {
    try {
      const response = await cartAPI.update(itemId, { quantity });
      setCart(response.data.cart);
      return response.data;
    } catch (err) {
      throw err;
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      const response = await cartAPI.remove(itemId);
      setCart(response.data.cart);
      return response.data;
    } catch (err) {
      throw err;
    }
  };

  const clearCart = async () => {
    try {
      const response = await cartAPI.clear();
      setCart(response.data.cart);
      return response.data;
    } catch (err) {
      throw err;
    }
  };

  const cartItemCount = cart?.items?.length || 0;
  const cartTotal = cart?.totalPrice || 0;

  return (
    <CartContext.Provider value={{
      cart,
      loading,
      cartItemCount,
      cartTotal,
      addToCart,
      updateCartItem,
      removeFromCart,
      clearCart,
      loadCart
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = React.useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};
