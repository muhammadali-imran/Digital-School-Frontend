import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// Single, centralized request interceptor.
// Tenant slug is resolved once at startup by TenantProvider and cached in
// localStorage — this interceptor just reads it, it never re-derives it.
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;

    const tenantSlug = localStorage.getItem('tenant_slug');
    if (tenantSlug) config.headers['x-tenant-slug'] = tenantSlug;

    const studentId = localStorage.getItem('active_student_id');
    if (studentId) config.headers['x-student-id'] = studentId;

    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
