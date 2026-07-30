import React from 'react';
import { Cpu, Users, Layers, BarChart3, CheckCircle, ArrowRight } from 'lucide-react';

interface CoreSolutionsProps {
  onRequestDemo: () => void;
}

export const CoreSolutions: React.FC<CoreSolutionsProps> = ({ onRequestDemo }) => {
  const pillars = [
    {
      icon: Cpu,
      iconBg: 'bg-blue-100 text-blue-600',
      title: 'Tailored Tech-Stack Curriculum',
      description: 'We don’t offer generic off-the-shelf courses. We build custom pathways around your proprietary tools, AWS/GCP architecture, and security protocols.',
      bullets: ['Custom case studies using your datasets', 'Role-tailored for Dev, PMs & Leadership', 'Aligned with internal tech roadmaps']
    },
    {
      icon: Users,
      iconBg: 'bg-indigo-100 text-indigo-600',
      title: 'Live Cohorts & Expert Mentors',
      description: 'Avoid 15% completion drop-offs of passive video libraries. Our live cohort model driven by senior AI architects ensures 92%+ active participation.',
      bullets: ['1-on-1 code reviews & architecture clinics', 'Live interactive weekend & weekday cohorts', 'Dedicated Enterprise Success Manager']
    },
    {
      icon: Layers,
      iconBg: 'bg-teal-100 text-teal-700',
      title: 'Hands-On Enterprise Sandboxes',
      description: 'Engineers practice on secure cloud environments pre-configured with LLMs, vector databases, and MLOps tools without risking production data.',
      bullets: ['Zero-setup browser cloud environments', 'Real GenAI fine-tuning & RAG builds', 'Production deployment practice']
    },
    {
      icon: BarChart3,
      iconBg: 'bg-purple-100 text-purple-600',
      title: 'Executive Skill Analytics & ROI',
      description: 'Real-time dashboard visibility for CLOs and HR heads to track attendance, assessment scores, skill progression, and team readiness.',
      bullets: ['Downloadable compliance & audit reports', 'Individual & department skill matrices', 'Verifiable digital certificates & badges']
    }
  ];

  return (
    <section id="solutions" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100">
            Why Accredian Enterprise
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-4">
            Engineered for High-Impact Corporate Skill Transformation
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-3">
            A comprehensive workforce development system designed to bridge internal skill gaps, eliminate external vendor dependency, and accelerate product velocity.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-slate-50/70 rounded-2xl p-8 border border-slate-200/80 hover:border-blue-300 hover:shadow-lg transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl ${item.iconBg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">{item.description}</p>
                  
                  <ul className="space-y-2.5 mb-6">
                    {item.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-700">
                        <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-200/60">
                  <button
                    onClick={onRequestDemo}
                    className="inline-flex items-center gap-2 text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
                  >
                    <span>Discuss Custom Implementation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Callout box */}
        <div className="mt-16 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-2xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-bold">Ready to upskill your team in Generative AI?</h3>
            <p className="text-slate-300 text-sm max-w-xl">
              Get a custom curriculum proposal and pilot demo tailored specifically to your organization's engineering goals.
            </p>
          </div>
          <button
            onClick={onRequestDemo}
            className="shrink-0 bg-white hover:bg-slate-100 text-blue-900 font-bold text-sm px-6 py-3.5 rounded-xl shadow-md transition-all cursor-pointer hover:scale-105"
          >
            Request Enterprise Pilot &rarr;
          </button>
        </div>

      </div>
    </section>
  );
};
