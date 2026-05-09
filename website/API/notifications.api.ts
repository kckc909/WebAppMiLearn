/**
 * NOTIFICATIONS API - Simple direct API calls
 * No abstraction, just HTTP calls
 */

import axios from 'axios';

const API_BASE_URL = process.env.BACK_END_API_PATH || 'http://localhost:4000/';
const axiosInstance = axios.create({
    baseURL: API_BASE_URL,
    timeout: 30000,
    headers: {
        'Content-Type': 'application/json',
    },
});

export interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
    error?: string;
}

export const successResponse = <T>(data: T, message?: string): ApiResponse<T> => ({
    success: true,
    data,
    message
});

export const errorResponse = <T>(error: string, data?: T): ApiResponse<T> => ({
    success: false,
    data: data as T,
    error
});

export const notificationsApi = {
  // Get all notifications
  getAll: async (params?: { user_id?: number; read?: boolean }): Promise<ApiResponse<any[]>> => {
    try {
      const response = await axiosInstance.get('/notifications', { params });
      const data = response.data || [];
      return successResponse(Array.isArray(data) ? data : []);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch notifications', []);
    }
  },

  // Get notification by ID
  getById: async (id: number): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.get(`/notifications/${id}`);
      return successResponse(response.data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch notification');
    }
  },

  // Create notification
  create: async (data: {
    user_id: number;
    title: string;
    message: string;
    type?: string;
  }): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.post('/notifications', data);
      return successResponse(response.data, 'Tạo thông báo thành công');
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to create notification');
    }
  },

  // Mark as read
  markAsRead: async (id: number): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.put(`/notifications/${id}/read`);
      return successResponse(response.data, 'Đã đánh dấu là đã đọc');
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to mark as read');
    }
  },

  // Mark all as read
  markAllAsRead: async (userId: number): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.put(`/notifications/user/${userId}/read-all`);
      return successResponse(response.data, 'Đã đánh dấu tất cả là đã đọc');
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to mark all as read');
    }
  },

  // Delete notification
  delete: async (id: number): Promise<ApiResponse<null>> => {
    try {
      const response = await axiosInstance.delete(`/notifications/${id}`);
      return successResponse(response.data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to delete notification');
    }
  }
};
