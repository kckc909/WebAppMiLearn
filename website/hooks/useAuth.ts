/**
 * AUTH HOOK - Simple auth utilities
 * Chìa giù lai nhüng function càn thiét
 */

import { useState, useCallback } from 'react';
import { authApi } from '@/api';

export const useAuth = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(async (username: string, password: string) => {
    try {
      setLoading(true);
      setError(null);

      const response = await authApi.login(username, password);
      
      return response;
    } catch (err: any) {
      setError(err.message || 'Login failed');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (data: {
    name: string;
    username: string;
    email: string;
    password: string;
  }) => {
    try {
      setLoading(true);
      setError(null);
      const response = await authApi.register(data);
      return response;
    } catch (err: any) {
      setError(err.message || 'Registration failed');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const forgotPassword = useCallback(async (username: string, email: string) => {
    try {
      setLoading(true);
      setError(null);
      const response = await authApi.forgotPassword(username, email);
      return response;
    } catch (err: any) {
      setError(err.message || 'Failed to reset password');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    error,
    login,
    register,
    forgotPassword
  };
};
