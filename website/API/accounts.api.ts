/**
 * ACCOUNTS API - Simple direct API calls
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

export const accountsApi = {
    // Get all accounts
    getAll: async (params?: { role?: number; status?: number }): Promise<ApiResponse<any[]>> => {
        try {
            const response = await axiosInstance.get('/api/auth/accounts', { params });
            const data = response.data?.data || [];
            return successResponse(Array.isArray(data) ? data : []);
        } catch (error: any) {
            return errorResponse(error.message || 'Failed to fetch accounts', []);
        }
    },

    // Get account by ID
    getById: async (id: number): Promise<ApiResponse<any>> => {
        try {
            const response = await axiosInstance.get(`/api/auth/accounts/${id}`);
            return successResponse(response.data?.data);
        } catch (error: any) {
            return errorResponse(error.message || 'Failed to fetch account');
        }
    },

    // Create account
    create: async (data: any): Promise<ApiResponse<any>> => {
        try {
            const response = await axiosInstance.post('/api/auth/register', data);
            return successResponse(response.data?.data || response.data, 'Tạo tài khoản thành công');
        } catch (error: any) {
            // Xử lý lỗi duplicate
            if (error.response?.data?.message?.includes('email') || error.response?.data?.message?.includes('Email')) {
                return errorResponse('Email đã được sử dụng');
            }
            if (error.response?.data?.message?.includes('username') || error.response?.data?.message?.includes('Username')) {
                return errorResponse('Username đã được sử dụng');
            }
            return errorResponse(error.message || 'Failed to create account');
        }
    },

    // Update account
    update: async (id: number, data: Partial<any>): Promise<ApiResponse<any>> => {
        try {
            const response = await axiosInstance.put(`/api/auth/accounts/${id}`, data);
            return successResponse(response.data);
        } catch (error: any) {
            return errorResponse(error.message || 'Failed to update account');
        }
    },

    // Delete account
    delete: async (id: number): Promise<ApiResponse<null>> => {
        try {
            const response = await axiosInstance.delete(`/api/auth/accounts/${id}`);
            return successResponse(response.data);
        } catch (error: any) {
            return errorResponse(error.message || 'Failed to delete account');
        }
    },

    // Check if email exists
    checkEmailExists: async (email: string): Promise<ApiResponse<any>> => {
        try {
            const response = await axiosInstance.post('/api/auth/check-email', { email });
            return successResponse(response.data);
        } catch (error: any) {
            return errorResponse(error.message || 'Failed to check email');
        }
    },

    // Check if username exists
    checkUsernameExists: async (username: string): Promise<ApiResponse<any>> => {
        try {
            const response = await axiosInstance.post('/api/auth/check-username', { username });
            return successResponse(response.data);
        } catch (error: any) {
            return errorResponse(error.message || 'Failed to check username');
        }
    },

    // Update profile
    updateProfile: async (userId: number, profileData: any): Promise<ApiResponse<any>> => {
        try {
            const response = await axiosInstance.put(`/api/auth/accounts/${userId}`, {
                id: userId,
                ...profileData
            });
            return successResponse(response.data);
        } catch (error: any) {
            return errorResponse(error.message || 'Failed to update profile');
        }
    },

    // Change password
    changePassword: async (userId: number, data: {
        old_password: string;
        new_password: string;
    }): Promise<ApiResponse<{ message: string }>> => {
        try {
            // Map frontend field names to backend field names
            const requestData = {
                current_password: data.old_password,
                new_password: data.new_password
            };
            
            const response = await axiosInstance.put(`/api/auth/accounts/${userId}/change-password`, requestData);
            return successResponse(
                { message: response.data?.message || 'Đổi mật khẩu thành công!' },
                'Password changed successfully'
            );
        } catch (error: any) {
            if (error.response?.status === 400 || error.response?.status === 401) {
                return errorResponse('Mật khẩu hiện tại không đúng', { message: '' });
            }
            return errorResponse(error.message || 'Không thể đổi mật khẩu', { message: '' });
        }
    },

    // Send email verification code
    sendEmailVerifyCode: async (email: string): Promise<ApiResponse<any>> => {
        try {
            const response = await axiosInstance.post('/api/email/vertify', { email });
            return successResponse(response.data);
        } catch (error: any) {
            return errorResponse(error.message || 'Failed to send verification code');
        }
    },

    // Verify email OTP
    verifyEmailOtp: async (email: string, otp: string): Promise<ApiResponse<any>> => {
        try {
            const response = await axiosInstance.post('/api/email/verify', { email, otp });
            return successResponse(response.data);
        } catch (error: any) {
            return errorResponse(error.response?.data?.message || error.message || 'OTP verification failed');
        }
    },

    // Register new account
    register: async (data: { name: string; username: string; email: string; password: string }): Promise<ApiResponse<any>> => {
        try {
            const response = await axiosInstance.post('/api/auth/register', {
                full_name: data.name,
                username: data.username,
                email: data.email,
                password: data.password
            });
            return successResponse(response.data, 'Đăng ký thành công');
        } catch (error: any) {
            if (error.response?.data?.message) {
                return errorResponse(error.response.data.message);
            }
            return errorResponse(error.message || 'Failed to register');
        }
    },

    // Login
    login: async (username: string, password: string): Promise<ApiResponse<any>> => {
        try {
            const response = await axiosInstance.post('/api/auth/login', { 
                email: username, // Backend expects email field
                password 
            });
            return successResponse(response.data);
        } catch (error: any) {
            return errorResponse(error.response?.data?.message || error.message || 'Login failed');
        }
    }
};
