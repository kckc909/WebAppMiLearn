/**
 * AXIOS INSTANCE WITH AUTH INTERCEPTORS
 * Centralized instance for all API calls with automatic token handling
 */

import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_BACK_END_API_PATH || 'http://localhost:4000';

export const axiosInstance = axios.create({
    baseURL: API_BASE_URL,
    timeout: 30000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add request interceptor to include auth token and user id
axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('AccessToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        
        // Add user ID header for backend authentication
        const userStr = localStorage.getItem('User');
        if (userStr) {
            try {
                const user = JSON.parse(userStr);
                if (user?.id) {
                    config.headers['x-user-id'] = user.id.toString();
                }
            } catch (error) {
                // Failed to parse user
            }
        }
        
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add response interceptor to handle token expiration
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Token expired or invalid, clear auth data
            // localStorage.removeItem('User');
            // localStorage.removeItem('AccessToken');
            // window.location.href = '/auth';
            console.log(error.response)
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;
