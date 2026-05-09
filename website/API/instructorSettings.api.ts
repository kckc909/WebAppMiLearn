import axiosInstance from './axiosInstance';

const API_BASE_URL = import.meta.env.VITE_BACK_END_API_PATH || 'http://localhost:4000';

export interface InstructorProfile {
  displayName: string;
  bio: string;
  expertise: string[];
  teachingExperience: string;
  education: string;
  website: string;
  linkedin: string;
}

export interface PayoutSettings {
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  taxId: string;
  paymentSchedule: 'weekly' | 'monthly' | 'quarterly';
}

export interface NotificationSettings {
  emailOnEnrollment: boolean;
  emailOnReview: boolean;
  emailOnPayment: boolean;
  emailOnQuestion: boolean;
  pushOnEnrollment: boolean;
  pushOnReview: boolean;
}

export interface PrivacySettings {
  showEmail: boolean;
  showPhone: boolean;
  allowMessages: boolean;
}

export const instructorSettingsApi = {
  // Get instructor profile
  getProfile: async (userId: number) => {
    const response = await axiosInstance.get(`${API_BASE_URL}/api/user-profiles/user/${userId}`);
    return response.data;
  },

  // Update instructor profile
  updateProfile: async (userId: number, data: Partial<InstructorProfile>) => {
    const response = await axiosInstance.put(`${API_BASE_URL}/api/user-profiles/user/${userId}`, data);
    return response.data;
  },

  // Get payout settings (from user profile or separate table if exists)
  getPayoutSettings: async (userId: number) => {
    // For now, return from user profile or mock
    // Backend might need to add payout_settings table
    const response = await axiosInstance.get(`${API_BASE_URL}/api/user-profiles/user/${userId}`);
    return response.data;
  },

  // Update payout settings
  updatePayoutSettings: async (userId: number, data: Partial<PayoutSettings>) => {
    const response = await axiosInstance.put(`${API_BASE_URL}/api/user-profiles/user/${userId}`, data);
    return response.data;
  },

  // Get notification settings
  getNotificationSettings: async (userId: number) => {
    // These might be stored in user_profiles or a separate settings table
    const response = await axiosInstance.get(`${API_BASE_URL}/api/user-profiles/user/${userId}`);
    return response.data;
  },

  // Update notification settings
  updateNotificationSettings: async (userId: number, data: Partial<NotificationSettings>) => {
    const response = await axiosInstance.put(`${API_BASE_URL}/api/user-profiles/user/${userId}`, data);
    return response.data;
  },

  // Get privacy settings
  getPrivacySettings: async (userId: number) => {
    const response = await axiosInstance.get(`${API_BASE_URL}/api/user-profiles/user/${userId}`);
    return response.data;
  },

  // Update privacy settings
  updatePrivacySettings: async (userId: number, data: Partial<PrivacySettings>) => {
    const response = await axiosInstance.put(`${API_BASE_URL}/api/user-profiles/user/${userId}`, data);
    return response.data;
  },
};

export default instructorSettingsApi;
