/**
 * ASSIGNMENTS API - Simple direct API calls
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

export const assignmentsApi = {
  // Get all assignments
  getAll: async (params?: { course_id?: number; lesson_id?: number }): Promise<ApiResponse<any[]>> => {
    try {
      const response = await axiosInstance.get('/assignments', { params });
      const data = response.data || [];
      return successResponse(Array.isArray(data) ? data : []);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch assignments', []);
    }
  },

  // Get assignment by ID
  getById: async (id: number): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.get(`/assignments/${id}`);
      return successResponse(response.data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch assignment');
    }
  },

  // Create assignment
  create: async (data: {
    course_id: number;
    lesson_id?: number;
    title: string;
    description?: string;
    due_date?: string;
    type?: string;
  }): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.post('/assignments', data);
      return successResponse(response.data, 'Tạo bài tập thành công');
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to create assignment');
    }
  },

  // Update assignment
  update: async (id: number, data: Partial<any>): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.put(`/assignments/${id}`, data);
      return successResponse(response.data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to update assignment');
    }
  },

  // Delete assignment
  delete: async (id: number): Promise<ApiResponse<null>> => {
    try {
      const response = await axiosInstance.delete(`/assignments/${id}`);
      return successResponse(response.data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to delete assignment');
    }
  },

  // Submit assignment
  submit: async (assignmentId: number, studentId: number, data: {
    content?: string;
    file_url?: string;
  }): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.post(`/assignments/${assignmentId}/submit`, {
        student_id: studentId,
        ...data
      });
      return successResponse(response.data, 'Nộp bài tập thành công');
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to submit assignment');
    }
  },

  // Get my submissions
  getMySubmissions: async (studentId: number): Promise<ApiResponse<any[]>> => {
    try {
      const response = await axiosInstance.get(`/assignments/submissions/student/${studentId}`);
      const data = response.data || [];
      return successResponse(Array.isArray(data) ? data : []);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch my submissions', []);
    }
  },

  // Grade submission
  gradeSubmission: async (submissionId: number, data: {
    grade: number;
    feedback?: string;
  }): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.put(`/assignments/submissions/${submissionId}/grade`, data);
      return successResponse(response.data, 'Chấm điểm thành công');
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to grade submission');
    }
  }
};
