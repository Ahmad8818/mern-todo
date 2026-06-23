import api from './axiosInstance';
export const healthApi = {
  check: () => api.get('/health').then((r) => ({ data: r.data, durationMs: r.duration })),
};
