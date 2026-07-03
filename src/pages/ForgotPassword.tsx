import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Key, AlertCircle, ArrowLeft, Send, CheckCircle2 } from 'lucide-react';

interface ForgotPasswordProps {
  addToast: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

export const ForgotPassword: React.FC<ForgotPasswordProps> = ({ addToast }) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const { resetPassword } = useAuth();

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setSuccessMessage('');

    if (!email.trim()) {
      setFormError('Please enter your email address.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setIsLoading(true);
    const { message, error } = await resetPassword(email.trim());
    setIsLoading(false);

    if (error) {
      setFormError(error.message || 'Failed to send password recovery email. Please check your spelling.');
      addToast(error.message || 'Recovery email failed.', 'error');
    } else {
      setSuccessMessage(message || 'Password reset email sent! Please check your spam or inbox.');
      addToast('Password recovery email dispatched.', 'success');
      setEmail(''); // reset email input
    }
  };

  return (
    <div 
      className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans"
      id="forgot-password-page-container"
    >
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xl max-w-md w-full overflow-hidden">
        {/* Banner header */}
        <div className="bg-blue-600 p-8 text-white text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-36 h-36 bg-blue-500 rounded-full translate-x-12 -translate-y-12 opacity-30" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-700 rounded-full -translate-x-6 translate-y-6 opacity-30" />

          <div className="relative flex flex-col items-center gap-3">
            <div className="bg-white/15 p-2.5 rounded-2xl backdrop-blur-md">
              <Key className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight">Recover Password</h2>
              <p className="text-xs text-blue-100 font-medium mt-1">
                Enter your registered email to receive a secure recovery link
              </p>
            </div>
          </div>
        </div>

        {/* Content Panel */}
        <div className="p-8">
          {successMessage ? (
            <div className="text-center space-y-4 py-4 animate-scale-up">
              <div className="mx-auto w-12 h-12 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-2xl flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-slate-800">Check Your Inbox</h3>
                <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">
                  {successMessage}
                </p>
              </div>
              <div className="pt-4">
                <Link
                  to="/login"
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Return to Login</span>
                </Link>
              </div>
            </div>
          ) : (
            <>
              {formError && (
                <div className="bg-rose-50 border border-rose-100 rounded-xl p-4 mb-5 flex gap-2.5 items-start text-rose-800 animate-fade-in">
                  <AlertCircle className="w-4 h-4 mt-0.5 text-rose-600 flex-shrink-0" />
                  <p className="text-xs font-medium font-sans leading-relaxed">{formError}</p>
                </div>
              )}

              <form onSubmit={handleResetPassword} className="space-y-4" id="forgot-password-form">
                <div>
                  <label htmlFor="recovery-email" className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Your Registered Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                      type="email"
                      id="recovery-email"
                      placeholder="sanjay@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={isLoading}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 focus:border-blue-400 rounded-xl text-slate-800 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:bg-white transition-all font-sans"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-semibold shadow-xs shadow-blue-200 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-2 font-sans"
                  id="recovery-submit-btn"
                >
                  {isLoading ? (
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  <span>Request Recovery Link</span>
                </button>
              </form>

              {/* Back to Login */}
              <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                <Link
                  to="/login"
                  className="text-slate-500 hover:text-slate-800 text-xs font-bold hover:underline transition-all inline-flex items-center gap-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Return to Login screen</span>
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
