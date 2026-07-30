import React, { useState } from 'react';
import { ENTERPRISE_PROGRAMS } from '../data/enterpriseData';
import { Program } from '../types';
import { Clock, BookOpen, ChevronRight, Check, Sparkles, Filter, X } from 'lucide-react';

interface ProgramCatalogProps {
  onSelectProgramForDemo: (programTitle: string) => void;
}

export const ProgramCatalog: React.FC<ProgramCatalogProps> = ({ onSelectProgramForDemo }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProgramModal, setSelectedProgramModal] = useState<Program | null>(null);

  const filteredPrograms = activeCategory === 'all'
    ? ENTERPRISE_PROGRAMS
    : ENTERPRISE_PROGRAMS.filter(p => p.category === activeCategory);

  return (
    <section id="programs" className="py-20 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-100/80 px-3.5 py-1.5 rounded-full border border-blue-200">
            Enterprise Programs & Bootcamps
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-4">
            Curated Upskilling Pathways for Modern Engineering Teams
          </h2>
          <p className="text-slate-600 text-base mt-3">
            Choose from battle-tested enterprise tracks or collaborate with our academic board to build a bespoke curriculum.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            All Tracks ({ENTERPRISE_PROGRAMS.length})
          </button>
          <button
            onClick={() => setActiveCategory('genai')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeCategory === 'genai'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Generative AI & LLMs
          </button>
          <button
            onClick={() => setActiveCategory('data')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeCategory === 'data'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Data & Analytics
          </button>
          <button
            onClick={() => setActiveCategory('leadership')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeCategory === 'leadership'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Executive AI Leadership
          </button>
          <button
            onClick={() => setActiveCategory('cloud')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeCategory === 'cloud'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Cloud & MLOps
          </button>
        </div>

        {/* Program Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPrograms.map((program) => (
            <div
              key={program.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-200 flex flex-col justify-between overflow-hidden group hover:-translate-y-1"
            >
              {/* Card Header */}
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="bg-blue-50 text-blue-700 font-bold text-[11px] px-2.5 py-1 rounded-full border border-blue-100 uppercase tracking-wider">
                    {program.badge}
                  </span>
                  <span className="text-xs text-slate-500 font-semibold flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" /> {program.duration}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                  {program.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {program.description}
                </p>

                {/* Target Audience pill */}
                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-xs">
                  <span className="font-semibold text-slate-700">Target Role: </span>
                  <span className="text-slate-600">{program.targetAudience}</span>
                </div>

                {/* Outcomes list sample */}
                <div className="space-y-2 pt-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                    Key Outcomes:
                  </span>
                  {program.outcomes.slice(0, 2).map((out, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                      <Check className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                      <span>{out}</span>
                    </div>
                  ))}
                </div>

                {/* Skill Badges */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {program.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="bg-slate-100 text-slate-700 text-[11px] font-medium px-2 py-0.5 rounded border border-slate-200/60"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-6 bg-slate-50/80 border-t border-slate-100 flex items-center gap-3">
                <button
                  onClick={() => setSelectedProgramModal(program)}
                  className="flex-1 py-2.5 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold rounded-xl border border-slate-300 transition-colors cursor-pointer"
                >
                  Syllabus
                </button>
                <button
                  onClick={() => onSelectProgramForDemo(program.title)}
                  className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-1"
                >
                  <span>Inquire</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Program Syllabus Modal */}
      {selectedProgramModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in-95 duration-150">
            <button
              onClick={() => setSelectedProgramModal(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2.5 py-0.5 rounded-full">
                {selectedProgramModal.badge}
              </span>
              <span className="text-xs text-slate-500 font-semibold">{selectedProgramModal.duration}</span>
            </div>

            <h3 className="text-2xl font-bold text-slate-900 mb-2">{selectedProgramModal.title}</h3>
            <p className="text-sm text-slate-600 mb-6">{selectedProgramModal.description}</p>

            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">Syllabus Breakdown:</h4>
                <div className="space-y-2">
                  {selectedProgramModal.modules.map((mod, mIdx) => (
                    <div key={mIdx} className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs font-medium text-slate-800 flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center shrink-0 text-[11px]">
                        {mIdx + 1}
                      </div>
                      <span>{mod}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">Target Audience:</h4>
                <p className="text-xs text-slate-700 bg-blue-50/50 p-3 rounded-lg border border-blue-100">
                  {selectedProgramModal.targetAudience}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
                <button
                  onClick={() => setSelectedProgramModal(null)}
                  className="px-5 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl border border-slate-300 cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const title = selectedProgramModal.title;
                    setSelectedProgramModal(null);
                    onSelectProgramForDemo(title);
                  }}
                  className="px-6 py-2.5 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-md cursor-pointer"
                >
                  Request Proposal for Team &rarr;
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
