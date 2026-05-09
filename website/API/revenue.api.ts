/**
 * REVENUE API - Course revenue and transactions
 * Handles course revenue data and transactions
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

export const revenueApi = {
    // Get revenue by course
    getCourseRevenue: async (courseId: number): Promise<ApiResponse<any[]>> => {
        try {
            const response = await axiosInstance.get(`/transactions/course/${courseId}`);
            const data = response.data?.data || response.data || [];
            return successResponse(Array.isArray(data) ? data : []);
        } catch (error: any) {
            return errorResponse(error.message || 'Failed to fetch course revenue', []);
        }
    },

    // Get transaction by ID
    getTransactionById: async (id: number): Promise<ApiResponse<any>> => {
        try {
            const response = await axiosInstance.get(`/transactions/${id}`);
            return successResponse(response.data);
        } catch (error: any) {
            return errorResponse(error.message || 'Failed to fetch transaction');
        }
    },

    // Get all transactions
    getAll: async (params?: {
        course_id?: number;
        student_id?: number;
        status?: string;
        page?: number;
        limit?: number;
    }): Promise<ApiResponse<any[]>> => {
        try {
            const response = await axiosInstance.get('/transactions', { params });
            const data = response.data?.data || response.data || [];
            return successResponse(Array.isArray(data) ? data : []);
        } catch (error: any) {
            return errorResponse(error.message || 'Failed to fetch transactions', []);
        }
    },

    // Create transaction
    create: async (data: {
        course_id: number;
        student_id: number;
        amount: number;
        payment_method?: string;
    }): Promise<ApiResponse<any>> => {
        try {
            const response = await axiosInstance.post('/transactions', data);
            return successResponse(response.data, 'Giao dịch đã được tạo thành công');
        } catch (error: any) {
            return errorResponse(error.message || 'Failed to create transaction');
        }
    }
};
