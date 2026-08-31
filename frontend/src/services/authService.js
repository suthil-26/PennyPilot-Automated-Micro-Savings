import api from './api';

const authService = {
  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    
    // STRICT FIX: Directly set localStorage here for T22 and T23
    if (response.data) {
      const token = response.data.token || response.data;
      const role = response.data.role || 'ADMIN';
      
      localStorage.setItem('token', token);
      localStorage.setItem('role', role);
    }
    
    return response.data;
  },
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
  }
};

export default authService;