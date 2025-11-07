import axios from "axios";

const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "https://bbc.com",
  timeout: 10000,
});

http.interceptors.request.use((config) => {
  const token = localStorage.getItem("bims_token");
  if (token) {
    config.headers = config.headers || {};
    (config.headers as any).Authorization = `Bearer ${token}`;
  }
  return config;
});

http.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn("Unauthorized — redirect to login if needed");
    }
    return Promise.reject(error);
  }
);

export default http;

