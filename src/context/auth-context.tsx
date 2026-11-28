import React, { createContext, useContext, useEffect, useState } from 'react';
import { api, UserProfile } from '@/services/api';

interface AuthContextType {
  user: UserProfile | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  requestOtp: (phone: string) => Promise<void>;
  verifyOtp: (phone: string, otp: string) => Promise<{ isNewUser: boolean; user?: UserProfile }>;
  registerCustomer: (params: {
    phone: string;
    fullName: string;
    email?: string;
    neighborhood?: string;
    gender?: string;
  }) => Promise<UserProfile>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadSession() {
      try {
        await api.init();
        const stored = await api.getStoredUser();
        if (stored) {
          setUser(stored);
          // Refresh from server in background
          api.getMe().then(setUser).catch(() => {});
        }
      } catch {
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    }
    loadSession();
  }, []);

  const requestOtp = async (phone: string) => {
    await api.requestOtp(phone);
  };

  const verifyOtp = async (phone: string, otp: string) => {
    const res = await api.verifyOtp(phone, otp);
    if (res.user) {
      setUser(res.user);
      return { isNewUser: false, user: res.user };
    }
    // If no user object returned, user needs to complete registration
    return { isNewUser: true };
  };

  const registerCustomer = async (params: {
    phone: string;
    fullName: string;
    email?: string;
    neighborhood?: string;
    gender?: string;
  }) => {
    const res = await api.registerCustomer(params);
    if (res.user) {
      setUser(res.user);
      return res.user;
    }
    throw new Error('Failed to complete registration');
  };

  const logout = async () => {
    await api.clearSession();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        requestOtp,
        verifyOtp,
        registerCustomer,
        logout,
      }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
