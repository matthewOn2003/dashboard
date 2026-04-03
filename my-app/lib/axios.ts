import axios from 'axios';

const api = axios.create({
  // 暂时指向本地，以后可以换成环境变量中的后端地址
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// 你可以在这里添加拦截器来处理 JWT Token 等
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default api;