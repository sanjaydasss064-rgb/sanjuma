/**
 * Supabase Service with Local Storage Fail-Safe Fallback
 */
import { createClient } from '@supabase/supabase-js';
import { Submission, UserSession } from '../types';

// Read from import.meta.env
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Detect if Supabase is properly configured with real values
export const isDemoMode = 
  !supabaseUrl || 
  !supabaseAnonKey || 
  supabaseUrl.includes('your-supabase-project') || 
  supabaseAnonKey.includes('your-supabase-anon-key');

// Real Supabase client instance (if configured)
export const supabase = !isDemoMode 
  ? createClient(supabaseUrl, supabaseAnonKey) 
  : null;

// ==========================================
// DEMO MODE ENGINE (Local Storage Simulation)
// ==========================================

const getDemoUsers = () => {
  const users = localStorage.getItem('_demo_users');
  return users ? JSON.parse(users) : [];
};

const saveDemoUser = (user: any) => {
  const users = getDemoUsers();
  users.push(user);
  localStorage.setItem('_demo_users', JSON.stringify(users));
};

const getDemoSubmissions = (): Submission[] => {
  const data = localStorage.getItem('_demo_submissions');
  if (!data) {
    // Seed some initial demo data if empty
    const seed: Submission[] = [
      {
        id: '1',
        user_id: 'demo-user-123',
        full_name: 'John Doe',
        email: 'john.doe@example.com',
        mobile_number: '9876543210',
        department: 'Engineering',
        address: '123 Tech Lane, Silicon Valley',
        created_at: new Date(Date.now() - 3600000 * 24).toISOString(),
        updated_at: new Date(Date.now() - 3600000 * 24).toISOString(),
      },
      {
        id: '2',
        user_id: 'demo-user-123',
        full_name: 'Jane Smith',
        email: 'jane.smith@example.com',
        mobile_number: '9123456789',
        department: 'Human Resources',
        address: '456 HR Blvd, New York',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }
    ];
    localStorage.setItem('_demo_submissions', JSON.stringify(seed));
    return seed;
  }
  return JSON.parse(data);
};

const saveDemoSubmissions = (submissions: Submission[]) => {
  localStorage.setItem('_demo_submissions', JSON.stringify(submissions));
};

// ==========================================
// UNIFIED SERVICE LAYER (Auth & Database)
// ==========================================

export const authService = {
  async signUp(email: string, password: string): Promise<{ user: UserSession | null; error: Error | null }> {
    if (isDemoMode) {
      await new Promise((resolve) => setTimeout(resolve, 500)); // simulate latency
      const users = getDemoUsers();
      if (users.some((u: any) => u.email.toLowerCase() === email.toLowerCase())) {
        return { user: null, error: new Error('User already exists.') };
      }
      const newUser = { id: 'demo-' + Math.random().toString(36).substr(2, 9), email };
      saveDemoUser({ ...newUser, password });
      
      // Auto login after sign up
      localStorage.setItem('_demo_session', JSON.stringify(newUser));
      return { user: newUser, error: null };
    } else {
      const { data, error } = await supabase!.auth.signUp({ email, password });
      if (error) return { user: null, error };
      return { 
        user: data.user ? { id: data.user.id, email: data.user.email || '' } : null, 
        error: null 
      };
    }
  },

  async signIn(email: string, password: string): Promise<{ user: UserSession | null; error: Error | null }> {
    if (isDemoMode) {
      await new Promise((resolve) => setTimeout(resolve, 500));
      // For demo mode, default to a predefined user if no users are registered yet
      const users = getDemoUsers();
      let user = users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
      
      if (!user) {
        // Create an on-the-fly demo user for easy testing
        user = { id: 'demo-user-123', email, password };
        saveDemoUser(user);
      }
      
      if (user.password !== password) {
        return { user: null, error: new Error('Invalid email or password.') };
      }
      
      const sessionUser = { id: user.id, email: user.email };
      localStorage.setItem('_demo_session', JSON.stringify(sessionUser));
      return { user: sessionUser, error: null };
    } else {
      const { data, error } = await supabase!.auth.signInWithPassword({ email, password });
      if (error) return { user: null, error };
      return { 
        user: data.user ? { id: data.user.id, email: data.user.email || '' } : null, 
        error: null 
      };
    }
  },

  async signOut(): Promise<{ error: Error | null }> {
    if (isDemoMode) {
      localStorage.removeItem('_demo_session');
      return { error: null };
    } else {
      const { error } = await supabase!.auth.signOut();
      return { error };
    }
  },

  async resetPassword(email: string): Promise<{ message: string | null; error: Error | null }> {
    if (isDemoMode) {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return { 
        message: 'Password reset email sent (Simulated in Demo Mode). Please check your email.', 
        error: null 
      };
    } else {
      // In Supabase, resetPasswordForEmail returns empty data on success
      const { error } = await supabase!.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin + '/login',
      });
      if (error) return { message: null, error };
      return { message: 'Password reset link sent to your email.', error: null };
    }
  },

  async getSession(): Promise<UserSession | null> {
    if (isDemoMode) {
      const session = localStorage.getItem('_demo_session');
      return session ? JSON.parse(session) : null;
    } else {
      const { data } = await supabase!.auth.getSession();
      if (data.session?.user) {
        return {
          id: data.session.user.id,
          email: data.session.user.email || '',
        };
      }
      return null;
    }
  },

  // Note: Standard state change observer
  onAuthStateChange(callback: (user: UserSession | null) => void) {
    if (isDemoMode) {
      // Return unsubscription function
      const interval = setInterval(() => {
        const session = localStorage.getItem('_demo_session');
        const user = session ? JSON.parse(session) : null;
        callback(user);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      const { data: { subscription } } = supabase!.auth.onAuthStateChange((_event, session) => {
        if (session?.user) {
          callback({
            id: session.user.id,
            email: session.user.email || '',
          });
        } else {
          callback(null);
        }
      });
      return () => subscription.unsubscribe();
    }
  }
};

export const dbService = {
  async getSubmissions(userId: string): Promise<{ data: Submission[]; error: Error | null }> {
    if (isDemoMode) {
      await new Promise((resolve) => setTimeout(resolve, 400));
      const all = getDemoSubmissions();
      // Filter by user_id
      const filtered = all.filter(item => item.user_id === userId);
      return { data: filtered, error: null };
    } else {
      const { data, error } = await supabase!
        .from('submissions')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });
      return { data: data || [], error };
    }
  },

  async createSubmission(userId: string, submission: Omit<Submission, 'id' | 'user_id' | 'created_at' | 'updated_at'>): Promise<{ data: Submission | null; error: Error | null }> {
    if (isDemoMode) {
      await new Promise((resolve) => setTimeout(resolve, 400));
      const submissions = getDemoSubmissions();
      const newSubmission: Submission = {
        ...submission,
        id: Math.random().toString(36).substr(2, 9),
        user_id: userId,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      submissions.unshift(newSubmission); // add to front
      saveDemoSubmissions(submissions);
      return { data: newSubmission, error: null };
    } else {
      const { data, error } = await supabase!
        .from('submissions')
        .insert([{
          user_id: userId,
          full_name: submission.full_name,
          email: submission.email,
          mobile_number: submission.mobile_number,
          department: submission.department,
          address: submission.address
        }])
        .select()
        .single();
      return { data, error };
    }
  },

  async updateSubmission(userId: string, id: string, submission: Partial<Omit<Submission, 'id' | 'user_id'>>): Promise<{ data: Submission | null; error: Error | null }> {
    if (isDemoMode) {
      await new Promise((resolve) => setTimeout(resolve, 400));
      const submissions = getDemoSubmissions();
      const index = submissions.findIndex(item => item.id === id && item.user_id === userId);
      if (index === -1) {
        return { data: null, error: new Error('Record not found or access denied.') };
      }
      const updatedItem = {
        ...submissions[index],
        ...submission,
        updated_at: new Date().toISOString()
      };
      submissions[index] = updatedItem;
      saveDemoSubmissions(submissions);
      return { data: updatedItem, error: null };
    } else {
      const { data, error } = await supabase!
        .from('submissions')
        .update({
          full_name: submission.full_name,
          email: submission.email,
          mobile_number: submission.mobile_number,
          department: submission.department,
          address: submission.address,
          updated_at: new Date().toISOString()
        })
        .eq('id', id)
        .eq('user_id', userId)
        .select()
        .single();
      return { data, error };
    }
  },

  async deleteSubmission(userId: string, id: string): Promise<{ success: boolean; error: Error | null }> {
    if (isDemoMode) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      const submissions = getDemoSubmissions();
      const filtered = submissions.filter(item => !(item.id === id && item.user_id === userId));
      if (submissions.length === filtered.length) {
        return { success: false, error: new Error('Record not found or access denied.') };
      }
      saveDemoSubmissions(filtered);
      return { success: true, error: null };
    } else {
      const { error } = await supabase!
        .from('submissions')
        .delete()
        .eq('id', id)
        .eq('user_id', userId);
      return { success: !error, error };
    }
  }
};
