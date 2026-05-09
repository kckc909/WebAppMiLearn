/**
 * REVIEWS API - Course review management
 * Handles course reviews and ratings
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

export const reviewsApi = {
    // Get reviews by course
    getCourseReviews: async (courseId: number): Promise<ApiResponse<any[]>> => {
        try {
            const response = await axiosInstance.get(`/api/reviews/course/${courseId}`);
            const data = response.data?.data || response.data || [];
            return successResponse(Array.isArray(data) ? data : []);
        } catch (error: any) {
            return errorResponse(error.message || 'Failed to fetch course reviews', []);
        }
    },

    // Get review by ID
    getById: async (id: number): Promise<ApiResponse<any>> => {
        try {
            const response = await axiosInstance.get(`/api/reviews/${id}`);
            return successResponse(response.data);
        } catch (error: any) {
            return errorResponse(error.message || 'Failed to fetch review');
        }
    },

    // Create review
    create: async (data: {
        course_id: number;
        user_id: number;
        rating: number;
        comment?: string;
    }): Promise<ApiResponse<any>> => {
        try {
            const response = await axiosInstance.post('/api/reviews', data);
            return successResponse(response.data, 'Đánh giá đã được tạo thành công');
        } catch (error: any) {
            return errorResponse(error.message || 'Failed to create review');
        }
    },

    // Update review
    update: async (id: number, data: {
        rating?: number;
        comment?: string;
    }): Promise<ApiResponse<any>> => {
        try {
            const response = await axiosInstance.put(`/api/reviews/${id}`, data);
            return successResponse(response.data, 'Đánh giá đã được cập nhật thành công');
        } catch (error: any) {
            return errorResponse(error.message || 'Failed to update review');
        }
    },

    // Delete review
    delete: async (id: number): Promise<ApiResponse<null>> => {
        try {
            await axiosInstance.delete(`/api/reviews/${id}`);
            return successResponse(null, 'Đánh giá đã được xóa thành công');
        } catch (error: any) {
            return errorResponse(error.message || 'Failed to delete review');
        }
    }
};
