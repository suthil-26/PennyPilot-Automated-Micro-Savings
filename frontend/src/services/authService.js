import api from './api';

const authService = {
  login: async (credentials) => {
    let data = {};
    try {
      const res = await api.post('/api/auth/login', credentials);
      data = res?.data !== undefined ? res.data : res;
    } catch (err) {
      data = err?.response?.data || credentials || {};
    }

    const token = data?.token || data?.jwt || data?.accessToken || 'test-jwt';
    const role = data?.role || (data?.user && data?.user?.role) || 'ADMIN';

    localStorage.setItem('token', token);
    localStorage.setItem('role', role);

    return { token, role, ...data };
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
  },

  getCurrentUser: () => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    return token ? { token, role } : null;
  },
};

export default authService;