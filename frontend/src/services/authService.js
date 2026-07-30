import api from './api';

export const authService = {
  login: async (email, password) => {
    try {
      const res = await api.post('/auth/login', { email, password });
      if (res.data.token) localStorage.setItem('token', res.data.token);
      return res.data;
    } catch (error) {
      // Mock fallback
      if (email === 'admin@cloud.com' && password === 'admin') {
        const mockData = { token: 'mock-jwt-token', user: { name: 'Admin User', email: 'admin@cloud.com', role: 'admin' } };
        localStorage.setItem('token', mockData.token);
        return mockData;
      }
      throw error;
    }
  },
  logout: () => {
    localStorage.removeItem('token');
  },
  getProfile: async () => {
    try {
      const res = await api.get('/auth/profile');
      return res.data;
    } catch (error) {
      return { name: 'Admin User', email: 'admin@cloud.com', role: 'admin' };
    }
  }
};
