import axios from "axios";

// Update this with your actual IP address
const API_BASE_URL = "http://192.168.1.14/betta-backend/api.php";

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
    console.log('📡 Making API Request:', config.method?.toUpperCase(), config.url);
    console.log('📦 Request Data:', config.data);
    console.log('🔗 Request Params:', config.params);
    return config;
  },
  (error) => {
    console.log('❌ API Request Error:', error);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    console.log('✅ API Response Success - Status:', response.status);
    console.log('📊 Response Data:', response.data);
    return response;
  },
  (error) => {
    console.log('❌ API Response Error:', error.message);
    console.log('⚠️ Error Response:', error.response?.data);
    console.log('🔴 Status Code:', error.response?.status);
    return Promise.reject(error);
  }
);

// Helper function to wrap response in { data } format for consistency
const wrapResponse = (response) => {
  return { data: response.data };
};

// Authentication API
export const authAPI = {
  register: async (userData) => {
    try {
      const response = await api.post("", userData, { params: { path: 'register' } });
      return wrapResponse(response);
    } catch (error) {
      throw error;
    }
  },
  
  login: async (credentials) => {
    try {
      const response = await api.post("", credentials, { params: { path: 'login' } });
      return wrapResponse(response);
    } catch (error) {
      throw error;
    }
  },
  
  checkAuth: async () => {
    try {
      const response = await api.get("", { params: { path: 'check-auth' } });
      return wrapResponse(response);
    } catch (error) {
      throw error;
    }
  },
};

// Products API
export const productsAPI = {
  // Products
  getAllProducts: async () => {
    try {
      const response = await api.get("", { params: { path: 'products' } });
      return wrapResponse(response);
    } catch (error) {
      throw error;
    }
  },
  
  getProduct: async (id) => {
    try {
      const response = await api.get("", { params: { path: 'products', id: id } });
      return wrapResponse(response);
    } catch (error) {
      throw error;
    }
  },
  
  getProductsByCategory: async (categoryId) => {
    try {
      const response = await api.get("", { params: { path: 'products', category_id: categoryId } });
      return wrapResponse(response);
    } catch (error) {
      throw error;
    }
  },
  
  searchProducts: async (query) => {
    try {
      const response = await api.get("", { params: { path: 'products', search: query } });
      return wrapResponse(response);
    } catch (error) {
      throw error;
    }
  },
  
  createProduct: async (data) => {
    try {
      const response = await api.post("", data, { params: { path: 'products' } });
      return wrapResponse(response);
    } catch (error) {
      throw error;
    }
  },
  
  updateProduct: async (id, data) => {
    try {
      const response = await api.put("", data, { params: { path: 'products', id: id } });
      return wrapResponse(response);
    } catch (error) {
      throw error;
    }
  },
  
  deleteProduct: async (id) => {
    try {
      const response = await api.delete("", { params: { path: 'products', id: id } });
      return wrapResponse(response);
    } catch (error) {
      throw error;
    }
  },

  // Categories
  getAllCategories: async () => {
    try {
      const response = await api.get("", { params: { path: 'categories' } });
      return wrapResponse(response);
    } catch (error) {
      throw error;
    }
  },
  
  createCategory: async (data) => {
    try {
      const response = await api.post("", data, { params: { path: 'categories' } });
      return wrapResponse(response);
    } catch (error) {
      throw error;
    }
  },
};

// Orders API
export const ordersAPI = {
  createOrder: async (orderData) => {
    try {
      const response = await api.post("", orderData, { params: { path: 'orders' } });
      return wrapResponse(response);
    } catch (error) {
      throw error;
    }
  },
  
  getUserOrders: async (userId) => {
    try {
      const response = await api.get("", { params: { path: 'orders', user_id: userId } });
      return wrapResponse(response);
    } catch (error) {
      throw error;
    }
  },
  
  getOrder: async (orderId) => {
    try {
      const response = await api.get("", { params: { path: 'orders', id: orderId } });
      return wrapResponse(response);
    } catch (error) {
      throw error;
    }
  },
  
  updateOrderStatus: async (orderId, status) => {
    try {
      const response = await api.put("", { status }, { params: { path: 'orders', id: orderId } });
      return wrapResponse(response);
    } catch (error) {
      throw error;
    }
  },
  
  getAllOrders: async () => {
    try {
      const response = await api.get("", { params: { path: 'orders' } });
      return wrapResponse(response);
    } catch (error) {
      throw error;
    }
  },
};

// Customer Management API
export const customersAPI = {
  getAllCustomers: async () => {
    try {
      const response = await api.get("", { params: { path: 'customers' } });
      return wrapResponse(response);
    } catch (error) {
      throw error;
    }
  },
  
  getCustomer: async (id) => {
    try {
      const response = await api.get("", { params: { path: 'customers', id: id } });
      return wrapResponse(response);
    } catch (error) {
      throw error;
    }
  },
  
  updateCustomer: async (id, data) => {
    try {
      const response = await api.put("", data, { params: { path: 'customers', id: id } });
      return wrapResponse(response);
    } catch (error) {
      throw error;
    }
  },
};

export default api;