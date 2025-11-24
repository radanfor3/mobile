import axios from "axios";

// Update this with your actual IP address
const API_BASE_URL = "http://192.168.254.104/betta-backend/api.php";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// Add interceptors for debugging
api.interceptors.request.use(
  (config) => {
    console.log(' Making API Request:', config.method?.toUpperCase(), config.url);
    console.log(' Request Data:', config.data);
    return config;
  },
  (error) => {
    console.log(' API Request Error:', error);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    console.log(' API Response Success:', response.data);
    return response;
  },
  (error) => {
    console.log(' API Response Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (userData) => api.post("", userData, { params: { path: 'register' } }),
  login: (credentials) => api.post("", credentials, { params: { path: 'login' } }),
  checkAuth: () => api.get("", { params: { path: 'check-auth' } }),
};

export default api;