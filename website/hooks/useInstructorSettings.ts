import { useState, useEffect, useCallback } from 'react';
import { instructorSettingsApi, InstructorProfile, PayoutSettings, NotificationSettings, PrivacySettings } from '../api/instructorSettings.api';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

export const useInstructorProfile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<InstructorProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = useCallback(async () => {
    if (!user?.id) return;

    try {
      setLoading(true);
      const response = await instructorSettingsApi.getProfile(user.id);
      
      // Map backend data to frontend format
      setProfile({
        displayName: response.full_name || user.full_name || '',
        bio: response.bio || '',
        expertise: [], // Backend might not have this field yet
        teachingExperience: '', // Backend might not have this field yet
        education: '', // Backend might not have this field yet
        website: '', // Backend might not have this field yet
        linkedin: '', // Backend might not have this field yet
      });
    } catch (err: any) {
      setError(err.message || 'Failed to fetch profile');
      console.error('Error fetching profile:', err);
    } finally {
      setLoading(false);
    }
  }, [user?.id, user?.full_name]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const updateProfile = async (data: Partial<InstructorProfile>) => {
    if (!user?.id) return { success: false, error: 'User not found' };

    try {
      const response = await instructorSettingsApi.updateProfile(user.id, data);
      setProfile(prev => prev ? { ...prev, ...data } : null);
      toast.success('Cập nhật hồ sơ thành công!');
      return { success: true, data: response };
    } catch (err: any) {
      const errorMsg = err.message || 'Failed to update profile';
      toast.error(errorMsg);
      return { success: false, error: errorMsg };
    }
  };

  return { profile, loading, error, updateProfile, refetch: fetchProfile };
};

export const usePayoutSettings = () => {
  const { user } = useAuth();
  const [settings, setSettings] = useState<PayoutSettings>({
    bankName: '',
    accountNumber: '',
    accountHolder: '',
    taxId: '',
    paymentSchedule: 'monthly',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSettings = useCallback(async () => {
    if (!user?.id) return;

    try {
      setLoading(true);
      const response = await instructorSettingsApi.getPayoutSettings(user.id);
      // Map backend data if available
      setSettings({
        bankName: response.bank_name || '',
        accountNumber: response.account_number || '',
        accountHolder: response.account_holder || '',
        taxId: response.tax_id || '',
        paymentSchedule: response.payment_schedule || 'monthly',
      });
    } catch (err: any) {
      setError(err.message || 'Failed to fetch payout settings');
      console.error('Error fetching payout settings:', err);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const updateSettings = async (data: Partial<PayoutSettings>) => {
    if (!user?.id) return { success: false, error: 'User not found' };

    try {
      const response = await instructorSettingsApi.updatePayoutSettings(user.id, data);
      setSettings(prev => ({ ...prev, ...data }));
      toast.success('Cập nhật thông tin thanh toán thành công!');
      return { success: true, data: response };
    } catch (err: any) {
      const errorMsg = err.message || 'Failed to update payout settings';
      toast.error(errorMsg);
      return { success: false, error: errorMsg };
    }
  };

  return { settings, loading, error, updateSettings, refetch: fetchSettings };
};

export const useNotificationSettings = () => {
  const { user } = useAuth();
  const [settings, setSettings] = useState<NotificationSettings>({
    emailOnEnrollment: true,
    emailOnReview: true,
    emailOnPayment: true,
    emailOnQuestion: true,
    pushOnEnrollment: true,
    pushOnReview: false,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSettings = useCallback(async () => {
    if (!user?.id) return;

    try {
      setLoading(true);
      const response = await instructorSettingsApi.getNotificationSettings(user.id);
      // Map backend data if available
      setSettings({
        emailOnEnrollment: response.email_on_enrollment ?? true,
        emailOnReview: response.email_on_review ?? true,
        emailOnPayment: response.email_on_payment ?? true,
        emailOnQuestion: response.email_on_question ?? true,
        pushOnEnrollment: response.push_on_enrollment ?? true,
        pushOnReview: response.push_on_review ?? false,
      });
    } catch (err: any) {
      setError(err.message || 'Failed to fetch notification settings');
      console.error('Error fetching notification settings:', err);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const updateSettings = async (data: Partial<NotificationSettings>) => {
    if (!user?.id) return { success: false, error: 'User not found' };

    try {
      const response = await instructorSettingsApi.updateNotificationSettings(user.id, data);
      setSettings(prev => ({ ...prev, ...data }));
      toast.success('Cập nhật cài đặt thông báo thành công!');
      return { success: true, data: response };
    } catch (err: any) {
      const errorMsg = err.message || 'Failed to update notification settings';
      toast.error(errorMsg);
      return { success: false, error: errorMsg };
    }
  };

  return { settings, loading, error, updateSettings, refetch: fetchSettings };
};

export const usePrivacySettings = () => {
  const { user } = useAuth();
  const [settings, setSettings] = useState<PrivacySettings>({
    showEmail: false,
    showPhone: false,
    allowMessages: true,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSettings = useCallback(async () => {
    if (!user?.id) return;

    try {
      setLoading(true);
      const response = await instructorSettingsApi.getPrivacySettings(user.id);
      // Map backend data if available
      setSettings({
        showEmail: response.show_email ?? false,
        showPhone: response.show_phone ?? false,
        allowMessages: response.allow_messages ?? true,
      });
    } catch (err: any) {
      setError(err.message || 'Failed to fetch privacy settings');
      console.error('Error fetching privacy settings:', err);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const updateSettings = async (data: Partial<PrivacySettings>) => {
    if (!user?.id) return { success: false, error: 'User not found' };

    try {
      const response = await instructorSettingsApi.updatePrivacySettings(user.id, data);
      setSettings(prev => ({ ...prev, ...data }));
      toast.success('Cập nhật cài đặt quyền riêng tư thành công!');
      return { success: true, data: response };
    } catch (err: any) {
      const errorMsg = err.message || 'Failed to update privacy settings';
      toast.error(errorMsg);
      return { success: false, error: errorMsg };
    }
  };

  return { settings, loading, error, updateSettings, refetch: fetchSettings };
};
