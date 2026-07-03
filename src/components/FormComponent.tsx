import React, { useState, useEffect } from 'react';
import { Submission } from '../types';
import { Check, X, RotateCcw, Send, AlertCircle } from 'lucide-react';

interface FormComponentProps {
  initialData: Submission | null;
  onSubmit: (data: Omit<Submission, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => Promise<void>;
  isLoading: boolean;
  onCancel?: () => void;
}

export const FormComponent: React.FC<FormComponentProps> = ({
  initialData,
  onSubmit,
  isLoading,
  onCancel,
}) => {
  // Fields state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [department, setDepartment] = useState('');
  const [address, setAddress] = useState('');

  // Validation & error states
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Reset or load initialData
  useEffect(() => {
    if (initialData) {
      setFullName(initialData.full_name || '');
      setEmail(initialData.email || '');
      setMobileNumber(initialData.mobile_number || '');
      setDepartment(initialData.department || '');
      setAddress(initialData.address || '');
    } else {
      handleReset();
    }
    setErrors({});
  }, [initialData]);

  const handleReset = () => {
    setFullName('');
    setEmail('');
    setMobileNumber('');
    setDepartment('');
    setAddress('');
    setErrors({});
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    // Full name validation
    if (!fullName.trim()) {
      newErrors.fullName = 'Full Name is required';
    } else if (fullName.trim().length < 2) {
      newErrors.fullName = 'Full Name must be at least 2 characters';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Mobile validation: exactly 10-digit check
    const mobileClean = mobileNumber.replace(/\D/g, ''); // strip formatting
    if (!mobileNumber.trim()) {
      newErrors.mobileNumber = 'Mobile number is required';
    } else if (mobileClean.length !== 10) {
      newErrors.mobileNumber = 'Mobile number must be exactly 10 digits';
    }

    // Department validation
    if (!department) {
      newErrors.department = 'Department selection is required';
    }

    // Address validation
    if (!address.trim()) {
      newErrors.address = 'Physical Address is required';
    } else if (address.trim().length < 5) {
      newErrors.address = 'Please provide a more detailed address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Extract exactly 10-digit mobile number for DB storage consistency
    const cleanMobile = mobileNumber.replace(/\D/g, '');

    await onSubmit({
      full_name: fullName.trim(),
      email: email.trim(),
      mobile_number: cleanMobile,
      department,
      address: address.trim(),
    });

    if (!initialData) {
      handleReset(); // reset fields if they successfully created a record
    }
  };

  const departmentsList = [
    'Engineering',
    'Human Resources',
    'Marketing',
    'Sales',
    'Finance',
    'Operations',
    'Product Management',
    'Customer Support',
  ];

  return (
    <div 
      className="bg-white rounded-2xl border border-slate-100 shadow-xs p-6 sm:p-8"
      id="form-card-container"
    >
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800 tracking-tight font-sans">
          {initialData ? 'Edit Information Record' : 'Create New Record'}
        </h2>
        <p className="text-xs text-slate-500 font-sans mt-1">
          {initialData 
            ? 'Modify existing fields below and save your changes to the secure server.' 
            : 'Fill in the information below to add a secure record to your workspace.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5" id="user-info-form">
        {/* Full Name */}
        <div>
          <label htmlFor="fullName" className="block text-xs font-semibold text-slate-700 font-sans uppercase tracking-wider mb-2">
            Full Name <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            id="fullName"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            disabled={isLoading}
            placeholder="e.g. Sanjay Dass"
            className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-slate-800 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:bg-white transition-all ${
              errors.fullName ? 'border-rose-300 focus:ring-rose-100' : 'border-slate-200 focus:border-blue-400'
            }`}
          />
          {errors.fullName && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600 font-medium">
              <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        {/* Grid: Email & Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-xs font-semibold text-slate-700 font-sans uppercase tracking-wider mb-2">
              Email Address <span className="text-rose-500">*</span>
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
              placeholder="sanjay@example.com"
              className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-slate-800 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:bg-white transition-all ${
                errors.email ? 'border-rose-300 focus:ring-rose-100' : 'border-slate-200 focus:border-blue-400'
              }`}
            />
            {errors.email && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600 font-medium">
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          {/* Mobile Number */}
          <div>
            <label htmlFor="mobileNumber" className="block text-xs font-semibold text-slate-700 font-sans uppercase tracking-wider mb-2">
              Mobile Number (10 Digits) <span className="text-rose-500">*</span>
            </label>
            <input
              type="tel"
              id="mobileNumber"
              value={mobileNumber}
              onChange={(e) => {
                // simple digits format helper
                const val = e.target.value.replace(/\D/g, '').substring(0, 10);
                setMobileNumber(val);
              }}
              disabled={isLoading}
              placeholder="e.g. 9876543210"
              className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-slate-800 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:bg-white transition-all ${
                errors.mobileNumber ? 'border-rose-300 focus:ring-rose-100' : 'border-slate-200 focus:border-blue-400'
              }`}
            />
            {errors.mobileNumber && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600 font-medium">
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{errors.mobileNumber}</span>
              </p>
            )}
          </div>
        </div>

        {/* Department Select */}
        <div>
          <label htmlFor="department" className="block text-xs font-semibold text-slate-700 font-sans uppercase tracking-wider mb-2">
            Department / Division <span className="text-rose-500">*</span>
          </label>
          <select
            id="department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            disabled={isLoading}
            className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-slate-800 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:bg-white transition-all ${
              errors.department ? 'border-rose-300 focus:ring-rose-100' : 'border-slate-200 focus:border-blue-400'
            }`}
          >
            <option value="">-- Choose a Department --</option>
            {departmentsList.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
          {errors.department && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600 font-medium">
              <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
              <span>{errors.department}</span>
            </p>
          )}
        </div>

        {/* Physical Address */}
        <div>
          <label htmlFor="address" className="block text-xs font-semibold text-slate-700 font-sans uppercase tracking-wider mb-2">
            Physical Address <span className="text-rose-500">*</span>
          </label>
          <textarea
            id="address"
            rows={3}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            disabled={isLoading}
            placeholder="Street address, City, State, ZIP code"
            className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-slate-800 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:bg-white transition-all resize-none ${
              errors.address ? 'border-rose-300 focus:ring-rose-100' : 'border-slate-200 focus:border-blue-400'
            }`}
          />
          {errors.address && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600 font-medium">
              <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
              <span>{errors.address}</span>
            </p>
          )}
        </div>

        {/* Buttons / Actions */}
        <div className="flex flex-col sm:flex-row gap-3 pt-3 border-t border-slate-100 justify-end">
          {initialData ? (
            <>
              <button
                type="button"
                onClick={onCancel}
                disabled={isLoading}
                className="px-5 py-3 border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 active:bg-slate-100 transition-colors cursor-pointer flex items-center justify-center gap-2"
                id="form-edit-cancel-btn"
              >
                <X className="w-4 h-4" />
                <span>Cancel Edit</span>
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="px-6 py-3 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-500 shadow-xs shadow-blue-200 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                id="form-edit-save-btn"
              >
                {isLoading ? (
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <Check className="w-4 h-4" />
                )}
                <span>Update Record</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={handleReset}
                disabled={isLoading}
                className="px-5 py-3 border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 active:bg-slate-100 transition-colors cursor-pointer flex items-center justify-center gap-2"
                id="form-reset-btn"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset Fields</span>
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="px-6 py-3 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-500 shadow-xs shadow-blue-200 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                id="form-submit-btn"
              >
                {isLoading ? (
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                <span>Submit Information</span>
              </button>
            </>
          )}
        </div>
      </form>
    </div>
  );
};
