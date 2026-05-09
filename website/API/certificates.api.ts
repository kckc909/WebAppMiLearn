import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_BACK_END_API_PATH || 'http://localhost:4000';

const axiosInstance = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}

const successResponse = <T>(data: T, message?: string): ApiResponse<T> => ({
    success: true,
    data,
    message,
});

const errorResponse = (error: string, data?: any): ApiResponse<any> => ({
    success: false,
    error,
    data,
});

export const certificatesApi = {
    // Get certificates by student
    getByStudent: async (studentId: number): Promise<ApiResponse<any[]>> => {
        try {
            const response = await axiosInstance.get(`/api/certificates/student/${studentId}`);
            const data = response.data || [];
            return successResponse(Array.isArray(data) ? data : []);
        } catch (error: any) {
            return errorResponse(error.message || 'Failed to fetch certificates', []);
        }
    },

    // Get certificate by ID
    getById: async (id: number): Promise<ApiResponse<any>> => {
        try {
            const response = await axiosInstance.get(`/api/certificates/${id}`);
            return successResponse(response.data);
        } catch (error: any) {
            return errorResponse(error.message || 'Failed to fetch certificate');
        }
    },

    // Create certificate
    create: async (data: {
        student_id: number;
        course_id: number;
        certificate_code: string;
        issued_at: string;
    }): Promise<ApiResponse<any>> => {
        try {
            const response = await axiosInstance.post('/api/certificates', data);
            return successResponse(response.data, 'Chứng chỉ đã được tạo thành công');
        } catch (error: any) {
            return errorResponse(error.message || 'Failed to create certificate');
        }
    },

    // Claim certificate
    claim: async (data: {
        student_id: number;
        course_id: number;
    }): Promise<ApiResponse<any>> => {
        try {
            const response = await axiosInstance.post('/api/certificates/claim', data);
            return successResponse(response.data, 'Đã nhận chứng chỉ thành công');
        } catch (error: any) {
            return errorResponse(error.message || 'Failed to claim certificate');
        }
    },

    // Check if student has certificate for course
    checkForCourse: async (studentId: number, courseId: number): Promise<ApiResponse<boolean>> => {
        try {
            const response = await axiosInstance.get(`/api/certificates/student/${studentId}`);
            const certificates = response.data || [];
            const hasCertificate = certificates.some((cert: any) => cert.course_id === courseId);
            return successResponse(hasCertificate);
        } catch (error: any) {
            return errorResponse(error.message || 'Failed to check certificate', false);
        }
    },
};
