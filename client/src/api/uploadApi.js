import api from './axiosInstance';

export const uploadApi = {
  upload: (file) => {
    const fd = new FormData();
    fd.append('image', file);
    return api
      .post('/upload', fd, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((r) => r.data);
  },
  remove: (publicId) =>
    api.delete(`/upload/${encodeURIComponent(publicId)}`).then((r) => r.data),
};
