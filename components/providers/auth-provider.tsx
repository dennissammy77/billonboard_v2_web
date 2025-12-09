'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { signIn as apiSignIn } from '@/api/auth';
import { setToken, removeToken, getToken } from '@/lib/utils';
import { useUser } from './user-provider';

interface AuthContextType {
  isAuthenticated: boolean;
  login: (credentials: { email: string; password: string }) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(false);
  const { setUser, refreshUser } = useUser();

  // Check if user is authenticated based on token existence
  const isAuthenticated = !!getToken();

  const login = useCallback(async (credentials: { email: string; password: string }) => {
    setLoading(true);
    try {
      const response = await apiSignIn(credentials);

      if (response.status === 301 || response.data?.error) {
        return { success: false, error: response.data?.message || 'Login failed' };
      }

      // Token is already set by the API function
      // Refresh user data
      await refreshUser();

      return { success: true };
    } catch (error: any) {
      console.error('Login error:', error);
      return {
        success: false,
        error: error.response?.data?.message || 'An error occurred during login'
      };
    } finally {
      setLoading(false);
    }
  }, [refreshUser]);

  const logout = useCallback(() => {
    // Remove token from cookies
    removeToken();

    // Clear user data
    setUser(null);

    // Redirect to home
    if (typeof window !== 'undefined') {
      window.location.href = '/';
    }
  }, [setUser]);

  const value = {
    isAuthenticated,
    login,
    logout,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
