import axiosInstance from './axiosInstance';

const API_BASE_URL = import.meta.env.VITE_BACK_END_API_PATH || 'http://localhost:4000';

// XP System APIs - Updated to match new backend
export const xpApi = {
  // Get user XP progress
  getUserXP: async (userId: number) => {
    const response = await axiosInstance.get(`${API_BASE_URL}/api/xp/user/${userId}`);
    return response.data;
  },

  // Get user XP stats
  getUserXPStats: async (userId: number) => {
    const response = await axiosInstance.get(`${API_BASE_URL}/api/xp/user/${userId}/stats`);
    return response.data;
  },

  // Get user rank
  getUserRank: async (userId: number) => {
    const response = await axiosInstance.get(`${API_BASE_URL}/api/xp/user/${userId}/rank`);
    return response.data;
  },

  // Award XP to user
  awardXP: async (userId: number, data: {
    amount: number;
    source: string;
    description?: string;
    reference_id?: number;
  }) => {
    const response = await axiosInstance.post(`${API_BASE_URL}/api/xp/user/${userId}/award`, data);
    return response.data;
  },

  // Update streak
  updateStreak: async (userId: number) => {
    const response = await axiosInstance.post(`${API_BASE_URL}/api/xp/user/${userId}/streak`);
    return response.data;
  },

  // Reset streak (admin)
  resetStreak: async (userId: number) => {
    const response = await axiosInstance.post(`${API_BASE_URL}/api/xp/user/${userId}/reset-streak`);
    return response.data;
  },

  // Get XP leaderboard
  getLeaderboard: async (page: number = 1, limit: number = 10) => {
    const response = await axiosInstance.get(`${API_BASE_URL}/api/xp/leaderboard?page=${page}&limit=${limit}`);
    return response.data;
  },
};

// Notification APIs - Updated to match new backend
export const notificationApi = {
  // Get user notifications
  getUserNotifications: async (userId: number) => {
    const response = await axiosInstance.get(`${API_BASE_URL}/api/notifications?user_id=${userId}`);
    return response.data;
  },

  // Get unread count
  getUnreadCount: async (userId: number) => {
    const response = await axiosInstance.get(`${API_BASE_URL}/api/notifications/unread-count/${userId}`);
    return response.data;
  },

  // Get notification by ID
  getNotificationById: async (id: number) => {
    const response = await axiosInstance.get(`${API_BASE_URL}/api/notifications/${id}`);
    return response.data;
  },

  // Mark as read
  markAsRead: async (notificationId: number) => {
    const response = await axiosInstance.patch(`${API_BASE_URL}/api/notifications/${notificationId}/read`);
    return response.data;
  },

  // Mark all as read
  markAllAsRead: async (userId: number) => {
    const response = await axiosInstance.patch(`${API_BASE_URL}/api/notifications/user/${userId}/read-all`);
    return response.data;
  },

  // Delete notification
  deleteNotification: async (id: number) => {
    const response = await axiosInstance.delete(`${API_BASE_URL}/api/notifications/${id}`);
    return response.data;
  },

  // Get notification statistics
  getNotificationStats: async (userId: number) => {
    const response = await axiosInstance.get(`${API_BASE_URL}/api/notifications/stats/${userId}`);
    return response.data;
  },
};

// Export all APIs
export const gamificationApi = {
  xp: xpApi,
  notifications: notificationApi,
  
  // Convenience methods
  awardXP: (userId: number, data: { amount: number; source: string; description?: string; reference_id?: number }) => 
    xpApi.awardXP(userId, data),
};

export default gamificationApi;
