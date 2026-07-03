import React, { useState, useMemo } from 'react';
import { Submission } from '../types';
import { Search, Edit2, Trash2, SlidersHorizontal, MapPin, Building, Phone, Mail, AlertCircle, FileText } from 'lucide-react';

interface TableComponentProps {
  submissions: Submission[];
  isLoading: boolean;
  onEdit: (submission: Submission) => void;
  onDelete: (id: string) => void;
}

export const TableComponent: React.FC<TableComponentProps> = ({
  submissions,
  isLoading,
  onEdit,
  onDelete,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('');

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

  // Search & Filter Memo
  const filteredSubmissions = useMemo(() => {
    return submissions.filter((item) => {
      const matchSearch = 
        item.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.mobile_number.includes(searchTerm) ||
        item.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.address.toLowerCase().includes(searchTerm.toLowerCase());

      const matchDept = selectedDept === '' || item.department === selectedDept;

      return matchSearch && matchDept;
    });
  }, [submissions, searchTerm, selectedDept]);

  // Format phone number e.g. (123) 456-7890
  const formatPhone = (phone: string) => {
    const clean = phone.replace(/\D/g, '');
    if (clean.length === 10) {
      return `(${clean.substring(0, 3)}) ${clean.substring(3, 6)}-${clean.substring(6)}`;
    }
    return phone;
  };

  return (
    <div className="space-y-4" id="table-view-section">
      {/* Search and Filters bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Search input */}
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search by name, email, department, address..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-blue-400 rounded-xl text-slate-800 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:bg-white transition-all font-sans"
            id="submissions-search-input"
          />
        </div>

        {/* Filter dropdown */}
        <div className="flex gap-2 items-center w-full md:w-auto">
          <SlidersHorizontal className="text-slate-400 w-4 h-4 flex-shrink-0" />
          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="w-full md:w-56 px-3 py-2.5 bg-slate-50 border border-slate-200 focus:border-blue-400 rounded-xl text-slate-700 text-xs font-semibold focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:bg-white transition-all font-sans"
            id="submissions-dept-filter"
          >
            <option value="">All Departments</option>
            {departmentsList.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Table Container */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden" id="table-display-card">
        {isLoading ? (
          <div className="py-20 flex flex-col items-center justify-center gap-3">
            <span className="w-8 h-8 border-3 border-blue-100 border-t-blue-600 rounded-full animate-spin" />
            <p className="text-xs font-medium text-slate-400 font-sans">Retrieving submissions...</p>
          </div>
        ) : filteredSubmissions.length === 0 ? (
          <div className="py-16 px-6 flex flex-col items-center justify-center text-center max-w-sm mx-auto">
            <div className="w-12 h-12 bg-slate-50 border border-slate-100 text-slate-400 rounded-2xl flex items-center justify-center mb-4 shadow-2xs">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-sm font-semibold text-slate-800 font-sans">No Submissions Found</h3>
            <p className="mt-1 text-xs text-slate-400 font-sans leading-relaxed">
              {submissions.length === 0 
                ? "You haven't submitted any records yet. Click 'User Entry Form' to create your first record!"
                : "No submissions match your current search queries or department filter."}
            </p>
          </div>
        ) : (
          <>
            {/* Desktop Table View */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full text-left border-collapse" id="submissions-desktop-table">
                <thead>
                  <tr className="bg-slate-50/75 border-b border-slate-100">
                    <th className="py-4 px-6 text-[10px] font-bold text-slate-400 uppercase tracking-wider font-sans">Full Name</th>
                    <th className="py-4 px-6 text-[10px] font-bold text-slate-400 uppercase tracking-wider font-sans">Department</th>
                    <th className="py-4 px-6 text-[10px] font-bold text-slate-400 uppercase tracking-wider font-sans">Contact Details</th>
                    <th className="py-4 px-6 text-[10px] font-bold text-slate-400 uppercase tracking-wider font-sans">Physical Address</th>
                    <th className="py-4 px-6 text-right text-[10px] font-bold text-slate-400 uppercase tracking-wider font-sans">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredSubmissions.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/50 transition-colors">
                      {/* Name Column */}
                      <td className="py-4.5 px-6">
                        <div className="font-semibold text-slate-800 text-sm font-sans">{row.full_name}</div>
                        <div className="text-[10px] text-slate-400 font-mono mt-0.5">ID: {row.id.substring(0, 8)}</div>
                      </td>
                      
                      {/* Department */}
                      <td className="py-4.5 px-6">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-blue-50/70 border border-blue-100 text-blue-700 text-xs font-semibold rounded-lg font-sans">
                          <Building className="w-3 h-3" />
                          {row.department}
                        </span>
                      </td>

                      {/* Contact Details */}
                      <td className="py-4.5 px-6 space-y-1">
                        <div className="flex items-center gap-2 text-xs text-slate-600 font-sans">
                          <Mail className="w-3.5 h-3.5 text-slate-400" />
                          <a href={`mailto:${row.email}`} className="hover:underline">{row.email}</a>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-600 font-sans">
                          <Phone className="w-3.5 h-3.5 text-slate-400" />
                          <span>{formatPhone(row.mobile_number)}</span>
                        </div>
                      </td>

                      {/* Address */}
                      <td className="py-4.5 px-6 max-w-xs">
                        <div className="flex items-start gap-2 text-xs text-slate-500 font-sans leading-relaxed">
                          <MapPin className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                          <span className="line-clamp-2">{row.address}</span>
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="py-4.5 px-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => onEdit(row)}
                            className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all cursor-pointer"
                            title="Edit Record"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => onDelete(row.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all cursor-pointer"
                            title="Delete Record"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked Cards View */}
            <div className="lg:hidden divide-y divide-slate-100" id="submissions-mobile-cards">
              {filteredSubmissions.map((row) => (
                <div key={row.id} className="p-5 space-y-4 hover:bg-slate-50/25 transition-colors">
                  {/* Header */}
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm font-sans">{row.full_name}</h4>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">ID: {row.id.substring(0, 8)}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-50/70 border border-blue-100 text-blue-700 text-[10px] font-bold rounded-md font-sans">
                      {row.department}
                    </span>
                  </div>

                  {/* Body Info Grid */}
                  <div className="space-y-2.5 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-slate-400 flex-shrink-0" />
                      <a href={`mailto:${row.email}`} className="hover:underline">{row.email}</a>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-slate-400 flex-shrink-0" />
                      <span>{formatPhone(row.mobile_number)}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                      <span className="leading-relaxed">{row.address}</span>
                    </div>
                  </div>

                  {/* Footer actions */}
                  <div className="flex items-center gap-2 pt-3 border-t border-slate-50 justify-end">
                    <button
                      onClick={() => onEdit(row)}
                      className="px-3 py-1.5 border border-slate-200 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => onDelete(row.id)}
                      className="px-3 py-1.5 border border-rose-100 text-slate-600 hover:text-rose-600 hover:bg-rose-50 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
