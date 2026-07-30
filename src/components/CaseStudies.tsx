import React from 'react';
import { TESTIMONIALS, CASE_STUDIES } from '../data/enterpriseData';
import { Quote, TrendingUp, Building2, CheckCircle2 } from 'lucide-react';

interface CaseStudiesProps {
  onRequestDemo: () => void;
}

export const CaseStudies: React.FC<CaseStudiesProps> = ({ onRequestDemo }) => {
  return (
    <section id="case-studies" className="py-20 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-100/80 px-3.5 py-1.5 rounded-full border border-blue-200">
            Enterprise Impact & ROI
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-4">
            Proven Business Outcomes Across Tech & Fortune 500 Leaders
          </h2>
          <p className="text-slate-600 text-base mt-3">
            Discover how Chief Learning Officers and VPs of Technology use Accredian Enterprise to drive faster product cycles and lower reliance on expensive external consultants.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {CASE_STUDIES.map((cs) => (
            <div
              key={cs.id}
              className="bg-white rounded-2xl p-8 border border-slate-200/90 shadow-sm hover:shadow-lg transition-all space-y-6"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <div className="text-xs font-bold text-blue-600 uppercase tracking-wider">{cs.industry}</div>
                  <h3 className="text-xl font-bold text-slate-900 mt-0.5">{cs.client}</h3>
                </div>
                <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-2.5 py-1 rounded-md border border-slate-200">
                  {cs.teamSize}
                </span>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-600">
                <div>
                  <span className="font-bold text-slate-900">Challenge: </span>
                  <span>{cs.challenge}</span>
                </div>
                <div>
                  <span className="font-bold text-slate-900">Accredian Solution: </span>
                  <span>{cs.solution}</span>
                </div>
              </div>

              {/* Results metrics */}
              <div className="grid grid-cols-3 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100 text-center">
                {cs.results.map((res, rIdx) => (
                  <div key={rIdx}>
                    <div className="text-lg sm:text-xl font-extrabold text-blue-600">{res.stat}</div>
                    <div className="text-[10px] sm:text-xs text-slate-500 font-medium leading-tight mt-0.5">{res.label}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Executive Testimonials Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((test) => (
            <div
              key={test.id}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Quote className="w-8 h-8 text-blue-200" />
                  <span className="bg-teal-50 text-teal-700 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-teal-200">
                    {test.impactMetric}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                  "{test.content}"
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center gap-3">
                <img
                  src={test.avatar}
                  alt={test.author}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-slate-200"
                />
                <div>
                  <div className="text-xs font-bold text-slate-900">{test.author}</div>
                  <div className="text-[11px] text-slate-500">{test.role} • <span className="font-semibold text-slate-700">{test.company}</span></div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* CTA banner */}
        <div className="mt-16 text-center">
          <button
            onClick={onRequestDemo}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-8 py-3.5 rounded-xl shadow-md transition-all cursor-pointer"
          >
            <span>Request Full Enterprise Case Studies PDF</span>
            &rarr;
          </button>
        </div>

      </div>
    </section>
  );
};
