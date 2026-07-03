import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Database, LogOut, User, Server, Wifi, AlertTriangle } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { currentUser, signOut, isDemo } = useAuth();

  return (
    <nav 
      className="bg-white border-b border-slate-100 h-16 sticky top-0 z-40 px-6 flex items-center justify-between"
      id="dashboard-navbar"
    >
      {/* Brand Logo & Name */}
      <div className="flex items-center gap-3">
        <div className="bg-blue-600 p-2 rounded-xl text-white flex items-center justify-center shadow-xs">
          <Database className="w-5 h-5" />
        </div>
        <div>
          <span className="font-bold text-slate-800 tracking-tight font-sans text-base block leading-none sm:text-lg">
            InfoVault
          </span>
          <span className="text-[10px] text-slate-400 font-medium font-sans mt-0.5 block leading-none">
            User Management System
          </span>
        </div>
      </div>

      {/* Center status badges */}
      <div className="hidden md:flex items-center gap-2">
        {isDemo ? (
          <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 text-amber-800 px-3 py-1 rounded-full text-xs font-semibold">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Local Sandbox (Demo Mode)</span>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-800 px-3 py-1 rounded-full text-xs font-semibold">
            <Wifi className="w-3.5 h-3.5" />
            <span>Supabase Cloud Connected</span>
          </div>
        )}
      </div>

      {/* User Controls */}
      <div className="flex items-center gap-4">
        {/* Connection status for mobile */}
        <div className="md:hidden flex items-center justify-center">
          {isDemo ? (
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" title="Demo Sandbox" />
          ) : (
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" title="Connected to Supabase" />
          )}
        </div>

        {currentUser && (
          <div className="flex items-center gap-3">
            {/* User Details Pill */}
            <div className="hidden sm:flex flex-col text-right">
              <span className="text-xs font-semibold text-slate-700 font-sans truncate max-w-[150px]">
                {currentUser.email}
              </span>
              <span className="text-[10px] text-slate-400 font-mono">
                ID: {currentUser.id.substring(0, 8)}...
              </span>
            </div>
            
            <div className="w-9 h-9 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600 border border-slate-200">
              <User className="w-4 h-4" />
            </div>

            {/* Logout Button */}
            <button
              onClick={() => signOut()}
              className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all border border-transparent hover:border-rose-100 cursor-pointer"
              title="Logout"
              id="logout-navbar-btn"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};
