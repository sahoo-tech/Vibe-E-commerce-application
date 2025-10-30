import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Products API
export const getProducts = async () => {
  const response = await api.get('/products');
  return response.data;
};

export const getProduct = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

// Cart API
export const getCart = async (userId = 'guest') => {
  const response = await api.get(`/cart?userId=${userId}`);
  return response.data;
};

export const addToCart = async (productId, quantity, userId = 'guest') => {
  const response = await api.post('/cart', { productId, quantity, userId });
  return response.data;
};

export const updateCartItem = async (productId, quantity, userId = 'guest') => {
  const response = await api.put(`/cart/${productId}?userId=${userId}`, { quantity });
  return response.data;
};

export const removeFromCart = async (productId, userId = 'guest') => {
  const response = await api.delete(`/cart/${productId}?userId=${userId}`);
  return response.data;
};

export const clearCart = async (userId = 'guest') => {
  const response = await api.delete(`/cart?userId=${userId}`);
  return response.data;
};

// Checkout API
export const checkout = async (checkoutData) => {
  const response = await api.post('/checkout', checkoutData);
  return response.data;
};

export const getOrders = async (userId = 'guest') => {
  const response = await api.get(`/checkout/orders?userId=${userId}`);
  return response.data;
};

export const getOrder = async (orderId) => {
  const response = await api.get(`/checkout/orders/${orderId}`);
  return response.data;
};

export default api;