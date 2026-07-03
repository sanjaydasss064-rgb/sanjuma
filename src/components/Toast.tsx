import React, { useEffect } from 'react';
import { CheckCircle, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';
import { ToastMessage } from '../types';

interface ToastProps {
  toasts: ToastMessage[];
  removeToast: (id: string) => void;
}

export const ToastContainer: React.FC<ToastProps> = ({ toasts, removeToast }) => {
  return (
    <div 
      className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-3 max-w-md w-full pointer-events-none"
      id="toast-notifications-container"
    >
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
      ))}
    </div>
  );
};

const ToastItem: React.FC<{ toast: ToastMessage; onClose: () => void }> = ({ toast, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000); // Auto-dismiss after 5s

    return () => clearTimeout(timer);
  }, [onClose]);

  const config = {
    success: {
      bg: 'bg-emerald-50 border-emerald-100',
      icon: <CheckCircle className="w-5 h-5 text-emerald-600" />,
      text: 'text-slate-800',
      title: 'text-emerald-800',
      heading: 'Success',
    },
    error: {
      bg: 'bg-rose-50 border-rose-100',
      icon: <AlertCircle className="w-5 h-5 text-rose-600" />,
      text: 'text-slate-800',
      title: 'text-rose-800',
      heading: 'Error',
    },
    warning: {
      bg: 'bg-amber-50 border-amber-100',
      icon: <AlertTriangle className="w-5 h-5 text-amber-600" />,
      text: 'text-slate-800',
      title: 'text-amber-800',
      heading: 'Warning',
    },
    info: {
      bg: 'bg-blue-50 border-blue-100',
      icon: <Info className="w-5 h-5 text-blue-600" />,
      text: 'text-slate-800',
      title: 'text-blue-800',
      heading: 'Information',
    },
  };

  const style = config[toast.type];

  return (
    <div 
      className={`pointer-events-auto flex gap-3 p-4 rounded-xl border shadow-lg ${style.bg} animate-slide-in relative overflow-hidden`}
      role="alert"
      id={`toast-${toast.id}`}
    >
      <div className="flex-shrink-0 mt-0.5">{style.icon}</div>
      <div className="flex-1 pr-6">
        <h4 className={`text-sm font-semibold ${style.title} font-sans`}>{style.heading}</h4>
        <p className={`mt-0.5 text-xs font-medium ${style.text} font-sans leading-relaxed`}>
          {toast.message}
        </p>
      </div>
      <button 
        type="button" 
        onClick={onClose}
        className="absolute top-3 right-3 text-slate-400 hover:text-slate-600 p-0.5 rounded-md hover:bg-slate-100/50 transition-colors"
        aria-label="Dismiss toast"
      >
        <X className="w-4 h-4" />
      </button>
      {/* Progress bar animation */}
      <div className="absolute bottom-0 left-0 h-1 bg-current opacity-25 w-full animate-progress" style={{ animationDuration: '5000s' }} />
    </div>
  );
};
