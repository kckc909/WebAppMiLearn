/**
 * ANALYTICS API - Simple direct API calls
 * No abstraction, just HTTP calls
 */

import axiosInstance from './axiosInstance';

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

export const analyticsApi = {
  // Get course analytics
  getCourseAnalytics: async (courseId: number): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.get(`/api/instructors/courses/${courseId}/analytics`);
      const data = response.data || response.data?.data;
      if (!data) {
        return errorResponse('Không tìm thấy dữ liệu thống kê', null);
      }
      return successResponse(data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch course analytics', null);
    }
  }
};
