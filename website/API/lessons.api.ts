/**
 * LESSONS API - Simple direct API calls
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

export const lessonsApi = {
  // Get all lessons
  getAll: async (params?: { course_id?: number; section_id?: number }): Promise<ApiResponse<any[]>> => {
    try {
      const response = await axiosInstance.get('/api/lessons', { params });
      const data = response.data?.data || response.data || [];
      return successResponse(Array.isArray(data) ? data : []);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch lessons', []);
    }
  },

  // Get lessons by section ID
  getBySectionId: async (sectionId: number): Promise<ApiResponse<any[]>> => {
    try {
      const response = await axiosInstance.get(`/api/lessons/section/${sectionId}`);
      const data = response.data?.data || response.data || [];
      return successResponse(data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch lessons', []);
    }
  },

  // Get lesson by ID (includes blocks)
  getById: async (id: number): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.get(`/api/lessons/${id}`);
      const data = response.data?.data || response.data;
      if (!data) {
        return errorResponse('Lesson not found', null);
      }
      return successResponse(data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch lesson', null);
    }
  },

  // Create lesson
  create: async (data: {
    course_id: number;
    section_id?: number;
    title: string;
    content?: string;
    type?: string;
    order_index?: number;
    blocks?: any[];
  }): Promise<ApiResponse<any>> => {
    try {
      // Validate required fields
      if (!data.course_id) {
        return errorResponse('Course ID is required');
      }
      if (!data.title || !data.title.trim()) {
        return errorResponse('Lesson title is required');
      }

      const response = await axiosInstance.post('/api/lessons', data);
      const result = response.data?.data || response.data;
      return successResponse(result, 'Lesson created successfully');
    } catch (error: any) {
      if (error.response?.status === 400) {
        return errorResponse('Invalid lesson data: ' + (error.response.data.message || 'Unknown validation error'));
      }
      if (error.response?.status === 403) {
        return errorResponse('You do not have permission to create lessons');
      }
      if (error.response?.status === 404) {
        return errorResponse('Course or section not found');
      }
      return errorResponse(error.message || 'Failed to create lesson');
    }
  },

  // Update lesson (used for blocks update)
  update: async (id: number, data: Partial<{
    title?: string;
    content?: string;
    type?: string;
    order_index?: number;
    blocks?: any[];
  }>): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.put(`/api/lessons/${id}`, data);
      const result = response.data?.data || response.data;
      return successResponse(result, 'Lesson updated successfully');
    } catch (error: any) {
      if (error.response?.status === 404) {
        return errorResponse('Lesson not found');
      }
      if (error.response?.status === 403) {
        return errorResponse('You do not have permission to update this lesson');
      }
      return errorResponse(error.message || 'Failed to update lesson');
    }
  },

  // Delete lesson
  delete: async (id: number): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.delete(`/api/lessons/${id}`);
      const result = response.data?.data || response.data;
      return successResponse(result, 'Lesson deleted successfully');
    } catch (error: any) {
      if (error.response?.status === 404) {
        return errorResponse('Lesson not found');
      }
      if (error.response?.status === 403) {
        return errorResponse('You do not have permission to delete this lesson');
      }
      return errorResponse(error.message || 'Failed to delete lesson');
    }
  },

  // Track lesson view
  trackLessonView: async (lessonId: number, studentId: number): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.post(`/api/lessons/${lessonId}/view`, {
        student_id: studentId
      });
      const result = response.data?.data || response.data;
      return successResponse(result);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to track lesson view');
    }
  },

  // Get lesson progress
  getProgress: async (lessonId: number, studentId: number): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.get(`/api/lessons/${lessonId}/progress/${studentId}`);
      const data = response.data?.data || response.data;
      return successResponse(data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch lesson progress');
    }
  },

  // Update lesson progress
  updateProgress: async (lessonId: number, studentId: number, data: {
    completed: boolean;
    time_spent?: number;
  }): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.put(`/api/lessons/${lessonId}/progress/${studentId}`, data);
      const result = response.data?.data || response.data;
      return successResponse(result);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to update lesson progress');
    }
  },

  // Reorder lessons within a section
  reorder: async (sectionId: number, lessonOrders: { id: number; order_index: number }[]): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.put(`/api/lessons/section/${sectionId}/reorder`, {
        lessons: lessonOrders
      });
      const result = response.data?.data || response.data;
      return successResponse(result, 'Lessons reordered successfully');
    } catch (error: any) {
      if (error.response?.status === 404) {
        return errorResponse('Section not found');
      }
      if (error.response?.status === 403) {
        return errorResponse('You do not have permission to reorder lessons');
      }
      return errorResponse(error.message || 'Failed to reorder lessons');
    }
  }
};
