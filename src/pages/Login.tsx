import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, LogIn, AlertCircle, Eye, EyeOff, Database, ArrowRight } from 'lucide-react';

interface LoginProps {
  addToast: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

export const Login: React.FC<LoginProps> = ({ addToast }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState('');

  const { signIn, isDemo } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!email.trim() || !password.trim()) {
      setFormError('Please enter both email and password.');
      return;
    }

    setIsLoading(true);
    const { success, error } = await signIn(email.trim(), password);
    setIsLoading(false);

    if (success) {
      addToast('Welcome back! Login successful.', 'success');
      navigate('/', { replace: true });
    } else {
      setFormError(error?.message || 'Login failed. Please check your credentials.');
      addToast(error?.message || 'Login failed.', 'error');
    }
  };

  return (
    <div 
      className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans"
      id="login-page-container"
    >
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xl max-w-md w-full overflow-hidden">
        {/* Banner header */}
        <div className="bg-blue-600 p-8 text-white text-center relative overflow-hidden">
          {/* Subtle decorative circles */}
          <div className="absolute top-0 right-0 w-36 h-36 bg-blue-500 rounded-full translate-x-12 -translate-y-12 opacity-30" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-700 rounded-full -translate-x-6 translate-y-6 opacity-30" />

          <div className="relative flex flex-col items-center gap-3">
            <div className="bg-white/15 p-2.5 rounded-2xl backdrop-blur-md">
              <Database className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight">InfoVault Login</h2>
              <p className="text-xs text-blue-100 font-medium mt-1">
                Access your secure personal information dashboard
              </p>
            </div>
          </div>
        </div>

        {/* Content Form */}
        <div className="p-8">
          {isDemo && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4.5 mb-6">
              <h4 className="text-xs font-bold text-amber-800 flex items-center gap-1.5 uppercase tracking-wide">
                <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <span>Running in Sandbox Mode</span>
              </h4>
              <p className="mt-1 text-xs text-amber-700 leading-normal">
                Supabase keys are not configured. You can login with <b>any email and password</b> to test the fully functional offline app.
              </p>
            </div>
          )}

          {formError && (
            <div className="bg-rose-50 border border-rose-100 rounded-xl p-4 mb-5 flex gap-2.5 items-start text-rose-800 animate-fade-in">
              <AlertCircle className="w-4 h-4 mt-0.5 text-rose-600 flex-shrink-0" />
              <p className="text-xs font-medium font-sans leading-relaxed">{formError}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4" id="login-form">
            {/* Email Field */}
            <div>
              <label htmlFor="login-email" className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="email"
                  id="login-email"
                  placeholder="sanjay@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 focus:border-blue-400 rounded-xl text-slate-800 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:bg-white transition-all font-sans"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="login-password" className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs font-semibold text-blue-600 hover:text-blue-500 hover:underline transition-colors"
                >
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="login-password"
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

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-semibold shadow-xs shadow-blue-200 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-2"
              id="login-submit-btn"
            >
              {isLoading ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <LogIn className="w-4 h-4" />
              )}
              <span>Access Account</span>
            </button>
          </form>

          {/* Footer Navigation */}
          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <p className="text-xs font-medium text-slate-500">
              Don't have an account yet?{' '}
              <Link
                to="/signup"
                className="text-blue-600 hover:text-blue-500 font-bold hover:underline transition-all inline-flex items-center gap-0.5 group"
              >
                <span>Register here</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
