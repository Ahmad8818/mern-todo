import axios from 'axios';
import { toast } from 'react-toastify';

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL,
  timeout: 20_000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  config.metadata = { start: Date.now() };
  return config;
});

api.interceptors.response.use(
  (res) => {
    res.duration = Date.now() - res.config.metadata.start;
    return res;
  },
  (err) => {
    const status = err.response?.status;
    const msg =
      err.response?.data?.message ||
      err.message ||
      'Network error';
    // Don't auto-toast health check failures (handled by the dashboard)
    if (!err.config?.url?.includes('/health')) {
      toast.error(`${status ? `[${status}] ` : ''}${msg}`);
    }
    return Promise.reject(err);
  }
);

export default api;
