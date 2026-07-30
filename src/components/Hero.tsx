import React from 'react';
import { ArrowRight, Play, ShieldCheck, Users, TrendingUp, Award, CheckCircle2, Sparkles } from 'lucide-react';

interface HeroProps {
  onRequestDemo: () => void;
  onExplorePrograms: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onRequestDemo, onExplorePrograms }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-blue-950 text-white pt-12 pb-20 lg:pt-20 lg:pb-28">
      {/* Background Glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 border border-blue-400/30 rounded-full px-4 py-1.5 backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
              <span className="text-xs font-semibold tracking-wide text-blue-300 uppercase">
                Enterprise Tech & AI Upskilling Platform
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12]">
              Build an <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-teal-300 bg-clip-text text-transparent">AI-Native Workforce</span> with Custom Enterprise Learning
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-slate-300 font-normal max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Equip your engineering, data, and leadership teams with custom Generative AI, LLM Architecture, and Modern Data Stack bootcamps built specifically around your company’s tech stack.
            </p>

            {/* Feature Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-300 pt-2 pb-2 max-w-xl mx-auto lg:mx-0 text-left">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                <span>Live Mentor-Led Cohorts (90%+ Completion)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                <span>Custom Sandbox Environments & Real Data</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                <span>Executive L&D Analytics & Skill Matrices</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                <span>Verified Industry Badging & Certification</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={onRequestDemo}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-base px-8 py-4 rounded-xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Request Enterprise Proposal</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={onExplorePrograms}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-800/80 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold text-base px-7 py-4 rounded-xl border border-slate-700 transition-all cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current text-blue-400" />
                <span>Explore Program Catalog</span>
              </button>
            </div>

            {/* Micro Social Trust */}
            <div className="pt-4 flex items-center justify-center lg:justify-start gap-6 text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-blue-400" />
                <span>SOC2 Type II Certified</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-400" />
                <span>Rated 4.8/5 by CLOs</span>
              </div>
            </div>
          </div>

          {/* Right Hero Visual Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-2xl p-1 bg-gradient-to-b from-blue-500/40 via-indigo-500/20 to-slate-800 shadow-2xl backdrop-blur-md">
              <div className="bg-slate-950 rounded-xl overflow-hidden p-5 border border-slate-800/80 space-y-5">
                
                {/* Header inside card */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    <span className="text-xs text-slate-400 ml-2 font-mono">Accredian Enterprise LXP</span>
                  </div>
                  <span className="bg-emerald-500/10 text-emerald-400 text-[11px] font-bold px-2 py-0.5 rounded border border-emerald-500/30">
                    LIVE DEMO
                  </span>
                </div>

                {/* Simulated Dashboard Widget */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white">Cohort Skill Matrix</h4>
                      <p className="text-xs text-slate-400">Engineering Dept • 120 Engineers</p>
                    </div>
                    <span className="text-xs font-bold text-blue-400 bg-blue-500/10 px-2 py-1 rounded">
                      94% Proficient
                    </span>
                  </div>

                  {/* Skill Progress Bars */}
                  <div className="space-y-3 pt-1">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-300 font-medium">GenAI RAG Architecture</span>
                        <span className="text-blue-400 font-semibold">92%</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-gradient-to-r from-blue-500 to-teal-400 h-2 rounded-full w-[92%]" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-300 font-medium">Vector DBs & Embeddings</span>
                        <span className="text-indigo-400 font-semibold">88%</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-gradient-to-r from-indigo-500 to-purple-400 h-2 rounded-full w-[88%]" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-300 font-medium">LLMOps & Model Security</span>
                        <span className="text-emerald-400 font-semibold">96%</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-gradient-to-r from-emerald-500 to-teal-400 h-2 rounded-full w-[96%]" />
                      </div>
                    </div>
                  </div>

                  {/* Stat Highlights Row */}
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800">
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                        <Users className="w-3.5 h-3.5 text-blue-400" /> Active Learners
                      </div>
                      <div className="text-lg font-bold text-white">118 / 120</div>
                    </div>

                    <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800">
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                        <TrendingUp className="w-3.5 h-3.5 text-teal-400" /> Productivity Impact
                      </div>
                      <div className="text-lg font-bold text-teal-400">+38.5%</div>
                    </div>
                  </div>

                  {/* Interactive Button overlay inside card */}
                  <button
                    onClick={onRequestDemo}
                    className="w-full py-2.5 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/40 rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Request Full Enterprise Analytics Demo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* Enterprise Stats Bar */}
        <div className="mt-16 pt-10 border-t border-slate-800/80 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">50,000+</div>
            <div className="text-xs sm:text-sm text-slate-400 font-medium mt-1">Enterprise Learners Upskilled</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-blue-400 tracking-tight">120+</div>
            <div className="text-xs sm:text-sm text-slate-400 font-medium mt-1">Fortune 500 & Tech Partners</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-teal-400 tracking-tight">94%</div>
            <div className="text-xs sm:text-sm text-slate-400 font-medium mt-1">Practical Skill Retention</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-indigo-400 tracking-tight">4.8 / 5</div>
            <div className="text-xs sm:text-sm text-slate-400 font-medium mt-1">CLO & Executive Satisfaction</div>
          </div>
        </div>

      </div>
    </section>
  );
};
