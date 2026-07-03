import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { dbService } from '../services/supabase';
import { Submission } from '../types';
import { Navbar } from '../components/Navbar';
import { Sidebar } from '../components/Sidebar';
import { FormComponent } from '../components/FormComponent';
import { TableComponent } from '../components/TableComponent';
import { ConfirmationModal } from '../components/ConfirmationModal';
import { 
  Users, 
  Building, 
  Layers, 
  Calendar, 
  FileSpreadsheet, 
  LayoutDashboard, 
  Clock 
} from 'lucide-react';

interface DashboardProps {
  addToast: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ addToast }) => {
  const { currentUser } = useAuth();

  // Navigation / Tabs state
  const [activeTab, setActiveTab] = useState<'form' | 'records'>('form');

  // Database states
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [isFetching, setIsFetching] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Edit/Delete target states
  const [editItem, setEditItem] = useState<Submission | null>(null);
  const [deleteItemId, setDeleteItemId] = useState<string | null>(null);

  // Load submissions
  const loadSubmissions = async () => {
    if (!currentUser) return;
    setIsFetching(true);
    try {
      const { data, error } = await dbService.getSubmissions(currentUser.id);
      if (error) throw error;
      setSubmissions(data);
    } catch (err: any) {
      addToast(err?.message || 'Failed to fetch your saved submissions.', 'error');
    } finally {
      setIsFetching(false);
    }
  };

  useEffect(() => {
    loadSubmissions();
  }, [currentUser]);

  // Form Submit Handler (Works for both Create and Update)
  const handleFormSubmit = async (formData: Omit<Submission, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => {
    if (!currentUser) return;
    setIsSaving(true);

    try {
      if (editItem) {
        // UPDATE record
        const { data, error } = await dbService.updateSubmission(currentUser.id, editItem.id, formData);
        if (error) throw error;

        // Update local state
        setSubmissions(prev => prev.map(item => item.id === editItem.id ? { ...item, ...formData } : item));
        addToast('Information record updated successfully.', 'success');
        setEditItem(null);
        setActiveTab('records'); // switch back to table view
      } else {
        // CREATE record
        const { data, error } = await dbService.createSubmission(currentUser.id, formData);
        if (error) throw error;

        if (data) {
          setSubmissions(prev => [data, ...prev]);
        } else {
          // Fallback if select single was empty
          loadSubmissions();
        }
        addToast('Information record submitted successfully.', 'success');
        setActiveTab('records'); // auto toggle to table to view result!
      }
    } catch (err: any) {
      addToast(err?.message || 'Failed to process request.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  // Click edit button in table
  const handleEditInitiate = (item: Submission) => {
    setEditItem(item);
    setActiveTab('form'); // Switch tab to show Form pre-filled
    addToast('Ready to edit. Modify the fields below.', 'info');
  };

  // Cancel editing
  const handleEditCancel = () => {
    setEditItem(null);
    setActiveTab('records');
  };

  // Click delete button in table
  const handleDeleteInitiate = (id: string) => {
    setDeleteItemId(id);
  };

  // Confirm delete modal action
  const handleDeleteConfirm = async () => {
    if (!currentUser || !deleteItemId) return;
    setIsFetching(true);

    try {
      const { success, error } = await dbService.deleteSubmission(currentUser.id, deleteItemId);
      if (error) throw error;

      if (success) {
        setSubmissions(prev => prev.filter(item => item.id !== deleteItemId));
        addToast('Information record permanently deleted.', 'success');
      }
    } catch (err: any) {
      addToast(err?.message || 'Deletion failed.', 'error');
    } finally {
      setDeleteItemId(null);
      setIsFetching(false);
    }
  };

  // Calculate Dashboard Metrics
  const metrics = React.useMemo(() => {
    const total = submissions.length;
    
    // Count unique departments
    const deptsSet = new Set(submissions.map(item => item.department));
    const uniqueDeptsCount = deptsSet.size;

    // Get latest submission date
    let lastUpdated = 'N/A';
    if (total > 0) {
      const dates = submissions
        .map(item => item.updated_at ? new Date(item.updated_at).getTime() : 0)
        .filter(t => t > 0);
      if (dates.length > 0) {
        const maxTime = Math.max(...dates);
        lastUpdated = new Date(maxTime).toLocaleDateString(undefined, {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        });
      }
    }

    return { total, uniqueDeptsCount, lastUpdated };
  }, [submissions]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans" id="dashboard-layout">
      {/* Navbar header */}
      <Navbar />

      {/* Main Container */}
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Sidebar Navigation */}
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Dynamic Content Workspace */}
        <main className="flex-1 p-6 md:p-8 space-y-6 max-w-7xl mx-auto w-full">
          {/* Welcome Banner */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xs">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <LayoutDashboard className="w-5 h-5 text-blue-600" />
                <h1 className="text-xl font-bold text-slate-800 tracking-tight">
                  Welcome to InfoVault
                </h1>
              </div>
              <p className="text-xs text-slate-500 leading-normal max-w-xl">
                Securely record, manage, search, and analyze your team’s departments and contact rosters. Built with modern React and persistent Supabase storage.
              </p>
            </div>
            <div className="flex items-center gap-1.5 bg-blue-50 border border-blue-100 text-blue-800 px-3 py-1.5 rounded-xl text-xs font-semibold font-mono">
              <Calendar className="w-3.5 h-3.5" />
              <span>Session: Live Workspace</span>
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {/* Stat 1 */}
            <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-2xs flex items-center gap-4">
              <div className="bg-blue-50 border border-blue-100 p-3 rounded-xl text-blue-600">
                <FileSpreadsheet className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-sans">
                  Total Submissions
                </span>
                <span className="text-2xl font-bold text-slate-800 tracking-tight mt-0.5 block font-sans leading-none">
                  {metrics.total}
                </span>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-2xs flex items-center gap-4">
              <div className="bg-indigo-50 border border-indigo-100 p-3 rounded-xl text-indigo-600">
                <Building className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-sans">
                  Active Departments
                </span>
                <span className="text-2xl font-bold text-slate-800 tracking-tight mt-0.5 block font-sans leading-none">
                  {metrics.uniqueDeptsCount}
                </span>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-2xs flex items-center gap-4">
              <div className="bg-amber-50 border border-amber-100 p-3 rounded-xl text-amber-600">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-sans">
                  Last Activity
                </span>
                <span className="text-xs font-bold text-slate-700 tracking-tight mt-1.5 block font-sans truncate max-w-[180px]">
                  {metrics.lastUpdated}
                </span>
              </div>
            </div>
          </div>

          {/* Main Active Panel View */}
          <div className="relative" id="active-panel-view">
            {activeTab === 'form' ? (
              <FormComponent
                initialData={editItem}
                onSubmit={handleFormSubmit}
                isLoading={isSaving}
                onCancel={editItem ? handleEditCancel : undefined}
              />
            ) : (
              <TableComponent
                submissions={submissions}
                isLoading={isFetching}
                onEdit={handleEditInitiate}
                onDelete={handleDeleteInitiate}
              />
            )}
          </div>
        </main>
      </div>

      {/* Confirmation Modal */}
      <ConfirmationModal
        isOpen={deleteItemId !== null}
        title="Delete Record"
        message="Are you sure you want to permanently delete this user submission? This action cannot be undone."
        confirmLabel="Delete Permanently"
        cancelLabel="Keep Record"
        isDanger={true}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteItemId(null)}
      />
    </div>
  );
};
