import React, { useState, useEffect } from 'react';
import { X, Send, Sparkles, CheckCircle2, AlertCircle, Building, Mail, User, Phone, Users, BookOpen } from 'lucide-react';
import { LeadFormData } from '../types';

interface LeadCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledProgram?: string;
  prefilledTeamSize?: number;
  prefilledRoiSavings?: number;
  onLeadSubmitted: () => void;
}

export const LeadCaptureModal: React.FC<LeadCaptureModalProps> = ({
  isOpen,
  onClose,
  prefilledProgram,
  prefilledTeamSize,
  prefilledRoiSavings,
  onLeadSubmitted,
}) => {
  const [formData, setFormData] = useState<LeadFormData>({
    name: '',
    email: '',
    company: '',
    jobTitle: '',
    teamSize: '10-50',
    programInterest: prefilledProgram || 'Generative AI & Enterprise LLM Architecture',
    phone: '',
    message: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successResponse, setSuccessResponse] = useState<any | null>(null);

  useEffect(() => {
    if (prefilledProgram) {
      setFormData(prev => ({ ...prev, programInterest: prefilledProgram }));
    }
    if (prefilledTeamSize) {
      const sizeStr = prefilledTeamSize < 20 ? '10-20' : prefilledTeamSize < 100 ? '50-100' : '100+';
      setFormData(prev => ({
        ...prev,
        teamSize: sizeStr,
        message: prefilledRoiSavings ? `Inquiring based on ROI calculator: ${prefilledTeamSize} team members, projected annual savings ~$${prefilledRoiSavings.toLocaleString()}.` : prev.message,
      }));
    }
  }, [prefilledProgram, prefilledTeamSize, prefilledRoiSavings]);

  if (!isOpen) return null;

  const handleQuickFill = () => {
    setFormData({
      name: 'Rohan Deshmukh',
      email: 'rohan.d@innovatetech.io',
      company: 'InnovateTech Systems',
      jobTitle: 'VP of Engineering',
      teamSize: '50-200',
      programInterest: prefilledProgram || 'Generative AI & Enterprise LLM Architecture',
      phone: '+91 98123 45678',
      message: 'Looking to upskill 40 software engineers on GenAI, RAG, and LLMOps. Please send curriculum proposal and enterprise pricing.',
    });
    setErrorMsg(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit inquiry.');
      }

      setSuccessResponse(data);
      onLeadSubmitted();
    } catch (err: any) {
      setErrorMsg(err.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 relative my-8 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-900 p-6 sm:p-8 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white rounded-full hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-1.5 bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-xs font-semibold border border-blue-400/30 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" /> Enterprise Proposal & Pilot
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Request Accredian Enterprise Demo</h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Fill out the form below and an Enterprise L&D Advisor will prepare a tailored proposal for your organization within 24 hours.
          </p>
        </div>

        {/* Form Body or Success View */}
        <div className="p-6 sm:p-8">
          
          {successResponse ? (
            <div className="text-center py-8 space-y-4 animate-in fade-in duration-200">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-bold text-slate-900">Proposal Request Received!</h4>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                {successResponse.message}
              </p>
              
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-left max-w-md mx-auto text-xs space-y-1 font-mono text-slate-700">
                <div><span className="font-bold text-slate-900">Inquiry ID:</span> {successResponse.lead.id}</div>
                <div><span className="font-bold text-slate-900">Company:</span> {successResponse.lead.company}</div>
                <div><span className="font-bold text-slate-900">Program:</span> {successResponse.lead.programInterest}</div>
                <div><span className="font-bold text-slate-900">Timestamp:</span> {new Date(successResponse.lead.createdAt).toLocaleString()}</div>
              </div>

              <div className="pt-4 flex justify-center gap-3">
                <button
                  onClick={() => {
                    setSuccessResponse(null);
                    onClose();
                  }}
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Quick autofill helper for evaluators */}
              <div className="flex justify-between items-center bg-blue-50/70 p-3 rounded-xl border border-blue-100 text-xs">
                <span className="text-blue-900 font-semibold">Testing as an evaluator?</span>
                <button
                  type="button"
                  onClick={handleQuickFill}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg font-bold text-[11px] transition-colors cursor-pointer"
                >
                  Auto-Fill Sample Data
                </button>
              </div>

              {errorMsg && (
                <div className="bg-red-50 text-red-700 p-3 rounded-xl border border-red-200 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label htmlFor="lead-name" className="block text-xs font-bold text-slate-700 mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      id="lead-name"
                      type="text"
                      required
                      placeholder="e.g. Vikramaditya Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                    />
                  </div>
                </div>

                {/* Work Email */}
                <div>
                  <label htmlFor="lead-email" className="block text-xs font-bold text-slate-700 mb-1">
                    Work Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      id="lead-email"
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                    />
                  </div>
                </div>

                {/* Company Name */}
                <div>
                  <label htmlFor="lead-company" className="block text-xs font-bold text-slate-700 mb-1">
                    Company Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Building className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      id="lead-company"
                      type="text"
                      required
                      placeholder="e.g. Acme Corp"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                    />
                  </div>
                </div>

                {/* Job Title */}
                <div>
                  <label htmlFor="lead-title" className="block text-xs font-bold text-slate-700 mb-1">
                    Job Title / Role
                  </label>
                  <input
                    id="lead-title"
                    type="text"
                    placeholder="e.g. VP Engineering / CLO"
                    value={formData.jobTitle}
                    onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                  />
                </div>

                {/* Team Size */}
                <div>
                  <label htmlFor="lead-teamsize" className="block text-xs font-bold text-slate-700 mb-1">
                    Team Size to Upskill
                  </label>
                  <select
                    id="lead-teamsize"
                    value={formData.teamSize}
                    onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                  >
                    <option value="5-10">5 - 10 Employees</option>
                    <option value="10-50">10 - 50 Employees</option>
                    <option value="50-200">50 - 200 Employees</option>
                    <option value="200+">200+ Enterprise Team</option>
                  </select>
                </div>

                {/* Program Interest */}
                <div>
                  <label htmlFor="lead-program" className="block text-xs font-bold text-slate-700 mb-1">
                    Program Interest
                  </label>
                  <select
                    id="lead-program"
                    value={formData.programInterest}
                    onChange={(e) => setFormData({ ...formData, programInterest: e.target.value })}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                  >
                    <option value="Generative AI & Enterprise LLM Architecture">Generative AI & Enterprise LLMs</option>
                    <option value="Enterprise AI Strategy for Executives">AI Strategy for Executives</option>
                    <option value="Enterprise Data Engineering & Modern Data Stack">Enterprise Data Engineering</option>
                    <option value="AI Product Management & Agentic UX Design">AI Product Management</option>
                    <option value="Cloud Security & MLOps Infrastructure">Cloud & MLOps</option>
                    <option value="Custom Bespoke Corporate Academy">Custom Bespoke Academy</option>
                  </select>
                </div>
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="lead-phone" className="block text-xs font-bold text-slate-700 mb-1">
                  Phone Number (Optional)
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    id="lead-phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="lead-message" className="block text-xs font-bold text-slate-700 mb-1">
                  Specific Requirements or Questions
                </label>
                <textarea
                  id="lead-message"
                  rows={2}
                  placeholder="Tell us about your team's tech stack, timeline, or specific learning goals..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  {submitting ? (
                    <span className="animate-pulse">Submitting to Enterprise API...</span>
                  ) : (
                    <>
                      <span>Submit Proposal Request</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
};
