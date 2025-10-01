import axios from 'axios';
import { ApiResponse } from '../types/api';

/**
 * @singleton apiClient
 * @summary Centralized Axios instance for API communication.
 * @type api-client
 * @category core-library
 */
const apiClient = axios.create({
  baseURL: '/api', // This will be proxied by Vite to the backend server
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => {
    // Assuming backend wraps responses in a `data` object
    return response.data;
  },
  (error) => {
    // Handle errors globally
    const message = error.response?.data?.error || error.message;
    console.error('API Error:', message);
    return Promise.reject(new Error(message));
  }
);

export default apiClient;

// Generic GET request handler
export const get = <T>(url: string, params?: object): Promise<ApiResponse<T>> =>
  apiClient.get(url, { params });

// Generic POST request handler
export const post = <T>(url: string, data: object, config?: object): Promise<ApiResponse<T>> =>
  apiClient.post(url, data, config);
