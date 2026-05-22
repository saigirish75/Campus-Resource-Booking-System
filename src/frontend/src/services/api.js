import api from '../utils/api';

export const authAPI = {
  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },

  updateProfile: async (userData) => {
    const response = await api.put('/auth/profile', userData);
    return response.data;
  },

  changePassword: async (passwords) => {
    const response = await api.put('/auth/change-password', passwords);
    return response.data;
  },
};

export const resourceAPI = {
  getAll: async (params = {}) => {
    const response = await api.get('/resources', { params });
    return response.data.data;
  },

  getById: async (id) => {
    const response = await api.get(`/resources/${id}`);
    return response.data.data;
  },

  create: async (resourceData) => {
    const response = await api.post('/resources', resourceData);
    return response.data.data;
  },

  update: async (id, resourceData) => {
    const response = await api.put(`/resources/${id}`, resourceData);
    return response.data.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/resources/${id}`);
    return response.data.data;
  },
};

export const bookingAPI = {
  getAll: async (params = {}) => {
    const response = await api.get('/bookings', { params });
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/bookings/${id}`);
    return response.data;
  },

  create: async (bookingData) => {
    const response = await api.post('/bookings', bookingData);
    return response.data;
  },

  acquireHold: async (holdData) => {
    const response = await api.post('/bookings/hold', holdData);
    return response.data;
  },

  releaseHold: async (holdId) => {
    const response = await api.delete(`/bookings/hold/${holdId}`);
    return response.data;
  },

  searchAvailable: async (params) => {
    const response = await api.get('/bookings/available', { params });
    return response.data;
  },

  approve: async (id, notes) => {
    const response = await api.put(`/bookings/${id}/approve`, { approval_notes: notes });
    return response.data;
  },

  reject: async (id, reason) => {
    const response = await api.put(`/bookings/${id}/reject`, { rejection_reason: reason });
    return response.data;
  },

  cancel: async (id) => {
    const response = await api.put(`/bookings/${id}/cancel`);
    return response.data;
  },

  checkIn: async (id, qrCodeData) => {
    const response = await api.post(`/bookings/${id}/checkin`, { qr_code_data: qrCodeData });
    return response.data;
  },

  checkOut: async (id) => {
    const response = await api.post(`/bookings/${id}/checkout`);
    return response.data;
  },
};

export const analyticsAPI = {
  getUtilization: async (params) => {
    const response = await api.get('/analytics/utilization', { params });
    return response.data;
  },

  getPeakHours: async () => {
    const response = await api.get('/analytics/peak-hours');
    return response.data;
  },

  getTopResources: async () => {
    const response = await api.get('/analytics/top-resources');
    return response.data;
  },
};
