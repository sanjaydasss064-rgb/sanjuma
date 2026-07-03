/**
 * TypeScript types for User Information Management System
 */

export interface Submission {
  id: string;
  user_id: string;
  full_name: string;
  email: string;
  mobile_number: string;
  department: string;
  address: string;
  created_at?: string;
  updated_at?: string;
}

export interface UserSession {
  id: string;
  email: string;
  created_at?: string;
}

export type AlertType = 'success' | 'error' | 'warning' | 'info';

export interface ToastMessage {
  id: string;
  message: string;
  type: AlertType;
}
