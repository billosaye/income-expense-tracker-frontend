import axios from "axios";
import { getToken, clearToken } from "../utils/token";

export const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { "Content-Type": "application/json" }
});

// Attach Authorization header on every request
axiosClient.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle session expiry / unauthorized
axiosClient.interceptors.response.use(
  (res) => res,
  (err) => {
    const status = err?.response?.status;

    if (status === 401 || status === 403) {
      clearToken();

      // we will show toast + redirect from a central place
      window.dispatchEvent(new Event("auth:expired"));
    }

    return Promise.reject(err);
  }
);
