import React, { useEffect, useState } from 'react';
import { X, Database, RefreshCw, Mail, Building, Phone, Calendar, User, CheckCircle2, ShieldCheck, Trash2 } from 'lucide-react';
import { SubmittedLead } from '../types';

interface AdminLeadsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onLeadsUpdated: (count: number) => void;
}

export const AdminLeadsDrawer: React.FC<AdminLeadsDrawerProps> = ({ isOpen, onClose, onLeadsUpdated }) => {
  const [leads, setLeads] = useState<SubmittedLead[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fetchLeads = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/leads');
      const data = await res.json();
      if (res.ok && data.leads) {
        setLeads(data.leads);
        onLeadsUpdated(data.leads.length);
      } else {
        throw new Error('Failed to fetch stored leads');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Error loading leads from API');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchLeads();
    }
  }, [isOpen]);

  const handleResetLeads = async () => {
    if (!window.confirm('Reset leads back to empty state?')) return;
    try {
      await fetch('/api/leads/reset', { method: 'POST' });
      fetchLeads();
    } catch (e) {
      console.error(e);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-end">
      <div className="bg-white w-full max-w-xl h-full shadow-2xl flex flex-col border-l border-slate-200 animate-in slide-in-from-right duration-200">
        
        {/* Drawer Header */}
        <div className="p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center">
              <Database className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">Stored Inquiries Inspector</h3>
              <p className="text-xs text-slate-400 font-mono">Backend Route: GET /api/leads</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toolbar */}
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs font-semibold text-slate-700">
          <div className="flex items-center gap-2">
            <span className="bg-blue-100 text-blue-700 font-bold px-2.5 py-1 rounded-full border border-blue-200">
              Total Recorded: {leads.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchLeads}
              disabled={loading}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg text-slate-700 font-medium cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-blue-600' : ''}`} />
              <span>Refresh API</span>
            </button>

            <button
              onClick={handleResetLeads}
              className="flex items-center gap-1 px-2.5 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 rounded-lg font-medium cursor-pointer"
              title="Reset test database"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Content List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {loading && leads.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs animate-pulse">
              Fetching leads from Express API endpoint...
            </div>
          ) : errorMsg ? (
            <div className="p-4 bg-red-50 text-red-700 rounded-xl text-xs border border-red-200">
              {errorMsg}
            </div>
          ) : leads.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <Database className="w-12 h-12 text-slate-300 mx-auto" />
              <div className="text-sm font-bold text-slate-700">No Inquiries Submitted Yet</div>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Use the "Request Demo" button on the website to submit a lead, then refresh to inspect stored data in real time.
              </p>
            </div>
          ) : (
            leads.map((lead) => (
              <div
                key={lead.id}
                className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs hover:border-blue-300 transition-all space-y-3 text-xs"
              >
                <div className="flex items-start justify-between border-b border-slate-100 pb-2">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-blue-600 shrink-0" />
                    <span className="font-bold text-slate-900 text-sm">{lead.name}</span>
                  </div>
                  <span className="font-mono text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                    {lead.id}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-slate-600">
                  <div className="flex items-center gap-1.5 truncate">
                    <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{lead.email}</span>
                  </div>

                  <div className="flex items-center gap-1.5 truncate">
                    <Building className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="font-semibold text-slate-800 truncate">{lead.company}</span>
                  </div>

                  {lead.jobTitle && (
                    <div className="col-span-2 text-slate-500">
                      <span className="font-medium text-slate-700">Role:</span> {lead.jobTitle}
                    </div>
                  )}

                  <div className="col-span-2 text-slate-500">
                    <span className="font-medium text-slate-700">Program Interest:</span>{' '}
                    <span className="text-blue-600 font-semibold">{lead.programInterest}</span>
                  </div>

                  {lead.phone && (
                    <div className="flex items-center gap-1.5 text-slate-500">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      <span>{lead.phone}</span>
                    </div>
                  )}

                  <div className="flex items-center gap-1.5 text-slate-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{new Date(lead.createdAt).toLocaleTimeString()}</span>
                  </div>
                </div>

                {lead.message && (
                  <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-[11px] text-slate-700 italic">
                    "{lead.message}"
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Footer info */}
        <div className="p-4 bg-slate-100 border-t border-slate-200 text-[11px] text-slate-500 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>API Validation & Storage Active</span>
          </div>
          <button
            onClick={onClose}
            className="font-bold text-blue-600 hover:underline cursor-pointer"
          >
            Close Inspector
          </button>
        </div>

      </div>
    </div>
  );
};
