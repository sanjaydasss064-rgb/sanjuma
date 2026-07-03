/**
 * Authentication Context
 */
import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserSession } from '../types';
import { authService, isDemoMode } from '../services/supabase';

interface AuthContextType {
  currentUser: UserSession | null;
  loading: boolean;
  isDemo: boolean;
  signUp: (email: string, password: string) => Promise<{ success: boolean; error: Error | null }>;
  signIn: (email: string, password: string) => Promise<{ success: boolean; error: Error | null }>;
  signOut: () => Promise<{ success: boolean; error: Error | null }>;
  resetPassword: (email: string) => Promise<{ message: string | null; error: Error | null }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<UserSession | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Fetch initial session
    const initSession = async () => {
      try {
        const sessionUser = await authService.getSession();
        setCurrentUser(sessionUser);
      } catch (err) {
        console.error('Failed to restore auth session:', err);
      } finally {
        setLoading(false);
      }
    };

    initSession();

    // 2. Set up auth listener
    const unsubscribe = authService.onAuthStateChange((user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const signUp = async (email: string, password: string) => {
    setLoading(true);
    try {
      const { user, error } = await authService.signUp(email, password);
      if (error) throw error;
      setCurrentUser(user);
      return { success: true, error: null };
    } catch (err: any) {
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    setLoading(true);
    try {
      const { user, error } = await authService.signIn(email, password);
      if (error) throw error;
      setCurrentUser(user);
      return { success: true, error: null };
    } catch (err: any) {
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    setLoading(true);
    try {
      const { error } = await authService.signOut();
      if (error) throw error;
      setCurrentUser(null);
      return { success: true, error: null };
    } catch (err: any) {
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (email: string) => {
    try {
      const { message, error } = await authService.resetPassword(email);
      return { message, error };
    } catch (err: any) {
      return { message: null, error: err };
    }
  };

  const value: AuthContextType = {
    currentUser,
    loading,
    isDemo: isDemoMode,
    signUp,
    signIn,
    signOut,
    resetPassword
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
