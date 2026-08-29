import axios from "axios";

const API_URL =
  "http://localhost:8080/api";

export async function login(
  email,
  password
) {
  return axios.post(
    `${API_URL}/auth/login`,
    {
      email,
      password
    }
  );
}

export async function register(data) {
  return axios.post(
    `${API_URL}/auth/register`,
    data
  );
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
}

const authService = {
  login,
  register,
  logout
};

export default authService;