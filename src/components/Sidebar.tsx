import React from 'react';
import { FormInput, Table, PlusCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface SidebarProps {
  activeTab: 'form' | 'records';
  setActiveTab: (tab: 'form' | 'records') => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { isDemo } = useAuth();

  return (
    <aside 
      className="bg-white border-r border-slate-100 w-full md:w-64 md:min-h-[calc(100vh-4rem)] p-4 flex flex-col justify-between flex-shrink-0"
      id="dashboard-sidebar"
    >
      <div className="flex flex-col gap-6">
        {/* Navigation Section */}
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-sans px-3">
            Menu Navigation
          </span>
          <div className="mt-3 flex flex-row md:flex-col gap-1 overflow-x-auto md:overflow-x-visible pb-2 md:pb-0">
            {/* Form Button */}
            <button
              onClick={() => setActiveTab('form')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap w-full text-left ${
                activeTab === 'form'
                  ? 'bg-blue-50 text-blue-700 font-semibold shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
              id="sidebar-form-tab"
            >
              <FormInput className={`w-4 h-4 ${activeTab === 'form' ? 'text-blue-600' : 'text-slate-400'}`} />
              <span>User Entry Form</span>
            </button>

            {/* Records Table Button */}
            <button
              onClick={() => setActiveTab('records')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap w-full text-left ${
                activeTab === 'records'
                  ? 'bg-blue-50 text-blue-700 font-semibold shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
              id="sidebar-records-tab"
            >
              <Table className={`w-4 h-4 ${activeTab === 'records' ? 'text-blue-600' : 'text-slate-400'}`} />
              <span>View Submissions</span>
            </button>
          </div>
        </div>
      </div>

      {/* Demo notice for sidebar footer */}
      {isDemo && (
        <div className="hidden md:block bg-amber-50/50 border border-amber-100 rounded-xl p-3.5 mt-auto">
          <div className="flex gap-2 items-start text-amber-800">
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <div className="text-[11px] leading-normal font-medium font-sans">
              <span className="font-bold">Sandbox Mode:</span> Data is stored in your browser's local storage. Configure environment variables to use real Supabase.
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};
