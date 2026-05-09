import { useState, useEffect, useCallback } from 'react';
import { gamificationApi } from '../api/gamification.api';
import { useAuth } from '../contexts/AuthContext';

// XP Hook - Updated for new backend
export const useUserXP = () => {
  const { user } = useAuth();
  const [xpData, setXpData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchXP = useCallback(async () => {
    if (!user?.id) return;

    try {
      setLoading(true);
      const response = await gamificationApi.xp.getUserXP(user.id);
      setXpData(response);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch XP data');
      console.error('Error fetching XP:', err);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    fetchXP();
  }, [fetchXP]);

  return { xpData, loading, error, refetch: fetchXP };
};

// XP Stats Hook - New
export const useUserXPStats = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = useCallback(async () => {
    if (!user?.id) return;

    try {
      setLoading(true);
      const response = await gamificationApi.xp.getUserXPStats(user.id);
      setStats(response);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch XP stats');
      console.error('Error fetching XP stats:', err);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  return { stats, loading, error, refetch: fetchStats };
};

// XP History Hook - Removed (not in new backend)
// Use XP Stats instead

// Achievements Hook - Deprecated (return empty for now)
export const useUserAchievements = () => {
  return { 
    achievements: [], 
    loading: false, 
    error: null, 
    refetch: () => Promise.resolve() 
  };
};

// Achievement Stats Hook - Deprecated (return empty for now)
export const useAchievementStats = () => {
  return { 
    stats: null, 
    loading: false, 
    error: null, 
    refetch: () => Promise.resolve() 
  };
};

// Daily Goals Hook - Deprecated (return empty for now)
export const useDailyGoals = () => {
  return { 
    goals: [], 
    loading: false, 
    error: null, 
    refetch: () => Promise.resolve() 
  };
};

// Leaderboard Hook - Updated for new backend
export const useLeaderboard = (page: number = 1, limit: number = 10) => {
  const [leaderboard, setLeaderboard] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLeaderboard = useCallback(async () => {
    try {
      setLoading(true);
      const response = await gamificationApi.xp.getLeaderboard(page, limit);
      setLeaderboard(response);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch leaderboard');
      console.error('Error fetching leaderboard:', err);
    } finally {
      setLoading(false);
    }
  }, [page, limit]);

  useEffect(() => {
    fetchLeaderboard();
  }, [fetchLeaderboard]);

  return { leaderboard, loading, error, refetch: fetchLeaderboard };
};

// User Rank Hook - Updated for new backend
export const useUserRank = () => {
  const { user } = useAuth();
  const [rank, setRank] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRank = useCallback(async () => {
    if (!user?.id) return;

    try {
      setLoading(true);
      const response = await gamificationApi.xp.getUserRank(user.id);
      setRank(response);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch user rank');
      console.error('Error fetching user rank:', err);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    fetchRank();
  }, [fetchRank]);

  return { rank, loading, error, refetch: fetchRank };
};

// Notifications Hook - Updated for new backend (without WebSocket for now)
export const useNotifications = () => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<any[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch notifications from API
  const fetchNotifications = useCallback(async () => {
    if (!user?.id) return;

    try {
      setLoading(true);
      const response = await gamificationApi.notifications.getUserNotifications(user.id);
      if (response.success) {
        setNotifications(response.data);
      }

      // Get unread count
      const countResponse = await gamificationApi.notifications.getUnreadCount(user.id);
      if (countResponse.count !== undefined) {
        setUnreadCount(countResponse.count);
      }
    } catch (err: any) {
      // Ignore 404 errors for now (notifications module might not be fully set up)
      if (err.response?.status !== 404) {
        setError(err.message || 'Failed to fetch notifications');
        console.error('Error fetching notifications:', err);
      }
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  // Fetch notifications on mount
  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  // Mark as read
  const markAsRead = useCallback(async (notificationId: number) => {
    if (!user?.id) return;

    try {
      await gamificationApi.notifications.markAsRead(notificationId);
      setNotifications((prev) =>
        prev.map((n) => (n.id === notificationId ? { ...n, is_read: true } : n))
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
    } catch (err) {
      console.error('Error marking notification as read:', err);
    }
  }, [user?.id]);

  // Mark all as read
  const markAllAsRead = useCallback(async () => {
    if (!user?.id) return;

    try {
      await gamificationApi.notifications.markAllAsRead(user.id);
      setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
      setUnreadCount(0);
    } catch (err) {
      console.error('Error marking all as read:', err);
    }
  }, [user?.id]);

  return {
    notifications,
    unreadCount,
    loading,
    error,
    refetch: fetchNotifications,
    markAsRead,
    markAllAsRead,
  };
};

// User Streak Hook - Updated for new backend (streak now in users table)
export const useUserStreak = () => {
  const { user } = useAuth();
  const [streak, setStreak] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStreak = useCallback(async () => {
    if (!user?.id) return;

    try {
      setLoading(true);
      // Streak is now part of XP data
      const response = await gamificationApi.xp.getUserXP(user.id);
      setStreak({
        streak_days: response.streak_days,
        last_activity_date: response.last_activity_date,
      });
    } catch (err: any) {
      setError(err.message || 'Failed to fetch streak data');
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    fetchStreak();
  }, [fetchStreak]);

  const updateStreak = async () => {
    if (!user?.id) return;
    try {
      const response = await gamificationApi.xp.updateStreak(user.id);
      setStreak({
        streak_days: response.streak_days,
      });
      return response;
    } catch (err: any) {
      setError(err.message || 'Failed to update streak');
      return { success: false, error: err.message };
    }
  };

  return { streak, loading, error, refetch: fetchStreak, updateStreak };
};

// Mark Notification as Read Hook - Updated
export const useMarkNotificationAsRead = () => {
  const [loading, setLoading] = useState(false);

  const markAsRead = async (notificationId: number) => {
    try {
      setLoading(true);
      const response = await gamificationApi.notifications.markAsRead(notificationId);
      return response;
    } catch (err: any) {
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  return { markAsRead, loading };
};

// Mark All Notifications as Read Hook - Updated
export const useMarkAllNotificationsAsRead = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const markAllAsRead = async () => {
    if (!user?.id) return;

    try {
      setLoading(true);
      const response = await gamificationApi.notifications.markAllAsRead(user.id);
      return response;
    } catch (err: any) {
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  return { markAllAsRead, loading };
};
