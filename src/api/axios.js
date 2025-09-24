// src/services/api.js
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// User API methods
export const userAPI = {
  // Get all users
  getUsers: () => api.get('/v1/users'),
  
  // Get single user
  getUser: (id) => api.get(`/v1/users/${id}`),
  
  // Create user
  createUser: (userData) => api.post('/v1/users', userData),
  
  // Update user
  updateUser: (id, userData) => api.put(`/v1/users/${id}`, userData),
  
  // Delete user
  deleteUser: (id) => api.delete(`/v1/users/${id}`),
};

// Auth API methods
export const authAPI = {
  login: (credentials) => api.post('/v1/login', credentials),
  logout: () => api.post('/v1/logout'),
  getCurrentUser: () => api.get('/v1/user'),
  refreshToken: () => api.post('/v1/refresh-token'),
};

export default api;