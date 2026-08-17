import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Thêm token vào mỗi request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  getProfile: () => API.get('/auth/profile'),
  updateProfile: (data) => API.put('/auth/profile', data),
  getUsers: () => API.get('/auth/admin/users'),
  updateUserRole: (id, role) => API.put(`/auth/admin/users/${id}/role`, { role }),
};

// Product API
export const productAPI = {
  getAll: (params) => API.get('/product', { params }),
  getById: (id) => API.get(`/product/${id}`),
  create: (data) => API.post('/product', data),
  update: (id, data) => API.put(`/product/${id}`, data),
  delete: (id) => API.delete(`/product/${id}`),
  addReview: (id, data) => API.post(`/product/${id}/reviews`, data),
};

// Cart API
export const cartAPI = {
  get: () => API.get('/cart'),
  add: (data) => API.post('/cart/add', data),
  update: (itemId, data) => API.put(`/cart/update/${itemId}`, data),
  remove: (itemId) => API.delete(`/cart/remove/${itemId}`),
  clear: () => API.delete('/cart/clear'),
};

// Order API
export const orderAPI = {
  create: (data) => API.post('/orders/create', data),
  getAll: () => API.get('/orders'),
  getById: (id) => API.get(`/orders/${id}`),
  updateStatus: (id, data) => API.put(`/orders/${id}/status`, data),
  getAllAdmin: () => API.get('/orders/admin/all'),
  delete: (id) => API.delete(`/orders/${id}`),
};

export default API;
