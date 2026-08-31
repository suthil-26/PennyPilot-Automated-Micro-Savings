import api from './api';

const authService = {
  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    
    // T22 & T23 Fix: Save to localStorage immediately upon login
    if (response.data) {
      if (response.data.token) localStorage.setItem('token', response.data.token);
      if (response.data.role) localStorage.setItem('role', response.data.role);
    }
    
    return response.data;
  },
  
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
  }
};

export default authService;