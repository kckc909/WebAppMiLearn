/**
 * TRANSACTIONS API - Simple direct API calls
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

export const transactionsApi = {
  // Get all transactions
  getAll: async (params?: { student_id?: number; type?: string }): Promise<ApiResponse<any[]>> => {
    try {
      const response = await axiosInstance.get('/transactions', { params });
      const data = response.data || [];
      return successResponse(Array.isArray(data) ? data : []);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch transactions', []);
    }
  },

  // Get transaction by ID
  getById: async (id: number): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.get(`/transactions/${id}`);
      return successResponse(response.data);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch transaction');
    }
  },

  // Create transaction
  create: async (data: {
    student_id: number;
    amount: number;
    type: string;
    description?: string;
  }): Promise<ApiResponse<any>> => {
    try {
      const response = await axiosInstance.post('/transactions', data);
      return successResponse(response.data, 'Tạo giao dịch thành công');
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to create transaction');
    }
  },

  // Get my transactions
  getMyTransactions: async (studentId: number): Promise<ApiResponse<any[]>> => {
    try {
      const response = await axiosInstance.get(`/transactions/student/${studentId}`);
      const data = response.data || [];
      return successResponse(Array.isArray(data) ? data : []);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch my transactions', []);
    }
  }
};
