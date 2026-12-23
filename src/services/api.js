import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message || error.message || 'Something went wrong';
    return Promise.reject({ message, status: error.response?.status });
  }
);

// Restaurant API
export const restaurantAPI = {
  getMenu: () => api.get('/restaurant/menu'),
  createReservation: (data) => api.post('/restaurant/reservations', data),
  checkAvailability: (date, time) => api.get(`/restaurant/availability?date=${date}&time=${time}`),
};

// Medical Clinic API
export const medicalAPI = {
  getDoctors: () => api.get('/medical/doctors'),
  createAppointment: (data) => api.post('/medical/appointments', data),
  getAvailableSlots: (doctorId, date) => api.get(`/medical/slots?doctorId=${doctorId}&date=${date}`),
};

// E-commerce API
export const ecommerceAPI = {
  getProducts: (filters) => api.get('/ecommerce/products', { params: filters }),
  createOrder: (data) => api.post('/ecommerce/orders', data),
  verifyPayment: (data) => api.post('/ecommerce/verify-payment', data),
};

// Dashboard API
export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats'),
  getUsers: (page, limit) => api.get(`/dashboard/users?page=${page}&limit=${limit}`),
  updateUser: (id, data) => api.put(`/dashboard/users/${id}`, data),
  deleteUser: (id) => api.delete(`/dashboard/users/${id}`),
  exportData: (format) => api.get(`/dashboard/export?format=${format}`, { responseType: 'blob' }),
};

// SaaS Landing API
export const saasAPI = {
  subscribe: (email) => api.post('/saas/subscribe', { email }),
  createCheckout: (plan) => api.post('/saas/checkout', { plan }),
};

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (data) => api.post('/auth/register', data),
  logout: () => api.post('/auth/logout'),
  getProfile: () => api.get('/auth/profile'),
};

export default api;
