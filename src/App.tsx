/**
 * Main App Entry Coordinator
 * Sets up routing, authentication context, and toast notifications.
 */
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Login } from './pages/Login';
import { SignUp } from './pages/SignUp';
import { ForgotPassword } from './pages/ForgotPassword';
import { Dashboard } from './pages/Dashboard';
import { ToastContainer } from './components/Toast';
import { ToastMessage, AlertType } from './types';

export default function App() {
  // Global Toast State
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (message: string, type: AlertType = 'info') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-slate-50 antialiased" id="app-root-container">
          {/* Main Routing Maps */}
          <Routes>
            {/* Protected Core Dashboard Route */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Dashboard addToast={addToast} />
                </ProtectedRoute>
              }
            />

            {/* Public Authentication Pages */}
            <Route path="/login" element={<Login addToast={addToast} />} />
            <Route path="/signup" element={<SignUp addToast={addToast} />} />
            <Route path="/forgot-password" element={<ForgotPassword addToast={addToast} />} />

            {/* Fallback Catch-All Redirect */}
            <Route path="*" element={<Navigate to="/" replace={true} />} />
          </Routes>

          {/* Persistent Floating Toast Overlay */}
          <ToastContainer toasts={toasts} removeToast={removeToast} />
        </div>
      </AuthProvider>
    </Router>
  );
}
