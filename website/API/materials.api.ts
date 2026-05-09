/**
 * MATERIALS API - Simple direct API calls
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

export const materialsApi = {
  // Get all materials
  getAll: async (params?: { course_id?: number; lesson_id?: number }): Promise<ApiResponse<any[]>> => {
    try {
      const response = await axiosInstance.get('/materials', { params });
      const data = response.data || [];
      return successResponse(Array.isArray(data) ? data : []);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch materials', []);
    }
  },

  // Get material by ID
  getById: async (id: number): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.get(`/materials/${id}`);
      return successResponse(response.data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch material');
    }
  },

  // Create material
  create: async (data: {
    course_id?: number;
    lesson_id?: number;
    title: string;
    description?: string;
    file_url?: string;
    type?: string;
  }): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.post('/materials', data);
      return successResponse(response.data, 'Tạo tài liệu thành công');
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to create material');
    }
  },

  // Update material
  update: async (id: number, data: Partial<any>): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.put(`/materials/${id}`, data);
      return successResponse(response.data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to update material');
    }
  },

  // Delete material
  delete: async (id: number): Promise<ApiResponse<null>> => {
    try {
      const response = await axiosInstance.delete(`/materials/${id}`);
      return successResponse(response.data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to delete material');
    }
  },

  // Upload file
  uploadFile: async (file: File, data?: { course_id?: number; lesson_id?: number }): Promise<ApiResponse<any>> => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      
      if (data?.course_id) formData.append('course_id', data.course_id.toString());
      if (data?.lesson_id) formData.append('lesson_id', data.lesson_id.toString());

      const response = await axiosInstance.post('/materials/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return successResponse(response.data, 'Tải lên tài liệu thành công');
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to upload file');
    }
  }
};
