/**
 * SECTIONS API - API calls for course sections
 * Handles section management operations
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

export const sectionsApi = {
    // Get all sections
    getAll: async (): Promise<ApiResponse<any[]>> => {
        try {
            const response = await axiosInstance.get('/api/sections');
            const data = response.data?.data || response.data || [];
            return successResponse(data);
        } catch (error: any) {
            return errorResponse(error.message || 'Failed to fetch sections', []);
        }
    },

    // Get sections by course ID
    getByCourseId: async (courseId: number): Promise<ApiResponse<any[]>> => {
        try {
            const response = await axiosInstance.get(`/api/sections/course/${courseId}`);
            const data = response.data?.data || response.data || [];
            return successResponse(data);
        } catch (error: any) {
            return errorResponse(error.message || 'Failed to fetch sections', []);
        }
    },

    // Get section by ID
    getById: async (id: number): Promise<ApiResponse<any>> => {
        try {
            const response = await axiosInstance.get(`/api/sections/${id}`);
            const data = response.data?.data || response.data;
            if (!data) {
                return errorResponse('Section not found', null);
            }
            return successResponse(data);
        } catch (error: any) {
            return errorResponse(error.message || 'Failed to fetch section', null);
        }
    },

    // Create new section
    create: async (data: {
        course_id: number;
        title: string;
        description?: string;
        order_index?: number;
    }): Promise<ApiResponse<any>> => {
        try {
            // Validate required fields
            if (!data.course_id) {
                return errorResponse('Course ID is required');
            }
            if (!data.title || !data.title.trim()) {
                return errorResponse('Section title is required');
            }

            const response = await axiosInstance.post('/api/sections', data);
            const result = response.data?.data || response.data;
            return successResponse(result, 'Section created successfully');
        } catch (error: any) {
            if (error.response?.status === 400) {
                return errorResponse('Invalid section data: ' + (error.response.data.message || 'Unknown validation error'));
            }
            if (error.response?.status === 403) {
                return errorResponse('You do not have permission to create sections');
            }
            if (error.response?.status === 404) {
                return errorResponse('Course not found');
            }
            return errorResponse(error.message || 'Failed to create section');
        }
    },

    // Update section
    update: async (id: number, data: {
        title?: string;
        description?: string;
        order_index?: number;
    }): Promise<ApiResponse<any>> => {
        try {
            const response = await axiosInstance.put(`/api/sections/${id}`, data);
            const result = response.data?.data || response.data;
            return successResponse(result, 'Section updated successfully');
        } catch (error: any) {
            if (error.response?.status === 404) {
                return errorResponse('Section not found');
            }
            if (error.response?.status === 403) {
                return errorResponse('You do not have permission to update this section');
            }
            return errorResponse(error.message || 'Failed to update section');
        }
    },

    // Delete section
    delete: async (id: number): Promise<ApiResponse<any>> => {
        try {
            const response = await axiosInstance.delete(`/api/sections/${id}`);
            const result = response.data?.data || response.data;
            return successResponse(result, 'Section deleted successfully');
        } catch (error: any) {
            if (error.response?.status === 404) {
                return errorResponse('Section not found');
            }
            if (error.response?.status === 403) {
                return errorResponse('You do not have permission to delete this section');
            }
            if (error.response?.status === 409) {
                return errorResponse('Cannot delete section that contains lessons');
            }
            return errorResponse(error.message || 'Failed to delete section');
        }
    },

    // Reorder sections within a course
    reorder: async (courseId: number, sectionOrders: { id: number; order_index: number }[]): Promise<ApiResponse<any>> => {
        try {
            const response = await axiosInstance.put(`/api/sections/course/${courseId}/reorder`, {
                sections: sectionOrders
            });
            const result = response.data?.data || response.data;
            return successResponse(result, 'Sections reordered successfully');
        } catch (error: any) {
            if (error.response?.status === 404) {
                return errorResponse('Course not found');
            }
            if (error.response?.status === 403) {
                return errorResponse('You do not have permission to reorder sections');
            }
            return errorResponse(error.message || 'Failed to reorder sections');
        }
    }
};
