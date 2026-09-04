import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  timeout: 10000,
});

// Attach Authorization Bearer token automatically if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('owner_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Customer Portal Endpoints
export const getPackages = () => api.get('/packages');
export const createBooking = (payload) => api.post('/bookings', payload);

// Owner ERP Endpoints
export const ownerLogin = (credentials) => api.post('/owner/login', credentials);
export const getOwnerBookings = () => api.get('/owner/bookings');
export const updateBookingStatus = (id, status) => api.patch(`/owner/bookings/${id}/status`, { status });
export const assignVehicle = (id, vehicle_id) => api.patch(`/owner/bookings/${id}/assign`, {
  jeep_id: vehicle_id || null,
});
export const getFleet = () => api.get('/owner/fleet');

export default api;

// Customer Inquiries
export const createInquiry = (payload) => api.post('/inquiries', payload);

// ERP Inquiries
export const getOwnerInquiries = () => api.get('/owner/inquiries');

export const toggleInquiryResolved = (id) => api.patch(`/owner/inquiries/${id}/toggle-resolve`);

export const createJeep = (payload) => api.post('/owner/fleet', payload);
export const updateJeep = (id, payload) => api.patch(`/owner/fleet/${id}`, payload);
export const deleteJeep = (id) => api.delete(`/owner/fleet/${id}`);

// Safari Package Pricing
export const updatePackagePrice = (id, payload) => api.patch(`/owner/packages/${id}`, payload);
