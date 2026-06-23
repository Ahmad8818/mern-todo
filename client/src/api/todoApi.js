import api from './axiosInstance';

export const todoApi = {
  list: (params) => api.get('/todos', { params }).then((r) => r.data),
  get: (id) => api.get(`/todos/${id}`).then((r) => r.data),
  create: (data) => api.post('/todos', data).then((r) => r.data),
  update: (id, data) => api.put(`/todos/${id}`, data).then((r) => r.data),
  patch: (id, data) => api.patch(`/todos/${id}`, data).then((r) => r.data),
  remove: (id) => api.delete(`/todos/${id}`).then((r) => r.data),
};
