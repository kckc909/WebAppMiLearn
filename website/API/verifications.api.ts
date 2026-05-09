/**
 * VERIFICATIONS API - Instructor verification requests
 * Handles instructor application submissions and status tracking
 */

import axios from 'axios';
import { API_BASE_URL } from './config';

const axiosInstance = axios.create({
    baseURL: API_BASE_URL,
    timeout: 30000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add request interceptor to include auth token
axiosInstance.interceptors.request.use(
    (config) => {
        const token = sessionStorage.getItem('AccessToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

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

export interface CreateVerificationDto {
    user_id: number;
    experience?: string;
    education?: string;
    documents_url?: string;
}

export interface InstructorVerification {
    id: number;
    user_id: number;
    experience?: string;
    education?: string;
    documents_url?: string;
    status: 'PENDING' | 'APPROVED' | 'REJECTED';
    rejection_reason?: string;
    reviewed_by?: number;
    reviewed_at?: string;
    created_at: string;
    updated_at: string;
}

export const verificationsApi = {
    // Get all verifications (admin)
    getAll: async (status?: string): Promise<ApiResponse<InstructorVerification[]>> => {
        try {
            const params = status ? { status } : {};
            const response = await axiosInstance.get('/api/verifications', { params });
            const data = response.data?.data || response.data || [];
            return successResponse(Array.isArray(data) ? data : []);
        } catch (error: any) {
            return errorResponse(error.response?.data?.message || error.message || 'Failed to fetch verifications', []);
        }
    },

    // Get verification by ID
    getById: async (id: number): Promise<ApiResponse<InstructorVerification>> => {
        try {
            const response = await axiosInstance.get(`/api/verifications/${id}`);
            return successResponse(response.data?.data || response.data);
        } catch (error: any) {
            return errorResponse(error.response?.data?.message || error.message || 'Failed to fetch verification');
        }
    },

    // Create verification request
    create: async (data: CreateVerificationDto): Promise<ApiResponse<InstructorVerification>> => {
        try {
            const response = await axiosInstance.post('/api/verifications', data);
            return successResponse(response.data?.data || response.data, 'Yêu cầu trở thành giảng viên đã được gửi thành công');
        } catch (error: any) {
            if (error.response?.data?.message?.includes('đang chờ xử lý')) {
                return errorResponse('Bạn đã có yêu cầu đang chờ xét duyệt');
            }
            return errorResponse(error.response?.data?.message || error.message || 'Failed to create verification request');
        }
    },

    // Update verification (admin)
    update: async (id: number, data: {
        status?: 'PENDING' | 'APPROVED' | 'REJECTED';
        rejection_reason?: string;
        reviewed_by?: number;
    }): Promise<ApiResponse<InstructorVerification>> => {
        try {
            const response = await axiosInstance.put(`/api/verifications/${id}`, data);
            return successResponse(response.data?.data || response.data, 'Cập nhật trạng thái thành công');
        } catch (error: any) {
            return errorResponse(error.response?.data?.message || error.message || 'Failed to update verification');
        }
    },

    // Delete verification (admin)
    delete: async (id: number): Promise<ApiResponse<null>> => {
        try {
            const response = await axiosInstance.delete(`/api/verifications/${id}`);
            return successResponse(null, 'Xóa yêu cầu thành công');
        } catch (error: any) {
            return errorResponse(error.response?.data?.message || error.message || 'Failed to delete verification');
        }
    },

    // Check if user has pending verification
    checkUserStatus: async (userId: number): Promise<ApiResponse<InstructorVerification | null>> => {
        try {
            const response = await axiosInstance.get('/api/verifications', {
                params: { status: 'PENDING' }
            });
            const verifications = response.data?.data || response.data || [];
            const userVerification = verifications.find((v: InstructorVerification) => v.user_id === userId);
            return successResponse(userVerification || null);
        } catch (error: any) {
            return errorResponse(error.response?.data?.message || error.message || 'Failed to check status');
        }
    }
};
