/**
 * ENROLLMENTS API - Simple direct API calls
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

export const enrollmentsApi = {
  // Get all enrollments
  getAll: async (params?: { student_id?: number; course_id?: number }): Promise<ApiResponse<any[]>> => {
    try {
      const response = await axiosInstance.get('/api/enrollments', { params });
      const data = response.data || [];
      return successResponse(Array.isArray(data) ? data : []);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch enrollments', []);
    }
  },

  // Get enrollment by ID
  getById: async (id: number): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.get(`/api/enrollments/${id}`);
      return successResponse(response.data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch enrollment');
    }
  },

  // Get enrollments by course (using course-enrollments endpoint)
  getCourseEnrollments: async (courseId: number): Promise<ApiResponse<any[]>> => {
    try {
      const response = await axiosInstance.get(`/api/course-enrollments/course/${courseId}`);
      const data = response.data?.data || response.data || [];
      return successResponse(Array.isArray(data) ? data : []);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch course enrollments', []);
    }
  },

  // Create enrollment
  create: async (data: { student_id: number; course_id: number }): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.post('/api/enrollments', data);
      return successResponse(response.data, 'Đăng ký khóa học thành công');
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to enroll in course');
    }
  },

  // Update enrollment
  update: async (id: number, data: Partial<any>): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.put(`/api/enrollments/${id}`, data);
      return successResponse(response.data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to update enrollment');
    }
  },

  // Delete enrollment
  delete: async (id: number): Promise<ApiResponse<null>> => {
    try {
      const response = await axiosInstance.delete(`/api/enrollments/${id}`);
      return successResponse(response.data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to delete enrollment');
    }
  },

  // Get my enrollments
  getMyEnrollments: async (studentId: number): Promise<ApiResponse<any[]>> => {
    try {
      const response = await axiosInstance.get(`/api/enrollments`, {
        params: { student_id: studentId }
      });
      const data = response.data?.data || response.data || [];
      return successResponse(Array.isArray(data) ? data : []);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch my enrollments', []);
    }
  },

  // Check enrollment status
  checkEnrollment: async (courseId: number, userId: number): Promise<ApiResponse<any>> => {
    try {
      // Use the existing findAll endpoint with query params
      const response = await axiosInstance.get(`/api/enrollments`, {
        params: { 
          course_id: courseId, 
          student_id: userId,
          limit: 1
        }
      });
      
      const enrollments = response.data?.data || [];
      const enrollment = enrollments[0];
      
      if (enrollment) {
        // Calculate progress from lesson_progress if available
        const completedLessons = enrollment.lesson_progress?.filter((lp: any) => lp.is_completed).length || 0;
        const totalLessons = enrollment.course?.total_lessons || 0;
        
        return successResponse({
          is_enrolled: true,
          progress: enrollment.progress || 0,
          completed_lessons: completedLessons,
          total_lessons: totalLessons,
          enrollment_id: enrollment.id,
          status: enrollment.status
        });
      }
      
      return successResponse({
        is_enrolled: false,
        progress: 0,
        completed_lessons: 0,
        total_lessons: 0
      });
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to check enrollment', {
        is_enrolled: false,
        progress: 0,
        completed_lessons: 0,
        total_lessons: 0
      });
    }
  },

  // Mark lesson as complete
  markLessonComplete: async (lessonId: number, userId: number, courseId: number): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.post(`/api/enrollments/lessons/${lessonId}/complete`, {
        user_id: userId, 
        course_id: courseId
      });
      return successResponse(response.data, 'Đã đánh dấu hoàn thành bài học');
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to mark lesson complete');
    }
  }
};
