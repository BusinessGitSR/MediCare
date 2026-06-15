import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Add token to requests
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Normalize Sequelize `id` to `_id` for frontend compatibility
function normalizeId(obj: any): any {
  if (Array.isArray(obj)) return obj.map(normalizeId);
  if (obj && typeof obj === 'object') {
    if ('id' in obj && !('_id' in obj)) {
      obj._id = obj.id;
    }
    for (const key of Object.keys(obj)) {
      if (typeof obj[key] === 'object' && obj[key] !== null) {
        normalizeId(obj[key]);
      }
    }
  }
  return obj;
}

// Handle auth errors + normalize IDs
api.interceptors.response.use(
  (response) => {
    if (response.data) {
      normalizeId(response.data);
    }
    return response;
  },
  (error) => {
    if (error.response?.status === 401 && typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;