/**
 * ADMIN API - Simple direct API calls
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

export const adminApi = {
  // Get recent admin activities
  getRecentActivities: async (limit: number = 10): Promise<ApiResponse<any[]>> => {
    try {
      // Fetch notifications for admin activities (pending courses endpoint doesn't exist yet)
      const notificationsResponse = await axiosInstance.get('/api/notifications', {
        headers: {
          'Authorization': `Bearer ${sessionStorage.getItem('AccessToken')}`
        }
      });

      const notifications = notificationsResponse.data?.data || notificationsResponse.data || [];

      // Transform notifications to activity format
      const notificationActivities = notifications.map((notification: any) => ({
        id: `notification-${notification.id}`,
        type: notification.type || 'general',
        description: notification.message || notification.title,
        timestamp: notification.created_at,
        instructor_name: notification.user?.full_name || notification.user?.username || 'System',
        is_read: notification.read || false
      }));

      // Sort by timestamp and limit
      const allActivities = notificationActivities
        .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
        .slice(0, limit);

      return successResponse(allActivities);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch activities', []);
    }
  },

  // Get dashboard statistics
  getDashboardStats: async (): Promise<ApiResponse<any>> => {
    try {
      const [coursesResponse, usersResponse] = await Promise.all([
        axiosInstance.get('/api/courses', {
          headers: {
            'Authorization': `Bearer ${sessionStorage.getItem('AccessToken')}`
          }
        }),
        axiosInstance.get('/api/users', {
          headers: {
            'Authorization': `Bearer ${sessionStorage.getItem('AccessToken')}`
          }
        })
      ]);

      const courses = coursesResponse.data?.data || coursesResponse.data || [];
      const users = usersResponse.data?.data || usersResponse.data || [];

      const stats = {
        totalStudents: users.filter((user: any) => user.role === 'STUDENT').length,
        activeCourses: courses.filter((course: any) => course.status === 'PUBLISHED').length,
        totalRevenue: 0, // Will implement when transactions API is ready
        newInstructors: users.filter((user: any) => user.role === 'INSTRUCTOR').length
      };

      return successResponse(stats);
    } catch (error: any) {
      return errorResponse(error.message || 'Failed to fetch stats', null);
    }
  }
};
