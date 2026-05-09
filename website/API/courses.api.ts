/**
 * COURSES API - Simple direct API calls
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

export const coursesApi = {
  // Create course
  create: async (data: any): Promise<ApiResponse<any>> => {
    try {
      // Validate required fields
      if (!data.category_id) {
        return errorResponse('Danh mục khóa học là bắt buộc');
      }
      
      if (!data.title || !data.title.trim()) {
        return errorResponse('Tiêu đề khóa học là bắt buộc');
      }
      
      if (!data.instructor_id) {
        return errorResponse('ID giảng viên là bắt buộc');
      }
      
      const response = await axiosInstance.post('/api/courses', data);
      const result = response.data?.data || response.data;
      return successResponse(result, 'Course created successfully');
    } catch (error: any) {
      // Handle specific error types
      if (error.response?.status === 400) {
        return errorResponse('Dữ liệu không hợp lệ: ' + (error.response.data.message || 'Unknown validation error'));
      }
      if (error.response?.status === 409) {
        return errorResponse('Khóa học với tiêu đề này đã tồn tại');
      }
      if (error.response?.status === 403) {
        return errorResponse('Bạn không có quyền tạo khóa học');
      }
      if (error.response?.status === 422) {
        return errorResponse('URL khóa học bị trùng, vui lòng thử lại');
      }
      return errorResponse(error.message || 'Failed to create course');
    }
  },

  // Get all courses
  getAll: async (params?: {
    category_id?: number;
    instructor_id?: number;
    search?: string;
    status?: string;
    limit?: number;
    page?: number;
  }): Promise<ApiResponse<any[]>> => {
    try {
      const response = await axiosInstance.get('/api/courses', { params });
      const data = response.data?.data || response.data || [];
      if (Array.isArray(data) && data.length === 0) {
        return successResponse([], 'Chưa có khóa học nào');
      }
      return successResponse(data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch courses', []);
    }
  },

  // Get catalog (optimized for course listing with ratings and stats)
  getCatalog: async (): Promise<ApiResponse<any[]>> => {
    try {
      const response = await axiosInstance.get('/api/courses/catalog');
      const data = response.data || [];
      return successResponse(data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch course catalog', []);
    }
  },

  // Get course by ID
  getById: async (id: number): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.get(`/api/courses/${id}`);
      const data = response.data?.data || response.data;
      if (!data) {
        return errorResponse('Không tìm thấy khóa học', null);
      }
      return successResponse(data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch course', null);
    }
  },

  // Update course
  update: async (id: number, data: any): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.put(`/api/courses/${id}`, data);
      const result = response.data?.data || response.data;
      return successResponse(result, 'Cập nhật thông tin khóa học thành công');
    } catch (error: any) {
      if (error.response?.status === 404) {
        return errorResponse('Không tìm thấy khóa học');
      }
      if (error.response?.status === 403) {
        return errorResponse('Bạn không có quyền sửa khóa học này');
      }
      if (error.response?.status === 422) {
        return errorResponse('URL khóa học bị trùng, vui lòng thử lại');
      }
      return errorResponse(error.message || 'Failed to update course');
    }
  },

  // Sync course structure (sections + lessons)
  syncCourseStructure: async (courseId: number, data: any): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.post(`/api/courses/${courseId}/sync-structure`, data);
      const result = response.data?.data || response.data;
      return successResponse(result, 'Course structure synced successfully');
    } catch (error: any) {
      if (error.response?.status === 404) {
        return errorResponse('Không tìm thấy khóa học');
      }
      if (error.response?.status === 403) {
        return errorResponse('Bạn không có quyền sửa khóa học này');
      }
      return errorResponse(error.message || 'Failed to sync course structure');
    }
  },

  // Get course reviews
  getReviews: async (courseId: number): Promise<ApiResponse<any[]>> => {
    try {
      const response = await axiosInstance.get(`/api/course-reviews/course/${courseId}`);
      const data = response.data?.data || response.data || [];
      return successResponse(data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch reviews', []);
    }
  },

  // Add review
  addReview: async (courseId: number, data: { 
    rating: number; 
    comment: string; 
    student_id: number 
  }): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.post(`/api/courses/${courseId}/reviews`, data);
      const result = response.data?.data || response.data;
      return successResponse(result);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to add review');
    }
  },

  // Get categories
  getCategories: async (): Promise<ApiResponse<any[]>> => {
    try {
      const response = await axiosInstance.get('/api/categories');
      const data = response.data?.data || response.data || [];
      return successResponse(data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch categories', []);
    }
  },

  // Enroll in course
  enroll: async (courseId: number, studentId: number): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.post(`/api/courses/${courseId}/enroll`, {
        student_id: studentId
      });
      const data = response.data?.data || response.data;
      return successResponse(data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to enroll');
    }
  },

  // Get featured courses
  getFeatured: async (limit: number = 8): Promise<ApiResponse<any[]>> => {
    try {
      const response = await axiosInstance.get('/api/courses/featured', {
        params: { limit }
      });
      const data = response.data?.data || response.data || [];
      return successResponse(data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch featured courses', []);
    }
  },

  // Get courses by category
  getByCategory: async (categoryId: number): Promise<ApiResponse<any[]>> => {
    try {
      const response = await axiosInstance.get(`/api/categories/${categoryId}/courses`);
      const data = response.data?.data || response.data || [];
      return successResponse(data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch courses by category', []);
    }
  },

  // Get course sections (FIXED PATH)
  getSections: async (courseId: number): Promise<ApiResponse<any[]>> => {
    try {
      const response = await axiosInstance.get(`/api/sections/course/${courseId}`);
      const data = response.data?.data || response.data || [];
      return successResponse(data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch sections', []);
    }
  },

  // Get lessons by section
  getLessonsBySection: async (sectionId: number): Promise<ApiResponse<any[]>> => {
    try {
      const response = await axiosInstance.get(`/api/lessons/section/${sectionId}`);
      const data = response.data?.data || response.data || [];
      return successResponse(data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch lessons', []);
    }
  },

  // Get lesson details (includes blocks)
  getLessonById: async (lessonId: number): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.get(`/api/lessons/${lessonId}`);
      const data = response.data?.data || response.data;
      return successResponse(data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch lesson', null);
    }
  },

  // Update lesson (used for blocks update)
  updateLesson: async (lessonId: number, data: any): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.put(`/api/lessons/${lessonId}`, data);
      const result = response.data?.data || response.data;
      return successResponse(result);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to update lesson');
    }
  },

  // Submit for review
  submitForReview: async (courseId: number, instructorId: number): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.post(`/api/courses/${courseId}/submit`, {
        instructor_id: instructorId
      });
      const data = response.data?.data || response.data;
      return successResponse(data, response.data?.message || 'Course submitted for review');
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to submit course for review');
    }
  },

  // Withdraw submission
  withdrawSubmission: async (courseId: number, instructorId: number): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.post(`/api/courses/${courseId}/withdraw`, {
        instructor_id: instructorId
      });
      const data = response.data?.data || response.data;
      return successResponse(data, response.data?.message || 'Submission withdrawn');
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to withdraw submission');
    }
  },

  // Approve course
  approveCourse: async (courseId: number, adminId: number): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.post(`/api/courses/${courseId}/approve`, {
        admin_id: adminId
      });
      const data = response.data?.data || response.data;
      return successResponse(data, response.data?.message || 'Course approved successfully');
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to approve course');
    }
  },

  // Reject course
  rejectCourse: async (courseId: number, adminId: number, reason: string): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.post(`/api/courses/${courseId}/reject`, {
        admin_id: adminId,
        reason: reason
      });
      const data = response.data?.data || response.data;
      return successResponse(data, response.data?.message || 'Course rejected');
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to reject course');
    }
  },

  // Get pending courses
  getPendingCourses: async (): Promise<ApiResponse<any[]>> => {
    try {
      const response = await axiosInstance.get('/api/courses/pending');
      const data = response.data?.data || response.data || [];
      return successResponse(data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch pending courses', []);
    }
  },

  // Category Management
  createCategory: async (data: any): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.post('/api/categories', data);
      const result = response.data?.data || response.data;
      return successResponse(result, 'Category created successfully');
    } catch (error: any) {
      if (error.response?.status === 400) {
        return errorResponse('Dữ liệu không hợp lệ: ' + (error.response.data.message || 'Unknown validation error'));
      }
      if (error.response?.status === 409) {
        return errorResponse('Danh mục với tên này đã tồn tại');
      }
      return errorResponse(error.message || 'Failed to create category');
    }
  },

  updateCategory: async (id: number, data: any): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.put(`/api/categories/${id}`, data);
      const result = response.data?.data || response.data;
      return successResponse(result, 'Category updated successfully');
    } catch (error: any) {
      if (error.response?.status === 404) {
        return errorResponse('Không tìm thấy danh mục');
      }
      if (error.response?.status === 409) {
        return errorResponse('Danh mục với tên này đã tồn tại');
      }
      return errorResponse(error.message || 'Failed to update category');
    }
  },

  deleteCategory: async (id: number): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.delete(`/api/categories/${id}`);
      return successResponse(null, 'Category deleted successfully');
    } catch (error: any) {
      if (error.response?.status === 404) {
        return errorResponse('Không tìm thấy danh mục');
      }
      return errorResponse(error.message || 'Failed to delete category');
    }
  },

  getCategoryById: async (id: number): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.get(`/api/categories/${id}`);
      const data = response.data?.data || response.data;
      if (!data) {
        return errorResponse('Không tìm thấy danh mục', null);
      }
      return successResponse(data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch category', null);
    }
  }
};
