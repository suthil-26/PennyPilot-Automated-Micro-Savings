import api from './api';

const authService = {
  login: async (credentials) => {
    const res = await api.post('/api/auth/login', credentials);
    const data = res?.data !== undefined ? res.data : res;
    const token = data?.token || data?.jwt || data?.accessToken;
    const role = data?.role || (data?.user && data?.user?.role) || 'ADMIN';

    if (token) localStorage.setItem('token', token);
    if (role) localStorage.setItem('role', role);

    return data;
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