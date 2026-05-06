import axios from 'axios';

const BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

const api = axios.create({
  baseURL: BASE,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

// ── Auth token injection ──────────────────────────────────────────────────────
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('dqp_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ── Products ──────────────────────────────────────────────────────────────────
export const fetchProducts = (params = {}) =>
  api.get('/api/products', { params }).then((r) => r.data);

export const fetchProduct = (id) =>
  api.get(`/api/products/${id}`).then((r) => r.data);

// ── Quote ────────────────────────────────────────────────────────────────────
export const calculateQuote = (payload) =>
  api.post('/api/quote', payload).then((r) => r.data);

export const submitQuoteRequest = (payload) =>
  api.post('/api/quote-request', payload).then((r) => r.data);

// ── Shipping ─────────────────────────────────────────────────────────────────
export const fetchShippingRates = (params) =>
  api.get('/api/shipping-rates', { params }).then((r) => r.data);

// ── Exchange rates ────────────────────────────────────────────────────────────
export const fetchExchangeRates = () =>
  api.get('/api/exchange-rates').then((r) => r.data);

// ── File upload (artwork) ─────────────────────────────────────────────────────
export const uploadArtwork = (file, onProgress) => {
  const form = new FormData();
  form.append('artwork', file);
  return api.post('/api/upload/artwork', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (e) => onProgress && onProgress(Math.round((e.loaded * 100) / e.total)),
  }).then((r) => r.data);
};

// ── Contact ───────────────────────────────────────────────────────────────────
export const sendContactMessage = (payload) =>
  api.post('/api/contact', payload).then((r) => r.data);

export default api;
