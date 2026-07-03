import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface ConfirmationModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  isDanger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  isDanger = true,
  onConfirm,
  onCancel,
}) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      id="confirmation-modal-backdrop"
    >
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity" 
        onClick={onCancel}
      />

      {/* Modal Container */}
      <div 
        className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-100 overflow-hidden relative z-10 animate-scale-up"
        id="confirmation-modal-container"
      >
        {/* Header */}
        <div className="p-6 pb-4 flex items-start gap-4">
          <div className={`p-3 rounded-xl flex-shrink-0 ${isDanger ? 'bg-rose-50 text-rose-600' : 'bg-blue-50 text-blue-600'}`}>
            {isDanger ? <AlertTriangle className="w-6 h-6" /> : <AlertTriangle className="w-6 h-6 rotate-180" />}
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-slate-900 font-sans tracking-tight" id="modal-title">
              {title}
            </h3>
            <p className="mt-2 text-sm text-slate-500 font-sans leading-relaxed" id="modal-message">
              {message}
            </p>
          </div>
          <button 
            type="button" 
            onClick={onCancel}
            className="p-1 rounded-lg text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex gap-3 justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 transition-colors cursor-pointer"
            id="modal-cancel-btn"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`px-4 py-2 text-sm font-medium text-white rounded-xl shadow-xs transition-all cursor-pointer ${
              isDanger 
                ? 'bg-rose-600 hover:bg-rose-500 shadow-rose-200' 
                : 'bg-blue-600 hover:bg-blue-500 shadow-blue-200'
            }`}
            id="modal-confirm-btn"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
