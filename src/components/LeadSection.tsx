import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Sparkles, Building, Mail, User, Phone } from 'lucide-react';
import { LeadFormData } from '../types';

interface LeadSectionProps {
  onLeadSubmitted: () => void;
}

export const LeadSection: React.FC<LeadSectionProps> = ({ onLeadSubmitted }) => {
  const [formData, setFormData] = useState<LeadFormData>({
    name: '',
    email: '',
    company: '',
    jobTitle: '',
    teamSize: '10-50',
    programInterest: 'Generative AI & Enterprise LLM Architecture',
    phone: '',
    message: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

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

      setSubmittedSuccess(true);
      onLeadSubmitted();
    } catch (err: any) {
      setErrorMsg(err.message || 'Submission error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact-sales" className="py-20 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-300 uppercase tracking-widest bg-teal-500/10 px-3.5 py-1.5 rounded-full border border-teal-500/30">
              <Sparkles className="w-3.5 h-3.5" /> Start Your Enterprise Pilot
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Ready to Accelerate Your Team’s AI Competency?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Connect with our enterprise learning architects today to discuss custom syllabus design, cloud sandbox configuration, and executive ROI frameworks.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-3 text-sm text-slate-200">
                <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0" />
                <span>24-Hour Proposal Turnaround</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-200">
                <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0" />
                <span>Custom Cloud Sandbox Pilot Included</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-200">
                <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0" />
                <span>SOC2 Type II & Security Compliance Ready</span>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 bg-white text-slate-900 rounded-3xl p-6 sm:p-10 shadow-2xl border border-slate-200">
            {submittedSuccess ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">Thank You for Reaching Out!</h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Your inquiry has been stored via the Accredian Enterprise API. An L&D advisor will reach out to you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmittedSuccess(false)}
                  className="px-6 py-2.5 bg-blue-600 text-white font-bold text-xs rounded-xl hover:bg-blue-700 cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900 mb-2">Request Custom Enterprise Proposal</h3>

                {errorMsg && (
                  <div className="bg-red-50 text-red-700 p-3 rounded-xl border border-red-200 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="inline-name" className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                    <input
                      id="inline-name"
                      type="text"
                      required
                      placeholder="e.g. Priyewrat Singh"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="inline-email" className="block text-xs font-bold text-slate-700 mb-1">Work Email *</label>
                    <input
                      id="inline-email"
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="inline-company" className="block text-xs font-bold text-slate-700 mb-1">Company Name *</label>
                    <input
                      id="inline-company"
                      type="text"
                      required
                      placeholder="e.g. Enterprise Global"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="inline-program" className="block text-xs font-bold text-slate-700 mb-1">Program Track</label>
                    <select
                      id="inline-program"
                      value={formData.programInterest}
                      onChange={(e) => setFormData({ ...formData, programInterest: e.target.value })}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Generative AI & Enterprise LLM Architecture">Generative AI & LLMs</option>
                      <option value="Enterprise AI Strategy for Executives">Executive AI Strategy</option>
                      <option value="Enterprise Data Engineering & Modern Data Stack">Data Engineering</option>
                      <option value="Custom Bespoke Corporate Academy">Custom Bespoke Academy</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="inline-message" className="block text-xs font-bold text-slate-700 mb-1">Team Goals / Notes</label>
                  <textarea
                    id="inline-message"
                    rows={2}
                    placeholder="Tell us about cohort size or target tech stack..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {submitting ? 'Submitting to API...' : 'Submit Inquiry & Get Pilot Details'}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};
