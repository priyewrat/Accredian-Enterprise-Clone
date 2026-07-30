import React, { useState } from 'react';
import { Monitor, PieChart, ShieldCheck, Award, CheckCircle2, Play, Users } from 'lucide-react';

interface PlatformPreviewProps {
  onRequestDemo: () => void;
}

export const PlatformPreview: React.FC<PlatformPreviewProps> = ({ onRequestDemo }) => {
  const [activeTab, setActiveTab] = useState<'learner' | 'manager' | 'certs'>('learner');

  return (
    <section id="platform" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100">
            Proprietary LXP Platform
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-4">
            Built for Enterprise Scale, Engagement & Oversight
          </h2>
          <p className="text-slate-600 text-base mt-3">
            Combine live mentor instruction with browser-based cloud labs and real-time executive skill telemetry.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 bg-slate-100 rounded-2xl border border-slate-200/80 gap-1">
            <button
              onClick={() => setActiveTab('learner')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'learner'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Monitor className="w-4 h-4" />
              <span>Learner Experience & Labs</span>
            </button>

            <button
              onClick={() => setActiveTab('manager')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'manager'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <PieChart className="w-4 h-4" />
              <span>Manager Analytics & Skill Radar</span>
            </button>

            <button
              onClick={() => setActiveTab('certs')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'certs'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Verification & Certifications</span>
            </button>
          </div>
        </div>

        {/* Interactive Feature Display Container */}
        <div className="bg-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-2xl border border-slate-800">
          
          {activeTab === 'learner' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-in fade-in duration-300">
              <div className="lg:col-span-6 space-y-5">
                <span className="text-xs font-bold text-teal-400 uppercase tracking-wider">
                  Interactive Browser Sandbox
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Zero-Setup AI & Data Engineering Code Environment
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Employees jump straight into building RAG models, fine-tuning LLMs, and configuring vector indexes inside GPU-accelerated browser environments pre-loaded with enterprise libraries.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-bold text-white">Auto-Graded Code Assessment</div>
                      <div className="text-xs text-slate-400">Instant test suite feedback on AI pipeline performance</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-bold text-white">Live Office Hours & Code Reviews</div>
                      <div className="text-xs text-slate-400">Direct 1-on-1 assistance from senior AI architects</div>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={onRequestDemo}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer"
                  >
                    Request Demo Sandbox Access
                  </button>
                </div>
              </div>

              {/* Visual Mockup */}
              <div className="lg:col-span-6 bg-slate-950 rounded-2xl p-4 border border-slate-800 font-mono text-xs">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    <span className="ml-2 text-slate-300">rag_pipeline_test.py</span>
                  </div>
                  <span className="text-[11px] text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded">GPU Connected</span>
                </div>

                <div className="py-4 space-y-2 text-slate-300">
                  <p className="text-slate-500"># Initializing Accredian Enterprise RAG Pipeline Lab</p>
                  <p><span className="text-purple-400">from</span> langchain_community.vectorstores <span className="text-purple-400">import</span> Qdrant</p>
                  <p><span className="text-purple-400">from</span> accredian.ai <span className="text-purple-400">import</span> EnterpriseLLMGuardrail</p>
                  <br />
                  <p className="text-blue-400">guardrail = EnterpriseLLMGuardrail(compliance_mode="FINSERV_SOC2")</p>
                  <p className="text-teal-300">vector_db = Qdrant.from_documents(docs, embeddings, collection_name="financial_reports")</p>
                  <p className="text-emerald-400">✔ Vector Store Indexing Complete: 12,450 chunks indexed in 1.4s</p>
                  <p className="text-emerald-400">✔ Evaluation Score: 98.4% Context Precision</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'manager' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-in fade-in duration-300">
              <div className="lg:col-span-6 space-y-5">
                <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">
                  CLO & L&D Management Suite
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Real-Time Skill Matrices & Engagement Audit Reports
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Eliminate blind spots. L&D heads and Engineering VPs get a bird’s-eye view of active attendance, project completions, team skill growth, and compliance readiness.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-bold text-white">Department Skill Gap Heatmaps</div>
                      <div className="text-xs text-slate-400">Identify exact teams requiring advanced technical upskilling</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-bold text-white">Automated Weekly HR Digest</div>
                      <div className="text-xs text-slate-400">Receive PDF/CSV progress digests sent directly to management</div>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={onRequestDemo}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer"
                  >
                    View Sample Manager Dashboard
                  </button>
                </div>
              </div>

              {/* Manager Graphic */}
              <div className="lg:col-span-6 bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <span className="text-xs font-bold text-white">Department Skill Growth (Q2 2026)</span>
                  <span className="text-[11px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded font-bold">+42% Growth</span>
                </div>

                <div className="space-y-3 pt-1">
                  <div>
                    <div className="flex justify-between text-xs text-slate-300 mb-1">
                      <span>Frontend Engineers (React/TypeScript)</span>
                      <span className="text-blue-400 font-bold">88% AI-Ready</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-blue-500 h-2.5 rounded-full w-[88%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-slate-300 mb-1">
                      <span>Backend & DevOps Engineers</span>
                      <span className="text-teal-400 font-bold">95% AI-Ready</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-teal-400 h-2.5 rounded-full w-[95%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-slate-300 mb-1">
                      <span>Product Managers & Business Analysts</span>
                      <span className="text-indigo-400 font-bold">82% AI-Ready</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-indigo-500 h-2.5 rounded-full w-[82%]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'certs' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-in fade-in duration-300">
              <div className="lg:col-span-6 space-y-5">
                <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">
                  Verifiable Credentials
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Industry-Recognized Badging & Verification
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Reward your top engineering talent with verifiable digital credentials upon completing capstone projects and passing rigorous practical assessments.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-bold text-white">Shareable LinkedIn Badges</div>
                      <div className="text-xs text-slate-400">Boost internal employee retention and pride</div>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={onRequestDemo}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer"
                  >
                    Request Enterprise Badging Details
                  </button>
                </div>
              </div>

              {/* Badge Visual */}
              <div className="lg:col-span-6 bg-gradient-to-br from-indigo-900 to-slate-950 p-8 rounded-2xl border border-indigo-500/30 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 text-white flex items-center justify-center mx-auto shadow-xl">
                  <Award className="w-8 h-8" />
                </div>
                <div className="text-xl font-extrabold text-white">Accredian Certified AI Engineer</div>
                <div className="text-xs text-indigo-300">Enterprise Verified • Credential ID #ACC-2026-9041</div>
                <div className="text-[11px] text-slate-400">Specialization: Generative AI, Fine-Tuning & Multi-Agent Architecture</div>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
