/**
 * AUTH API - Simple direct API calls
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

export const authApi = {
  // Login
  login: async (username: string, password: string): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.post('/api/auth/login', { 
        username: username, // Backend expects username field
        password 
      });
      if (!response.data) {
        return errorResponse('Sai tài khoản hoặc mật khẩu', null);
      }
      return successResponse(response.data, 'Login successful');
    } catch (error: any) {
      if (error.response?.status == 401) {
        return errorResponse('Sai tài khoản hoặc mật khẩu', null);
      }
      return errorResponse(error.message || 'Login failed', null);
    }
  },

  // Register
  register: async (data: {
    name: string;
    username: string;
    email: string;
    password: string;
  }): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.post('/accounts/register', {
        full_name: data.name,
        username: data.username,
        email: data.email,
        password_hash: data.password
      });
      return successResponse(response.data);
    } catch (error: any) {
      return errorResponse(error.message || 'Registration failed');
    }
  },

  // Forgot password
  forgotPassword: async (username: string, email: string): Promise<ApiResponse<{ message: string }>> => {
    try {
      const response = await axiosInstance.post('/api/auth/forgot-password', {
        username: username.trim(),
        email: email.trim()
      });

      if (response.data?.success === false) {
        return errorResponse(response.data.message || 'Không tìm thấy tài khoản', { message: '' });
      }

      return successResponse(
        { message: response.data?.message || 'Mật khẩu mới đã được gửi đến email của bạn!' },
        'Password reset successful'
      );
    } catch (error: any) {
      if (error.response?.status === 404) {
        return errorResponse('Không tìm thấy tài khoản với thông tin đã cung cấp. Vui lòng kiểm tra lại username và email.', { message: '' });
      }
      return errorResponse(error.message || 'Failed to reset password', { message: '' });
    }
  },

  // Change password
  changePassword: async (userId: number, data: {
    old_password: string;
    new_password: string;
  }): Promise<ApiResponse<{ message: string }>> => {
    try {
      const response = await axiosInstance.put(`/accounts/${userId}/change-password`, data);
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
  }
};
