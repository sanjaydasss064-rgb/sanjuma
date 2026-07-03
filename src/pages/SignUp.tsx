import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, UserPlus, AlertCircle, Eye, EyeOff, Database, ArrowLeft } from 'lucide-react';

interface SignUpProps {
  addToast: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

export const SignUp: React.FC<SignUpProps> = ({ addToast }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState('');

  const { signUp, isDemo } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    // Client-side validations
    if (!email.trim() || !password.trim() || !confirmPassword.trim()) {
      setFormError('Please fill out all required fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setFormError('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setFormError('Passwords do not match.');
      return;
    }

    setIsLoading(true);
    const { success, error } = await signUp(email.trim(), password);
    setIsLoading(false);

    if (success) {
      if (isDemo) {
        addToast('Registration successful! Session started.', 'success');
        navigate('/', { replace: true });
      } else {
        // Supabase standard behavior sends a verification email by default, but it also logs them in if auto-confirm is enabled.
        addToast('Registration successful! Please check your email inbox to verify your account.', 'success');
        navigate('/login', { replace: true });
      }
    } else {
      setFormError(error?.message || 'Registration failed. Please try again.');
      addToast(error?.message || 'Registration failed.', 'error');
    }
  };

  return (
    <div 
      className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans"
      id="signup-page-container"
    >
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xl max-w-md w-full overflow-hidden">
        {/* Header decoration banner */}
        <div className="bg-blue-600 p-8 text-white text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-36 h-36 bg-blue-500 rounded-full translate-x-12 -translate-y-12 opacity-30" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-700 rounded-full -translate-x-6 translate-y-6 opacity-30" />

          <div className="relative flex flex-col items-center gap-3">
            <div className="bg-white/15 p-2.5 rounded-2xl backdrop-blur-md">
              <UserPlus className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight">Create Account</h2>
              <p className="text-xs text-blue-100 font-medium mt-1">
                Register to store and manage personal records securely
              </p>
            </div>
          </div>
        </div>

        {/* Form Container */}
        <div className="p-8">
          {formError && (
            <div className="bg-rose-50 border border-rose-100 rounded-xl p-4 mb-5 flex gap-2.5 items-start text-rose-800 animate-fade-in">
              <AlertCircle className="w-4 h-4 mt-0.5 text-rose-600 flex-shrink-0" />
              <p className="text-xs font-medium font-sans leading-relaxed">{formError}</p>
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-4" id="signup-form">
            {/* Email Input */}
            <div>
              <label htmlFor="signup-email" className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                Email Address <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="email"
                  id="signup-email"
                  placeholder="sanjay@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 focus:border-blue-400 rounded-xl text-slate-800 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:bg-white transition-all font-sans"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="signup-password" className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                Choose Password (Min. 6 chars) <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="signup-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  className="w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-200 focus:border-blue-400 rounded-xl text-slate-800 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:bg-white transition-all font-sans"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 rounded-md"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Confirm Password Input */}
            <div>
              <label htmlFor="signup-confirm-password" className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                Confirm Password <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="signup-confirm-password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  disabled={isLoading}
                  className="w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-200 focus:border-blue-400 rounded-xl text-slate-800 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:bg-white transition-all font-sans"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-semibold shadow-xs shadow-blue-200 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-2 font-sans"
              id="signup-submit-btn"
            >
              {isLoading ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <UserPlus className="w-4 h-4" />
              )}
              <span>Create Account</span>
            </button>
          </form>

          {/* Footer Nav */}
          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <p className="text-xs font-medium text-slate-500">
              Already have an account?{' '}
              <Link
                to="/login"
                className="text-blue-600 hover:text-blue-500 font-bold hover:underline transition-all inline-flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Login</span>
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
