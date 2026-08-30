import axios from "axios";

import {
  clearAuthStorage,
  getStoredToken
} from "../utils/storage.js";

export const AUTH_LOGOUT_EVENT =
  "task-manager-auth-logout";

const apiClient = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json"
  }
});

apiClient.interceptors.request.use(
  (config) => {
    const token = getStoredToken();

    if (token) {
      config.headers.Authorization =
        `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearAuthStorage();

      window.dispatchEvent(
        new Event(AUTH_LOGOUT_EVENT)
      );
    }

    return Promise.reject(error);
  }
);

export default apiClient;