/**
 * ATTENDANCE API - Simple direct API calls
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

export const attendanceApi = {
  // Get all attendance records
  getAll: async (params?: { class_id?: number; student_id?: number; date?: string }): Promise<ApiResponse<any[]>> => {
    try {
      const response = await axiosInstance.get('/attendance', { params });
      const data = response.data || [];
      return successResponse(Array.isArray(data) ? data : []);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch attendance records', []);
    }
  },

  // Get attendance by ID
  getById: async (id: number): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.get(`/attendance/${id}`);
      return successResponse(response.data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch attendance record');
    }
  },

  // Create attendance record
  create: async (data: {
    class_id: number;
    student_id: number;
    date: string;
    status: 'present' | 'absent' | 'late';
    notes?: string;
  }): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.post('/attendance', data);
      return successResponse(response.data, 'Tạo điểm danh thành công');
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to create attendance record');
    }
  },

  // Update attendance record
  update: async (id: number, data: Partial<any>): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.put(`/attendance/${id}`, data);
      return successResponse(response.data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to update attendance record');
    }
  },

  // Delete attendance record
  delete: async (id: number): Promise<ApiResponse<null>> => {
    try {
      const response = await axiosInstance.delete(`/attendance/${id}`);
      return successResponse(response.data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to delete attendance record');
    }
  },

  // Get my attendance
  getMyAttendance: async (studentId: number): Promise<ApiResponse<any[]>> => {
    try {
      const response = await axiosInstance.get(`/attendance/student/${studentId}`);
      const data = response.data || [];
      return successResponse(Array.isArray(data) ? data : []);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch my attendance', []);
    }
  },

  // Get class attendance
  getClassAttendance: async (classId: number): Promise<ApiResponse<any[]>> => {
    try {
      const response = await axiosInstance.get(`/attendance/class/${classId}`);
      const data = response.data || [];
      return successResponse(Array.isArray(data) ? data : []);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch class attendance', []);
    }
  },

  // Mark attendance for class
  markClassAttendance: async (classId: number, data: {
    date: string;
    attendance: Array<{
      student_id: number;
      status: 'present' | 'absent' | 'late';
      notes?: string;
    }>;
  }): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.post(`/attendance/class/${classId}`, data);
      return successResponse(response.data, 'Điểm danh lớp thành công');
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to mark class attendance');
    }
  }
};
