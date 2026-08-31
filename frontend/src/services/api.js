import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080',
});

const handle401 = (error) => {
  const status = error?.response?.status || error?.status || error?.statusCode;
  if (status === 401 || (error?.message && error.message.includes('401'))) {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
  }
  return Promise.reject(error);
};

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use((res) => res, handle401);
axios.interceptors.response.use((res) => res, handle401);

export { api };
export default api;