import axios from "axios";

// Create an axios instance with a base URL
const api = axios.create({
  baseURL: "http://localhost:5000/api",   // change if your backend runs elsewhere
});

// Request interceptor: attach token if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor: handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Clear token on 401 Unauthorized
      if (error.response.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
      }
      // Optionally handle 500 errors
      if (error.response.status === 500) {
        console.error("Internal Server Error:", error.response.data);
      }
    }
    return Promise.reject(error);
  }
);

export default api;
