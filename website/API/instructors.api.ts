/**
 * INSTRUCTORS API - Instructor-specific endpoints
 * Handles instructor course management and analytics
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

export const instructorsApi = {
    // Get instructor dashboard
    getDashboard: async (instructorId: number): Promise<ApiResponse<any>> => {
        try {
            const response = await axiosInstance.get(`/api/instructors/dashboard`, {
                headers: {
                    'X-User-ID': instructorId.toString()
                }
            });
            const data = response.data?.data || response.data;
            return successResponse(data);
        } catch (error: any) {
            return errorResponse(error.message || 'Failed to fetch dashboard');
        }
    },

    // Get instructor courses
    getCourses: async (instructorId: number, params?: {
        include_stats?: boolean;
        status?: string;
        page?: number;
        limit?: number;
    }): Promise<ApiResponse<any[]>> => {
        try {
            const response = await axiosInstance.get(`/api/instructors/courses`, {
                params
            });
            const data = response.data?.data || response.data || [];
            return successResponse(data);
        } catch (error: any) {
            return errorResponse(error.message || 'Failed to fetch courses', []);
        }
    },

    // Create course (instructor-specific)
    createCourse: async (instructorId: number, data: any): Promise<ApiResponse<any>> => {
        try {
            const response = await axiosInstance.post(`/api/instructors/courses`, data);
            const result = response.data?.data || response.data;
            return successResponse(result, 'Course created successfully');
        } catch (error: any) {
            if (error.response?.status === 400) {
                return errorResponse('Dữ liệu không hợp lệ: ' + (error.response.data.message || 'Unknown validation error'));
            }
            if (error.response?.status === 403) {
                return errorResponse('Bạn không có quyền tạo khóa học hoặc chưa được xác minh');
            }
            if (error.response?.status === 422) {
                return errorResponse('URL khóa học bị trùng, vui lòng thử lại');
            }
            return errorResponse(error.message || 'Không thể tạo khóa học');
        }
    },

    // Update course (instructor-specific)
    updateCourse: async (instructorId: number, courseId: number, data: any): Promise<ApiResponse<any>> => {
        try {
            const response = await axiosInstance.put(`/api/instructors/courses/${courseId}`, data);
            const result = response.data?.data || response.data;
            return successResponse(result, 'Course updated successfully');
        } catch (error: any) {
            if (error.response?.status === 404) {
                return errorResponse('Không tìm thấy khóa học');
            }
            if (error.response?.status === 403) {
                return errorResponse('Bạn không có quyền sửa khóa học này');
            }
            return errorResponse(error.message || 'Failed to update course');
        }
    },

    // Submit course for review
    submitForReview: async (instructorId: number, courseId: number): Promise<ApiResponse<any>> => {
        try {
            const response = await axiosInstance.post(`/api/instructors/courses/${courseId}/submit`, {}, {
                headers: {
                    'X-User-ID': instructorId.toString()
                }
            });
            const result = response.data?.data || response.data;
            return successResponse(result, 'Course submitted for review');
        } catch (error: any) {
            if (error.response?.status === 404) {
                return errorResponse('Không tìm thấy khóa học');
            }
            if (error.response?.status === 403) {
                return errorResponse('Bạn không có quyền thao tác với khóa học này');
            }
            if (error.response?.status === 400) {
                return errorResponse('Khóa học chưa hoàn thiện hoặc không ở trạng thái nháp');
            }
            return errorResponse(error.message || 'Failed to submit course for review');
        }
    },

    // Get course students
    getCourseStudents: async (instructorId: number, courseId: number, params?: {
        page?: number;
        limit?: number;
        search?: string;
    }): Promise<ApiResponse<any>> => {
        try {
            const response = await axiosInstance.get(`/api/instructors/courses/${courseId}/students`, {
                params,
                headers: {
                    'X-User-ID': instructorId.toString()
                }
            });
            const data = response.data?.data || response.data;
            return successResponse(data);
        } catch (error: any) {
            if (error.response?.status === 404) {
                return errorResponse('Không tìm thấy khóa học');
            }
            if (error.response?.status === 403) {
                return errorResponse('Bạn không có quyền xem học viên của khóa học này');
            }
            return errorResponse(error.message || 'Failed to fetch course students');
        }
    },

    // Upload image (general upload service)
    uploadImage: async (file: File, options?: {
        entity?: string;
        purpose?: string;
        entityId?: number;
    }): Promise<ApiResponse<any>> => {
        try {
            const formData = new FormData();
            formData.append('file', file);
            
            // Add entity, purpose, and entityId if provided
            if (options?.entity) {
                formData.append('entity', options.entity);
            }
            if (options?.purpose) {
                formData.append('purpose', options.purpose);
            }
            if (options?.entityId) {
                formData.append('entityId', options.entityId.toString());
            }

            const response = await axiosInstance.post('/api/upload/image', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            });
            
            // Backend returns: { success: true, message: '...', file: { url, fileName, ... } }
            // We want to return the file object directly as data
            const fileData = response.data?.file || response.data;
            return successResponse(fileData, 'Image uploaded successfully');
        } catch (error: any) {
            if (error.response?.status === 415) {
                return errorResponse('Định dạng file không được hỗ trợ');
            }
            if (error.response?.status === 413) {
                return errorResponse('File quá lớn. Vui lòng chọn file nhỏ hơn 10MB');
            }
            return errorResponse(error.message || 'Failed to upload image, something went wrong!');
        }
    }
};
