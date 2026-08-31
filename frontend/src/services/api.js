import axios from 'axios';
// Fixes the ESLint 'loginSuccess' is not defined error:
import { store, logout, loginSuccess } from '../store';

const api = axios.create({
  baseURL: 'http://localhost:5000/api', 
});

// Clear out token and role from localStorage on an incoming 401 response
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('role');
      store.dispatch(logout());
    }
    return Promise.reject(error);
  }
);

// Helper synchronization function for matching mock testing credentials
export const handleLoginDataStore = (token, role, userData) => {
  localStorage.setItem('token', token);
  localStorage.setItem('role', role);
  store.dispatch(loginSuccess({ token, role, ...userData }));
};

export default api;